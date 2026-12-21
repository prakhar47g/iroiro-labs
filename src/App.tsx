import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from 'motion/react'
import { collections } from './content'
import { archivePath, projects, projectName } from './projects'
import { Collaborations, ProjectDetail, ProjectGrid } from './Collaborations'

const email = 'studio@iroiro.in'
const textileLibraryPath = '/textile-library/'
const nav = [
  ['Textile Library', textileLibraryPath],
  ['Collaborations', archivePath],
  ['Research', '/#research'],
  ['About', '/#about'],
]

function Header({ enquire, active }: { enquire: () => void, active?: string }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <a className="header-logo" href={active ? '/' : '#top'} aria-label="IRO IRO home" onClick={() => setOpen(false)}>
        <img src="/logo.svg" alt="" />
      </a>
      <button ref={toggle} className="toggle" aria-controls="nav" aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
        {nav.map(([label, href]) =>
          <a key={href} href={href} aria-current={href === active ? 'page' : undefined}
            onClick={() => setOpen(false)}>{label}</a>
        )}
      </nav>
      <button className="link contact" onClick={() => { setOpen(false); enquire() }}>
        Work with us
      </button>
    </header>
  )
}

const heroCopy = {
  opening: 'IRO IRO is an independent textile innovation studio working at the intersection of craft, circularity and design.',
  studio: 'In our studio, a scrap of colour can set the rhythm of a stripe. A change in the weave can give the same material an entirely different weight and drape.',
  closing: 'We design textiles for fashion and interiors that still carry the character of the cloth they came from.',
}
const fullHeroCopy = Object.values(heroCopy).join(' ')
const heroLetterCount = Array.from(fullHeroCopy).length

function HeroLetter({ character, index, progress }: {
  character: string
  index: number
  progress: MotionValue<number>
}) {
  const duration = heroLetterCount > 1 ? 2 / (heroLetterCount - 1) : 1
  const start = heroLetterCount > 1
    ? (index / (heroLetterCount - 1)) * (1 - duration) * 0.85
    : 0
  const end = Math.min(1, start + duration)
  const color = useTransform(progress, [start, end], ['#6f6f6f', '#0f0e0e'])

  return <motion.span style={{ '--intro-letter-color': color } as MotionStyle}>{character}</motion.span>
}

function HeroCopySegment({ text, offset, progress }: {
  text: string
  offset: number
  progress: MotionValue<number>
}) {
  return <>{Array.from(text).map((character, index) => (
    <HeroLetter key={index} character={character} index={offset + index} progress={progress} />
  ))}</>
}

function Hero() {
  const paragraph = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: paragraph,
    offset: ['start end', 'end start'],
  })
  const studioOffset = Array.from(heroCopy.opening).length + 1
  const closingOffset = studioOffset + Array.from(heroCopy.studio).length + 1

  return (
    <section id="research" className="hero wrap" aria-label="Studio introduction">
      <p ref={paragraph}>
        <span className="visually-hidden">{fullHeroCopy}</span>
        <span aria-hidden="true">
          <span className="hero-opening">
            <HeroCopySegment text={heroCopy.opening} offset={0} progress={scrollYProgress} />
          </span>{' '}
          <HeroCopySegment text={heroCopy.studio} offset={studioOffset} progress={scrollYProgress} />{' '}
          <span className="hero-closing">
            <HeroCopySegment text={heroCopy.closing} offset={closingOffset} progress={scrollYProgress} />
          </span>
        </span>
      </p>
    </section>
  )
}

function Gallery({ select }: { select: (index: number) => void }) {
  return (
    <div className="gallery">
      {collections.map((item, i) =>
        <button key={item.name} onClick={() => select(i)}>
          <span className="photo"><img src={'/images/' + item.image + '.webp'} alt="" loading="lazy" /></span>
          <span className="caption">{item.name}</span>
          <small className="textile-details">
            <span className="textile-spec-row">
              <span>{item.texture}</span>
              <span className="textile-price">${item.pricePerMetre}/m</span>
            </span>
            <span>{item.gsm} gsm</span>
          </small>
        </button>
      )}
    </div>
  )
}

function About() {
  return (
    <section id="about" className="split">
      <img loading="lazy" src="/images/team.webp" alt="Members of IRO IRO’s artisan community in Rajasthan" />
      <div className="split-content">
        <h2>About IRO IRO</h2>
        <p>Founded by Bhaavya Goenka in 2017, IRO IRO works with weavers, dyers and tailors across Rajasthan to give textile offcuts a second life.</p>
        <a className="link" href="https://iroiro.in/pages/sustainability">Our circular process</a>
      </div>
    </section>
  )
}

