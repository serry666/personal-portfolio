// 极简静态服务器：只依赖 Node，用来在本地打开已构建好的 dist/index.html
// 用法：node serve.mjs [端口]
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist')
const argPort = process.argv.slice(2).find((a) => /^\d+$/.test(a))
const PORT = Number(argPort || process.env.PORT || 4173)
const HOST = '127.0.0.1'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
}

if (!fs.existsSync(path.join(ROOT, 'index.html'))) {
  console.error('dist/index.html not found. Run the rebuild script first.')
  process.exit(1)
}

const server = http.createServer((req, res) => {
  let urlPath
  try {
    urlPath = decodeURIComponent(new URL(req.url, `http://${HOST}`).pathname)
  } catch {
    res.writeHead(400).end('bad request')
    return
  }

  let filePath = path.join(ROOT, path.normalize(urlPath))
  // 防止越出 dist 目录
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403).end('forbidden')
    return
  }
  if (urlPath.endsWith('/')) filePath = path.join(filePath, 'index.html')
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // 无扩展名的路径回落到 index.html（单页应用）
    if (!path.extname(urlPath)) filePath = path.join(ROOT, 'index.html')
    else {
      res.writeHead(404).end('not found')
      return
    }
  }

  const ext = path.extname(filePath).toLowerCase()
  const type = MIME[ext] || 'application/octet-stream'
  const stat = fs.statSync(filePath)
  // 图片经常替换：不缓存，避免换了图还看到旧的
  const cache =
    ext === '.html'
      ? 'no-store'
      : ['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif', '.ico', '.pdf'].includes(ext)
        ? 'no-cache, must-revalidate'
        : 'public, max-age=86400'

  res.writeHead(200, {
    'Content-Type': type,
    'Content-Length': stat.size,
    'Cache-Control': cache,
  })
  fs.createReadStream(filePath).pipe(res)
})

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`Port ${PORT} is already in use, opening the running server.`)
    open(`http://${HOST}:${PORT}/`)
    setTimeout(() => process.exit(0), 800)
    return
  }
  throw err
})

server.listen(PORT, HOST, () => {
  const url = `http://${HOST}:${PORT}/`
  console.log('')
  console.log('  Fu Shanwei - Portfolio is ready')
  console.log(`  ${url}`)
  console.log('')
  console.log('  Keep this window open while browsing.')
  console.log('  Close it to stop the local server.')
  console.log('')
  if (!process.argv.includes('--no-open')) open(url)
})

function open(url) {
  spawn('cmd', ['/c', 'start', '', url], { stdio: 'ignore', detached: true }).unref()
}
