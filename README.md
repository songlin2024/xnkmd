# 孔明灯许愿与抽奖系统项目说明

## 1. 项目概述

本项目是一个基于前后端分离架构的孔明灯许愿与抽奖系统，旨在为用户提供一个在线许愿、放孔明灯并参与抽奖的互动平台。

**核心功能**：
- 用户许愿功能
- 孔明灯动画效果
- 愿望墙展示
- 抽奖功能
- 奖品展示
- 微信分享集成

**应用场景**：
- 节日活动（如元宵节、春节）
- 企业营销活动
- 线上互动游戏

## 2. 技术栈

### 前端技术
- **框架**：React 19.2.4
- **语言**：TypeScript
- **构建工具**：Vite 6.2.0
- **UI组件**：自定义组件 + lucide-react 图标库
- **状态管理**：React useState/useEffect
- **网络请求**：Fetch API
- **微信集成**：微信JS-SDK

### 后端技术
- **框架**：ThinkPHP
- **语言**：PHP
- **数据库**：MySQL（推测）
- **API设计**：RESTful API

## 3. 项目结构

### 前端结构
```
d:\wwwroot\xuyuan\lantern-wish/
├── components/           # 前端组件
│   ├── BackgroundSky.tsx  # 背景天空效果
│   ├── Lantern.tsx        # 孔明灯组件
│   ├── LanternWall.tsx    # 愿望墙组件
│   ├── LotteryGrid.tsx    # 抽奖网格组件
│   ├── LotteryWidget.tsx  # 抽奖小部件
│   ├── Marquee.tsx        # 跑马灯组件
│   ├── PrizeGallery.tsx   # 奖品展示组件
│   ├── ResultModal.tsx    # 结果弹窗组件
│   ├── RulesModal.tsx     # 规则弹窗组件
│   ├── WishForm.tsx       # 许愿表单组件
│   └── WishModal.tsx      # 许愿弹窗组件
├── services/             # 服务层
│   └── api.ts            # API请求封装
├── utils/                # 工具函数
│   └── wechat.ts         # 微信相关工具
├── src/                  # 源代码
│   ├── App.css           # 应用样式
│   ├── App.tsx           # 应用主组件
│   ├── index.css         # 全局样式
│   └── main.tsx          # 应用入口
├── dist/                 # 构建产物
├── public/               # 静态资源
├── types.ts              # TypeScript类型定义
├── constants.ts          # 常量定义
├── package.json          # 项目配置
├── tsconfig.json         # TypeScript配置
└── vite.config.ts        # Vite配置
```

### 后端结构
```
THINKPHP/
├── app/                  # 应用目录
│   ├── controller/       # 控制器
│   │   ├── admin/        # 后台控制器
│   │   └── api/          # API控制器
│   ├── model/            # 数据模型
│   └── view/             # 视图
├── config/               # 配置文件
├── public/               # 公共目录
├── route/                # 路由配置
└── vendor/               # 第三方依赖
```

## 4. 核心功能模块

### 4.1 许愿功能

**功能描述**：用户可以填写愿望内容、姓名和联系方式，提交后生成孔明灯并展示在愿望墙上。

**实现流程**：
1. 用户进入应用，点击"开启祈福之旅"按钮
2. 填写愿望表单（内容、姓名、电话、公司）
3. 提交愿望，生成孔明灯动画效果
4. 后端保存愿望数据
5. 愿望墙更新，显示新的愿望

**相关文件**：
- `components/WishForm.tsx` - 愿望表单组件
- `services/api.ts` - createWish API方法

### 4.2 孔明灯动画

**功能描述**：用户提交愿望后，会生成一个带有用户愿望内容的孔明灯动画，模拟放飞孔明灯的效果。

**实现细节**：
- 使用CSS动画实现孔明灯上升效果
- 添加发光效果增强视觉体验
- 动画持续时间约4.5秒

