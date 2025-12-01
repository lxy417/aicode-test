import { useEffect } from 'react'
import Editor from '@monaco-editor/react'
import './CodeEditor.css'

interface CodeEditorProps {
  code: string
  language: string
  file: string
  onChange: (code: string) => void
  onApply: () => void
  isApplying: boolean
}

export default function CodeEditor({
  code,
  language,
  file,
  onChange,
  onApply,
  isApplying
}: CodeEditorProps) {
  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      onChange(value)
    }
  }

  return (
    <div className="code-editor">
      <div className="code-editor-header">
        <div className="file-info">
          <span className="file-icon">📄</span>
          <span className="file-name">{file}</span>
          <span className="file-language">{language}</span>
        </div>
        <button
          className="apply-button"
          onClick={onApply}
          disabled={!code || isApplying}
        >
          {isApplying ? '应用中...' : '✅ 应用代码'}
        </button>
      </div>
      <div className="editor-container">
        {code ? (
          <Editor
            height="100%"
            language={language}
            value={code}
            onChange={handleEditorChange}
            theme="vs-dark"
            options={{
              minimap: { enabled: true },
              fontSize: 14,
              lineNumbers: 'on',
              roundedSelection: false,
              scrollBeyondLastLine: false,
              readOnly: false,
              automaticLayout: true,
              tabSize: 2,
              wordWrap: 'on',
            }}
          />
        ) : (
          <div className="empty-editor">
            <p>🤖 等待AI生成代码...</p>
            <p className="hint">在左侧对话框中输入你的需求，AI会在这里生成代码</p>
          </div>
        )}
      </div>
    </div>
  )
}

