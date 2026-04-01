# Skills Hub Web UI

Skills Hub 的 Web 展示界面，用于展示和管理 OpenClaw 及其他 AI 助手的技能。

## 🌟 功能特性

- **技能展示**：展示所有可用的技能，包括名称、描述和源码链接
- **技能详情**：查看技能的详细信息、安装命令和 SKILL.md 内容
- **使用教程**：提供完整的 skill-installer 安装和使用教程
- **多 Agent 支持**：支持 5+ 个 Agent（OpenClaw、Claude Code、Codex、Cursor、OpenCode）
- **响应式设计**：完美适配桌面端和移动端
- **静态生成**：使用 Astro 构建静态站点，加载快速

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:4321` 查看效果。

### 构建生产版本

```bash
npm run build
```

构建后的文件在 `dist/` 目录。

### 预览生产版本

```bash
npm run preview
```

## 📂 项目结构

```
/
├── public/              # 静态资源
├── src/
│   ├── lib/            # 工具函数
│   │   └── skills.ts   # 技能数据获取
│   ├── pages/          # 页面
│   │   ├── index.astro           # 首页（技能列表）
│   │   ├── skill/[skill].astro   # 技能详情页
│   │   ├── tutorial.astro        # 使用教程页
│   │   └── 404.astro            # 404 页面
│   └── types.ts        # 类型定义
├── dist/               # 构建输出（自动生成）
└── package.json
```

## 📖 使用说明

### 技能列表

访问首页即可查看所有可用的技能，每个技能卡片显示：
- 技能名称
- 技能描述
- 源码链接（GitHub）
- 查看详情按钮

### 技能详情

点击"查看详情"按钮，进入技能详情页，包含：
- 技能完整描述
- 源码链接
- 安装步骤
- 各 Agent 的安装命令
- SKILL.md 内容

### 使用教程

访问 `/tutorial` 页面，查看完整的安装和使用教程，包括：
- skill-installer 工具安装
- 技能安装方法
- 支持的 URL 格式
- 常见问题解答

## 🔧 配置

### 数据源

技能数据从以下位置读取：
- **GitHub 仓库**：`https://github.com/fakeAccount-lab/skills-hub`
- **配置文件**：`.skills-hub/index.json`

如需修改数据源，编辑 `src/lib/skills.ts` 中的常量：

```typescript
const SKILLS_HUB_REPO = 'fakeAccount-lab/skills-hub';
const SKILLS_HUB_BRANCH = 'main';
const INDEX_JSON_PATH = '.skills-hub/index.json';
```

### 支持的 Agent

支持的 Agent 列表在 `src/types.ts` 中定义：

```typescript
export const SUPPORTED_AGENTS: Agent[] = [
  {
    name: 'openclaw',
    displayName: 'OpenClaw',
    installCommand: 'skill-installer install {skill-name} --agent openclaw'
  },
  // ... 更多 Agent
];
```

## 🚀 部署

### GitHub Pages

1. 在 `astro.config.mjs` 中配置：

```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://your-username.github.io/skills-hub-webui',
  base: '/skills-hub-webui',
});
```

2. 构建项目：

```bash
npm run build
```

3. 将 `dist/` 目录内容推送到 `gh-pages` 分支

### Vercel

1. 连接 GitHub 仓库到 Vercel
2. Vercel 会自动检测 Astro 项目
3. 使用默认配置即可

### Netlify

1. 连接 GitHub 仓库到 Netlify
2. 构建命令：`npm run build`
3. 发布目录：`dist`

## 🛠️ 技术栈

- **框架**：Astro 6.x
- **语言**：TypeScript
- **样式**：原生 CSS（带 CSS 变量）
- **构建**：Vite
- **部署**：静态站点（可部署到任意托管平台）

## 📝 开发计划

- [ ] 添加搜索功能
- [ ] 添加标签筛选
- [ ] 添加技能分类
- [ ] 添加技能评分
- [ ] 添加技能贡献者信息
- [ ] 管理员上传功能（未来）

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT

## 🔗 相关链接

- [skill-installer](https://github.com/fakeAccount-lab/skill-installer) - 技能安装工具
- [skills-hub](https://github.com/fakeAccount-lab/skills-hub) - 技能仓库
- [OpenClaw](https://github.com/openclaw/openclaw) - OpenClaw 项目
- [Astro](https://astro.build/) - Astro 框架

## 💬 常见问题

### Q: 如何添加新技能？

A: 在 `skills-hub` 仓库中添加技能，并更新 `.skills-hub/index.json` 文件。Web UI 会自动读取最新数据。

### Q: 技能不显示怎么办？

A: 检查 `.skills-hub/index.json` 文件格式是否正确，确保包含 `version` 和 `skills` 字段。

### Q: 如何修改样式？

A: 直接编辑各个 `.astro` 文件中的 `<style>` 标签内容，或创建全局样式文件。

### Q: 支持哪些浏览器？

A: 支持所有现代浏览器（Chrome、Firefox、Safari、Edge 的最新版本）。

---

Made with ❤️ using [Astro](https://astro.build/)
