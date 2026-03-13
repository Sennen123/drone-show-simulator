@echo off
chcp 65001 >nul
echo ==========================================
echo  推送到 GitHub - 重试脚本
echo ==========================================
echo.
echo 如果遇到网络问题，这个脚本会重试推送
echo.

set RETRY_COUNT=0
set MAX_RETRY=5

:RETRY
echo [尝试 %RETRY_COUNT%/%MAX_RETRY%] 正在推送...
git push origin main

if %ERRORLEVEL% == 0 (
    echo.
    echo ==========================================
    echo 推送成功！
    echo ==========================================
    goto END
) else (
    set /a RETRY_COUNT+=1
    if %RETRY_COUNT% lss %MAX_RETRY% (
        echo.
        echo 推送失败，5秒后重试...
        timeout /t 5 /nobreak >nul
        goto RETRY
    ) else (
        echo.
        echo ==========================================
        echo 已达到最大重试次数
        echo.
        echo 可能的解决方案：
        echo 1. 检查网络连接
        echo 2. 尝试使用 VPN
        echo 3. 稍后再试
        echo 4. 手动在 GitHub Desktop 中点击 "Push origin"
        echo ==========================================
    )
)

:END
pause
