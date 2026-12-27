import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const a = process.env.MAKEFUN_INPUT_DIR || '/input'
const b = process.env.MAKEFUN_OUTPUT_DIR || '/output'
await mkdir(b, { recursive: true })
for (const f of await readdir(a)) if (f.endsWith('.in')) {
  const s = await readFile(join(a, f), 'utf8')
  const t = s.split('\n').map(x => [...x].map((c, i, q) => i % 2 ? q[i - 1] : q[i + 1] ?? c).join('')).join('\n').replace(/\n*$/, '') + '\n'
  await writeFile(join(b, f.slice(0, -3) + '.out'), t)
}
