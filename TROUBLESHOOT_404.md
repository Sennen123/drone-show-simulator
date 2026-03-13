# GitHub Pages 404 故障排除

## 问题
访问 https://sennen123.github.io/drone-show-simulator 出现 404 错误

## 可能原因和解决方案

### 原因 1: GitHub Pages 未正确启用

**检查步骤：**

1. 访问 https://github.com/Sennen123/drone-show-simulator/settings/pages

2. 确认设置如下：
   - ✅ Source: "Deploy from a branch" 已选择
   - ✅ Branch: "main" 已选择
   - ✅ Folder: "/ (root)" 已选择
   - ✅ 点击了 "Save"

3. 等待 2-3 分钟后刷新页面

### 原因 2: 首次部署需要时间

GitHub Pages 首次部署可能需要 **5-10 分钟**。

**检查部署状态：**
1. 访问 https://github.com/Sennen123/drone-show-simulator/actions
2. 查看是否有正在运行或已完成的 workflow
3. 等待所有 workflow 完成（显示绿色勾）

### 原因 3: 分支名称不匹配

**检查默认分支：**
1. 访问 https://github.com/Sennen123/drone-show-simulator
2. 查看页面上显示的分支名称（通常是 "main" 或 "master"）
3. 确保 Pages 设置中的分支与默认分支一致

### 原因 4: 仓库是私有的

**检查仓库可见性：**
- 私有仓库需要 GitHub Pro 才能使用 Pages
- 当前状态：公开 ✅

---

## 🔧 手动验证步骤

### 步骤 1: 确认文件已上传
访问 https://github.com/Sennen123/drone-show-simulator/tree/main
确认以下文件存在：
- index.html
- app.js
- styles.css

### 步骤 2: 检查 Pages 构建状态
1. 访问 https://github.com/Sennen123/drone-show-simulator/settings/pages
2. 查看是否有绿色勾和 "Your site is published at..." 消息

### 步骤 3: 尝试访问具体文件
- https://sennen123.github.io/drone-show-simulator/index.html
- https://sennen123.github.io/drone-show-simulator/README.md

---

## 🚀 快速修复方案

如果以上都确认无误但仍然 404，尝试：

### 方案 A: 重新保存 Pages 设置
1. 进入 Settings -> Pages
2. 将 Source 改为 "None" 并保存
3. 等待 1 分钟
4. 将 Source 改回 "Deploy from a branch" -> "main"
5. 保存并等待

### 方案 B: 添加空提交触发重新部署
```bash
git commit --allow-empty -m "Trigger rebuild"
git push origin main
```

### 方案 C: 检查是否有 CNAME 冲突
确保仓库根目录没有错误的 CNAME 文件。

---

## 📞 如果仍然无法解决

请提供以下信息：
1. Settings -> Pages 页面的截图
2. Actions 页面的状态截图
3. 访问 https://sennen123.github.io/drone-show-simulator 时的完整错误信息

或者尝试联系 GitHub 支持：https://support.github.com/
