# 🚁 星耀无人机表演模拟器

> Starlight Drone Show Simulator - 专业的无人机编队表演预览与定制平台

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ 项目简介

这是一个基于 Web 的无人机编队表演模拟器，让用户可以：
- 🎨 设计自定义的无人机编队图案
- 🎬 实时预览 3D 表演效果
- 💡 配置丰富的灯光效果
- 📱 一键预约专业表演服务

## 🎯 核心功能

### 1. 表演配置
- **架次选择**: 100-20000 架无人机（常规 300-2000 架）
- **多幕设计**: 最多 10 幕连续表演画面
- **实时预览**: WebGL 3D 渲染引擎

### 2. 图案设计
- **文字图案**: 支持中英文输入（LOVE、2026、福、喜、龙等）
- **预设图形**: 爱心、星星、圆环、螺旋、网格、波浪
- **节日主题**: 烟花、灯笼、月亮、圣诞树
- **自定义绘制**: 画布手绘图案
- **图片导入**: 支持线稿图导入生成点阵

### 3. 灯光效果
- **色轮调色**: 双色调配置
- **闪烁模式**: 
  - 常亮
  - 呼吸灯
  - 闪烁
  - 渐变
  - 彩虹
  - 波浪
- **变换速度**: 1-10 级可调

### 4. 3D 预览
- **多视角切换**: 全景 / 跟随 / 地面 / 无人机视角
- **流畅动画**: 幕间自动过渡
- **播放控制**: 播放 / 暂停 / 停止
- **速度调节**: 0.25x - 2x

### 5. 客户转化
- **预约表单**: 收集潜在客户信息
- **表演咨询**: 一键联系专业团队

## 🚀 快速开始

### 在线体验
直接访问: [https://yourusername.github.io/drone-show-simulator](https://yourusername.github.io/drone-show-simulator)

### 本地运行
```bash
# 克隆仓库
git clone https://github.com/yourusername/drone-show-simulator.git

# 进入目录
cd drone-show-simulator

# 启动本地服务器
# Python 3
python -m http.server 8000

# Node.js
npx serve

# 访问 http://localhost:8000
```

## 🛠️ 技术栈

- **Three.js** - 3D 渲染引擎
- **Tone.js** - 音频合成
- **原生 JavaScript** - 无框架依赖
- **CSS3** - 现代化样式

## 📁 文件结构

```
drone-show-simulator/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── app.js          # 核心逻辑
├── README.md       # 项目说明
└── LICENSE         # 许可证
```

## 🎮 使用指南

### 设计表演
1. 选择无人机架次（建议 300-2000 架）
2. 选择要编辑的幕次（共 10 幕）
3. 选择预设图案或自定义绘制
4. 配置灯光颜色和效果
5. 点击"应用图案"

### 预览表演
1. 切换到"预览表演"标签
2. 选择喜欢的视角
3. 点击播放按钮
4. 欣赏完整的 3D 表演效果

### 预约服务
1. 点击右上角"预约表演"按钮
2. 填写活动信息和联系方式
3. 提交后等待专业团队联系

## 🎨 图案设计技巧

### 文字图案
- 支持中文和英文
- 建议使用粗体字体
- 字数控制在 4 个以内效果最佳

### 自定义绘制
- 使用画笔工具绘制轮廓
- 使用填充工具大面积上色
- 导入线稿图可快速生成复杂图案

### 灯光搭配
- 对比色搭配更醒目（如蓝+橙）
- 呼吸模式适合浪漫场景
- 彩虹模式适合欢快氛围

## 🔧 浏览器兼容性

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

**注意**: 需要 WebGL 支持

## 📞 联系我们

如果您对无人机表演服务感兴趣，欢迎通过以下方式联系：

- 📧 邮箱: contact@starlight-drone.com
- 📱 电话: 400-XXX-XXXX
- 🌐 官网: www.starlight-drone.com

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- Three.js 团队提供的优秀 3D 引擎
- Tone.js 团队提供的音频合成库

---

<p align="center">
  Made with ❤️ by 星耀无人机团队
</p>
