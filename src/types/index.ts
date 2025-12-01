export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface CodeBlock {
  file: string
  code: string
  language: string
}

