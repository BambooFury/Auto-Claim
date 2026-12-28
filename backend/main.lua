local logger     = require("logger")
local millennium = require("millennium")
local fs          = require("fs")
local cjson = require("json")
local PLUGIN_DIR = (function()
    local src = debug.getinfo(1, "S").source or ""
    if src:sub(1, 1) == "@" then src = src:sub(2) end
    return fs.parent_path(fs.parent_path(src))
end)()

local DATA_DIR = fs.join(millennium.get_install_path() or ".", "plugins", "auto-claim-data")

local GRABBED_FILE      = fs.join(DATA_DIR, "grabbed.json")

local _current_steamid  = ""

local function _grabbed_file_for_current_user()
    if _current_steamid ~= "" and _current_steamid:match("^%d+$") then
        return fs.join(DATA_DIR, "grabbed_" .. _current_steamid .. ".json")
    end
    return GRABBED_FILE
end
local SETTINGS_FILE     = fs.join(DATA_DIR, "settings.json")
local CACHE_FILE        = fs.join(DATA_DIR, "free_games_cache.json")
local WEEKEND_FILE      = fs.join(DATA_DIR, "free_weekend_cache.json")
local LAST_DAILY_SCAN_FILE = fs.join(DATA_DIR, "last_daily_scan.json")
local CLAIM_LOCK_FILE   = fs.join(DATA_DIR, "claim_inflight.json")
local CLAIM_LOCK_TTL    = 60

local function read_file(path)
    local f = io.open(path, "r")
    if not f then return nil, "could not open file: " .. tostring(path) end
    local body = f:read("*a")
    f:close()
    return body
end

local function write_file(path, content)
    local tmp = fs.join(fs.parent_path(path), fs.filename(path) .. ".tmp")
    local f = io.open(tmp, "w")
    if not f then return false end
    local written = f:write(content)
    local flushed = written and f:flush()
    local closed = f:close()
    if not written or not flushed or not closed then
        os.remove(tmp)
        return false
    end

    if os.rename(tmp, path) then return true end

    local backup = tmp .. ".bak"
    if not os.rename(path, backup) then
        os.remove(tmp)
        return false
    end
    if os.rename(tmp, path) then
        os.remove(backup)
        return true
    end
    os.rename(backup, path)
    os.remove(tmp)
    return false
end

local function _migrate_data_file(name)
    local src = fs.join(PLUGIN_DIR, name)
    local dst = fs.join(DATA_DIR, name)
    local d = io.open(dst, "r")
    if d then d:close() return end
    local content = read_file(src)
    if content then write_file(dst, content) end
end

local function _migrate_all_data()
    local created, create_err = fs.create_directories(DATA_DIR)
    if created == nil then
        logger:warn("[AutoClaim] could not create data directory: " .. tostring(create_err))
        return
    end

    _migrate_data_file("grabbed.json")
    _migrate_data_file("settings.json")
    _migrate_data_file("free_games_cache.json")
    _migrate_data_file("free_weekend_cache.json")
    _migrate_data_file("last_daily_scan.json")
    _migrate_data_file("claim_inflight.json")

    local entries = fs.list(PLUGIN_DIR)
    if entries then
        for _, entry in ipairs(entries) do
            local name = entry.name
            if entry.is_file and name:match("^grabbed_%d+%.json$") then
                local src = fs.join(PLUGIN_DIR, name)
                local dst = fs.join(DATA_DIR, name)
                local d = io.open(dst, "r")
                if not d then
                    local content = read_file(src)
                    if content then write_file(dst, content) end
                else
                    d:close()
                end
            end
        end
    end
end

_migrate_all_data()

local _MAX_IPC_PAYLOAD = 2 * 1024 * 1024

local function extract_payload(data)
    local payload
    if type(data) == "table" then payload = data.payload
    else payload = data end
    if type(payload) == "string" and #payload > _MAX_IPC_PAYLOAD then
        logger:warn("[AutoClaim] dropped oversized IPC payload (" .. #payload ..
            " bytes, max " .. _MAX_IPC_PAYLOAD .. ")")
        return nil
    end
    return payload
end

---@ffi
---@return string
function load_grabbed_ipc()
    local path = _grabbed_file_for_current_user()
    local content, read_error = read_file(path)
    if content then return content end

    local entries = fs.list(DATA_DIR)
    if not entries then error(read_error) end

    local filename = fs.filename(path)
    for _, entry in ipairs(entries) do
        if entry.name == filename then error(read_error) end
    end

    return "[]"
