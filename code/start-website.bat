@echo off
title PERFECT EDULINK PVT. LTD. - Local Website Server
set "PATH=C:\Program Files\nodejs;%PATH%"
set "NEXT_TEST_WASM_DIR=%~dp0node_modules\@next\swc-wasm-nodejs"
cd /d "%~dp0"
echo Starting PERFECT EDULINK PVT. LTD. website on http://localhost:3000 ...
echo Keep this window open while viewing the website. Press Ctrl+C to stop.
start "" "http://localhost:3000"
call npx.cmd next start -p 3000
pause
