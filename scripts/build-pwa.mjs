import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../dist/', import.meta.url))
async function filesIn(directory) {
  const files = []
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, item.name)
    if (item.isDirectory()) files.push(...await filesIn(path))
    else if (item.isFile() && item.name !== 'sw.js') files.push(path)
  }
  return files.sort()
}
const files = await filesIn(root)
const assets = files.map(file => './' + relative(root, file).split(sep).join('/'))
const hash = createHash('sha256')
for (const [index, file] of files.entries()) hash.update(assets[index]).update(await readFile(file))
const template = await readFile(new URL('./service-worker.template.js', import.meta.url), 'utf8')
const version = hash.update(template).digest('hex').slice(0, 20)
const worker = template.replace('__REVISION__', JSON.stringify(version)).replace('__ASSET_LIST__', JSON.stringify(assets))
await writeFile(join(root, 'sw.js'), worker)
console.log('Offline shell:', assets.length, 'files, revision', version)

