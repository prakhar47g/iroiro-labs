import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Menu, X } from 'lucide-react'
import { collections } from './content'
import { archivePath, projects, projectName } from './projects'
import { aboutPath, footerNav, libraryPath, mainNav, processPath, shopPath } from './navigation'
import { Collaborations, ProjectDetail, ProjectGrid } from './Collaborations'

const email = 'studio@iroiro.in'

function Header({ enquire, active }: { enquire: () => void, active?: string }) {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [groupOffsets, setGroupOffsets] = useState<Record<string, number>>({})
  const headerRef = useRef<HTMLElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const toggle = useRef<HTMLButtonElement>(null)
  const groups = mainNav.filter(item => item.children)
  const closeMenus = () => {
    setOpen(false)
    setMenuOpen(false)
  }

  useEffect(() => {
    let active = true
    const measure = () => {
      const header = headerRef.current
      if (!header || !active) return
      const headerLeft = header.getBoundingClientRect().left
      const next: Record<string, number> = {}
      for (const item of groups) {
        const link = linkRefs.current[item.label]
        if (link) next[item.label] = link.getBoundingClientRect().left - headerLeft
      }
      setGroupOffsets(next)
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => {
      active = false
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <header ref={headerRef} onKeyDown={event => {
      if (event.key === 'Escape' && (open || menuOpen)) {
        if (open) {
          setOpen(false)
          toggle.current?.focus()
        }
        setMenuOpen(false)
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeMenus()
    }} onMouseLeave={() => setMenuOpen(false)}>
      <a className="header-logo" href={active ? '/' : '#top'} aria-label="IRO IRO home" onClick={closeMenus}
        onMouseEnter={() => setMenuOpen(false)} onFocus={() => setMenuOpen(false)}>
        <img src="/logo.svg" alt="" />
      </a>
      <button ref={toggle} className="toggle" aria-controls="nav" aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => {
          setMenuOpen(false)
          setOpen(!open)
        }}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="nav" className={open ? 'open' : ''} aria-label="Main" onMouseLeave={() => setMenuOpen(false)}>
        <ul className="nav-list">
          {mainNav.map(item =>
            <li key={item.label} className="nav-item" onMouseEnter={() => {
              if (item.children) setMenuOpen(true)
            }}>
              <a ref={element => { linkRefs.current[item.label] = element }}
                className="nav-link" href={item.href}
                aria-current={active === item.label ? 'page' : undefined}
                onFocus={() => {
                  if (item.children) setMenuOpen(true)
                }}
                onClick={closeMenus}>{item.label}</a>
              {item.children && (
                <ul className="nav-children">
                  {item.children.map(child =>
                    <li key={child.href}><a href={child.href} onClick={closeMenus}>{child.label}</a></li>
                  )}
                </ul>
              )}
            </li>
          )}
          <li className="nav-item" onMouseEnter={() => setMenuOpen(false)}>
            <button className="link contact" onClick={() => { closeMenus(); enquire() }}
              onMouseEnter={() => setMenuOpen(false)} onFocus={() => setMenuOpen(false)}>
              Work with us
            </button>
          </li>
        </ul>
        <div className={`mega-menu${menuOpen ? ' open' : ''}`}>
          <div className="mega-groups">
            {groups.map((item, index) => {
              const left = groupOffsets[item.label] ?? 0
              const nextLeft = index < groups.length - 1 ? groupOffsets[groups[index + 1].label] : undefined
              return (
                <div key={item.label} className="mega-group" style={{
                  marginLeft: index === 0 ? left : undefined,
                  width: nextLeft === undefined ? undefined : Math.max(0, nextLeft - left),
                }}>
                  {item.children?.map(child =>
                    <a key={child.href} href={child.href} onClick={closeMenus}>{child.label}</a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </nav>
    </header>
  )
}

const heroCopy = {
  opening: 'IRO IRO is an independent textile innovation studio working at the intersection of craft, circularity and design.',
  studio: 'In our studio, a scrap of colour can set the rhythm of a stripe. A change in the weave can give the same material an entirely different weight and drape.',
  closing: 'We design textiles for fashion and interiors that still carry the character of the cloth they came from.',
}
function Hero() {
  return (
    <section id="research" className="hero wrap" aria-label="Studio introduction">
      <p>
        <span className="hero-opening">{heroCopy.opening}</span>{' '}
        {heroCopy.studio}{' '}
        <span className="hero-closing">{heroCopy.closing}</span>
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
      <Hero />
      <section className="wrap" id="textiles">
        <div className="section-heading">
          <h2>Textile collections</h2>
          <a className="link" href={shopPath}>View textile library</a>
        </div>
        <Gallery select={selectCollection} />
      </section>
      <section className="wrap" id="projects">
        <div className="section-heading">
          <h2>Collaborations</h2>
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
          {footerNav.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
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
      </div>
    </footer>
  )
}

type Panel = { type: 'collection', index: number } | { type: 'enquiry', topic: string }

const path = window.location.pathname.replace(/\/(index\.html)?$/, '') + '/'
const project = projects.find(item => path === archivePath + item.slug + '/')
const page = path === shopPath ? 'shop'
  : path === libraryPath ? 'library'
  : path === aboutPath ? 'about'
  : path === processPath ? 'process'
  : project || path.startsWith(archivePath) ? 'collaborations'
  : 'home'
const active = page === 'shop' || page === 'library' ? 'Textile'
  : page === 'collaborations' ? 'Collaborations'
  : page === 'about' || page === 'process' ? 'About'
  : undefined
const pageClass = page === 'home' ? 'home-page'
  : page === 'collaborations' ? 'collaborations-page'
  : page === 'library' ? 'library-page'
  : page === 'about' || page === 'process' ? 'about-page'
  : undefined

export default function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const enquire = (topic = 'New project') => setPanel({ type: 'enquiry', topic })
  const selectCollection = (index: number) => setPanel({ type: 'collection', index })
  const item = panel?.type === 'collection' ? collections[panel.index] : null

  useEffect(() => {
    if (!import.meta.env.DEV) return
    const title = page === 'collaborations'
      ? project ? projectName(project) + ' — ' + project.title : 'Collaborations'
      : page === 'shop' ? 'Shop'
      : page === 'library' ? 'Library'
      : page === 'about' ? 'About'
      : page === 'process' ? 'Process'
      : null
    if (title) document.title = title + ' — IRO IRO Labs'
  }, [])

  return (
    <div id="top" className={pageClass}>
      <Header enquire={enquire} active={active} />
      {page === 'shop' && (
        <main className="textile-library wrap" aria-labelledby="page-title">
          <div className="shop-lead">
            <p className="shop-intro">
              IRO IRO’s shop brings together handwoven textiles made from offcuts collected across Jaipur. Each cloth is woven in small batches by local artisans, carrying the colours, textures and stories of the materials it began with, ready to become something new.
            </p>
            <h1 id="page-title">Shop</h1>
          </div>
          <Gallery select={selectCollection} />
        </main>
      )}
      {page === 'library' && <main className="wrap empty-page" aria-label="Library" />}
      {page === 'about' && <main className="wrap empty-page" aria-label="About" />}
      {page === 'process' && <main className="wrap empty-page" aria-label="Process" />}
      {page === 'collaborations' && project && <ProjectDetail project={project} />}
      {page === 'collaborations' && !project && <Collaborations />}
      {page === 'home' && <Home selectCollection={selectCollection} />}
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
