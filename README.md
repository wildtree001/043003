
# 电子衣柜

一个轻量级的衣物管理和穿搭搭配 Web 应用，支持桌面端（Electron）和移动端浏览器，使用 Vue 3 + Vite + TailwindCSS 构建，数据本地存储于 IndexedDB。


## 功能特性

### 🏠 首页导航
- 简洁美观的导航界面，移动端优先设计
- 三大功能入口：衣物管理、穿搭管理、购物清单
- 支持数据一键导入导出（JSON 文件）

### 👕 衣物管理
- 添加衣物：支持名称、类别、颜色、季节（多选）、数量、照片上传
- 网格/列表两种视图切换，缩略图预览
- 类别、季节筛选
- 完整的增删改查功能
- 图片本地 base64 存储

### 👗 穿搭管理
- 选择多件衣物组合穿搭，命名并保存方案
- 穿搭方案缩略图预览
- 穿搭列表管理、删除

### 🛒 购物清单
- 添加心愿物品，支持类别、备注
- 分类管理，类别统计
- 备注功能
- 统计信息展示（总数、类别分布）

### 💾 数据导入导出
- 支持一键导出全部数据为 JSON 文件
- 支持导入 JSON 文件恢复数据（覆盖现有数据）

### 🖥️ 桌面端（Electron）
- 一键打包为 Windows 桌面应用
- 桌面端与 Web 端功能一致


## 技术栈

- **前端框架**：Vue 3 (Composition API)
- **构建工具**：Vite
- **样式框架**：TailwindCSS
- **路由管理**：Vue Router
- **数据存储**：IndexedDB（idb 库）
- **桌面端**：Electron + electron-builder
- **移动端适配**：TailwindCSS 响应式


## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 启动开发服务器（Web）
```bash
npm run dev
```

### 3. 启动 Electron 桌面端（开发模式）
```bash
npm run dev:electron
```

### 4. 构建生产版本（Web）
```bash
npm run build
```

### 5. 打包 Windows 桌面应用
```bash
npm run build:electron
```

### 6. 预览生产版本
```bash
npm run preview
```


## 项目结构

```
├── src/
│   ├── views/              # 页面组件
│   │   ├── Home.vue        # 首页
│   │   ├── ClothesManagement.vue  # 衣物管理
│   │   ├── OutfitManagement.vue   # 穿搭管理
│   │   └── ShoppingList.vue       # 购物清单
│   ├── utils/
│   │   └── storage.js      # IndexedDB 数据存储与导入导出
│   ├── App.vue             # 根组件
│   ├── main.js             # 入口文件，配置路由
│   └── style.css           # 全局样式
├── public/
│   └── icons/              # 应用图标
├── electron/               # Electron 主进程代码
│   ├── main.js             # Electron 主进程入口
│   └── preload.js          # 预加载脚本
├── package.json            # 项目依赖与脚本
├── vite.config.js          # Vite 配置
├── tailwind.config.js      # TailwindCSS 配置
├── capacitor.config.ts     # Capacitor 配置（移动端）
```
## 预览图
<img width="436" height="591" alt="image" src="https://github.com/user-attachments/assets/287e766f-875f-40ae-8fba-4034d4a53083" />
<img width="436" height="591" alt="image" src="https://github.com/user-attachments/assets/9e2fd458-2f9a-4245-a002-c9c7efaa0e94" />
<img width="436" height="591" alt="image" src="https://github.com/user-attachments/assets/d12fe9f6-72b3-4bd2-aa94-a74ddbb7cb69" />
<img width="436" height="591" alt="image" src="https://github.com/user-attachments/assets/983b9003-289b-4a59-a22d-9d7263e2a4f8" />


## 数据存储与导入导出

应用使用 IndexedDB 进行本地数据存储，包含三个数据表：
- `clothes`：衣物信息（名称、类别、颜色、季节、数量、照片、创建时间）
- `outfits`：穿搭方案（名称、包含的衣物ID、创建时间）
- `shopping`：购物清单（名称、类别、备注、创建时间）

所有数据均存储在本地，无需后端服务器。

### 数据导出
首页左上角点击“导出”按钮，可下载全部数据为 JSON 文件。

### 数据导入
首页左上角点击“导入”按钮，选择 JSON 文件即可恢复数据（会覆盖现有数据）。


## 浏览器与平台支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Windows 桌面端（Electron）


## 开发说明

### 添加新功能
1. 在 `src/utils/storage.js` 中定义新的数据表和 CRUD 方法
2. 创建对应的页面组件（`src/views/`）
3. 在 `src/main.js` 中添加路由配置

### 样式定制
使用 TailwindCSS 进行样式开发，所有样式类都在组件中定义。

### 数据持久化
所有数据自动保存到 IndexedDB，刷新页面或重启应用后数据不会丢失。

### Electron 桌面端
桌面端入口为 `electron/main.js`，打包配置见 `package.json` 的 `build` 字段。


## 依赖与脚本

主要依赖：
- vue、vue-router、idb、@capacitor/core、electron、electron-builder、tailwindcss、vite 等

常用脚本命令：
- `npm run dev`：本地开发（Web）
- `npm run dev:electron`：本地开发（桌面端）
- `npm run build`：构建生产版（Web）
- `npm run build:electron`：打包桌面端
- `npm run preview`：本地预览生产版

## 许可证

MIT License