**相关文件**：
- `components/Lantern.tsx` - 孔明灯组件
- `App.tsx` - 动画状态管理

### 4.3 愿望墙

**功能描述**：展示所有用户提交的愿望，以孔明灯的形式呈现。

**实现细节**：
- 从后端API获取愿望列表
- 动态生成孔明灯组件
- 实现响应式布局

**相关文件**：
- `components/LanternWall.tsx` - 愿望墙组件
- `services/api.ts` - getWishes API方法

### 4.4 抽奖功能

**功能描述**：用户提交愿望后，可以参与抽奖活动，有机会获得奖品。

**实现流程**：
1. 用户提交愿望后，进入抽奖界面
2. 点击抽奖按钮，触发抽奖动画
3. 后端随机生成中奖结果
4. 前端展示抽奖结果

**相关文件**：
- `components/LotteryWidget.tsx` - 抽奖小部件
- `components/LotteryGrid.tsx` - 抽奖网格
- `services/api.ts` - draw API方法

### 4.5 微信集成

**功能描述**：集成微信JS-SDK，实现微信分享功能。

**实现细节**：
- 检测是否在微信环境
- 初始化微信JS-SDK
- 配置微信分享参数

**相关文件**：
- `utils/wechat.ts` - 微信相关工具函数
- `services/api.ts` - getJsConfig API方法

## 5. 数据流

### 5.1 前端状态管理

应用使用React的useState和useEffect钩子进行状态管理，主要状态包括：

- `appState` - 应用状态（LANDING, WRITING, RELEASING, POST_WISH, LOTTERY, RESULT）
- `myWish` - 用户愿望内容
- `myName` - 用户姓名
- `myPhone` - 用户电话
- `myWishId` - 用户愿望ID
- `wishes` - 愿望列表
- `loading` - 加载状态
- `isMusicPlaying` - 音乐播放状态
- `hasSubmittedWish` - 是否已提交愿望
- `hasDrawnLottery` - 是否已抽奖

### 5.2 API调用流程

1. **获取愿望列表**：
   - 前端调用 `wishApi.getWishes()`
   - 后端API: `GET /api/wishes`
   - 前端更新 `wishes` 状态

2. **创建愿望**：
   - 前端调用 `wishApi.createWish(data)`
   - 后端API: `POST /api/wishes`
   - 前端更新 `myWishId` 和 `wishes` 状态

3. **抽奖**：
   - 前端调用 `lotteryApi.draw({ lantern_id: wishId })`
   - 后端API: `POST /api/lottery/draw`
   - 前端展示中奖结果

4. **获取微信JS-SDK配置**：
   - 前端调用 `wechatApi.getJsConfig(url)`
   - 后端API: `POST /api/wechat/jsconfig`
   - 前端初始化微信JS-SDK

## 6. 核心组件说明

### 6.1 App.tsx

应用的主组件，负责管理应用状态、协调各个子组件、处理用户交互和API调用。

**主要功能**：
- 应用状态管理
- 初始化微信SDK
- 处理用户开始许愿流程
- 处理愿望提交
- 管理背景音乐

### 6.2 Lantern.tsx

孔明灯组件，负责渲染单个孔明灯的外观和动画效果。

**主要功能**：
- 孔明灯样式渲染
- 发光效果
- 尺寸控制

### 6.3 LanternWall.tsx

愿望墙组件，负责展示所有用户的愿望。

**主要功能**：
- 动态生成多个孔明灯
- 布局排列
- 响应式设计

### 6.4 LotteryWidget.tsx

抽奖小部件，负责处理抽奖流程和结果展示。

**主要功能**：
- 抽奖动画
- 结果展示
- 重置功能

### 6.5 WishForm.tsx

愿望表单组件，负责收集用户的愿望信息。

**主要功能**：
- 表单验证
- 数据收集
- 提交处理

## 7. 微信集成

### 7.1 微信JS-SDK初始化

