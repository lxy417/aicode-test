import { useState, useRef, useEffect } from 'react'
import ChatPanel from './components/ChatPanel'
import CodeEditor from './components/CodeEditor'
import PreviewPanel from './components/PreviewPanel'
import './App.css'

function App() {
  const [messages, setMessages] = useState<Array<{ id: string; role: 'user' | 'assistant'; content: string; timestamp: Date }>>([])
  const [generatedCode, setGeneratedCode] = useState<string>('')
  const [currentFile, setCurrentFile] = useState<string>('src/App.tsx')
  const [previewUrl, setPreviewUrl] = useState<string>('http://localhost:5173')
  const [isApplying, setIsApplying] = useState<boolean>(false)

  const handleSendMessage = async (message: string) => {
    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: message,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])

    // 模拟AI响应（实际应该调用AI API）
    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: generateMockResponse(message),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiResponse])
      
      // 提取代码（这里简化处理，实际应该解析AI响应中的代码块）
      const code = extractCodeFromResponse(aiResponse.content)
      if (code) {
        setGeneratedCode(code)
      }
    }, 1000)
  }

  const handleApplyCode = async () => {
    if (!generatedCode || !currentFile) return

    setIsApplying(true)
    try {
      // 调用API更新文件
      const response = await fetch('/api/update-file', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          file: currentFile,
          code: generatedCode
        })
      })

      if (response.ok) {
        // 刷新iframe预览
        const iframe = document.getElementById('preview-iframe') as HTMLIFrameElement
        if (iframe) {
          iframe.src = iframe.src // 强制刷新
        }
        alert('代码已成功应用！')
      } else {
        alert('应用代码失败，请检查控制台')
      }
    } catch (error) {
      console.error('应用代码时出错:', error)
      alert('应用代码时出错，请检查后端服务是否运行')
    } finally {
      setIsApplying(false)
    }
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>🤖 AI Code Editor</h1>
        <div className="header-controls">
          <input
            type="text"
            className="url-input"
            placeholder="预览URL (例如: http://localhost:5173)"
            value={previewUrl}
            onChange={(e) => setPreviewUrl(e.target.value)}
          />
          <select
            className="file-select"
            value={currentFile}
            onChange={(e) => setCurrentFile(e.target.value)}
          >
            <option value="src/App.tsx">src/App.tsx</option>
            <option value="src/App.css">src/App.css</option>
            <option value="src/types/todo.ts">src/types/todo.ts</option>
            <option value="src/main.tsx">src/main.tsx</option>
          </select>
        </div>
      </div>
      <div className="app-body">
        <div className="panel chat-panel">
          <ChatPanel
            messages={messages}
            onSendMessage={handleSendMessage}
          />
        </div>
        <div className="panel code-panel">
          <CodeEditor
            code={generatedCode}
            language="typescript"
            file={currentFile}
            onChange={setGeneratedCode}
            onApply={handleApplyCode}
            isApplying={isApplying}
          />
        </div>
        <div className="panel preview-panel">
          <PreviewPanel url={previewUrl} />
        </div>
      </div>
    </div>
  )
}

// 模拟AI响应生成
function generateMockResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()
  
  if (lowerMessage.includes('添加') || lowerMessage.includes('增加') || lowerMessage.includes('新功能')) {
    return `我已经为你生成了代码。以下是更新后的 App.tsx：

\`\`\`typescript
// 新的功能代码
export default function App() {
  // ... 你的代码
}
\`\`\`

这个代码添加了你请求的功能。`
  }
  
  if (lowerMessage.includes('样式') || lowerMessage.includes('css')) {
    return `我已经更新了样式文件。以下是新的 CSS：

\`\`\`css
.new-style {
  color: blue;
}
\`\`\``
  }
  
  return `我已经理解了你的需求。以下是生成的代码：

\`\`\`typescript
// 生成的代码
const newFeature = () => {
  // 实现你的需求
}
\`\`\``
}

// 从AI响应中提取代码
function extractCodeFromResponse(response: string): string {
  const codeBlockRegex = /```(?:typescript|tsx|ts|javascript|jsx|js|css)?\n([\s\S]*?)```/g
  const matches = codeBlockRegex.exec(response)
  if (matches && matches[1]) {
    return matches[1].trim()
  }
  return ''
}

export default App

