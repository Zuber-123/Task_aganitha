import path from 'path'
import express from 'express'
import dotenv from 'dotenv'
import { nanoid } from 'nanoid'
import { fileURLToPath } from 'url'
import { getPaste, setPaste, purgeExpired } from './storage.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use('/static', express.static(path.join(__dirname, 'public')))

if (!process.env.VERCEL) {
  setInterval(purgeExpired, 60 * 1000)
  purgeExpired()
}

app.get('/', (req, res) => {
  res.render('create', { BASE_URL })
})

app.post('/paste', (req, res) => {
  const content = (req.body.content || '').toString()
  const title = (req.body.title || '').toString()
  const expireSecondsRaw = req.body.expireSeconds
  if (!content.trim()) {
    return res.status(400).render('error', { message: 'Content is required' })
  }
  const id = nanoid(8)
  let expiresAt = null
  const expireSeconds = parseInt(expireSecondsRaw || '0', 10)
  if (!Number.isNaN(expireSeconds) && expireSeconds > 0) {
    expiresAt = Date.now() + expireSeconds * 1000
  }
  setPaste({
    id,
    title: title.trim(),
    content,
    createdAt: Date.now(),
    expiresAt
  })
  res.redirect(`/p/${id}`)
})

app.post('/api/pastes', (req, res) => {
  const content = (req.body.content || '').toString()
  const title = (req.body.title || '').toString()
  const expireSecondsRaw = req.body.expireSeconds
  if (!content.trim()) {
    return res.status(400).json({ error: 'Content is required' })
  }
  const id = nanoid(8)
  let expiresAt = null
  const expireSeconds = parseInt(expireSecondsRaw || '0', 10)
  if (!Number.isNaN(expireSeconds) && expireSeconds > 0) {
    expiresAt = Date.now() + expireSeconds * 1000
  }
  setPaste({
    id,
    title: title.trim(),
    content,
    createdAt: Date.now(),
    expiresAt
  })
  res.status(201).json({ id, url: `${BASE_URL}/p/${id}` })
})

app.get('/api/pastes/:id', (req, res) => {
  const paste = getPaste(req.params.id)
  if (!paste) return res.status(404).json({ error: 'Not found' })
  res.json(paste)
})

app.get('/p/:id', (req, res) => {
  const paste = getPaste(req.params.id)
  if (!paste) return res.status(404).render('error', { message: 'Paste not found or expired' })
  res.render('view', { paste, BASE_URL })
})

export default app
