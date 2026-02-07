# 云南旅游网站

一个基于 Vue 3 + Vite + Element Plus 开发的云南旅游信息展示网站。

## 功能特性

- 🏔️ 景点展示与详情
- 🍜 美食推荐
- 🏨 住宿介绍  
- 🎭 民俗文化
- 👤 用户登录
- 📱 响应式设计

## 项目截图

### 前台页面
- ![首页](image/首页.png)
- ![景点列表](image/景点详情.png)
- ![景点详情](image/景点详情.png)
- ![美食页面](image/美食详情.png)
- ![住宿页面](image/住宿详情.png)
- ![民俗文化](image/民俗文化详情.png)
- ![登录页面](image/登录.png)

### 后台管理
- ![后台系统](image/后台系统.png)

## 开发环境

- Node.js >= 16
- npm 或 yarn

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

开发服务器将在 http://localhost:5173 启动

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产版本

```bash
npm run preview
```

## 项目结构

```
src/
├── assets/          # 静态资源
├── components/      # 公共组件
├── router/          # 路由配置
├── views/           # 页面组件
│   ├── HomePage.vue     # 首页
│   ├── SpotsPage.vue    # 景点页
│   ├── SpotDetail.vue   # 景点详情
│   ├── FoodPage.vue     # 美食页
│   ├── HotelPage.vue    # 住宿页
│   ├── CulturePage.vue  # 文化页
│   └── LoginPage.vue    # 登录页
├── App.vue          # 根组件
└── main.js          # 入口文件
```

## 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **UI组件库**: Element Plus
- **路由**: Vue Router 4
- **样式**: CSS3

## 部署

1. 执行 `npm run build` 生成 dist 目录
2. 将 dist 目录内容部署到 Web 服务器

## 许可证

MIT License