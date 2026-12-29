import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { FiArrowLeft, FiArrowRight, FiAward, FiCode, FiDatabase, FiDownload, FiExternalLink, FiGithub, FiLayout, FiLinkedin, FiMail, FiMapPin, FiMenu, FiPhone, FiPlay, FiTool, FiX } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa6'
import { SiCss, SiDocker, SiGit, SiHtml5, SiJavascript, SiLaravel, SiMongodb, SiMysql, SiNextdotjs, SiPhp, SiPrisma, SiPython, SiReact, SiTailwindcss, SiTypescript, SiVuedotjs } from 'react-icons/si'
import Builder from './Builder'
import { certificates, content, EMAIL, PHONE, wa, type Lang } from './content'
import Particles from './Particles'
import Tilt from './Tilt'
import { ui } from './ui'

const base = import.meta.env.BASE_URL
const langs: { id: Lang; label: string; name: string }[] = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'ar', label: 'ع', name: 'العربية' },
]

const tech: Record<string, [ReactNode, string]> = {
  React: [<SiReact />, '#61dafb'], 'Next.js': [<SiNextdotjs />, '#ffffff'], TypeScript: [<SiTypescript />, '#4c9be8'], JavaScript: [<SiJavascript />, '#ffe14d'],
  Laravel: [<SiLaravel />, '#ff5a4d'], PHP: [<SiPhp />, '#9ba0e0'], Tailwind: [<SiTailwindcss />, '#38bdf8'], MySQL: [<SiMysql />, '#4fb3d1'], MongoDB: [<SiMongodb />, '#3ecf6f'],
  Python: [<SiPython />, '#ffc94d'], Docker: [<SiDocker />, '#4aa8ff'], Git: [<SiGit />, '#ff7051'], HTML5: [<SiHtml5 />, '#ff7a4d'], CSS3: [<SiCss />, '#a98bff'], 'Vue.js': [<SiVuedotjs />, '#4fd69c'], Prisma: [<SiPrisma />, '#b9c6ff'],
}
const strip = ['React', 'Next.js', 'TypeScript', 'Laravel', 'PHP', 'JavaScript', 'Tailwind', 'MySQL', 'MongoDB', 'Docker', 'Git', 'Python']
const orbit = ['React', 'Laravel', 'Next.js', 'TypeScript', 'Tailwind', 'Docker']
const groups: [ReactNode, string[]][] = [
  [<FiLayout />, ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind', 'HTML5', 'CSS3', 'Vue.js']],
  [<FiCode />, ['Laravel', 'PHP', 'Python', 'Java', 'REST API']],
  [<FiDatabase />, ['MySQL', 'MongoDB', 'Prisma', 'PL/SQL']],
  [<FiTool />, ['Git', 'Docker', 'Coolify', 'Jira', 'Agile']],
]

const work = [
  { id: 'rental', film: true, live: 'https://zakariaouali.github.io/car-rental-demo/', stack: ['React', 'TypeScript', 'CSS3'] },
  { id: 'trip', film: true, live: 'https://zakariaouali.github.io/excursions-demo/', stack: ['React', 'TypeScript', 'CSS3'] },
  { id: 'quad', film: true, live: 'https://zakariaouali.github.io/quad-tours-demo/', stack: ['React', 'TypeScript', 'CSS3'] },
  { id: 'martisana', live: 'https://martisana.com', stack: ['Next.js', 'TypeScript', 'Laravel', 'Tailwind', 'MySQL', 'Docker'] },
  { id: 'ibk', live: 'https://www.ibkbakery.com', stack: ['React', 'Laravel', 'Tailwind', 'MySQL'] },
  { id: 'clinic', live: 'https://zakariaouali.github.io/DrDouggouj/', code: 'https://github.com/zakariaouali/DrDouggouj', stack: ['React', 'Laravel', 'MySQL'] },
  { id: 'terraya', live: 'https://zakariaouali.github.io/terraya-demo/', code: 'https://github.com/zakariaouali/TERRAYA', stack: ['Next.js', 'TypeScript', 'Tailwind', 'Prisma', 'MySQL'] },
  { id: 'yesged', live: 'https://zakariaouali.github.io/YesGed-Page/', code: 'https://github.com/zakariaouali/YesGed-Page', stack: ['Vue.js', 'Laravel', 'Tailwind', 'MySQL'] },
  { id: 'money', code: 'https://github.com/zakariaouali/Budget', stack: ['React', 'Laravel', 'Tailwind', 'MySQL'] },
] as { id: 'rental' | 'trip' | 'quad' | 'martisana' | 'ibk' | 'clinic' | 'terraya' | 'yesged' | 'money'; film?: boolean; live?: string; code?: string; stack: string[] }[]

const isLang = (v: string | null | undefined): v is Lang => v === 'fr' || v === 'en' || v === 'ar'
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

function firstLang(): Lang {
  const url = new URLSearchParams(location.search).get('lang')
  if (isLang(url)) return url
  try {
    const saved = localStorage.getItem('lang')
    if (isLang(saved)) return saved
  } catch { /* storage can be blocked */ }
  const browser = navigator.language.slice(0, 2)
  return isLang(browser) ? browser : 'fr'
}

function Title({ of: [a, b] }: { of: [string, string] }) {
  return <h2 data-reveal>{a} <em>{b}</em></h2>
}

/** Types each role, waits, deletes it and moves on. Screen readers get the first one. */
function Typed({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (calm) return
    let word = 0
    let n = words[0].length
    let back = true
    let timer = setTimeout(function tick() {
      n += back ? -1 : 1
      setText(words[word].slice(0, n))
      let wait = back ? 28 : 62
      if (back && n === 0) { back = false; word = (word + 1) % words.length }
      else if (!back && n === words[word].length) { back = true; wait = 2400 }
      timer = setTimeout(tick, wait)
    }, 2600)
    return () => clearTimeout(timer)
  }, [words])
  return <p className="role"><span className="sr">{words[0]}</span><span aria-hidden>{text}<i /></span></p>
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null)
  const [n, setN] = useState(calm ? to : 0)
  useEffect(() => {
    if (calm) return
    let raf = 0
    const see = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      see.disconnect()
      const start = performance.now()
      const run = (now: number) => {
        const p = Math.min(1, (now - start) / 1100)
        setN(Math.round(to * (1 - (1 - p) ** 3)))
        if (p < 1) raf = requestAnimationFrame(run)
      }
      raf = requestAnimationFrame(run)
    }, { threshold: 0.6 })
    see.observe(ref.current!)
    return () => { see.disconnect(); cancelAnimationFrame(raf) }
  }, [to])
  return <strong ref={ref}>{n}</strong>
}

