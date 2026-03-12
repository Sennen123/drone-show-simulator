# GitHub 部署指南

## 方式一：使用 GitHub CLI (推荐)

### 1. 安装 GitHub CLI
```bash
# Windows (使用 winget)
winget install --id GitHub.cli

# macOS
brew install gh

# Linux
curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
sudo apt update
sudo apt install gh
```

### 2. 登录 GitHub
```bash
gh auth login
```

### 3. 创建仓库并推送
```bash
cd drone-show-simulator

# 创建仓库（公开）
gh repo create drone-show-simulator --public --source=. --remote=origin --push

# 或者创建私有仓库
gh repo create drone-show-simulator --private --source=. --remote=origin --push
```

## 方式二：手动创建仓库

### 1. 在 GitHub 上创建仓库
1. 访问 https://github.com/new
2. 仓库名称: `drone-show-simulator`
3. 选择 Public 或 Private
4. 不要勾选 "Initialize this repository with a README"
5. 点击 "Create repository"

### 2. 推送代码
```bash
cd drone-show-simulator

# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/drone-show-simulator.git

# 推送代码
git branch -M main
git push -u origin main
```

## 启用 GitHub Pages

### 1. 进入仓库设置
1. 打开你的 GitHub 仓库页面
2. 点击 "Settings" 标签
3. 左侧菜单选择 "Pages"

### 2. 配置 Pages
1. Source 选择 "Deploy from a branch"
2. Branch 选择 "main"
3. Folder 选择 "/ (root)"
4. 点击 "Save"

### 3. 等待部署
- 大约 1-2 分钟后，页面会显示访问链接
- 格式: `https://YOUR_USERNAME.github.io/drone-show-simulator`

## 自定义域名（可选）

1. 在仓库根目录创建 `CNAME` 文件
2. 文件内容为你的域名，如:
   ```
   show.starlight-drone.com
   ```
3. 在你的域名 DNS 设置中添加 CNAME 记录指向 `YOUR_USERNAME.github.io`
4. 在 GitHub Pages 设置中启用 "Enforce HTTPS"

## 验证部署

访问你的 GitHub Pages 链接，应该能看到：
- 启动画面带有动画效果
- 点击"开始体验"进入主界面
- 可以配置无人机架次和图案
- 3D 预览正常工作

## 更新代码

每次修改后，推送更新：
```bash
git add -A
git commit -m "更新说明"
git push origin main
```

GitHub Pages 会自动重新部署（约 1-2 分钟）。

## 故障排除

### 页面显示 404
- 确认仓库是 Public（私有仓库需要 GitHub Pro 才能使用 Pages）
- 检查是否正确配置了 Pages 源分支
- 等待 2-3 分钟后刷新

### 3D 预览不工作
- 检查浏览器是否支持 WebGL: https://get.webgl.org/
- 尝试使用 Chrome 或 Firefox

### 样式错乱
- 清除浏览器缓存
- 检查控制台是否有 404 错误

## 下一步优化建议

1. **添加 Google Analytics** 追踪用户行为
2. **接入后端 API** 真正接收预约信息
3. **添加分享功能** 让用户分享设计
4. **优化移动端体验** 添加触摸手势支持
5. **添加更多预设图案** 定期更新图案库
