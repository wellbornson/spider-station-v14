@echo off
setlocal EnableDelayedExpansion
title SPIDER STATION — Starting...

:: ─────────────────────────────────────────────────────────────────────────────
::  SPIDER STATION — Smart Launcher v4
::  1. Force Node.js PATH (universal compatibility)
::  2. Build check + auto-build if server.js/.next are missing
::  3. Firewall rule — allow node.exe on private networks (silent)
::  4. Kill stale node — clear any stuck port-3000 process
::  5. Start server — background, log to server.log
::  6. Health-check loop — netstat every 1s, max 10s
::  7. Popup on timeout  — tells user to check DEBUG-RUN.bat
::  8. Launch Chrome — only after port 3000 is confirmed LISTENING
:: ─────────────────────────────────────────────────────────────────────────────

set "PORT=3000"
set "URL=http://localhost:%PORT%"
set "DIR=%~dp0"
set "SERVER_JS=%DIR%server.js"
set "MAX_WAIT=10"

:: ════════════════════════════════════════════════════════════════════════════
::  TASK 2a — Force Node.js into PATH (covers all common install locations)
:: ════════════════════════════════════════════════════════════════════════════
SET "PATH=%PATH%;C:\Program Files\nodejs\;C:\Program Files (x86)\nodejs\;%APPDATA%\nvm\current\"

:: ════════════════════════════════════════════════════════════════════════════
::  TASK 4 — Build Restoration: auto-build if server.js or .next are missing
:: ════════════════════════════════════════════════════════════════════════════
if not exist "%SERVER_JS%" goto :MAYBE_BUILD
if not exist "%DIR%.next" goto :MAYBE_BUILD
goto :BUILD_OK

:MAYBE_BUILD
if not exist "%DIR%package.json" (
    echo.
    echo  ╔══════════════════════════════════════════════════════╗
    echo  ║  BUILD MISSING — server.js not found!               ║
    echo  ║  Please run Build-Delivery.bat first, then retry.   ║
    echo  ╚══════════════════════════════════════════════════════╝
    echo.
    pause
    exit /b 1
)
echo.
echo  [BUILD] server.js or .next folder missing.
echo  [BUILD] package.json found — attempting npm run build...
echo  [BUILD] This may take 1-3 minutes. Please wait.
echo.
cd /d "%DIR%"
call npm run build
if exist "%SERVER_JS%" (
    echo  [BUILD] Build succeeded.
    goto :BUILD_OK
)

:: ── Auto-Recovery: delete .next cache and retry build once ───────────────
echo  [RECOVER] First build failed — wiping .next cache and retrying...
if exist "%DIR%.next" rd /s /q "%DIR%.next" >nul 2>&1
if exist "%DIR%node_modules\.cache" rd /s /q "%DIR%node_modules\.cache" >nul 2>&1
timeout /t 2 /nobreak >nul 2>&1
call npm run build
if exist "%SERVER_JS%" (
    echo  [RECOVER] Retry build succeeded.
    goto :BUILD_OK
)

echo.
echo  [ERROR] Auto-build failed after retry. Run Fix-Build.bat or DEBUG-RUN.bat.
pause
exit /b 1

:BUILD_OK

:: ════════════════════════════════════════════════════════════════════════════
::  TASK 3 — Firewall: silently allow node.exe on private networks
:: ════════════════════════════════════════════════════════════════════════════
for /f "tokens=*" %%N in ('where node.exe 2^>nul') do set "NODE_EXE=%%N"
if defined NODE_EXE (
    netsh advfirewall firewall show rule name="Node.js Spider Station" >nul 2>&1
    if !ERRORLEVEL! NEQ 0 (
        netsh advfirewall firewall add rule ^
            name="Node.js Spider Station" ^
            dir=in action=allow ^
            program="!NODE_EXE!" ^
            profile=private ^
            enable=yes >nul 2>&1
    )
)

:: ════════════════════════════════════════════════════════════════════════════
::  TASK 1a — Kill stale node.exe holding port 3000
:: ════════════════════════════════════════════════════════════════════════════
taskkill /f /im node.exe >nul 2>&1
timeout /t 1 /nobreak >nul 2>&1

:: ════════════════════════════════════════════════════════════════════════════
::  TASK 1b — Start server silently in background
:: ════════════════════════════════════════════════════════════════════════════
cd /d "%DIR%"
start /b "" node "%SERVER_JS%" > "%DIR%server.log" 2>&1

:: ════════════════════════════════════════════════════════════════════════════
::  TASK 1c — Health-Check Loop via netstat (no curl dependency)
::           Checks every 1s if port 3000 is in LISTENING state.
::           Max wait: 10 seconds — then shows Windows popup and opens anyway.
:: ════════════════════════════════════════════════════════════════════════════
set /a TRIES=0
echo.
echo  Connecting to Spider Station Engine... Please wait.
echo.

:HEALTH_CHECK
set /a TRIES+=1

if %TRIES% GTR %MAX_WAIT% (
    :: Windows popup — more visible than a console message
    mshta vbscript:msgbox("Spider Station server did not start in 10 seconds." & chr(13) & chr(13) & "If the page does not load, close Chrome and run:" & chr(13) & "   DEBUG-RUN.bat" & chr(13) & chr(13) & "to see the exact error.",16,"CLICK Cafe OS — Warning")(window.close)
    goto :OPEN_BROWSER
)

:: netstat check — reliable on all Windows versions, no curl required
netstat -ano | findstr ":%PORT% " | findstr "LISTENING" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo  [OK] Spider Station is live! ^(%TRIES%s^)
    goto :OPEN_BROWSER
)

set /p "=  Attempt %TRIES%/%MAX_WAIT%..." <nul
echo.
timeout /t 1 /nobreak >nul 2>&1
goto :HEALTH_CHECK

:: ════════════════════════════════════════════════════════════════════════════
::  TASK 1d — Launch Chrome in App Mode
:: ════════════════════════════════════════════════════════════════════════════
:OPEN_BROWSER
echo.

set "CHROME="
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe"      set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "CHROME=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe"       set "CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe"

if defined CHROME (
    start "" "%CHROME%" ^
        --app="%URL%" ^
        --window-size=1280,720 ^
        --user-data-dir="%TEMP%\click_chrome_profile" ^
        --no-first-run ^
        --disable-extensions ^
        --disable-translate ^
        --disable-default-apps ^
        --disable-sync ^
        --hide-crash-restore-bubble ^
        --disable-background-timer-throttling ^
        --disable-renderer-backgrounding ^
        --disable-backgrounding-occluded-windows
    goto :EOF
)

:: Fallback: Microsoft Edge
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%EDGE%" (
    start "" "%EDGE%" ^
        --app="%URL%" ^
        --window-size=1280,720 ^
        --user-data-dir="%TEMP%\click_chrome_profile" ^
        --no-first-run ^
        --disable-extensions
    goto :EOF
)

:: Last resort
echo  [!] Chrome/Edge not found — opening in default browser.
start "" "%URL%"
