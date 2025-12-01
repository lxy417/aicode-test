import { useState, useRef, useEffect } from 'react'
import './ChatPanel.css'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatPanelProps {
  messages: Message[]
  onSendMessage: (message: string) => void
}

export default function ChatPanel({ messages, onSendMessage }: ChatPanelProps) {
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      onSendMessage(input.trim())
      setInput('')
    }
  }

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <h2>💬 AI 助手</h2>
      </div>
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>👋 你好！我是你的AI编程助手</p>
            <p>告诉我你想要实现什么功能，我会为你生成代码</p>
            <div className="example-prompts">
              <div className="prompt-example" onClick={() => onSendMessage('添加一个搜索功能')}>
                💡 添加一个搜索功能
              </div>
              <div className="prompt-example" onClick={() => onSendMessage('修改样式，使用蓝色主题')}>
                🎨 修改样式，使用蓝色主题
              </div>
              <div className="prompt-example" onClick={() => onSendMessage('添加待办事项的编辑功能')}>
                ✏️ 添加待办事项的编辑功能
              </div>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={`message ${message.role}`}>
              <div className="message-avatar">
                {message.role === 'user' ? '👤' : '🤖'}
              </div>
              <div className="message-content">
                <div className="message-text">{message.content}</div>
                <div className="message-time">
                  {message.timestamp.toLocaleTimeString('zh-CN', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      <form className="chat-input-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="chat-input"
          placeholder="输入你的需求..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="send-button" disabled={!input.trim()}>
          发送
        </button>
      </form>
    </div>
  )
}

