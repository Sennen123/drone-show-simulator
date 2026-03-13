@echo off
chcp 65001 >nul
echo ==========================================
echo  星耀无人机表演模拟器 - GitHub 推送助手
echo ==========================================
echo.
echo 请按以下步骤操作：
echo.
echo 1. 确保你已登录 GitHub 网站
echo 2. 访问: https://github.com/settings/tokens
echo 3. 点击 "Generate new token" -^> "Generate new token (classic)"
echo 4. 勾选 "repo" 权限
echo 5. 生成令牌并复制
echo.
echo 然后在此窗口中输入：
echo.

set /p USERNAME="GitHub 用户名: "
set /p TOKEN="个人访问令牌: "

echo.
echo 正在推送代码...
git remote set-url origin https://%USERNAME%:%TOKEN%@github.com/Sennen123/drone-show-simulator.git
git push -u origin main

echo.
echo ==========================================
if %ERRORLEVEL% == 0 (
    echo 推送成功！
    echo.
    echo 下一步：启用 GitHub Pages
    echo 1. 访问: https://github.com/Sennen123/drone-show-simulator/settings/pages
    echo 2. Source 选择 "Deploy from a branch"
    echo 3. Branch 选择 "main" / "/ (root)"
    echo 4. 点击 Save
    echo.
    echo 等待 1-2 分钟后访问：
    echo https://sennen123.github.io/drone-show-simulator
) else (
    echo 推送失败，请检查用户名和令牌
)
echo ==========================================
pause