end

---@ffi
---@param data table
---@return integer
function set_current_steamid_ipc(data)
    local sid = extract_payload(data) or ""

    if sid == "76561197960265728" then
        _current_steamid = ""
    elseif sid:match("^%d+$") then
        _current_steamid = sid
    else
        _current_steamid = ""
    end
    return 1
end

function get_current_steamid_ipc()
    return _current_steamid
end

local function _is_array_table(t)
    if type(t) ~= "table" then return false end
    local n = 0
    for k, _ in pairs(t) do
        if type(k) ~= "number" then return false end
        n = n + 1
    end
    if n == 0 then return true end
    for i = 1, n do
        if t[i] == nil then return false end
    end
    return true
end

local function _is_object_table(t)
    if type(t) ~= "table" then return false end
    if next(t) == nil then return true end
    for k, _ in pairs(t) do
        if type(k) ~= "string" then return false end
    end
    return true
end

local function _is_valid_json_payload(payload, expected_kind)
    if type(payload) ~= "string" or payload == "" then return false end
    local ok, parsed = pcall(cjson.decode, payload)
    if not ok or type(parsed) ~= "table" then return false end
    if expected_kind == "array"  and not _is_array_table(parsed)  then return false end
    if expected_kind == "object" and not _is_object_table(parsed) then return false end
    return true
end

---@ffi
---@param data table
---@return integer
function save_grabbed_ipc(data)
    local payload = extract_payload(data)
    if not _is_valid_json_payload(payload, "array") then return 0 end
    if not write_file(_grabbed_file_for_current_user(), payload) then return 0 end
    return 1
end

---@ffi
---@param data table
---@return integer
function update_grabbed_ipc(data)
    local payload = extract_payload(data)
    local ok, update = pcall(cjson.decode, payload or "")
    if not ok or type(update) ~= "table" then return 0 end
    local sid, entry = update.steamid, update.entry
    if type(sid) ~= "string" or sid == "" or sid ~= _current_steamid then return 0 end
    if type(entry) ~= "table" or type(entry.appid) ~= "number" or
        type(entry.name) ~= "string" or type(entry.grabbed_at) ~= "number" or
        type(entry.added) ~= "boolean" then return 0 end

    local raw = load_grabbed_ipc()
    local decoded, history = pcall(cjson.decode, raw)
    if not decoded or not _is_array_table(history) then return 0 end
    local found = false
    for i, previous in ipairs(history) do
        if type(previous) == "table" and previous.appid == entry.appid then
            history[i] = entry
            found = true
            break
        end
    end
    if not found then table.insert(history, 1, entry) end
    local encoded, result = pcall(cjson.encode, history)
    if not encoded or not write_file(_grabbed_file_for_current_user(), result) then return 0 end
    return 1
end

---@ffi
---@return string
function load_settings_ipc()
    return read_file(SETTINGS_FILE) or "{}"
end

---@ffi
---@param data table
---@return integer
function save_settings_ipc(data)
    local payload = extract_payload(data)
    if not _is_valid_json_payload(payload, "object") then return 0 end
    if not write_file(SETTINGS_FILE, payload) then return 0 end
    return 1
end

---@ffi
---@return string
function load_free_games_cache_ipc()
    return read_file(CACHE_FILE) or "[]"
end

---@ffi
---@param data table
---@return integer
function save_free_games_cache_ipc(data)
    local payload = extract_payload(data)
    if not _is_valid_json_payload(payload, "array") then return 0 end
    if not write_file(CACHE_FILE, payload) then return 0 end
    return 1
end

---@ffi
---@return string
function load_free_weekend_cache_ipc()
    return read_file(WEEKEND_FILE) or "[]"
end

---@ffi
---@param data table
---@return integer
function save_free_weekend_cache_ipc(data)
    local payload = extract_payload(data)
    if not _is_valid_json_payload(payload, "array") then return 0 end
    if not write_file(WEEKEND_FILE, payload) then return 0 end
    return 1
end

---@ffi
---@return string
function load_last_daily_scan_ipc()
    return read_file(LAST_DAILY_SCAN_FILE) or "{}"
end

---@ffi
---@param data table
---@return integer
function save_last_daily_scan_ipc(data)
    local payload = extract_payload(data)
    if not _is_valid_json_payload(payload, "object") then return 0 end
    if not write_file(LAST_DAILY_SCAN_FILE, payload) then return 0 end
    return 1
