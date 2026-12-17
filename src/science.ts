const dnaSymbols = new Set(['A', 'C', 'G', 'T'])
const aminoAcidMasses: Record<string, number> = {
  A: 71.0788, R: 156.1875, N: 114.1038, D: 115.0886, C: 103.1388,
  E: 129.1155, Q: 128.1307, G: 57.0519, H: 137.1411, I: 113.1594,
  L: 113.1594, K: 128.1741, M: 131.1926, F: 147.1766, P: 97.1167,
  S: 87.0782, T: 101.1051, W: 186.2132, Y: 163.1760, V: 99.1326,
}

export function analyzeDna(raw: string) {
  const sequence = raw.toUpperCase().replace(/\s+/g, '')
  if (!sequence) return { valid: false as const, error: 'Enter a DNA sequence to analyze.' }
  const invalid = [...sequence].find((base) => !dnaSymbols.has(base))
  if (invalid) return { valid: false as const, error: `“${invalid}” is not a DNA nucleotide. Use A, C, G, or T.` }
  const counts = { A: 0, C: 0, G: 0, T: 0 }
  for (const base of sequence) counts[base as keyof typeof counts] += 1
  return {
    valid: true as const,
    length: sequence.length,
    gcPercent: ((counts.G + counts.C) / sequence.length) * 100,
    counts,
  }
}

export function estimateProteinMass(raw: string) {
  const sequence = raw.toUpperCase().replace(/\s+/g, '')
  if (!sequence) return { valid: false as const, error: 'Enter a protein sequence to estimate its mass.' }
  const invalid = [...sequence].find((residue) => !(residue in aminoAcidMasses))
  if (invalid) return { valid: false as const, error: `“${invalid}” is not one of the 20 standard amino-acid one-letter codes.` }
  const residueMass = [...sequence].reduce((sum, residue) => sum + aminoAcidMasses[residue], 0)
  return {
    valid: true as const,
    length: sequence.length,
    molecularWeightDa: residueMass + 18.01528,
  }
}
