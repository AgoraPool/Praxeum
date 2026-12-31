import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { strict as assert } from 'node:assert'

const run = (command, args, input) =>
  execFileSync(command, args, { input, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 })
const read = (file) => readFileSync(file, 'utf8')
const strict = ['-t0', '-DwarningAsError=true', '-DautoImplicit=false']
const version = run('lean', ['--version']).trim()
assert.ok(
  version.includes('version ' + read('lean-toolchain').trim().split(':v')[1] + ','),
  version,
)
console.log(version)
execFileSync('lake', ['build'], { stdio: 'inherit' })

const files = readdirSync('Economics')
  .filter((f) => f.endsWith('.lean'))
  .sort()
const names = []
const digest = createHash('sha256')
for (const file of files) {
  const path = 'Economics/' + file
  const source = read(path)
  const module = file.split('.')[0]
  digest.update(source)
  console.log('Checking', path)
  execFileSync('lake', ['env', 'lean', ...strict, path], { stdio: 'inherit' })
  for (const match of source.matchAll(/^theorem (\w+)\b/gm)) names.push(module + '.' + match[1])
}
assert.ok(names.length > 0)
const checks = 'import Economics\n' + names.map((n) => '#print axioms ' + n).join('\n')
const output = run('lake', ['env', 'lean', ...strict, '--stdin'], checks)
const audit = {}
const allowed = new Set(['propext', 'Quot.sound', 'Classical.choice'])
for (const theorem of names) {
  const line = output.split('\n').find((l) => l.startsWith("'" + theorem + "' "))
  assert.ok(line, 'Missing axiom report for ' + theorem)
  const axioms = line.includes('does not depend on any axioms')
    ? []
    : line.match(/depends on axioms: \[(.*)\]/)[1].split(', ')
  for (const axiom of axioms) assert.ok(allowed.has(axiom), line)
  audit[theorem] = axioms
}
console.log(output)
digest.update(read('Economics.lean')).update(read('Export.lean'))
const raw = run('lake', ['env', 'lean', ...strict, '--run', 'Export.lean'])
JSON.parse(raw)
mkdirSync('src/verified', { recursive: true })
writeFileSync('src/verified/tables.json', raw)
writeFileSync(
  'src/verified/audit.json',
  JSON.stringify(
    {
      version,
      sourceHash: digest.digest('hex'),
      audit,
    },
    null,
    2,
  ) + '\n',
)