end

local _CURL_MAX_BYTES = 8 * 1024 * 1024
local _CURL_TIMEOUT_S = 15
local _IS_WIN = package.config:sub(1, 1) == "\\"

local function _is_safe_http_url(url)
    if type(url) ~= "string" or url == "" then return false end
    if not url:match("^https?://[%w%.%-]+") then return false end
    if url:find("[%c\"'`\r\n]") then return false end
    return true
end

local _curl_ffi_fn = nil

local function _build_curl_ffi()
    if not _IS_WIN then return false end

    local ok_ffi, ffi = pcall(require, "ffi")
    if not ok_ffi then return false end

    pcall(ffi.cdef, [[
        typedef int            BOOL;
        typedef unsigned long  DWORD;
        typedef void*          HANDLE;
        typedef const wchar_t* LPCWSTR;
        typedef wchar_t*       LPWSTR;
        typedef void*          LPVOID;
        typedef unsigned char* LPBYTE;

        typedef struct _STARTUPINFOW {
            DWORD          cb;
            LPWSTR         lpReserved;
            LPWSTR         lpDesktop;
            LPWSTR         lpTitle;
            DWORD          dwX;
            DWORD          dwY;
            DWORD          dwXSize;
            DWORD          dwYSize;
            DWORD          dwXCountChars;
            DWORD          dwYCountChars;
            DWORD          dwFillAttribute;
            DWORD          dwFlags;
            unsigned short wShowWindow;
            unsigned short cbReserved2;
            LPBYTE         lpReserved2;
            HANDLE         hStdInput;
            HANDLE         hStdOutput;
            HANDLE         hStdError;
        } STARTUPINFOW;

        typedef struct _PROCESS_INFORMATION {
            HANDLE hProcess;
            HANDLE hThread;
            DWORD  dwProcessId;
            DWORD  dwThreadId;
        } PROCESS_INFORMATION;

        BOOL  CreateProcessW(LPCWSTR lpApplicationName, LPWSTR lpCommandLine,
                             void* lpProcessAttributes, void* lpThreadAttributes,
                             BOOL bInheritHandles, DWORD dwCreationFlags,
                             LPVOID lpEnvironment, LPCWSTR lpCurrentDirectory,
                             STARTUPINFOW* lpStartupInfo,
                             PROCESS_INFORMATION* lpProcessInformation);
        DWORD WaitForSingleObject(HANDLE hHandle, DWORD dwMilliseconds);
        BOOL  TerminateProcess(HANDLE hProcess, unsigned int uExitCode);
        BOOL  CloseHandle(HANDLE hObject);
        int   MultiByteToWideChar(unsigned int CodePage, DWORD dwFlags,
                                  const char* lpMultiByteStr, int cbMultiByte,
                                  wchar_t* lpWideCharStr, int cchWideChar);
    ]])

    local ok_k32, kernel32 = pcall(ffi.load, "kernel32")
    if not ok_k32 then return false end

    if not pcall(function() return kernel32.CreateProcessW end) then return false end
    if not pcall(function() return kernel32.MultiByteToWideChar end) then return false end

    local CP_UTF8           = 65001
    local CREATE_NO_WINDOW  = 0x08000000
    local WAIT_TIMEOUT_MS   = (_CURL_TIMEOUT_S + 5) * 1000

    local function utf8_to_wide(s)
        local n = kernel32.MultiByteToWideChar(CP_UTF8, 0, s, -1, nil, 0)
        if n <= 0 then return nil end
        local buf = ffi.new("wchar_t[?]", n)
        kernel32.MultiByteToWideChar(CP_UTF8, 0, s, -1, buf, n)
        return buf
    end

    return function(url)
        local tmp_dir = os.getenv("TEMP") or os.getenv("TMP") or "."
        local rnd = string.format("%d_%d", os.time(), math.random(1, 1000000))
        local tmp_body = fs.join(tmp_dir, "autoclaim_curl_" .. rnd .. ".body")
        local tmp_err  = fs.join(tmp_dir, "autoclaim_curl_" .. rnd .. ".err")
        local tmp_headers = fs.join(tmp_dir, "autoclaim_curl_" .. rnd .. ".headers")

        local cmdline = string.format(
            'curl.exe -sS -L --ssl-revoke-best-effort --max-time %d --retry 2 --retry-delay 1 ' ..
            '-A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' ..
            'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" ' ..
            '-H "Accept: application/json, text/plain, */*" ' ..
            '-H "Accept-Language: en-US,en;q=0.9" ' ..
            '--stderr "%s" -D "%s" -o "%s" "%s"',
            _CURL_TIMEOUT_S, tmp_err, tmp_headers, tmp_body, url
        )

        local wcmd = utf8_to_wide(cmdline)
        if not wcmd then return nil, "utf8_to_wide failed" end

        local si = ffi.new("STARTUPINFOW")
        si.cb = ffi.sizeof("STARTUPINFOW")
        local pi = ffi.new("PROCESS_INFORMATION")

        local res = kernel32.CreateProcessW(
            nil, wcmd, nil, nil, 0, CREATE_NO_WINDOW,
            nil, nil, si, pi
        )
        if res == 0 then
            os.remove(tmp_body)
            os.remove(tmp_err)
            os.remove(tmp_headers)
            return nil, "CreateProcessW failed (curl.exe not found?)"
        end

        local wait_result = kernel32.WaitForSingleObject(pi.hProcess, WAIT_TIMEOUT_MS)
        if wait_result ~= 0 then
            kernel32.TerminateProcess(pi.hProcess, 1)
            kernel32.WaitForSingleObject(pi.hProcess, 5000)
        end
        kernel32.CloseHandle(pi.hProcess)
        kernel32.CloseHandle(pi.hThread)

        if wait_result ~= 0 then
            os.remove(tmp_body)
            os.remove(tmp_err)
            os.remove(tmp_headers)
            return nil, "curl process timed out or failed", 0
        end

        local body = ""
        local f = io.open(tmp_body, "rb")
        if f then
            body = f:read("*a") or ""
            f:close()
        end

        local err_msg = nil
        local status = 0
        local headers = io.open(tmp_headers, "rb")
        if headers then
            local content = headers:read("*a") or ""
            headers:close()
            for code in content:gmatch("HTTP/%S+%s+(%d%d%d)") do
                status = tonumber(code) or 0
            end
        end
        if #body == 0 then
            local ef = io.open(tmp_err, "rb")
            if ef then
                err_msg = (ef:read("*a") or ""):gsub("%s+$", "")
                ef:close()
            end
            if not err_msg or err_msg == "" then
                err_msg = "empty body, no stderr"
            end
        end

        os.remove(tmp_body)
        os.remove(tmp_err)
        os.remove(tmp_headers)
        return body, err_msg, status
    end
