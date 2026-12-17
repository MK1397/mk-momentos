import { lazy, Suspense, useEffect, useMemo, useState, type ComponentProps, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Command, Dna, ExternalLink, FlaskConical, Leaf, Menu, Moon, Search, Send, Sun, Terminal, X } from 'lucide-react'
import { Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps'
import worldAtlas from 'world-atlas/countries-110m.json'
import { albums, books, destinations, interests, journal, motorsport, poems, profile, quoteThemes, sections, songs } from './content'
const ScienceToolkit = lazy(() => import('./ScienceToolkit').then((module) => ({ default: module.ScienceToolkit })))
const DataPlayground = lazy(() => import('./ScienceToolkit').then((module) => ({ default: module.DataPlayground })))
type GeographyData = ComponentProps<typeof Geographies>['geography']
const worldAtlasData = worldAtlas as unknown as GeographyData

const intro = 'A bioinformatics student at UPES Dehradun, an aspiring researcher, and a collector of small, meaningful moments. I like finding the places where science, stories, music, and the natural world meet.'
const groups = ['Professional', 'Scientific', 'Personal'] as const
const blankNote = 'This part of the archive is ready for its original material. It was not included in the supplied brief, so nothing has been invented to fill the space.'

function SiteHeader({ onSearch, onConsole }: { onSearch: () => void; onConsole: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="site-header">
    <Link className="brand" to="/" aria-label="MK Momentos home"><span className="brand-mark">mk</span><span>momentos<span className="brand-dot">.</span></span></Link>
    <nav className={menuOpen ? 'top-nav is-open' : 'top-nav'} aria-label="Main navigation">
      <a onClick={() => setMenuOpen(false)} href="#beginning">About</a>
      <a onClick={() => setMenuOpen(false)} href="#research">Research</a>
      <a onClick={() => setMenuOpen(false)} href="#curious-lab">The lab</a>
      <a onClick={() => setMenuOpen(false)} href="#journal">Journal</a>
      <a onClick={() => setMenuOpen(false)} href="#contact">Contact</a>
    </nav>
    <div className="header-actions">
      <button className="icon-button search-trigger" onClick={onSearch} aria-label="Search the archive"><Search size={18} /></button>
      <button className="icon-button console-trigger" onClick={onConsole} aria-label="Open the Momentos command prompt"><Terminal size={17} /></button>
      <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
      <ThemeToggle />
      <a className="header-cta" href={`mailto:${profile.primaryEmail}`}>Say hello <ArrowUpRight size={14} /></a>
    </div>
  </header>
}

function ThemeToggle() {
  const [dark, setDark] = useState(false)
  const toggle = () => {
    const next = !dark
    const updateTheme = () => {
      setDark(next)
      document.documentElement.dataset.theme = next ? 'dark' : 'light'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#090d16' : '#fdf6f8')
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const transitionDocument = document as Document & { startViewTransition?: (callback: () => void) => unknown }
    if (!reducedMotion && transitionDocument.startViewTransition) transitionDocument.startViewTransition(updateTheme)
    else updateTheme()
  }
  return <button className="icon-button theme-toggle" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={dark}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
}

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{children}</div>
}

function SectionLink({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return <a className={`text-link ${className}`} href={`#${id}`}>{children}<ArrowUpRight size={15} /></a>
}

function SectionDirectory() {
  return <section className="directory-section" aria-labelledby="directory-heading">
    <div className="directory-top"><div><span className="eyebrow">A map of this little universe</span><h2 id="directory-heading">Choose a constellation.</h2></div><span className="directory-count">{sections.length} small worlds</span></div>
    <div className="directory-groups">
      {groups.map((group) => <div className="directory-group" key={group}>
        <h3><span className={`universe-dot ${group.toLowerCase()}`} />{group}</h3>
        <div className="directory-links">{sections.filter((section) => section.universe === group).map((section) => <a href={`#${section.id}`} key={section.id}>{section.title}<ArrowUpRight size={13} /></a>)}</div>
      </div>)}
    </div>
  </section>
}

function Hero() {
  return <section className="hero" id="top">
    <div className="hero-copy">
      <div className="hero-overline"><span className="orbit-dot" /> A personal archive by Manya Kalra</div>
      <h1 className="font-serif">Where molecules<br />meet <em>midnights.</em></h1>
      <p className="hero-intro">A little science, a little soul, and everything in between.</p>
      <div className="hero-actions"><a className="button button-primary" href="#beginning">Step inside <ArrowDownRight size={16} /></a><a className="button button-quiet" href="#curious-lab">Explore the lab <Dna size={16} /></a></div>
      <div className="hero-footnote"><span className="mini-spark">✳</span> Built with logic. Inspired by wonder. Powered by curiosity.</div>
    </div>
    <div className="hero-art" aria-label="Illustrated botanical specimen and molecule composition">
      <div className="art-note note-top">FIG. 01 <span>interests, in orbit</span></div>
      <svg className="specimen-art" viewBox="0 0 520 500" role="img" aria-labelledby="specimen-title specimen-desc">
        <title id="specimen-title">The curiosity specimen</title><desc id="specimen-desc">An original illustration combining leaves, a molecular diagram, and a night sky.</desc>
        <circle className="art-moon" cx="340" cy="170" r="110" />
        <circle className="art-orbit" cx="274" cy="250" r="202" />
        <g className="molecule-lines"><path d="M345 90 410 125 408 198 344 231 281 196 282 123Z"/><path d="m282 123-74-41m136 149 1 91m63-125 69 37m-67-109 42-57"/></g>
        <g className="molecule-nodes"><circle cx="345" cy="90" r="8"/><circle cx="410" cy="125" r="7"/><circle cx="408" cy="198" r="10"/><circle cx="344" cy="231" r="7"/><circle cx="281" cy="196" r="8"/><circle cx="282" cy="123" r="6"/><circle cx="208" cy="82" r="6"/><circle cx="345" cy="322" r="6"/><circle cx="477" cy="235" r="6"/><circle cx="450" cy="68" r="5"/></g>
        <g className="leaf-stem"><path d="M182 450c34-108 59-172 124-242"/><path d="M225 356c-58-8-81-38-75-75 39 4 67 30 75 75Zm35-67c-1-49 20-78 56-86 9 38-10 70-56 86Zm-13 42c-45-9-67-35-63-67 34 4 58 28 63 67Z"/><path d="M193 415c-50-3-77-24-79-58 40-1 67 18 79 58Zm54-103c-1-42 17-68 48-76 7 33-9 61-48 76Z"/></g>
        <g className="art-stars"><path d="M126 118v13m-6.5-6.5h13M450 344v11m-5.5-5.5h11M135 275v10m-5-5h10"/><circle cx="432" cy="305" r="2"/><circle cx="168" cy="179" r="2"/><circle cx="376" cy="408" r="2"/></g>
        <text x="59" y="96" className="art-label">Curiosity,</text><text x="59" y="120" className="art-label">under a microscope.</text>
      </svg>
      <div className="art-note note-bottom"><span>SCIENCE</span> <span>STORY</span> <span>SELF</span></div>
    </div>
    <a className="scroll-cue" href="#beginning" aria-label="Scroll to introduction"><span /> scroll to explore</a>
  </section>
}

function IntroSection() {
  return <section className="intro-section section-pad" id="beginning">
    <div className="intro-label"><span className="eyebrow">01 / A little about me</span><span className="handwritten">Nice to meet you.</span></div>
    <div className="intro-content"><h2 className="font-serif">I&apos;m Manya.<br /><em>Curious by nature.</em></h2><p>{intro}</p><div className="intro-tags"><span>Bioinformatics</span><span>UPES · Dehradun</span><span>Forever learning</span></div><SectionLink id="about">A little more about me</SectionLink></div>
    <div className="intro-aside"><div className="aside-mark">m<span>k</span></div><p>For the things I&apos;m learning, the things I love, and the moments I don&apos;t want to lose.</p></div>
  </section>
}

function AboutSection() {
  const facts = [
    ['Studying', 'B.Tech in Bioinformatics', 'UPES, Dehradun'],
    ['Looking ahead', 'Bioinformatics research', 'Postgraduate study in Germany'],
    ['Learning', 'Python · R · SQL · Java', 'Alongside molecular biology'],
  ]
  return <section className="about-section section-pad" id="about"><SectionHeading eyebrow="02 / Behind the initials" title="The person behind the pipettes."><p>A work in progress, in the most literal and lovely sense.</p></SectionHeading><div className="about-grid">
    <div className="about-story"><span className="story-index">A note to the curious</span><p>I&apos;m drawn to the way living systems hold their secrets in data: a sequence, a structure, a pattern waiting to be noticed. Bioinformatics gives me tools to ask better questions; outside the lab, stories, music, plants, and the night sky keep those questions human.</p><p>This archive is my open notebook — part professional map, part collection of things that make life feel vivid.</p><a href={`mailto:${profile.primaryEmail}`} className="text-link">Write me a note <ArrowUpRight size={15}/></a></div>
    <div className="fact-stack">{facts.map(([label, value, detail]) => <div className="fact-row" key={label}><span className="fact-label">{label}</span><div><strong>{value}</strong><span>{detail}</span></div><ArrowUpRight size={16}/></div>)}</div>
  </div></section>
}

function ResearchSection() {
  const research = [
    { area: 'Computational biology', title: 'Bioinformatics & sequence analysis', note: 'A field of study and exploration, grounded in biological data and computation.' },
    { area: 'Molecular biology', title: 'The language of living systems', note: 'An ongoing academic interest in how molecular mechanisms shape biological function.' },
    { area: 'Next chapter', title: 'Postgraduate study in Germany', note: 'A stated aspiration to pursue further study and research in bioinformatics.' },
  ]
  return <section className="research-section section-pad" id="research"><SectionHeading eyebrow="03 / The research archive" title="Questions worth following."><p>Areas of interest and direction — not a claim of completed publications.</p></SectionHeading><div className="research-list">{research.map((item, i) => <article className="research-row" key={item.title}><span className="research-number">0{i + 1}</span><div className="research-main"><span className="eyebrow">{item.area}</span><h3>{item.title}</h3><p>{item.note}</p></div><span className="research-state">Exploring <span /></span></article>)}</div><p className="section-footnote">Publications, affiliations, and project-specific results will be added when confirmed.</p></section>
}

function ProjectsSection() {
  const projects = [
    { title: 'MK Momentos', type: 'Personal web archive', description: 'A small, interactive home for the scientific and personal things I want to keep close.', stack: ['React', 'TypeScript', 'Vite'] },
    { title: 'DNA Explorer', type: 'Sequence utility', description: 'A lightweight browser-based tool for basic sequence composition checks.', stack: ['Biology', 'Sequence analysis'] },
    { title: 'Protein Explorer', type: 'Sequence utility', description: 'An educational estimate of unmodified peptide molecular weight from a primary sequence.', stack: ['Biochemistry', 'Computation'] },
  ]
  return <section className="projects-section section-pad" id="projects"><SectionHeading eyebrow="04 / The digital workshop" title="Curiosity, made clickable."><p>Small tools and personal projects made to learn by doing.</p></SectionHeading><div className="project-grid">{projects.map((project, index) => <article className={`project-card project-card-${index + 1}`} key={project.title}><div className="project-card-top"><span className="project-type">{project.type}</span><span className="project-arrow"><ArrowUpRight size={17}/></span></div><div className="project-glyph">{index === 0 ? <span className="glyph-orbit">mk</span> : index === 1 ? <Dna size={34}/> : <FlaskConical size={32}/>}</div><h3>{project.title}</h3><p>{project.description}</p><div className="chip-row">{project.stack.map((tag) => <span className="chip" key={tag}>{tag}</span>)}</div></article>)}</div><a className="source-link" href={profile.github} target="_blank" rel="noreferrer"><ExternalLink size={16}/> GitHub profile <ExternalLink size={13}/></a></section>
}

function SkillsSection() {
  const categories = [
    { name: 'Programming', skills: ['Python', 'R', 'SQL', 'Java'] },
    { name: 'Biology', skills: ['Molecular biology', 'Bioinformatics', 'Sequence analysis'] },
    { name: 'Languages', skills: ['English', 'Hindi'] },
  ]
  return <section className="skills-section section-pad" id="skills"><SectionHeading eyebrow="05 / The toolkit" title="Tools for asking better questions."/><div className="skills-grid">{categories.map((category) => <article key={category.name}><h3>{category.name}</h3><div className="skill-pills">{category.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div><p className="section-footnote">A concise snapshot based on the details provided; proficiency levels are intentionally not guessed.</p></section>
}

function ResumeSection() {
  return <section className="resume-section section-pad" id="resume"><div><span className="eyebrow">06 / The professional archive</span><h2 className="font-serif">The longer story,<br /><em>still being written.</em></h2><p>Résumé details are not in the supplied material. Reach out directly for the latest academic and experience information.</p><a className="button button-outline" href={`mailto:${profile.primaryEmail}?subject=Resume%20request`}>Request résumé <Send size={15}/></a></div><div className="resume-note"><BookOpen size={25}/><strong>Education</strong><span>B.Tech · Bioinformatics</span><span>UPES, Dehradun</span><span className="resume-divider"/><strong>Next horizon</strong><span>Postgraduate research in Germany</span></div></section>
}

function ContactSection() {
  return <section className="contact-section section-pad" id="contact"><div className="contact-wash"/><span className="eyebrow">A good conversation can start anywhere</span><h2 className="font-serif">Have a question?<br /><em>Let&apos;s find out.</em></h2><p>For research, collaboration, or a note about something you read here.</p><div className="contact-actions"><a className="button button-light" href={`mailto:${profile.primaryEmail}`}>Email Manya <ArrowUpRight size={15}/></a><a className="contact-secondary" href={profile.github} target="_blank" rel="noreferrer"><ExternalLink size={16}/> GitHub <ExternalLink size={13}/></a></div><div className="email-alternates"><a href={`mailto:${profile.primaryEmail}`}>{profile.primaryEmail}</a><a href={`mailto:${profile.academicEmail}`}>{profile.academicEmail}</a></div></section>
}

function NetworkPlayground() {
  const [selectedNode, setSelectedNode] = useState('DNA')
  const nodes = [
    { id: 'DNA', x: 145, y: 76, label: 'DNA', detail: 'Stores sequence information.' },
    { id: 'RNA', x: 263, y: 136, label: 'RNA', detail: 'Carries and helps interpret genetic instructions.' },
    { id: 'Protein', x: 147, y: 199, label: 'Protein', detail: 'Performs many structural and functional roles.' },
    { id: 'Environment', x: 335, y: 72, label: 'Environment', detail: 'External conditions can influence biological systems.' },
    { id: 'Phenotype', x: 348, y: 218, label: 'Phenotype', detail: 'Observable characteristics emerge from complex interactions.' },
  ]
  const edges = [['DNA', 'RNA'], ['RNA', 'Protein'], ['Protein', 'Phenotype'], ['Environment', 'Phenotype'], ['DNA', 'Phenotype']]
  const active = nodes.find((node) => node.id === selectedNode)!
  return <section className="network-section section-pad" id="network-playground"><div className="network-heading"><div><span className="eyebrow">Scientific playground / networks</span><h2 className="font-serif">Follow a <em>connection.</em></h2></div><p>A simplified concept map for exploring relationships — illustrative, not experimental data.</p></div><div className="network-workspace"><div className="network-canvas" role="group" aria-label="Interactive biological concepts diagram">{edges.map(([from, to]) => { const a = nodes.find((node) => node.id === from)!; const b = nodes.find((node) => node.id === to)!; return <svg key={`${from}-${to}`} className="network-edge" viewBox="0 0 440 275" preserveAspectRatio="none" aria-hidden="true"><line x1={a.x} y1={a.y} x2={b.x} y2={b.y}/></svg> })}{nodes.map((node) => <button key={node.id} className={`network-node ${selectedNode === node.id ? 'selected' : ''}`} style={{ left: `${(node.x / 440) * 100}%`, top: `${(node.y / 275) * 100}%` }} onClick={() => setSelectedNode(node.id)}>{node.label}</button>)}</div><div className="network-inspector"><span className="eyebrow">Selected concept</span><h3>{active.label}</h3><p>{active.detail}</p><span className="network-disclaimer">Conceptual map · no biological measurements encoded</span></div></div></section>
}

function CodingGrandPrix() {
  const [copied, setCopied] = useState(false)
  const snippet = 'sequence = "ATGCGTACGTTAGC"\ngc = (sequence.count("G") + sequence.count("C")) / len(sequence)\nprint(f"GC content: {gc:.1%}")'
  const copySnippet = async () => {
    try { await navigator.clipboard.writeText(snippet); setCopied(true); window.setTimeout(() => setCopied(false), 1800) }
    catch { setCopied(false) }
  }
  return <section className="coding-section section-pad" id="coding-grand-prix"><div className="network-heading"><div><span className="eyebrow">Scientific playground / coding</span><h2 className="font-serif">The coding <em>grand prix.</em></h2></div><p>A tiny bioinformatics pit stop: read the logic, copy the snippet, and follow along in your own Python environment.</p></div><article className="code-card"><div className="code-toolbar"><div><span className="code-lights"><i/><i/><i/></span><span>gc_content.py</span></div><button onClick={copySnippet} aria-label="Copy Python code"><span>{copied ? 'Copied' : 'Copy code'}</span><Command size={13}/></button></div><pre aria-label="Python code example"><code>{snippet}</code></pre><div className="code-output"><span>OUTPUT</span><code>GC content: 42.9%</code></div><p className="code-note">Example sequence and result are calculated from the displayed snippet.</p></article></section>
}

function NotebookSection() {
  return <section className="notebook-section section-pad" id="notebook"><div className="notebook-paper"><span className="eyebrow">Scientific notebook</span><h2 className="font-serif">Questions first.<br/><em>Answers, eventually.</em></h2><p>Research notes and lab observations have not been provided. This public notebook is intentionally empty until there&apos;s material that is appropriate to share.</p><span className="notebook-rule">Private or unpublished research is never added here.</span></div><div className="notebook-side"><BookOpen size={23}/><span>Field notes</span><strong>Awaiting owner-provided material</strong></div></section>
}

function PoetrySection() {
  return <section className="poetry-section section-pad" id="poetry"><SectionHeading eyebrow="08 / Ink & echoes" title="Poems, in their own time."><p>Four titles are named in the brief; the original poems themselves weren&apos;t included.</p></SectionHeading><div className="poem-list">{poems.map((poem, index) => <article key={poem.slug} className="poem-row"><span className="poem-index">0{index + 1}</span><div><h3>{poem.title}</h3><p>{poem.body ? 'Original poem' : 'Original poem pending source text'}</p></div><Link aria-label={`Open ${poem.title}`} to={`/poetry/${poem.slug}`}><ArrowUpRight size={17}/></Link></article>)}</div><div className="poetry-note"><span className="note-star">✳</span><p>The titles have a place here; their words deserve to come from you, not from a guess.</p></div></section>
}

function PoetryPage() {
  const { slug } = useParams()
  const poem = poems.find((item) => item.slug === slug)
  if (!poem) return <main className="not-found"><h1>That page wandered off.</h1><Link className="text-link" to="/">Back to the archive <ArrowRight size={15}/></Link></main>
  return <main className="detail-page"><Link className="back-link" to="/#poetry"><ArrowLeft size={15}/> Back to Ink & Echoes</Link><div className="detail-hero"><span className="eyebrow">Ink & echoes · Original poetry</span><h1 className="font-serif">{poem.title}</h1>{poem.body ? <div className="poem-content" dangerouslySetInnerHTML={{ __html: poem.bodyHtml }} /> : <p>{blankNote}</p>}<a className="button button-outline" href={`mailto:${profile.primaryEmail}?subject=${encodeURIComponent(`Poem: ${poem.title}`)}`}>Share the original text <Send size={14}/></a></div></main>
}

function MotorsportSection() {
  const [pitMessage, setPitMessage] = useState('A small nod to the home team: Red Bull Racing.')
  const revealRaceNote = () => setPitMessage('Lights out, and into the archives. Interlagos is the favourite circuit.')
  return <>
    <section className="motorsport-section section-pad" id="pit-wall"><div className="motorsport-header"><div><span className="eyebrow">The pit wall / motorsport</span><h2 className="font-serif">A little <em>race-day energy.</em></h2></div><button className="button button-outline" onClick={revealRaceNote}>Radio check <ArrowUpRight size={14}/></button></div><div className="driver-grid">{motorsport.drivers.map((driver) => <article className="driver-card" key={driver.name}><span className="driver-number">{driver.number}</span><div><span className="eyebrow">{driver.team}</span><h3>{driver.name}</h3></div><span className="driver-caption">Favourite driver</span></article>)}</div><div className="team-strip"><strong>{motorsport.team}</strong><span>Favourite team</span><i/><strong>{motorsport.circuit}</strong><span>Favourite circuit</span></div><p className="race-message" aria-live="polite">{pitMessage}</p></section>
    <section className="garage-section section-pad" id="garage"><div className="garage-heading"><div><span className="eyebrow">Under the hood / dream garage</span><h2 className="font-serif">Two machines.<br/><em>One someday garage.</em></h2></div><p>Dream vehicles, not owned vehicles.</p></div><div className="garage-grid">{motorsport.dreamGarage.map((vehicle, index) => <article className="garage-card" key={vehicle.name}><div className={`garage-silhouette vehicle-${index}`} aria-hidden="true"><span>{index === 0 ? '918' : 'S 1000 RR'}</span></div><div className="garage-caption"><span className="eyebrow">{vehicle.type} · {vehicle.finish}</span><h3>{vehicle.name}</h3><span className="garage-status">Dream garage · not an ownership claim</span></div></article>)}</div></section>
  </>
}

function GreenhouseSection() {
  const [discoveryOpen, setDiscoveryOpen] = useState(false)
  return <section className="greenhouse-section section-pad" id="greenhouse"><div className="greenhouse-art" aria-hidden="true"><div className="greenhouse-window"><span className="window-cross"/><div className="plant plant-one"><i/><i/><i/><i/></div><div className="plant plant-two"><i/><i/><i/></div><div className="pot pot-one"/><div className="pot pot-two"/></div></div><div className="greenhouse-copy"><span className="eyebrow">12 / The greenhouse</span><h2 className="font-serif">A little room<br /><em>to grow.</em></h2><p>Plant notes and personal species can be added when the details are ready.</p><button type="button" className="button button-outline" aria-expanded={discoveryOpen} aria-controls="plant-discovery" onClick={() => setDiscoveryOpen((open) => !open)}>{discoveryOpen ? 'Close the discovery' : 'Find a plant fact'} <Leaf size={15}/></button>{discoveryOpen && <p className="plant-discovery" id="plant-discovery" role="status">Phototropism is a growth response that helps plant shoots orient toward light.</p>}</div></section>
}

function PersonalCollection({ onPlaylist }: { onPlaylist: () => void }) {
  const [destination, setDestination] = useState(destinations[0].id)
  const [activeBook, setActiveBook] = useState<string | null>(null)
  const selected = destinations.find((place) => place.id === destination) ?? destinations[0]
  return <>
    <section className="eras-section section-pad" id="eras"><SectionHeading eyebrow="09 / My eras" title="A life with a few open tabs."/><div className="era-grid">{interests.map((interest, index) => <article className={`era-card era-${index}`} key={interest.label}><span className="era-index">0{index + 1}</span><div><h3>{interest.label}</h3><p>{interest.detail}</p></div><ArrowUpRight size={16}/></article>)}</div></section>
    <MotorsportSection/>
    <section className="listening-section section-pad" id="listening-room"><div className="listening-intro"><span className="eyebrow">10 / The listening room</span><h2 className="font-serif">A soundtrack<br /><em>for the in-between.</em></h2><p>Three songs with a special place in the rotation.</p><button className="button button-primary" onClick={onPlaylist}>Open my playlist <ExternalLink size={14}/></button></div><div className="track-list">{songs.map((song, index) => <div className="track-row" key={song.title}><span className="track-index">0{index + 1}</span><div><strong>{song.title}</strong><span>{song.artist}</span></div><span className="track-note">on repeat</span></div>)}<a className="track-footer" href={profile.spotify} target="_blank" rel="noreferrer">Find me on Spotify <ArrowUpRight size={14}/></a><div className="spotify-embed"><iframe title="Manya Kalra&apos;s featured Spotify playlist" src="https://open.spotify.com/embed/playlist/6wWlf9IqY4NdSs3canMZ0Z?utm_source=generator" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin"/></div></div><div className="album-row" id="vinyl">{albums.map((album) => <article className="album-card" key={album.title}><div className="vinyl-disc"><span /></div><span className="eyebrow">{album.note}</span><h3>{album.title}</h3><p>{album.artist}</p></article>)}</div></section>
    <section className="books-section section-pad" id="books"><SectionHeading eyebrow="11 / Between the pages" title="A few well-loved pages."/><div className="book-grid">{books.map((book, index) => <article className={`book-item book-${index}`} key={book.title}><button type="button" className="book-cover" aria-expanded={activeBook === book.title} aria-label={`${activeBook === book.title ? 'Hide' : 'Show'} details for ${book.title}`} onClick={() => setActiveBook((current) => current === book.title ? null : book.title)}><div className="cover-rule"/><span>{book.title}</span><small>{book.author}</small></button><div className="book-caption"><h3>{book.title}</h3><p>{book.author}</p>{activeBook === book.title && <span className="book-note" role="status">{book.note}</span>}</div></article>)}</div></section>
    <GreenhouseSection/>
    <ObservatorySection/>
    <AtlasSection selected={selected} destination={destination} onDestination={setDestination}/>
    <section className="future-postcard section-pad" id="postcards"><div className="postcard-mark">GREETINGS<br/>FROM<br/><span>SOMEDAY</span></div><div><span className="eyebrow">14 / Postcards from the future</span><h2 className="font-serif">Places I haven&apos;t<br /><em>been yet.</em></h2><p>A wish list, not a travel diary. These are places I&apos;m hoping to meet for myself.</p><SectionLink id="atlas">Browse the atlas</SectionLink></div></section>
    <section className="bucket-section section-pad" id="bucket-list"><SectionHeading eyebrow="15 / The bucket list" title="For the someday list."/><div className="bucket-list"><div><span>01</span><p>Explore the world and keep a record of the places that stay with me.</p></div><div><span>02</span><p>Pursue postgraduate study in bioinformatics in Germany.</p></div><div><span>03</span><p>Keep learning across science, stories, and whatever sparks curiosity next.</p></div></div></section>
    <section className="thoughts-section section-pad" id="midnight-thoughts"><span className="eyebrow">16 / Midnight thoughts</span><blockquote>“A life can hold both a research question and a song you can&apos;t stop replaying.”</blockquote><p>an original line for this archive · not a sourced quotation</p></section>
    <section className="journal-section section-pad" id="journal"><div className="journal-heading"><div><span className="eyebrow">17 / The Momentos journal</span><h2 className="font-serif">A place for<br /><em>the little things.</em></h2></div><p>Notes from the lab, from a good book, from a day worth remembering.</p></div>{journal.length ? <div className="journal-grid">{journal.map((entry) => <article className="journal-entry" key={entry.slug}><span className="eyebrow">{entry.data.date ?? 'Momentos journal'}</span><h3>{entry.title}</h3>{entry.body ? <div className="journal-entry-content" dangerouslySetInnerHTML={{ __html: entry.bodyHtml }} /> : <p>{entry.data.description ?? blankNote}</p>}</article>)}</div> : <div className="journal-empty"><BookOpen size={21}/><strong>The notebook is open.</strong><span>{blankNote}</span></div>}</section>
    <section className="momentos-section section-pad" id="momentos-jar"><div><span className="eyebrow">18 / Momentos jar</span><h2 className="font-serif">Little things<br /><em>worth keeping.</em></h2><p>A collection of tiny joys can make an ordinary day feel like a story.</p></div><div className="jar-illustration" aria-label="Illustration of a jar collecting moments"><div className="jar-lid"/><div className="jar-body"><span>✳</span><span>·</span><span>✦</span><span>·</span><span>✳</span><i>good things, kept close</i></div></div></section>
    <section className="currently-section section-pad" id="currently"><SectionHeading eyebrow="19 / Currently" title="A small now, not a forever."/><div className="currently-grid"><div><span>Reading</span><strong>Afterlife</strong><small>J.T. Geissinger</small></div><div><span>Studying</span><strong>Bioinformatics</strong><small>UPES, Dehradun</small></div><div><span>Looking forward to</span><strong>What comes next</strong><small>One question at a time</small></div></div></section>
  </>
}

function ObservatorySection() {
  const constellations = [
    { name: 'Orion', detail: 'Three bright stars form Orion’s Belt, a familiar marker in the winter sky of the Northern Hemisphere.' },
    { name: 'Lyra', detail: 'Lyra is a small constellation whose brightest star, Vega, is one point of the Summer Triangle.' },
    { name: 'Ursa Minor', detail: 'Polaris lies close to the north celestial pole; despite its fame, it is not the night sky’s brightest star.' },
  ]
  const [selected, setSelected] = useState(constellations[0])
  return <section className="observatory-section section-pad" id="observatory"><div><span className="eyebrow">13 / The midnight observatory</span><h2 className="font-serif">Somewhere,<br /><em>the sky keeps a diary.</em></h2><p>Choose a constellation for a small astronomy note. The illustration is conceptual and not to scale.</p><div className="constellation-picker" role="group" aria-label="Choose a constellation">{constellations.map((item) => <button key={item.name} type="button" className="constellation-choice" aria-pressed={selected.name === item.name} onClick={() => setSelected(item)}>{item.name}</button>)}</div><p className="constellation-note" aria-live="polite"><strong>{selected.name}.</strong> {selected.detail}</p></div><div className="star-map" role="img" aria-label="Illustrative star map, not an astronomical chart"><span className="star star-a"/><span className="star star-b"/><span className="star star-c"/><span className="star star-d"/><span className="star star-e"/><span className="star star-f"/><svg viewBox="0 0 260 180" aria-hidden="true"><path d="m32 120 63-65 59 52 65-70m-124 18 69 113"/></svg><span className="constellation-label">curiositas · 01</span></div></section>
}

function AtlasSection({ selected, destination, onDestination }: { selected: typeof destinations[number]; destination: string; onDestination: (id: string) => void }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    if (!lightboxOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [lightboxOpen])

  const selectOnKeyboard = (event: ReactKeyboardEvent<SVGGElement>, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onDestination(id)
    }
  }

  return <section className="atlas-section section-pad" id="atlas">
    <div className="atlas-heading"><div><span className="eyebrow">14 / The atlas</span><h2 className="font-serif">Somewhere, <em>next.</em></h2></div><p>Dream destinations, marked on a local world map. These are future hopes, not a travel diary.</p></div>
    <div className="atlas-layout">
      <div className="world-map" role="group" aria-label="Interactive world map of future destinations">
        <ComposableMap width={800} height={350} projection="geoNaturalEarth1" projectionConfig={{ scale: 145 }}>
          <Geographies geography={worldAtlasData}>
            {({ geographies }) => geographies.map((geography) => <Geography key={geography.rsmKey} geography={geography} className="world-map-country" />)}
          </Geographies>
          {destinations.map((place) => <Marker key={place.id} coordinates={place.coordinates}>
            <g className={`world-map-marker ${destination === place.id ? 'selected' : ''}`} role="button" tabIndex={0} aria-label={`Select ${place.name} on the map`} aria-pressed={destination === place.id} onClick={() => onDestination(place.id)} onKeyDown={(event) => selectOnKeyboard(event, place.id)}>
              <circle r={destination === place.id ? 6 : 4} />
              <text x={9} y={3}>{place.name}</text>
            </g>
          </Marker>)}
        </ComposableMap>
      </div>
      <div className="destination-tabs" role="group" aria-label="Choose a future destination">{destinations.map((place) => <button type="button" aria-pressed={destination === place.id} className={destination === place.id ? 'destination-tab active' : 'destination-tab'} key={place.id} onClick={() => onDestination(place.id)}>{place.name}<ArrowUpRight size={14}/></button>)}</div>
      <article className="destination-detail" id="destination-panel">
        <figure className="destination-photo">
          <button type="button" className="destination-photo-trigger" onClick={() => setLightboxOpen(true)} aria-label={`Enlarge photograph: ${selected.photo.title}`}>
            <img src={selected.photo.src} alt={selected.photo.alt} loading="lazy" decoding="async" />
            <span className="photo-open-label">View photograph <ArrowUpRight size={14}/></span>
          </button>
          <figcaption className="image-credit">Photo: {selected.photo.photographer} · <a href={selected.photo.sourceUrl} target="_blank" rel="noreferrer">Source</a> · <a href={selected.photo.licenseUrl} target="_blank" rel="noreferrer">{selected.photo.license}</a></figcaption>
        </figure>
        <div className="destination-copy"><span className="eyebrow">{selected.id === 'germany' ? 'The study-abroad dream' : 'On the someday list'}</span><h3>{selected.name}</h3><p>{selected.purpose}</p><span className="landmark-label">Places on the list</span><ul>{selected.landmarks.map((landmark) => <li key={landmark}>{landmark}</li>)}</ul></div>
      </article>
    </div>
    {lightboxOpen && <div className="modal-backdrop lightbox-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLightboxOpen(false) }}>
      <section className="destination-lightbox" role="dialog" aria-modal="true" aria-labelledby="destination-lightbox-title">
        <div className="lightbox-toolbar"><div><span className="eyebrow">A future place</span><h2 id="destination-lightbox-title">{selected.photo.title}</h2></div><button type="button" className="icon-button" onClick={() => setLightboxOpen(false)} aria-label="Close photograph"><X size={18}/></button></div>
        <img src={selected.photo.src} alt={selected.photo.alt} />
        <p>Photograph by {selected.photo.photographer}. <a href={selected.photo.sourceUrl} target="_blank" rel="noreferrer">View source</a> · <a href={selected.photo.licenseUrl} target="_blank" rel="noreferrer">{selected.photo.license}</a></p>
      </section>
    </div>}
  </section>
}

function QuoteArchive() {
  const [featured, setFeatured] = useState(quoteThemes[0])
  const discoverAnother = () => {
    const alternatives = quoteThemes.filter((quote) => quote.source !== featured.source)
    setFeatured(alternatives[Math.floor(Math.random() * alternatives.length)] ?? quoteThemes[0])
  }
  return <section className="quotes-section section-pad" id="words"><SectionHeading eyebrow="20 / Words I carry" title="Thoughts that leave a little echo."><p>Source names and themes, not invented verbatim quotations.</p></SectionHeading><article className="quote-discovery" aria-live="polite"><div><span className="eyebrow">A thought to carry</span><p>{featured.thought}</p><span className="quote-source">{featured.source}</span></div><button type="button" className="button button-outline" onClick={discoverAnother}>Find another thought <ArrowUpRight size={14}/></button></article><div className="quote-grid">{quoteThemes.map((quote, index) => <article className="quote-card" key={quote.source}><span className="quote-mark">“</span><p>{quote.thought}</p><span className="quote-source">{quote.source}</span><small>{quote.kind}</small><span className="quote-index">{String(index + 1).padStart(2, '0')}</span></article>)}</div></section>
}

function Footer() {
  return <footer className="site-footer"><a className="footer-brand" href="#top">mk<span>momentos.</span></a><p>{profile.signoff}</p><div className="footer-right"><span>© {new Date().getFullYear()} Manya Kalra</span><a href={`mailto:${profile.primaryEmail}`}>Say hello <ArrowUpRight size={13}/></a></div></footer>
}

function ArchivePage({ onSearch, onConsole, onPlaylist }: { onSearch: () => void; onConsole: () => void; onPlaylist: () => void }) {
  return <><SiteHeader onSearch={onSearch} onConsole={onConsole}/><main><Hero/><IntroSection/><AboutSection/><ResearchSection/><ProjectsSection/><SkillsSection/><div id="curious-lab"><Suspense fallback={<div className="science-loading section-pad" aria-live="polite">Preparing the sequence tools…</div>}><ScienceToolkit/></Suspense></div><NetworkPlayground/><Suspense fallback={<div className="science-loading section-pad" aria-live="polite">Preparing the data chart…</div>}><DataPlayground/></Suspense><CodingGrandPrix/><NotebookSection/><ResumeSection/><PersonalCollection onPlaylist={onPlaylist}/><PoetrySection/><QuoteArchive/><ContactSection/><SectionDirectory/></main><Footer/></>
}

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const matches = useMemo(() => query.trim() ? sections.filter((section) => `${section.title} ${section.eyebrow} ${section.universe}`.toLowerCase().includes(query.toLowerCase())) : [], [query])
  if (!open) return null
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-title"><div className="modal-top"><span id="search-title">Search the archive</span><button className="icon-button" onClick={onClose} aria-label="Close search"><X size={18}/></button></div><div className="search-box"><Search size={17}/><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “poetry” or “DNA”…" aria-label="Search topics"/><kbd>ESC</kbd></div><div className="search-results">{query && matches.length === 0 ? <p className="search-empty">No matching section yet. Try a different word.</p> : matches.map((section) => <a onClick={onClose} href={`#${section.id}`} key={section.id}><span><small>{section.universe}</small><strong>{section.title}</strong></span><ArrowUpRight size={15}/></a>)}{!query && <p className="search-empty">Search across the professional, scientific, and personal archive.</p>}</div><div className="search-hint"><span>ESC</span> to close <span>↵</span> select a section</div></section></div>
}

function CommandPrompt({ open, onClose, onSearch }: { open: boolean; onClose: () => void; onSearch: () => void }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>(['Welcome to the Momentos prompt.', 'Type help to see the available commands.'])
  const handleCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const command = input.trim().toLowerCase()
    if (!command) return
    let response = 'Command not found. Type help to see what this little prompt can do.'
    if (command === 'help') response = 'help · about · ls · search · contact · clear'
    if (command === 'about') response = 'A personal archive by Manya Kalra — bioinformatics, science, and small moments.'
    if (command === 'ls') response = 'professional/   scientific/   personal/   curiosities/'
    if (command === 'contact') response = `Email: ${profile.primaryEmail}`
    if (command === 'lights out' || command === 'lightsout') response = 'The pit wall is listening. Remember: this is a personal archive, not a live timing feed.'
    if (command === 'reputation') response = 'A quiet nod to a favourite era. No lyrics, just a little midnight atmosphere.'
    if (command === 'bloom') { response = 'A small botanical discovery is waiting in the greenhouse.'; window.location.hash = 'greenhouse' }
    if (command === 'search') { response = 'Opening the archive search…'; onSearch(); onClose() }
    setHistory((items) => command === 'clear' ? [] : [...items, `› ${command}`, response])
    setInput('')
  }
  if (!open) return null
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="terminal-modal" role="dialog" aria-modal="true" aria-labelledby="terminal-title"><div className="terminal-bar"><div className="terminal-lights"><i/><i/><i/></div><span id="terminal-title"><Terminal size={14}/> momentos — prompt</span><button onClick={onClose} aria-label="Close prompt"><X size={17}/></button></div><div className="terminal-content" aria-live="polite">{history.map((line, index) => <p className={line.startsWith('›') ? 'terminal-command' : ''} key={`${line}-${index}`}>{line}</p>)}</div><form className="terminal-form" onSubmit={handleCommand}><span>guest@momentos:~$</span><input aria-label="Enter a prompt command" autoFocus value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)) event.preventDefault() }} autoComplete="off"/><button type="submit" aria-label="Run command"><ArrowRight size={15}/></button></form><p className="terminal-disclaimer">A playful navigation prompt. It does not run shell commands or access your device.</p></section></div>
}

