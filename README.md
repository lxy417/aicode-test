# AI Code Editor - React Code Generator

一个强大的AI代码生成和实时预览工具，支持通过AI对话生成React代码，并实时预览效果。

## 功能特性

- 💬 **AI对话界面**：左侧聊天面板，与AI助手对话生成代码
- 📝 **代码编辑器**：中间Monaco编辑器，显示和编辑生成的代码
- 👁️ **实时预览**：右侧iframe预览，实时查看代码效果
- 🔄 **代码应用**：一键将生成的代码应用到目标项目
- 🎨 **现代化UI**：深色主题，专业代码编辑器体验

## 项目结构

```
code-editor/
├── src/
│   ├── components/
│   │   ├── ChatPanel.tsx      # AI对话面板
│   │   ├── CodeEditor.tsx      # 代码编辑器
│   │   └── PreviewPanel.tsx    # 预览面板
│   ├── types/
│   │   └── index.ts            # 类型定义
│   ├── App.tsx                 # 主应用组件
│   ├── App.css                 # 应用样式
│   ├── main.tsx                # 入口文件
│   └── index.css               # 全局样式
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:3001` 启动

### 3. 启动目标项目（TodoList）

在另一个终端中，启动你的TodoList项目：

```bash
cd ../code
npm run dev
```

TodoList项目通常在 `http://localhost:5173` 运行

### 4. 配置预览URL

在Code Editor的顶部输入框中，输入TodoList项目的URL（例如：`http://localhost:5173`）

## 使用说明

1. **与AI对话**：在左侧聊天面板输入你的需求，例如：
   - "添加一个搜索功能"
   - "修改样式，使用蓝色主题"
   - "添加待办事项的编辑功能"

2. **查看生成的代码**：AI会在中间面板生成代码，你可以查看和编辑

3. **应用代码**：点击"应用代码"按钮，代码会被应用到目标项目

4. **实时预览**：右侧iframe会显示目标项目的实时效果

## 后端API集成

当前版本使用模拟的AI响应。要集成真实的AI API，需要：

1. 创建后端API服务（Node.js/Express 或 Python/Flask）
2. 实现 `/api/chat` 端点处理AI对话
3. 实现 `/api/update-file` 端点更新文件
4. 在 `App.tsx` 中替换 `handleSendMessage` 函数

### 示例后端API

```typescript
// POST /api/chat
{
  "message": "添加搜索功能",
  "context": "当前文件内容..."
}

// POST /api/update-file
{
  "file": "src/App.tsx",
  "code": "生成的代码..."
}
```

## 技术栈

- **React 18** - UI框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Monaco Editor** - 代码编辑器（VS Code编辑器核心）
- **CSS3** - 样式

## 开发计划

- [ ] 集成真实的AI API（OpenAI/Claude等）
- [ ] 支持多文件编辑
- [ ] 代码差异对比
- [ ] 撤销/重做功能
- [ ] 代码片段保存
- [ ] 项目文件树浏览

## License

MIT

