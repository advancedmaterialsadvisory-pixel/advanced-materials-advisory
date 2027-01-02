import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { TAPES } from './tape-finder/tapes.js'
import { PET_TAPES } from './tape-finder/pet-data.js'

const researchRows = filename => JSON.parse(readFileSync(new URL('./research/' + filename, import.meta.url), 'utf8')).rows

// The homepage count follows the same named-grade rules as the Tape Finder.
// When adding a new catalogue category, include its public data source here too.
// Product series and research-only checkpoints are not counted.
const tapeCount =
  TAPES.filter(r => !r.notFoam).length +
  PET_TAPES.length +
  researchRows('foam-tapes-checkpoint-01.json').filter(r => r.record_type === 'grade').length +
  researchRows('single-sided-film-tapes-checkpoint-02.json').filter(r => r.kind === 'grade').length +
  researchRows('double-sided-nonpet-film-tapes-public.json').filter(r => r.kind === 'grade').length +
  researchRows('nonwoven-tapes-preview.json').length

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_TAPE_COUNT': JSON.stringify(tapeCount),
  },
})