function ScrollToTop() {
  const location = useLocation()
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname, location.hash])
  return null
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [consoleOpen, setConsoleOpen] = useState(false)
  const navigate = useNavigate()
  const openSearch = () => { setConsoleOpen(false); setSearchOpen(true) }
  const openConsole = () => { setSearchOpen(false); setConsoleOpen(true) }
  const playPlaylist = () => window.open(profile.playlist, '_blank', 'noopener,noreferrer')
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setSearchOpen(false); setConsoleOpen(false) }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch() }
      if ((event.metaKey || event.ctrlKey) && event.key === '`') { event.preventDefault(); openConsole() }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])
  return <> 
    <ScrollToTop/>
    <AnimatePresence mode="wait"><Routes location={useLocation()} key={useLocation().pathname}><Route path="/" element={<ArchivePage onSearch={openSearch} onConsole={openConsole} onPlaylist={playPlaylist}/>}/><Route path="/poetry/:slug" element={<><SiteHeader onSearch={openSearch} onConsole={openConsole}/><PoetryPage/><Footer/></>}/><Route path="*" element={<main className="not-found"><span className="eyebrow">Lost in the archive</span><h1 className="font-serif">This page hasn&apos;t<br/><em>found its orbit.</em></h1><Link className="button button-primary" to="/">Back to the beginning <ArrowRight size={15}/></Link></main>}/></Routes></AnimatePresence>
    <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)}/><CommandPrompt open={consoleOpen} onClose={() => setConsoleOpen(false)} onSearch={openSearch}/>
    <button className="floating-top" onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} aria-label="Back to top"><ChevronDown size={16}/></button>
  </>
}