end

local function _curl_ffi_get()
    if _curl_ffi_fn == nil then
        _curl_ffi_fn = _build_curl_ffi()
    end
    if _curl_ffi_fn == false then return nil end
    return _curl_ffi_fn
end

local function _curl_popen(url)
    if url:find('"') or url:find("'") or url:find("[%s]") then
        return nil, "unsafe characters in url"
    end
    local UA_WIN = '"Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' ..
                   'AppleWebKit/537.36 (KHTML, like Gecko) ' ..
                   'Chrome/120.0.0.0 Safari/537.36"'
    local UA_NIX = "'Mozilla/5.0 (X11; Linux x86_64) " ..
                   "AppleWebKit/537.36 (KHTML, like Gecko) " ..
                   "Chrome/120.0.0.0 Safari/537.36'"

    local cmd, err_path
    if _IS_WIN then
        local tmp_dir = os.getenv("TEMP") or os.getenv("TMP") or "."
        err_path = fs.join(tmp_dir, string.format("autoclaim_curl_popen_%d_%d.err",
                                 os.time(), math.random(1, 1000000)))
        cmd = 'curl.exe -sS -L --ssl-revoke-best-effort --max-time ' .. _CURL_TIMEOUT_S ..
              ' --retry 2 --retry-delay 1' ..
              ' -A ' .. UA_WIN ..
              ' -H "Accept: application/json, text/plain, */*"' ..
              ' -H "Accept-Language: en-US,en;q=0.9"' ..
        ' -w "\\n%{http_code}" "' .. url .. '" 2> "' .. err_path .. '"'
    else
        err_path = fs.join("/tmp", "autoclaim_curl_popen_" .. os.time() .. "_" ..
                   math.random(1, 1000000) .. ".err")
        cmd = "curl -sS -L --max-time " .. _CURL_TIMEOUT_S ..
              " --retry 2 --retry-delay 1" ..
              " -A " .. UA_NIX ..
              " -H 'Accept: application/json, text/plain, */*'" ..
              " -H 'Accept-Language: en-US,en;q=0.9'" ..
              " -w '\\n%{http_code}' '" .. url .. "' 2> '" .. err_path .. "'"
    end

    local f, popen_err = io.popen(cmd, "r")
    if not f then
        os.remove(err_path)
        return "", "io.popen failed: " .. tostring(popen_err)
    end
    local output = f:read("*a") or ""
    f:close()

    local body, status_text = output:match("^(.*)\n(%d%d%d)$")
    local status = tonumber(status_text) or 0

    local err_msg = nil
    if #body == 0 or status == 0 then
        local ef = io.open(err_path, "rb")
        if ef then
            err_msg = (ef:read("*a") or ""):gsub("%s+$", "")
            ef:close()
        end
        if not err_msg or err_msg == "" then
            err_msg = "empty body, no stderr"
        end
    end
    os.remove(err_path)
    return body, err_msg, status