function Home({ selectCollection }: {
  selectCollection: (index: number) => void
}) {
  useEffect(() => {
    // Cross-page links can arrive before the home sections have mounted.
    const sectionId = window.location.hash.slice(1)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <main>
      <section className="hero-image" aria-labelledby="page-title">
        <img src="/images/heather-and-cloth.webp" alt="A field of purple heather beside folds of dark woven cloth" fetchPriority="high" />
        <div className="hero-caption">
          <h1 className="hero-image-title" id="page-title">Waste is a starting point</h1>
        </div>
      </section>
      <Hero />
      <section className="wrap" id="textiles">
        <div className="section-heading">
          <h2>Textile collections</h2>
          <a className="link" href={textileLibraryPath}>View textile library</a>
        </div>
        <Gallery select={selectCollection} />
      </section>
      <section className="wrap" id="projects">
        <div className="section-heading">
          <h2>Selected collaborations</h2>
          <a className="link" href={archivePath}>View all</a>
        </div>
        <ProjectGrid items={projects.slice(0, 3)} />
      </section>
      <About />
    </main>
  )
}

function Modal({ children, close }: { children: ReactNode, close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="modal-title" onCancel={close}
      onClick={event => { if (event.target === dialog.current) close() }}>
      <div className="dialog-inner">
        <button className="close" aria-label="Close" onClick={close}><X /></button>
        {children}
      </div>
    </dialog>
  )
}

function Enquiry({ topic }: { topic: string }) {
  const [brief, setBrief] = useState('')
  const [subject, setSubject] = useState(topic)
  const url = 'mailto:' + email + '?subject=' + encodeURIComponent(subject.trim() || 'New project') +
    '&body=' + encodeURIComponent('Hello IRO IRO,\n\n' + brief)
  return (
    <div className="enquiry">
      <h2 id="modal-title">Work with us</h2>
      <p>For custom textiles, wholesale or collaborations, write to our Jaipur studio.</p>
      <label>Enquiry<input value={subject} onChange={e => setSubject(e.target.value)} maxLength={120} /></label>
      <label>Project brief<textarea placeholder="Tell us about your ideas, quantities and timeline." rows={5}
        value={brief} onChange={e => setBrief(e.target.value)} maxLength={800} /></label>
      <a className="button dark" href={url}>Open in email app</a>
      <a className="link" href={'mailto:' + email}>{email}</a>
    </div>
  )
}

function Footer({ enquire }: { enquire: () => void }) {
  return (
    <footer className="wrap" id="contact">
      <div className="footer-links">
        <a className="logo" href={active ? '/' : '#top'}><img src="/logo.svg" alt="IRO IRO home" /></a>
        <div>
          <h2>Studio</h2>
          {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>
        <address>
          <h2>Jaipur, India</h2>
          <a href={'mailto:' + email}>{email}</a>
          <a href="tel:+919829305825">+91 98293 05825</a>
          <button onClick={enquire}>Work with us</button>
        </address>
        <div>
          <h2>Elsewhere</h2>
          <a href="https://www.instagram.com/iroiro.in/">Instagram</a>
          <a href="https://iroiro.in/">Shop IRO IRO</a>
        </div>
      </div>
      <div className="bottom">
        <span>© IRO IRO Labs</span>
        <a className="link" href="#top">Back to top</a>
      </div>
    </footer>
  )
}

type Panel = { type: 'collection', index: number } | { type: 'enquiry', topic: string }

const path = window.location.pathname.replace(/\/(index\.html)?$/, '') + '/'
const project = projects.find(item => path === archivePath + item.slug + '/')
const active = path === textileLibraryPath ? textileLibraryPath : path.startsWith(archivePath) ? archivePath : undefined

export default function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const enquire = (topic = 'New project') => setPanel({ type: 'enquiry', topic })
  const selectCollection = (index: number) => setPanel({ type: 'collection', index })
  const item = panel?.type === 'collection' ? collections[panel.index] : null

  useEffect(() => {
    if (import.meta.env.DEV && active === archivePath) {
      const title = project ? projectName(project) + ' — ' + project.title : 'Collaborations'
      document.title = title + ' — IRO IRO Labs'
    }
  }, [])

  return (
    <div id="top" className={active === archivePath ? 'collaborations-page' : active ? undefined : 'home-page'}>
      <Header enquire={enquire} active={active} />
      {active === textileLibraryPath && (
        <main className="textile-library wrap" aria-labelledby="page-title">
          <h1 id="page-title">Textile Library</h1>
          <Gallery select={selectCollection} />
        </main>
      )}
      {project && <ProjectDetail project={project} enquire={enquire} />}
      {active === archivePath && !project && <Collaborations />}
      {!active && <Home selectCollection={selectCollection} />}
      <Footer enquire={enquire} />
      {panel && (
        <Modal key={panel.type} close={() => setPanel(null)}>
          {panel.type === 'enquiry' ? <Enquiry topic={panel.topic} /> : item && (
            <div className="detail">
              <img src={'/images/' + item.image + '.webp'} alt={item.name} />
              <div>
                <small>Textile Library</small>
                <h2 id="modal-title">{item.name}</h2>
                <p>{item.description}</p>
                <button className="link" onClick={() => enquire(item.name + ' samples')}>Enquire about swatches and metres</button>
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  )
}
