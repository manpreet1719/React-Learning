import fs from 'fs'
import path from 'path'
import express from 'express'
import { fileURLToPath, pathToFileURL } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function createServer() {
  const app = express()

  app.get('/', async (req, res) => {
    try {
      const template = fs.readFileSync(path.resolve(__dirname, 'dist', 'client', 'index.html'), 'utf-8')
      const serverPath = pathToFileURL(path.resolve(__dirname, 'dist', 'server', 'entry-server.js')).href
      const { render } = await import(serverPath)
      const appHtml = render()
      const html = template.replace('<!--ssr-outlet-->', appHtml)
      res.status(200).set({ 'Content-Type': 'text/html' }).end(html)
    } catch (e) {
      console.error(e)
      res.status(500).end(e.message)
    }
  })

   app.use(express.static(path.resolve(__dirname, 'dist', 'client'), { index: false }))

  app.listen(4173, () => {
    console.log(`SSR app running at http://localhost:4173`)
  })
}

createServer()