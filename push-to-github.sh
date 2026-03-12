#!/bin/bash

# GitHub 部署脚本
# 使用方法: ./push-to-github.sh YOUR_GITHUB_USERNAME

USERNAME=$1

if [ -z "$USERNAME" ]; then
    echo "❌ 错误: 请提供 GitHub 用户名"
    echo "用法: ./push-to-github.sh your-username"
    exit 1
fi

echo "🚀 开始部署到 GitHub..."
echo "GitHub 用户名: $USERNAME"

# 检查 git 是否安装
if ! command -v git &> /dev/null; then
    echo "❌ 错误: 未安装 Git"
    echo "请先安装 Git: https://git-scm.com/downloads"
    exit 1
fi

# 检查是否在正确的目录
if [ ! -f "index.html" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 添加远程仓库
echo "📡 配置远程仓库..."
git remote remove origin 2>/dev/null
git remote add origin "https://github.com/$USERNAME/drone-show-simulator.git"

# 检查远程仓库是否存在
echo "🔍 检查远程仓库..."
if ! git ls-remote origin &> /dev/null; then
    echo "⚠️  远程仓库不存在，请先创建:"
    echo "   1. 访问 https://github.com/new"
    echo "   2. 仓库名: drone-show-simulator"
    echo "   3. 不要初始化 README"
    echo "   4. 点击 Create repository"
    exit 1
fi

# 推送代码
echo "📤 推送代码到 GitHub..."
git branch -M main

if git push -u origin main; then
    echo ""
    echo "✅ 推送成功!"
    echo ""
    echo "🌐 访问你的仓库:"
    echo "   https://github.com/$USERNAME/drone-show-simulator"
    echo ""
    echo "📖 启用 GitHub Pages:"
    echo "   1. 打开仓库 Settings"
    echo "   2. 左侧选择 Pages"
    echo "   3. Source 选择 'Deploy from a branch'"
    echo "   4. Branch 选择 'main', folder 选择 '/ (root)'"
    echo "   5. 点击 Save"
    echo ""
    echo "⏳ 等待 1-2 分钟后访问:"
    echo "   https://$USERNAME.github.io/drone-show-simulator"
else
    echo ""
    echo "❌ 推送失败"
    echo "可能的原因:"
    echo "   1. 未登录 GitHub"
    echo "   2. 没有仓库写入权限"
    echo "   3. 网络连接问题"
    echo ""
    echo "尝试使用 SSH:"
    echo "   git remote set-url origin git@github.com:$USERNAME/drone-show-simulator.git"
fi
