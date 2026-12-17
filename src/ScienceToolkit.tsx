import { useState } from 'react'
import { Dna, FlaskConical } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { analyzeDna, estimateProteinMass } from './science'

export function ScienceToolkit() {
  const [dnaInput, setDnaInput] = useState('ATGCGTACGTTAGC')
  const [proteinInput, setProteinInput] = useState('MKWVTFISLL')
  const dna = analyzeDna(dnaInput)
  const protein = estimateProteinMass(proteinInput)
  const chartData = dna.valid ? Object.entries(dna.counts).map(([base, count]) => ({ base, count })) : []

  return (
    <section className="science-section section-pad" id="science-tools">
      <div className="science-heading">
        <div><span className="eyebrow">07 / The curious lab</span><h2 className="font-serif">Tiny tools.<br /><em>Real biology.</em></h2></div>
        <p>Useful little experiments with your sequence data. Everything stays in this browser; nothing is uploaded.</p>
      </div>
      <div className="science-grid">
        <article className="tool-card dna-tool" id="dna-explorer">
          <div className="tool-head"><div className="tool-icon"><Dna size={18} /></div><div><span className="eyebrow">Sequence tool / 01</span><h3>DNA composition</h3></div></div>
          <label htmlFor="dna-sequence">DNA sequence</label>
          <textarea id="dna-sequence" value={dnaInput} onChange={(event) => setDnaInput(event.target.value)} spellCheck={false} aria-describedby="dna-help" />
          <div className="tool-helper" id="dna-help">Paste a sequence with A, C, G, T. Spaces and line breaks are ignored.</div>
          {dna.valid ? <>
            <div className="dna-results"><div><span>Length</span><strong>{dna.length} <small>bp</small></strong></div><div><span>GC content</span><strong>{dna.gcPercent.toFixed(1)}<small>%</small></strong></div></div>
            <div className="chart-wrap" role="img" aria-label={`Base composition chart: A ${dna.counts.A}, C ${dna.counts.C}, G ${dna.counts.G}, T ${dna.counts.T}`}>
              <ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}><CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 5" /><XAxis dataKey="base" axisLine={false} tickLine={false} tick={{ fill: 'var(--ink-soft)', fontSize: 11 }} /><YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: 'var(--ink-soft)', fontSize: 10 }} /><Tooltip cursor={{ fill: 'var(--wash)' }} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '8px', color: 'var(--ink)' }} /><Bar dataKey="count" fill="var(--rose)" radius={[5, 5, 0, 0]} maxBarSize={42} /></BarChart></ResponsiveContainer>
            </div>
          </> : <p className="tool-error" role="alert">{dna.error}</p>}
        </article>
        <article className="tool-card protein-tool" id="protein-explorer">
          <div className="tool-head"><div className="tool-icon"><FlaskConical size={18} /></div><div><span className="eyebrow">Sequence tool / 02</span><h3>Protein mass estimate</h3></div></div>
          <label htmlFor="protein-sequence">Protein sequence</label>
          <textarea id="protein-sequence" value={proteinInput} onChange={(event) => setProteinInput(event.target.value)} spellCheck={false} aria-describedby="protein-help" />
          <div className="tool-helper" id="protein-help">One-letter amino acid codes. Standard 20 residues only; spaces ignored.</div>
          {protein.valid ? <div className="protein-results"><span>{protein.length} residues · unmodified peptide</span><strong>{protein.molecularWeightDa.toLocaleString(undefined, { maximumFractionDigits: 1 })} <small>Da</small></strong><p>Calculated from average residue masses + one water molecule; no post-translational modifications or terminal chemistry included.</p></div> : <p className="tool-error" role="alert">{protein.error}</p>}
          <div className="protein-caveat">Educational estimate only — not a substitute for experimental measurement.</div>
        </article>
      </div>
    </section>
  )
}

export function DataPlayground() {
  const [metric, setMetric] = useState<'expression' | 'temperature'>('expression')
  const data = metric === 'expression'
    ? [{ sample: 'A', value: 4 }, { sample: 'B', value: 6 }, { sample: 'C', value: 5 }, { sample: 'D', value: 8 }, { sample: 'E', value: 7 }]
    : [{ sample: 'A', value: 2 }, { sample: 'B', value: 4 }, { sample: 'C', value: 3 }, { sample: 'D', value: 6 }, { sample: 'E', value: 5 }]
  return <section className="data-section section-pad" id="data-playground"><div className="network-heading"><div><span className="eyebrow">Scientific playground / data</span><h2 className="font-serif">Give the data <em>a shape.</em></h2></div><p>Switch between two sample series to explore the chart. Values are deliberately synthetic, not a research result.</p></div><div className="data-card"><div className="data-toolbar"><div><span className="eyebrow">Synthetic teaching dataset</span><h3>{metric === 'expression' ? 'Relative expression' : 'Temperature response'}</h3></div><div className="toggle-row" role="group" aria-label="Select chart dataset"><button className={metric === 'expression' ? 'active' : ''} onClick={() => setMetric('expression')}>Expression</button><button className={metric === 'temperature' ? 'active' : ''} onClick={() => setMetric('temperature')}>Temperature</button></div></div><div className="data-chart" role="img" aria-label={`${metric === 'expression' ? 'Synthetic expression' : 'Synthetic temperature'} dataset for samples A through E`}><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 15, right: 16, left: -16, bottom: 0 }}><CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="3 5"/><XAxis dataKey="sample" axisLine={false} tickLine={false} tick={{ fill: 'var(--ink-soft)', fontSize: 11 }}/><YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: 'var(--ink-soft)', fontSize: 10 }}/><Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '8px', color: 'var(--ink)' }}/><Bar dataKey="value" name={metric === 'expression' ? 'Relative units' : 'Relative index'} fill="var(--leaf)" radius={[5, 5, 0, 0]} maxBarSize={52}/></BarChart></ResponsiveContainer></div><p className="data-caption">Illustrative values generated for this interface; not sourced from an experiment.</p></div></section>
}
