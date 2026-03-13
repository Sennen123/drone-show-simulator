# GitHub Pages 启用指南

## ✅ 代码推送成功！

仓库地址: https://github.com/Sennen123/drone-show-simulator

## 🚀 启用 GitHub Pages 步骤

### 方式一：网页操作（推荐）

1. **访问仓库设置页面**
   - 打开: https://github.com/Sennen123/drone-show-simulator/settings/pages

2. **配置 Pages**
   - **Source**: 选择 "Deploy from a branch"
   - **Branch**: 选择 "main"
   - **Folder**: 选择 "/ (root)"
   - 点击 **"Save"**

3. **等待部署**
   - 大约 1-2 分钟后，页面会显示访问链接
   - 链接格式: `https://sennen123.github.io/drone-show-simulator`

### 方式二：使用 GitHub CLI

如果已安装 GitHub CLI:
```bash
gh api repos/Sennen123/drone-show-simulator/pages \
  --method POST \
  --input - <<< '{"source":{"branch":"main","path":"/"}}'
```

## 📋 验证部署

启用后，访问以下链接验证：
- **网站**: https://sennen123.github.io/drone-show-simulator
- **仓库**: https://github.com/Sennen123/drone-show-simulator

## 🎉 部署完成后

你应该能看到：
1. 启动画面带有飞行动画效果
2. 点击"开始体验"进入主界面
3. 可以配置无人机架次和图案
4. 3D 预览正常工作

## 📝 更新代码

以后修改代码后，推送更新：
```bash
git add -A
git commit -m "更新说明"
git push origin main
```

GitHub Pages 会自动重新部署（约 1-2 分钟）。

## 🔧 故障排除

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
