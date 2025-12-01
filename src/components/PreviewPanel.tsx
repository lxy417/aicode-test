import { useState, useEffect } from 'react'
import './PreviewPanel.css'

interface PreviewPanelProps {
  url: string
}

export default function PreviewPanel({ url }: PreviewPanelProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsLoading(true)
    setError(null)
  }, [url])

  const handleLoad = () => {
    setIsLoading(false)
    setError(null)
  }

  const handleError = () => {
    setIsLoading(false)
    setError('无法加载预览。请确保目标服务器正在运行。')
  }

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <div className="preview-title">
          <span className="preview-icon">👁️</span>
          <span>实时预览</span>
        </div>
        <button
          className="refresh-button"
          onClick={() => {
            const iframe = document.getElementById('preview-iframe') as HTMLIFrameElement
            if (iframe) {
              setIsLoading(true)
              iframe.src = iframe.src
            }
          }}
        >
          🔄 刷新
        </button>
      </div>
      <div className="preview-content">
        {isLoading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>加载中...</p>
          </div>
        )}
        {error && (
          <div className="error-overlay">
            <p>❌ {error}</p>
            <p className="error-hint">请检查URL是否正确，以及目标服务器是否正在运行</p>
          </div>
        )}
        <iframe
          id="preview-iframe"
          src={url}
          className="preview-iframe"
          onLoad={handleLoad}
          onError={handleError}
          title="Preview"
        />
      </div>
    </div>
  )
}