/** Silent preview: loads and plays only while it is on screen. */
function Teaser({ name, alt }: { name: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current!
    if (calm) return
    const see = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => { /* the poster stays */ }); else v.pause() }, { threshold: 0.25 })
    see.observe(v)
    return () => see.disconnect()
  }, [])
  return <video ref={ref} src={`${base}work/${name}-teaser.mp4`} poster={`${base}work/${name}-wide.webp`} width={1600} height={900} muted loop playsInline preload="none" aria-label={alt} />
}

export default function App() {
  const [lang, setLang] = useState<Lang>(firstLang)
  const [here, setHere] = useState('')
  const [open, setOpen] = useState(false)
  const [cert, setCert] = useState(0)
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const box = useRef<HTMLDialogElement>(null)
  const film = useRef<HTMLDialogElement>(null)
  const [reel, setReel] = useState('')
  const rail = useRef<HTMLUListElement>(null)
  const t = content[lang]
  const u = ui[lang]
  const note = u.note(name.trim(), text.trim())
  const shown = certificates[cert]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = t.title
  }, [lang, t.title])

  useEffect(() => {
    const reveal = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = ''; reveal.unobserve(e.target) }
    }), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el))
    const spy = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setHere(e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('section[id]').forEach((el) => spy.observe(el))
    return () => { reveal.disconnect(); spy.disconnect() }
  }, [])

  const pick = (l: Lang) => {
    setLang(l)
    history.replaceState(null, '', `?lang=${l}${location.hash}`)
    try { localStorage.setItem('lang', l) } catch { /* storage can be blocked */ }
  }
  const slide = (dir: number) => {
    const el = rail.current!
    el.scrollBy({ left: dir * (lang === 'ar' ? -1 : 1) * el.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' })
  }
  const describe = (id: (typeof work)[number]['id']) => (id === 'yesged' || id === 'money' ? { ...u[id], points: [] as string[] } : t.projects[id])

  return (
    <>
      <a className="skip" href="#work">{t.skip}</a>
      <div className="backdrop" aria-hidden><i /><i /></div>
      <Particles />

      <header className="nav">
        <a className="logo" href="#home" aria-label="Zakaria">Z</a>
        <nav id="menu" data-open={open}>
          {u.nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={here === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="langs">
          {langs.map((l) => <button key={l.id} type="button" lang={l.id} aria-label={l.name} aria-pressed={lang === l.id} onClick={() => pick(l.id)}>{l.label}</button>)}
        </div>
        <button className="burger" type="button" aria-label={u.menu} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-text">
            <h1><span className="first" aria-hidden>{[...'ZAKARIA'].map((c, i) => <b key={i} style={{ '--i': i } as CSSProperties}>{c}</b>)}</span><span className="sr">Zakaria </span><span className="last">Ait Ahmad Ouali</span></h1>
            <Typed key={lang} words={u.roles} />
            <p className="intro">{u.intro}</p>
            <p className="place"><FiMapPin aria-hidden />{u.place}</p>
            <div className="actions">
              <a className="btn full" href="#work">{u.projects}<FiArrowRight className="turn" aria-hidden /></a>
              <a className="btn" href={wa(t.hello)} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden />WhatsApp</a>
              <a className="btn dim" href={`${base}cv.pdf`} download="Zakaria-Ait-Ahmad-Ouali-CV.pdf"><FiDownload aria-hidden />{u.resume}</a>
            </div>
          </div>
          <Tilt className="portrait" max={9}>
            <div className="ring" />
            <img src={`${base}zakaria.webp`} width={640} height={640} alt={t.hero.alt} />
            <ul className="orbit" aria-hidden>
              {orbit.map((k, i) => <li key={k} style={{ '--a': `${(360 / orbit.length) * i}deg`, '--c': tech[k][1] } as CSSProperties}><span>{tech[k][0]}</span></li>)}
            </ul>
          </Tilt>
        </section>

        <div className="strip" role="group" aria-label={u.tech} dir="ltr">
          <ul>
            {[...strip, ...strip].map((k, i) => <li key={i} aria-hidden={i >= strip.length} style={{ '--c': tech[k][1] } as CSSProperties}>{tech[k][0]}{k}</li>)}
          </ul>
        </div>

        <section className="wrap" id="work">
          <Title of={u.work} />
          <p className="sub" data-reveal>{u.workText}</p>
          <div className="projects">
            {work.map((p) => {
              const x = describe(p.id)
              const big = p.id === 'rental' || p.id === 'martisana' || p.id === 'terraya'
              return (
                <div key={p.id} className={big ? 'cell big' : 'cell'} data-reveal>
                  <Tilt className="card project" max={big ? 2.5 : 4}>
                    <div className="shot">
                      <div className="chrome" aria-hidden><i /><i /><i /></div>
                      {p.film ? <Teaser name={p.id} alt={`${t.work.shot} ${x.title}`} /> : <img src={`${base}work/${p.id}-wide.webp`} width={1600} height={900} alt={`${t.work.shot} ${x.title}`} loading="lazy" />}
                      {big && !p.film && <img className="handset" src={`${base}work/${p.id}-tall.webp`} width={520} height={827} alt="" loading="lazy" />}
                    </div>
                    <div className="body">
                      <h3>{x.title}</h3>
                      <p className="kind">{x.kind}</p>
                      <p>{x.text}</p>
                      {big && <ul className="points">{x.points.map((k) => <li key={k}>{k}</li>)}</ul>}
                      <ul className="stack">
                        {p.stack.map((k) => <li key={k} style={{ '--c': tech[k][1] } as CSSProperties}>{tech[k][0]}<span>{k}</span></li>)}
                      </ul>
                      <div className="links">
                        {p.film && <button type="button" className="btn full" onClick={() => { setReel(`${base}work/${p.id}-film-${innerHeight > innerWidth ? 'tall' : 'wide'}.mp4`); film.current?.showModal() }}><FiPlay aria-hidden />{u.film}</button>}
                        {p.live && <a className={p.film ? 'btn' : 'btn full'} href={p.live} target="_blank" rel="noreferrer"><FiExternalLink aria-hidden />{p.film || p.id === 'terraya' ? u.tryIt : u.live}<span className="sr"> {x.title}</span></a>}
                        {p.code && <a className="btn" href={p.code} target="_blank" rel="noreferrer"><FiGithub aria-hidden />{u.code}<span className="sr"> {x.title}</span></a>}
                      </div>
                    </div>
                  </Tilt>
                </div>
              )
            })}
          </div>
          <a className="btn more" href="https://github.com/zakariaouali" target="_blank" rel="noreferrer"><FiGithub aria-hidden />{u.more}</a>
        </section>

        <Builder lang={lang} />

        <section className="wrap" id="steps">
          <Title of={u.steps} />
          <ol className="steps">
            {t.steps.items.map((s, i) => <li key={i} data-reveal style={{ '--i': i } as CSSProperties}><b>{i + 1}</b><h3>{s.name}</h3><p>{s.text}</p></li>)}
          </ol>
        </section>

        <section className="wrap" id="skills">
          <Title of={u.skills} />
          <div className="skills">
            {groups.map(([icon, list], i) => (
              <div key={i} data-reveal style={{ '--i': i } as CSSProperties}>
                <Tilt className="card skill">
                  <h3>{icon}{u.skillGroups[i][0]}</h3>
                  <p>{u.skillGroups[i][1]}</p>
                  <ul>{list.map((k) => <li key={k} style={{ '--c': tech[k]?.[1] ?? '#00d9ff' } as CSSProperties}>{tech[k]?.[0]}{k}</li>)}</ul>
                </Tilt>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap" id="about">
          <Title of={u.about} />
          <div className="about">
            <div data-reveal>
              {u.bio.map((p, i) => <p key={i}>{p}</p>)}
              <ul className="stats">{u.stats.map(([n, label], i) => <li key={i}><Count to={n} /><span>{label}</span></li>)}</ul>
            </div>
            <div data-reveal>
              <Tilt className="card facts">
                <h3>{u.facts}</h3>
                <dl>{u.factList.map(([a, b, c], i) => <div key={i}><dt>{a}</dt><dd>{b}<small>{c}</small></dd></div>)}</dl>
              </Tilt>
            </div>
          </div>

          <div className="path">
            <div>
              <h2 data-reveal>{u.path[0]} <em>{u.path[1]}</em></h2>
              <ol className="line">
                {u.jobs.map((j, i) => <li key={i} data-reveal><time>{j.when}</time><h3>{j.role}</h3><p className="kind">{j.at}</p><ul className="points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul></li>)}
              </ol>
            </div>
            <div>
              <h2 data-reveal><em>{u.education}</em></h2>
              <ol className="line">{u.studies.map((j, i) => <li key={i} data-reveal><time>{j.when}</time><h3>{j.role}</h3><p className="kind">{j.at}</p></li>)}</ol>
            </div>
          </div>
        </section>

        <section id="certificates">
          <div className="wrap rail-head">
            <div><Title of={u.certs} /><p className="sub" data-reveal>{u.certsText}</p></div>
            <div className="arrows">
              <button type="button" aria-label={u.prev} onClick={() => slide(-1)}><FiArrowLeft className="turn" /></button>
              <button type="button" aria-label={u.next} onClick={() => slide(1)}><FiArrowRight className="turn" /></button>
            </div>
          </div>
          <ul className="rail" ref={rail}>
            {certificates.map((c, i) => (
              <li key={c.name}>
                <button type="button" className="cert" onClick={() => { setCert(i); box.current?.showModal() }}>
                  <img src={`${base}certs/${c.img}.webp`} width={1000} height={770} alt="" loading="lazy" />
                  <span><FiAward aria-hidden /><b dir="ltr">{c.name}</b><small dir="ltr">{c.by}</small></span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" id="faq">
          <Title of={u.faq} />
          <div className="faq">{t.faq.items.map((f, i) => <details key={i} data-reveal><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </section>

        <section className="wrap" id="contact">
          <Title of={u.touch} />
          <p className="sub" data-reveal>{u.touchText}</p>
          <div className="contact">
            <div className="ways" data-reveal>
              <a className="way" href={wa(t.hello)} target="_blank" rel="noreferrer"><FiPhone aria-hidden /><span><b>{u.phone}</b><span dir="ltr">+{PHONE.slice(0, 3)} {PHONE.slice(3)}</span></span></a>
              <a className="way" href={`mailto:${EMAIL}`}><FiMail aria-hidden /><span><b>{u.email}</b>{EMAIL}</span></a>
              <p className="way"><FiMapPin aria-hidden /><span><b>{u.location}</b>{u.city}</span></p>
              <div className="social">
                <a href="https://github.com/zakariaouali" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
                <a href="https://www.linkedin.com/in/zakaria-ait-ahmad-ouali" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              </div>
            </div>
            <form className="card" data-reveal onSubmit={(e) => { e.preventDefault(); window.open(wa(note), '_blank', 'noopener') }}>
              <label>{u.name}<input type="text" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} /></label>
              <label>{u.message}<textarea rows={5} maxLength={900} value={text} onChange={(e) => setText(e.target.value)} /></label>
              <div className="links">
                <button className="btn full" type="submit"><FaWhatsapp aria-hidden />{u.send}</button>
                <a className="btn" href={`mailto:${EMAIL}?subject=Portfolio&body=${encodeURIComponent(note)}`}><FiMail aria-hidden />{u.sendMail}</a>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="wrap"><span>© 2026 Zakaria Ait Ahmad Ouali</span><span>{u.city}</span></footer>

      <dialog ref={film} className="film" aria-label={u.film} onClose={() => setReel('')} onClick={(e) => { if (e.target === e.currentTarget) film.current?.close() }}>
        {reel && <video src={reel} controls autoPlay playsInline />}
        <button type="button" onClick={() => film.current?.close()} aria-label={u.close}><FiX aria-hidden /></button>
      </dialog>
      <dialog ref={box} aria-label={shown.name} onClick={(e) => { if (e.target === e.currentTarget) box.current?.close() }}>
        <div>
          <img src={`${base}certs/${shown.img}.webp`} alt={`${shown.name}, ${shown.by}`} />
          <p dir="ltr"><b>{shown.name}</b>{shown.by}</p>
          <div className="links">
            {shown.href && <a className="btn full" href={shown.href} target="_blank" rel="noreferrer"><FiExternalLink aria-hidden />{u.verify}</a>}
            <button className="btn" type="button" onClick={() => box.current?.close()}><FiX aria-hidden />{u.close}</button>
          </div>
        </div>
      </dialog>
    </>
  )
}
