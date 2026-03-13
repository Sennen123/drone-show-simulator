# 部署步骤

## 问题
GitHub 仓库 `Sennen123/drone-show-simulator` 还不存在。

## 解决方案

### 方式一：在 GitHub 网站上手动创建（推荐）

1. 访问 https://github.com/new
2. 仓库名称填写: `drone-show-simulator`
3. 选择 **Public**（公开）
4. **不要**勾选 "Initialize this repository with a README"
5. 点击 "Create repository"
6. 然后回来运行: `git push -u origin main`

### 方式二：使用 GitHub CLI

如果已安装 GitHub CLI:
```bash
gh repo create drone-show-simulator --public --source=. --remote=origin --push
```

## 当前 Git 配置
- 远程仓库: https://github.com/Sennen123/drone-show-simulator.git
- 分支: main
- 本地提交: 4 commits，等待推送

## 推送后步骤
1. 推送代码到 GitHub
2. 在 GitHub 仓库设置中启用 Pages
3. 验证部署
