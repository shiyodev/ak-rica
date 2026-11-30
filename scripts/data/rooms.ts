import { mkdirSync, writeFileSync } from 'node:fs'
import path, { dirname } from 'node:path'
import { format, resolveConfig } from 'prettier'
import { gamedata } from '@/scripts/utils/data-store'
import { processResult } from '@/scripts/utils/results'

const outFile = path.resolve('src/data', 'rooms.gen.json')
const prettierOptions = await resolveConfig(outFile)
const { rooms } = gamedata.load.buildingData()

// Edit Data
rooms['PRIVATE'].phases.forEach((phase) => (phase.maxStationedNum = 1)) // raw value: 0

// Write JSON
mkdirSync(dirname(outFile), { recursive: true })
writeFileSync(
  outFile,
  await format(JSON.stringify(rooms), {
    ...prettierOptions,
    filepath: outFile,
  }),
)

processResult(
  'Processed room data',
  { actual: Object.values(rooms).length },
  import.meta.filename,
)
// TODO: maybe add room data (below layout section in raw data)
