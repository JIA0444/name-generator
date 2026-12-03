 HEAD
# 名有灵犀 · AI 智能起名网站（V1.0）

智能化、个性化、多场景起名服务平台。基于 **Vue 3 + Vite + Element Plus + Pinia + Vue Router** 构建的响应式 Web 应用。

## 一、功能总览（V1.1）

| 模块 | 说明 |
| --- | --- |
| 首页 | 宣传区、快速起名、6 大场景入口、热门名字、特色介绍 |
| 宝宝起名 | 姓氏/性别/出生日期/字数/风格/寓意/指定用字/避免用字，一次生成 ≥20 个名字 |
| 公司起名 | 行业 + 关键词 + 公司后缀 |
| 店铺起名 | 店铺类型 + 经营特色 |
| 网名生成 | 文艺/个性/可爱/古风/简约/沙雕 |
| 宠物起名 | 猫/狗 + 性格特点 |
| 英文起名 | 性别 + 风格，含音译、词源、中文含义 |
| 名字结果 | 卡片布局、评分排序、风格筛选、换一批、复制、收藏、加入对比 |
| 名字详情 | 单字含义、整体寓意、读音分析、文化背景、相似名字推荐 |
| 收藏管理 | LocalStorage 持久化、去重、删除、清空、导出 CSV |
| 历史记录 | 起名条件回看、再次生成、删除、清空 |
| 名字对比 | 2-4 个名字表格对比（寓意/读音/字形/风格/评分） |

## 二、快速开始

```bash
npm install
npm run dev      # 开发运行 http://localhost:5173
npm run build    # 生产构建（输出 dist/）
npm run preview  # 预览构建产物
```

## 三、部署文档

1. 执行 `npm run build` 生成 `dist/`。
2. 将 `dist/` 上传至任意静态服务器（Nginx / OSS / Vercel 等）。
3. SPA 路由需配置 history 回退，Nginx 示例：

```nginx
server {
  listen 80;
  server_name your-domain.com;
  root /var/www/name-generator/dist;
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

## 四、两阶段架构说明

- **第一阶段（当前）**：纯前端架构。起名由本地起名引擎（`src/utils/nameEngine.js`）离线生成，字库自带拼音与释义，保证解析真实、页面稳定，无外部依赖。
- **第二阶段（预留）**：接入 Node.js + Express + MySQL 后端与大语言模型 API。
  - 切换方式：将 `src/api/name.js` 中 `USE_AI` 改为 `true`，并启动后端服务（Vite 已配置 `/api` 代理）。
  - **API 密钥只保存在服务端环境变量**，前端代码与仓库中不出现任何密钥。
  - AI 返回内容经 `validator.sanitizeNameItems` 格式校验后才进入页面；接口异常自动回退本地引擎，页面不会崩溃或空白。

## 五、测试报告（V1.0）

| 测试类别 | 测试内容 | 结果 |
| --- | --- | --- |
| 功能测试 | 各类型起名正常生成（宝宝 ≥20 个） | ✅ 通过 |
| 输入测试 | 姓氏为空/非法、用字非汉字 | ✅ 显示提示信息 |
| 过滤测试 | 指定用字必含、避免用字必排除 | ✅ 通过 |
| 数据测试 | 收藏保存/去重/删除/导出、刷新持久化 | ✅ 通过 |
| 交互测试 | 复制、收藏、对比、换一批 | ✅ 通过 |
| 异常测试 | AI 接口不可用 | ✅ 回退本地引擎，页面正常 |
| 构建测试 | `npm run build` 生产构建 | ✅ 通过（0 错误） |
| 响应式测试 | 移动端布局（断点 768/900px） | ✅ 自适配 |

- 所有主要按钮均有实际功能，无无响应按钮。
- 空数据场景均有友好空状态页。
- 五行八字、姓名评分等已标注为传统文化参考，不宣称科学预测能力。

## 六、目录结构

```
name-generator/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── api/name.js            # 起名 API 层（本地引擎 / AI 可切换）
    ├── assets/
    ├── components/
    │   ├── Navbar.vue         # 导航栏
    │   ├── NameCard.vue       # 名字卡片
    │   ├── ScenarioForm.vue   # 通用起名表单
    │   ├── Loading.vue        # 加载动画
    │   └── EmptyState.vue     # 空状态
    ├── router/index.js
    ├── stores/name.js         # Pinia：结果/收藏/历史/对比
    ├── styles/global.css      # 设计规范（色彩/圆角/阴影）
    ├── utils/
    │   ├── nameEngine.js      # 本地起名引擎与字库
    │   ├── storage.js         # LocalStorage 封装
    │   └── validator.js       # 输入与 AI 结果校验
    └── views/                 # 12 个页面
```

## 七、设计规范

页面背景 `#F7F8FC` · 主色 `#6558E8` · 辅助色 `#A99CFB` · 卡片 `#FFFFFF` · 主文字 `#25263A` · 次文字 `#9295A7` · 成功 `#35B88A`。现代简约 + 轻国风，卡片轻悬停动画，统一弹窗与提示。

## 八、后期扩展（V1.1 已全部实现）

1. ✅ 用户注册和登录（scrypt 密码散列 + HMAC 令牌）
2. ✅ 云端收藏同步（本地/云端按 id 去重合并，多端共享）
3. ✅ 五行八字辅助起名（按出生年天干取五行参考，标注传统文化参考）
4. ✅ 姓名笔画分析（常用字/姓氏笔画表 + 总格 + 书写节奏）
5. ✅ 名字谐音检测（不雅谐音库滑窗匹配，风险提示）
6. ✅ 名字生成分享（系统分享 / 降级复制分享文案）
7. ✅ 每日精选名字（按日期确定性推荐，每天更新）
8. ✅ 后台管理系统（管理员统计面板 `/admin`）
9. ✅ 起名数据统计（次数/类型分布/今日/用户数）
10. ✅ AI 个性化推荐（「猜你喜欢」基于收藏偏好）

后端新增：`backend/routes/`（auth/favorites/admin）、`backend/data/store.js`（JSON 持久化，生产可迁移 MySQL，见 `backend/schema.sql`）。
=======
# getname
0618d23db4b7d2266e843a80f106d42535da4eee
