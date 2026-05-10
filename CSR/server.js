import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

// 3 second delay for assets only
app.use('/assets/', (req, res, next) => {
  setTimeout(() => next(), 3000)
})

app.use(express.static(path.resolve(__dirname, 'dist')))

app.listen(4174, () => {
  console.log(`CSR app running at http://localhost:4174`)
})
