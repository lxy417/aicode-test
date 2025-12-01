import express from 'express'
import cors from 'cors'
import { promises as fs } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3002

// 目标项目路径（TodoList项目）
const TARGET_PROJECT_PATH = path.join(__dirname, '../code')

app.use(cors())
app.use(express.json())

// 更新文件
app.post('/api/update-file', async (req, res) => {
  try {
    const { file, code } = req.body

    if (!file || !code) {
      return res.status(400).json({ error: '缺少必要参数：file 和 code' })
    }

    // 构建文件路径
    const filePath = path.join(TARGET_PROJECT_PATH, file)

    // 检查文件是否存在
    try {
      await fs.access(filePath)
    } catch {
      return res.status(404).json({ error: `文件不存在: ${file}` })
    }

    // 写入文件
    await fs.writeFile(filePath, code, 'utf-8')

    console.log(`✅ 文件已更新: ${file}`)

    res.json({ 
      success: true, 
      message: `文件 ${file} 已成功更新`,
      file,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('更新文件时出错:', error)
    res.status(500).json({ error: '更新文件时出错: ' + error.message })
  }
})

// 读取文件
app.get('/api/read-file', async (req, res) => {
  try {
    const { file } = req.query

    if (!file) {
      return res.status(400).json({ error: '缺少参数：file' })
    }

    const filePath = path.join(TARGET_PROJECT_PATH, file)

    try {
      const content = await fs.readFile(filePath, 'utf-8')
      res.json({ success: true, content, file })
    } catch {
      res.status(404).json({ error: `文件不存在: ${file}` })
    }
  } catch (error) {
    console.error('读取文件时出错:', error)
    res.status(500).json({ error: '读取文件时出错: ' + error.message })
  }
})

// 获取文件列表
app.get('/api/files', async (req, res) => {
  try {
    const srcPath = path.join(TARGET_PROJECT_PATH, 'src')
    const files = await getFilesRecursive(srcPath)
    res.json({ success: true, files })
  } catch (error) {
    console.error('获取文件列表时出错:', error)
    res.status(500).json({ error: '获取文件列表时出错: ' + error.message })
  }
})

async function getFilesRecursive(dir, baseDir = dir) {
  const files = []
  const entries = await fs.readdir(dir, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    const relativePath = path.relative(baseDir, fullPath)

    if (entry.isDirectory()) {
      const subFiles = await getFilesRecursive(fullPath, baseDir)
      files.push(...subFiles)
    } else if (entry.isFile() && /\.(tsx?|jsx?|css)$/.test(entry.name)) {
      files.push(relativePath.replace(/\\/g, '/'))
    }
  }

  return files
}

app.listen(PORT, () => {
  console.log(`🚀 后端服务器运行在 http://localhost:${PORT}`)
  console.log(`📁 目标项目路径: ${TARGET_PROJECT_PATH}`)
})

