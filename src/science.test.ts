import { describe, expect, it } from 'vitest'
import { analyzeDna, estimateProteinMass } from './science'

describe('DNA composition', () => {
  it('counts bases and computes GC content while ignoring whitespace and case', () => {
    expect(analyzeDna('aT G\nCC')).toEqual({
      valid: true,
      length: 5,
      gcPercent: 60,
      counts: { A: 1, C: 2, G: 1, T: 1 },
    })
  })

  it('rejects empty and non-DNA sequences', () => {
    expect(analyzeDna('  ')).toMatchObject({ valid: false })
    expect(analyzeDna('ACGN')).toMatchObject({ valid: false })
  })
})

describe('protein mass estimate', () => {
  it('estimates unmodified peptide mass and includes one water molecule', () => {
    const result = estimateProteinMass('A')
    expect(result.valid).toBe(true)
    if (result.valid) expect(result.molecularWeightDa).toBeCloseTo(89.09408, 5)
  })

  it('rejects empty and nonstandard residues', () => {
    expect(estimateProteinMass('')).toMatchObject({ valid: false })
    expect(estimateProteinMass('ABZ')).toMatchObject({ valid: false })
  })
})