end

---@ffi
---@param data table
---@return string
function fetch_url_via_curl_ipc(data)
    local url = extract_payload(data)
    if not _is_safe_http_url(url) then return "" end

    local body, err_msg, status
    if _IS_WIN then
        local curl = _curl_ffi_get()
        if curl then
            body, err_msg, status = curl(url)
        else
            err_msg, status = "Windows process API unavailable", 0
        end
    else
        body, err_msg, status = _curl_popen(url)
    end

    if not body or #body == 0 or not status then
        local reason = err_msg or "unknown"
        if #reason > 300 then reason = reason:sub(1, 300) .. "..." end
        local msg = "[AutoClaim] curl returned empty body for " ..
                    url:sub(1, 100) .. " | " .. reason
        if not url:find("gamerpower%.com", 1, false) then
            logger:warn(msg)
        end
        return cjson.encode({ ok = false, status = status or 0, body = "" })
    end
    if #body > _CURL_MAX_BYTES then
        logger:warn("[AutoClaim] curl body too large (" .. #body .. " bytes); dropping")
        return cjson.encode({ ok = false, status = status, body = "" })
    end
    return cjson.encode({ ok = status >= 200 and status < 300, status = status, body = body })
end

---@ffi
---@param data table
---@return integer
function log_plugin(data)
    local payload = extract_payload(data)
    if payload and payload ~= "" then
        logger:info("[AutoClaim] " .. tostring(payload))
    end
    return 1
end

local function _read_claim_locks()
    local raw = read_file(CLAIM_LOCK_FILE) or "{}"
    local ok, data = pcall(cjson.decode, raw)
    if ok and type(data) == "table" then return data end
    return {}
end

local function _prune_claim_locks(locks, now)
    for k, ts in pairs(locks) do
        if type(ts) ~= "number" or now - ts > CLAIM_LOCK_TTL then
            locks[k] = nil
        end
    end
    return locks
end

local function _write_claim_locks(locks)
    local chunks = {}
    for k, v in pairs(locks) do
        chunks[#chunks + 1] = '"' .. tostring(k) .. '":' .. tostring(v)
    end
    return write_file(CLAIM_LOCK_FILE, "{" .. table.concat(chunks, ",") .. "}")
end

---@ffi
---@param data table
---@return integer
function try_acquire_claim_lock_ipc(data)
    local payload = extract_payload(data)
    local appid = tostring(tonumber(payload) or "")
    if appid == "" then return 0 end

    local now = os.time()
    local locks = _prune_claim_locks(_read_claim_locks(), now)
    if locks[appid] then return 0 end
    locks[appid] = now
    if not _write_claim_locks(locks) then return 0 end
    return 1
end

---@ffi
---@param data table
---@return integer
function release_claim_lock_ipc(data)
    local payload = extract_payload(data)
    local appid = tostring(tonumber(payload) or "")
    if appid == "" then return 0 end

    local locks = _prune_claim_locks(_read_claim_locks(), os.time())
    locks[appid] = nil
    if not _write_claim_locks(locks) then return 0 end
    return 1
end

local function on_load()
    logger:info("[AutoClaim] Loaded, Millennium " .. millennium.version())
    millennium.ready()
end

local function on_unload() end

local function on_frontend_loaded() end

return {
    on_load            = on_load,
    on_unload          = on_unload,
    on_frontend_loaded = on_frontend_loaded,
}
