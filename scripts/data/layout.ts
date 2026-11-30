import { mkdirSync, writeFileSync } from 'node:fs'
import path, { dirname } from 'node:path'
import { format, resolveConfig } from 'prettier'
import { gamedata } from '@/scripts/utils/data-store'
import { processResult } from '@/scripts/utils/results'

const outFile = path.resolve('src/data', 'layout.gen.json')
const prettierOptions = await resolveConfig(outFile)
const slots = gamedata.get.layoutSlots()

// Get target value
const highestSlotId = Object.values(slots).reduce(
  (highest, { id }) => Math.max(highest, Number(id.slice('slot_'.length))),
  0,
)

// Write JSON
mkdirSync(dirname(outFile), { recursive: true })
writeFileSync(
  outFile,
  await format(JSON.stringify(slots), {
    ...prettierOptions,
    filepath: outFile,
  }),
)

processResult(
  'Processed base layout',
  { actual: Object.values(slots).length, target: highestSlotId },
  import.meta.filename,
)
