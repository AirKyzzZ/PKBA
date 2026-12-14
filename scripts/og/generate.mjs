import { build } from 'esbuild'
import { mkdir, readFile, rm } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const out = join(root, 'public/images/og')
const tmp = join(root, 'node_modules/.cache/og-content.mjs')

await build({ entryPoints: [join(root, 'scripts/og/content.ts')], bundle: true, format: 'esm', platform: 'node', outfile: tmp, alias: { '@': root }, logLevel: 'error' })
const { CARDS } = await import(pathToFileURL(tmp).href + `?t=${Date.now()}`)

const fontData = async (file) => (await readFile(join(root, 'app/fonts', file))).toString('base64')
const imageData = async (src) => {
  const ext = src.split('.').pop()
  const mime = ext === 'jpg' ? 'jpeg' : ext
  return `data:image/${mime};base64,${(await readFile(join(root, 'public', src))).toString('base64')}`
}

const display = await fontData('big-shoulders-stencil.woff2')
const body = await fontData('montserrat.woff2')
const medallion = await imageData('/images/pkba-medaillon.png')

const css = `
@font-face { font-family: Display; src: url(data:font/woff2;base64,${display}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: Body; src: url(data:font/woff2;base64,${body}) format('woff2'); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; font-family: Body; color: #fff; background: #00245c; }
.card { position: relative; width: 1200px; height: 630px; overflow: hidden; }
.photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(0,36,92,.94) 0%, rgba(0,36,92,.78) 42%, rgba(0,71,179,.25) 75%, rgba(0,71,179,.1) 100%); }
.product-bg { position: absolute; inset: 0; background: radial-gradient(70% 90% at 78% 50%, #3d8bff 0%, #006aff 45%, #00245c 100%); }
.product { position: absolute; right: 40px; top: 35px; height: 560px; width: 560px; object-fit: contain; filter: drop-shadow(0 30px 40px rgba(0,0,0,.35)); }
.ring { position: absolute; right: 60px; top: 55px; width: 520px; height: 520px; border-radius: 50%; border: 3px dashed rgba(255,255,255,.35); }
.brand { position: absolute; left: 64px; top: 56px; display: flex; align-items: center; gap: 14px; }
.brand img { width: 56px; height: 56px; }
.brand span { font-family: Display; font-weight: 800; font-size: 40px; letter-spacing: .01em; }
.content { position: absolute; left: 64px; bottom: 64px; width: 700px; display: flex; flex-direction: column; gap: 22px; align-items: flex-start; }
.content.narrow { width: 540px; }
.chip { font-weight: 700; font-size: 22px; background: #fff; color: #0047b3; padding: 10px 20px; border-radius: 999px; }
h1 { font-family: Display; font-weight: 800; text-transform: uppercase; line-height: .86; letter-spacing: -.01em; font-size: 128px; text-wrap: balance; }
h1.mid { font-size: 96px; line-height: .88; }
h1.long { font-size: 72px; line-height: .92; }
h1.xlong { font-size: 58px; line-height: .95; }
p { text-wrap: balance; font-size: 30px; font-weight: 600; color: rgba(255,255,255,.92); }
.url { position: absolute; right: 56px; bottom: 56px; font-weight: 700; font-size: 22px; padding: 12px 22px; border-radius: 999px; background: rgba(255,255,255,.14); border: 2px solid rgba(255,255,255,.35); }
`

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/(\d) (ans|h|€)/g, '$1\u00a0$2').replace(/ ([:!?])/g, '\u00a0$1').replace(/Gujan-Mestras/g, 'Gujan\u2011Mestras')

const html = async (card) => {
  const size = card.title.length > 60 ? 'xlong' : card.title.length > 30 ? 'long' : card.title.length > 18 ? 'mid' : ''
  const visual = card.product
    ? `<div class="product-bg"></div><div class="ring"></div><img class="product" src="${await imageData(card.product)}">`
    : `<img class="photo" src="${await imageData(card.photo)}" style="object-position:${card.position ?? 'center'}"><div class="shade"></div>`
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="card">
${visual}
<div class="brand"><img src="${medallion}"><span>PKBA</span></div>
<div class="content${card.product ? ' narrow' : ''}">${card.chip ? `<span class="chip">${escape(card.chip)}</span>` : ''}<h1 class="${size}">${escape(card.title)}</h1>${card.subtitle ? `<p>${escape(card.subtitle)}</p>` : ''}</div>
${card.product ? '' : '<span class="url">pkba.vertiflow.fr</span>'}
</div></body></html>`
}

await mkdir(out, { recursive: true })
const only = process.argv.slice(2)
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const card of CARDS) {
  if (only.length && !only.includes(card.key)) continue
  await page.setContent(await html(card), { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: join(out, `${card.key}.jpg`), type: 'jpeg', quality: 86 })
  console.log('og', card.key)
}
await browser.close()
await rm(tmp, { force: true })
