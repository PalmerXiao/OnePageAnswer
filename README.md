# 答案之书 (OnePageAnswer)

> 一款无需下载安装的网页版答案之书，为面临选择困难的年轻都市人群提供即时、私密、无评判的心理支持。

[![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF?style=flat&logo=vite)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-18.2+-61DAFB?style=flat&logo=react)](https://react.dev)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.0+-0055FF?style=flat)](https://www.framer.com/motion/)

## 📖 项目概述

答案之书是一款基于 Web 的决策辅助工具，完整收录了原版《答案之书》的 318 个经典答案。当你面临选择困难或生活迷茫时，只需心中默念问题，点击翻页，即可获得一个神秘而富有启示的答案。

### 核心特性

- 🌙 **深色模式** - 专为深夜使用场景设计，护眼舒适
- 📱 **移动优先** - 完美适配手机端使用，随时随地获取答案
- 🔒 **隐私保护** - 所有数据存储在本地浏览器，无需注册登录
- ✨ **沉浸式体验** - 3D 翻书动画，还原实体书仪式感
- ⭐ **收藏功能** - 保存有意义的答案，随时回顾

## 🛠 技术栈

| 技术 | 说明 |
|------|------|
| [Vite](https://vitejs.dev) | 快速现代化的前端构建工具 |
| [React 18](https://react.dev) | 用于构建用户界面的 JavaScript 库 |
| [Framer Motion](https://www.framer.com/motion/) | 流畅的动画解决方案 |
| CSS Variables | 主题切换与响应式设计 |

## 📋 环境要求

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **浏览器**: Chrome, Safari, Firefox, Edge 最新版本

## 🚀 安装步骤

### 1. 克隆项目

```bash
git clone https://github.com/your-repo/one-page-answer.git
cd one-page-answer
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 查看效果。

### 4. 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

## 📖 使用指南

### 基本使用

1. **打开应用** - 访问网页端
2. **选择场景** - 可选：职业发展、感情关系、生活选择、随机
3. **默念问题** - 心中思考你的问题
4. **翻页获取答案** - 点击书本或滑动屏幕

### 交互操作

| 操作 | 说明 |
|------|------|
| 点击书本 | 触发翻页动画，显示答案 |
| 左右滑动 | 滑动翻页（移动端） |
| 收藏答案 | 点击收藏按钮保存当前答案 |
| 切换主题 | 点击顶部太阳/月亮图标切换亮色/深色模式 |
| 查看收藏 | 点击星标图标查看已收藏的答案 |

## 📂 项目结构

```
one-page-answer/
├── public/
│   └── favicon.svg          # 网站图标
├── src/
│   ├── data/
│   │   └── answers.js       # 答案数据库
│   ├── hooks/
│   │   └── useLocalStorage.js # 本地存储 Hook
│   ├── App.jsx              # 主应用组件
│   ├── index.css            # 全局样式
│   └── main.jsx             # 入口文件
├── index.html               # HTML 模板
├── vite.config.js           # Vite 配置
├── package.json             # 项目配置
└── README.md                # 项目文档
```

## ⚙️ 配置说明

### 答案库

答案数据存储在 `src/data/answers.js` 文件中，包含 318 个经典答案：

- `career` - 职业发展类答案 (1-80)
- `relationship` - 感情关系类答案 (81-160)
- `life` - 生活选择类答案 (161-240)
- `random` - 随机模式 (全部 318 个答案)

### 主题配置

深色模式为默认主题，通过 `data-theme` 属性控制：

```css
:root {
  --bg-primary: #faf8f5;    /* 亮色背景 */
  --text-primary: #2d2a26;  /* 亮色文字 */
}

[data-theme="dark"] {
  --bg-primary: #1a1a2e;   /* 深色背景 */
  --text-primary: #e8e6e3;  /* 深色文字 */
}
```

## ❓ 常见问题

### Q: 答案是否准确？

A: 答案之书是一种心理暗示工具，旨在帮助你理清思路。答案的"准确性"更多来自于你的内心解读，而非客观事实。

### Q: 数据存储在哪里？

A: 所有数据（收藏的答案、主题偏好）都存储在你的浏览器本地存储中，不会上传到任何服务器。

### Q: 可以离线使用吗？

A: 目前需要网络连接才能首次加载。后续可以考虑使用 Service Worker 实现完整的离线支持。

### Q: 如何清除已保存的数据？

A: 可以通过浏览器设置清除本地存储数据，或使用应用的清除功能（如果已实现）。

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 开发流程

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/your-feature`)
3. 提交更改 (`git commit -m 'Add some feature'`)
4. 推送分支 (`git push origin feature/your-feature`)
5. 创建 Pull Request

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

---

<div align="center">

Made with ❤️ for anyone who needs guidance

</div>
