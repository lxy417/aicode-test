# 快速启动指南

## 前置要求

1. Node.js 18+ 已安装
2. TodoList项目（`../code`）已存在

## 启动步骤

### 方式一：分别启动（推荐）

**终端1 - 启动后端服务器**
```bash
cd /Users/meteor/Desktop/code-editor
npm install
npm run server
```

**终端2 - 启动前端开发服务器**
```bash
cd /Users/meteor/Desktop/code-editor
npm run dev
```

**终端3 - 启动TodoList项目（目标项目）**
```bash
cd /Users/meteor/Desktop/code
npm run dev
```

### 方式二：一键启动（需要安装concurrently）

```bash
cd /Users/meteor/Desktop/code-editor
npm install
npm run dev:all
```

然后在另一个终端启动TodoList项目：
```bash
cd /Users/meteor/Desktop/code
npm run dev
```

## 访问地址

- **Code Editor**: http://localhost:3001
- **后端API**: http://localhost:3002
- **TodoList项目**: http://localhost:5173（默认）

## 使用流程

1. 在Code Editor顶部输入TodoList项目的URL（例如：`http://localhost:5173`）
2. 在左侧聊天面板输入需求，例如："添加一个搜索功能"
3. AI会在中间面板生成代码
4. 查看和编辑生成的代码
5. 点击"应用代码"按钮
6. 右侧iframe会实时显示更新后的效果

## 注意事项

- 确保后端服务器（端口3002）正在运行，否则无法应用代码
- 确保TodoList项目（端口5173）正在运行，否则无法预览
- 如果修改了目标项目路径，需要更新 `server.js` 中的 `TARGET_PROJECT_PATH`

