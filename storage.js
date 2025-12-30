import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const isVercel = !!process.env.VERCEL

let memoryStore = { pastes: {} }

const dataDir = path.join(__dirname, 'data')
const dataFile = path.join(dataDir, 'pastes.json')

function ensureFileStore() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir)
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify({ pastes: {} }, null, 2))
}

function readStore() {
  if (isVercel) return memoryStore
  ensureFileStore()
  const raw = fs.readFileSync(dataFile, 'utf-8')
  return JSON.parse(raw)
}

function writeStore(store) {
  if (isVercel) {
    memoryStore = store
    return
  }
  ensureFileStore()
  fs.writeFileSync(dataFile, JSON.stringify(store, null, 2))
}

export function purgeExpired() {
  const store = readStore()
  const now = Date.now()
  const ids = Object.keys(store.pastes)
  let changed = false
  for (const id of ids) {
    const p = store.pastes[id]
    if (p.expiresAt && now >= p.expiresAt) {
      delete store.pastes[id]
      changed = true
    }
  }
  if (changed) writeStore(store)
}

export function getPaste(id) {
  purgeExpired()
  const store = readStore()
  return store.pastes[id] || null
}

export function setPaste(paste) {
  const store = readStore()
  store.pastes[paste.id] = paste
  writeStore(store)
}
