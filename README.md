# 电子衣柜

一个轻量级的衣物管理和穿搭搭配 Web 应用，使用 Vue 3 + Vite + TailwindCSS 构建，数据存储在浏览器的 IndexedDB 中。

## 功能特性

### 🏠 首页导航
- 简洁的导航界面
- 三个主要功能入口：衣物管理、穿搭管理、购物清单

### 👕 衣物管理
- 添加衣物：支持名称、类别、颜色、季节、照片上传
- 网格卡片展示：直观的缩略图预览
- 完整的增删改查功能
- 支持图片本地存储

### 👗 穿搭管理
- 选择多件衣物进行搭配
- 保存穿搭方案
- 穿搭预览展示
- 穿搭列表管理

### 🛒 购物清单
- 添加心愿物品
- 分类管理
- 备注功能
- 统计信息展示

## 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **样式框架**: TailwindCSS
- **路由管理**: Vue Router
- **数据存储**: IndexedDB (使用 idb 库)
- **响应式设计**: 移动端优先

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 使用 Electron 运行（桌面版）
```bash
npm run dev:electron
```

### 打包 Windows 可执行文件（Desktop）
```bash
npm run build:electron
```

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 项目结构

```
src/
├── views/              # 页面组件
│   ├── Home.vue        # 首页
│   ├── ClothesManagement.vue  # 衣物管理
│   ├── OutfitManagement.vue   # 穿搭管理
│   └── ShoppingList.vue       # 购物清单
├── utils/
│   └── storage.js      # 数据存储工具
├── App.vue             # 根组件
├── main.js             # 入口文件
└── style.css           # 全局样式
```

## 数据存储

应用使用 IndexedDB 进行本地数据存储，包含三个数据表：
- `clothes`: 衣物信息
- `outfits`: 穿搭方案
- `shopping`: 购物清单

所有数据都存储在浏览器本地，无需后端服务器。

## 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 开发说明

### 添加新功能
1. 在 `src/utils/storage.js` 中定义新的数据表
2. 创建对应的页面组件
3. 在 `src/main.js` 中添加路由配置

### 样式定制
使用 TailwindCSS 进行样式开发，所有样式类都在组件中定义。

### 数据持久化
所有数据自动保存到 IndexedDB，刷新页面后数据不会丢失。

## 许可证

MIT License
