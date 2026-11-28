import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { render } from '../.prerender/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
const pages = { home: '', academic: 'Academic Contributions', projects: 'Research Projects', others: 'Academic Service and Activities' }
for (const [page, label] of Object.entries(pages)) {
  const path = page === 'home' ? '/' : '/' + page + '/'
  const url = 'https://shinjq.github.io' + path
  let html = template.replace('<div id="root"></div>', () => '<div id="root">' + render(page) + '</div>')
  if (label) {
    html = html.replace(/<title>.*?<\/title>/, '<title>' + label + ' | JungKyoo Shin</title>')
      .replace('rel="canonical" href="https://shinjq.github.io/"', 'rel="canonical" href="' + url + '"')
      .replace('property="og:url" content="https://shinjq.github.io/"', 'property="og:url" content="' + url + '"')
      .replace('property="og:title" content="JungKyoo Shin | AI Researcher"', 'property="og:title" content="' + label + ' | JungKyoo Shin"')
  }
  if (!html.includes('JungKyoo Shin') || html.includes('<div id="root"></div>')) throw new Error('Pre-render failed: ' + page)
  await mkdir('dist' + path, { recursive: true })
  await writeFile('dist' + path + 'index.html', html)
}
await rm('.prerender', { recursive: true, force: true })
