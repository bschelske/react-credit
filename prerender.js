// Writes the server-rendered app into dist/index.html so search engines
// see the full page without running JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const htmlPath = path.join(root, 'dist', 'index.html')
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)

const html = fs.readFileSync(htmlPath, 'utf-8')
const placeholder = '<div id="root"></div>'
if (!html.includes(placeholder)) throw new Error('Root placeholder not found in dist/index.html')

fs.writeFileSync(htmlPath, html.replace(placeholder, `<div id="root">${render()}</div>`))
console.log('Prerendered dist/index.html')