1. 检测是否在微信环境
2. 调用后端API获取JS-SDK配置
3. 初始化微信JS-SDK
4. 配置微信分享参数

### 7.2 微信分享配置

- **分享标题**：科创通股份邀您来放孔明灯
- **分享描述**：灯起，愿至；新年，新启。
- **分享链接**：https://h5.kct.cn/
- **分享图片**：https://h5.kct.cn/logo.jpg

## 8. 部署说明

### 前端部署

1. **构建项目**：
   ```bash
   npm run build
   ```

2. **部署静态资源**：
   - 将 `dist/` 目录下的所有文件部署到Web服务器
   - 确保服务器配置支持SPA应用（前端路由）

3. **环境配置**：
   - 配置 `.env.local` 文件（如果需要）
   - 确保API_BASE_URL指向正确的后端服务

### 后端部署

1. **部署PHP应用**：
   - 将 `THINKPHP/` 目录部署到PHP服务器
   - 配置Web服务器指向 `THINKPHP/public/` 目录

2. **数据库配置**：
   - 配置 `THINKPHP/config/database.php` 文件
   - 导入数据库结构（如果需要）

3. **API配置**：
   - 确保CORS配置正确，允许前端域名访问
   - 配置微信JS-SDK相关参数

## 9. 开发指南

### 9.1 前端开发

1. **安装依赖**：
   ```bash
   npm install
   ```

2. **启动开发服务器**：
   ```bash
   npm run dev
   ```

3. **代码规范**：
   - 使用TypeScript进行类型检查
   - 遵循React Hooks最佳实践
   - 组件化开发

### 9.2 后端开发

1. **安装依赖**：
   ```bash
   composer install
   ```

2. **配置环境**：
   - 复制 `.example.env` 为 `.env` 并配置
   - 配置数据库连接

3. **API开发**：
   - 遵循RESTful API设计规范
   - 统一错误处理
   - 数据验证

## 10. 注意事项

1. **环境变量**：
   - 项目使用 `.env.local` 文件存储环境变量
   - 遵循用户规则，忽略 `.env` 文件

2. **微信集成**：
   - 微信JS-SDK需要在微信环境中测试
   - 分享功能需要正确配置微信公众号

3. **跨域问题**：
   - 后端已配置CORS头，允许前端访问
   - 前端使用绝对URL进行API调用

4. **性能优化**：
   - 孔明灯动画可能在低端设备上性能较差
   - 建议在移动端进行充分测试

5. **安全考虑**：
   - 用户提交的愿望内容需要进行过滤
   - 抽奖逻辑需要后端验证，防止作弊

## 11. 项目亮点

1. **视觉效果**：
   - 精美的孔明灯动画效果
   - 背景天空和星星效果
   - 响应式设计，适配不同设备

2. **用户体验**：
   - 流畅的动画过渡
   - 直观的操作流程
   - 背景音乐增强氛围

3. **技术实现**：
   - 前后端分离架构
   - TypeScript类型安全
   - 微信JS-SDK集成
   - 组件化开发

4. **功能完整性**：
   - 完整的许愿流程
   - 抽奖功能
   - 愿望墙展示
   - 微信分享

## 12. 未来扩展建议

1. **功能扩展**：
   - 添加用户登录系统
   - 实现愿望点赞/评论功能
   - 增加更多互动游戏

2. **性能优化**：
   - 使用React.memo优化组件渲染
   - 实现虚拟滚动，优化愿望墙性能
   - 图片懒加载

3. **安全加固**：
   - 增加API请求频率限制
   - 实现更严格的用户验证
   - 数据加密传输

4. **可维护性**：
   - 引入状态管理库（如Redux）
   - 实现代码分割
   - 增加单元测试

5. **多端适配**：
   - 开发小程序版本
   - 适配桌面端浏览器
   - 响应式设计优化

---

**项目状态**：已部署并运行
**最后更新**：2026-02-04
**部署地址**：https://h5.kct.cn/#   x n k m d  
 