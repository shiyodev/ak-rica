import { mkdirSync, writeFileSync } from 'node:fs'
import path, { dirname } from 'node:path'
import { format, resolveConfig } from 'prettier'
import { gamedata } from '@/scripts/utils/data-store'
import { processResult } from '@/scripts/utils/results'

const outFile = path.resolve('src/data', 'operators.gen.json')
const prettierOptions = await resolveConfig(outFile)

const { chars } = gamedata.load.buildingData()
const charNameMap = gamedata.load.characterTable()

// Build raw JSON data
const data: Record<string, { name: string; buffs: object }> = {}
for (const [id, { buffChar }] of Object.entries(chars)) {
  data[id] = {
    name: charNameMap[id].name,
    buffs: buffChar,
  }
}

// Write JSON
mkdirSync(dirname(outFile), { recursive: true })
writeFileSync(
  outFile,
  await format(JSON.stringify(data), {
    ...prettierOptions,
    filepath: outFile,
  }),
)

processResult(
  'Processed operators with base skills',
  { actual: Object.values(data).length },
  import.meta.filename,
)
