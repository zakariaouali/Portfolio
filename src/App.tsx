import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { FaWhatsapp } from 'react-icons/fa6'
import Builder from './Builder'
import { builder } from './builder-text'
import { certificates, content, type Lang } from './content'
import { wa } from './links'
import { Wall, type Face, type Glaze } from './wall'

const base = import.meta.env.BASE_URL
const langs: { id: Lang; label: string; name: string }[] = [
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'ar', label: 'ع', name: 'العربية' },
]

const heroGlazes: Glaze[] = [[0.02, 0.33, 0.25], [0.05, 0.22, 0.47], [0.5, 0.1, 0.12], [0.45, 0.27, 0.04]]
const projects = [
  { id: 'martisana', href: 'https://martisana.com', live: true, glaze: [0.47, 0.28, 0.05] as Glaze },
  { id: 'ibk', href: 'https://www.ibkbakery.com', live: true, glaze: [0.55, 0.13, 0.31] as Glaze },
  { id: 'clinic', href: 'https://zakariaouali.github.io/DrDouggouj/', live: true, glaze: [0.04, 0.31, 0.46] as Glaze },
  { id: 'terraya', href: 'https://github.com/zakariaouali/TERRAYA', live: false, glaze: [0.4, 0.17, 0.1] as Glaze },
] as const

const picture = (id: string) => `${base}work/${id}-${innerWidth > 860 ? 'wide' : 'tall'}.webp`
const isLang = (v: string | null | undefined): v is Lang => v === 'fr' || v === 'en' || v === 'ar'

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

export default function App() {
  const [lang, setLang] = useState<Lang>(firstLang)
  const [active, setActive] = useState(-1)
  const [flat, setFlat] = useState(false)
  const [past, setPast] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLElement>(null)
  const wall = useRef<Wall | null>(null)
  const hero = useRef<Face>({ glaze: heroGlazes[0] })
  const tint = useRef(0)
  const t = content[lang]
  const b = builder[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = t.title
    wall.current?.wake()
  }, [lang, t.title])

  useEffect(() => {
    const seen = new Set<Element>()
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target)
      wall.current?.wake()
    })
    document.querySelectorAll('.glass').forEach((el) => watch.observe(el))
    wall.current = Wall.create(canvas.current!, hero.current, () => panel.current?.getBoundingClientRect() ?? null, () => seen.size > 0)
    setFlat(!wall.current)
    return () => { watch.disconnect(); wall.current?.destroy(); wall.current = null }
  }, [])

  useEffect(() => {
    const read = () => {
      const box = stage.current!.getBoundingClientRect()
      const step = (box.height - innerHeight) / projects.length
      const inside = box.top < innerHeight * 0.3 && box.bottom > innerHeight * 0.25
      setActive(inside ? Math.max(0, Math.min(projects.length - 1, Math.floor(-box.top / step))) : -1)
      /* The builder and the footer have their own WhatsApp button */
      const own = [...document.querySelectorAll('#prices, .end')].some((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.3 })
      setPast(box.top < 0 && !own)
    }
    read()
    addEventListener('scroll', read, { passive: true })
    addEventListener('resize', read)
    return () => { removeEventListener('scroll', read); removeEventListener('resize', read) }
  }, [])

  useEffect(() => {
    const w = wall.current
    if (!w) return
    if (active < 0) { w.show(hero.current); return }
    let live = true
    const p = projects[active]
    const image = picture(p.id)
    w.load(image).then(() => {
      if (!live) return
      const r = panel.current!.getBoundingClientRect()
      w.show({ glaze: p.glaze, image }, r.left + r.width / 2, r.top + r.height / 2)
      if (projects[active + 1]) w.load(picture(projects[active + 1].id))
    })
    return () => { live = false }
  }, [active])

  const goTo = useCallback((i: number) => {
    const el = stage.current!
    const step = (el.offsetHeight - innerHeight) / projects.length
    scrollTo({ top: el.offsetTop + step * (i + 0.5) })
  }, [])

  const reglaze = (e: PointerEvent) => {
    if ((e.target as Element).closest('a, button') || active >= 0) return
    tint.current = (tint.current + 1) % heroGlazes.length
    hero.current = { glaze: heroGlazes[tint.current] }
    wall.current?.show(hero.current, e.clientX, e.clientY)
  }

  const pick = (l: Lang) => {
    setLang(l)
    history.replaceState(null, '', `?lang=${l}${location.hash}`)
    try { localStorage.setItem('lang', l) } catch { /* storage can be blocked */ }
  }

  return (
    <>
      <a className="skip" href="#prices">{t.skip}</a>
      <canvas ref={canvas} className="wall" aria-hidden hidden={flat} />

      <header className="bar">
        <a className="name" href="#top">Zakaria Ouali</a>
        <nav>
          <a href="#work">{t.nav.work}</a>
          <a href="#prices">{t.nav.prices}</a>
          <a href="#about">{t.nav.about}</a>
        </nav>
        <div className="langs">
          {langs.map((l) => (
            <button key={l.id} type="button" lang={l.id} aria-label={l.name} aria-pressed={lang === l.id} onClick={() => pick(l.id)}>{l.label}</button>
          ))}
        </div>
      </header>

      <section className="hero glass" id="top" onPointerUp={reglaze}>
        <h1>{t.hero.title}</h1>
        <div className="hero-foot">
          <p data-hush>{t.hero.text}</p>
          <div className="actions">
            <a className="btn" href={wa(t.hello)} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden />{t.hero.whatsapp}</a>
            <a className="quiet" href="#work">{t.hero.work}</a>
          </div>
        </div>
      </section>

      <main>
        <section className="stage glass" id="work" ref={stage} aria-label={t.nav.work}>
          <div className="stage-in">
            <div className="panel" ref={panel}>
              {flat && <img src={picture(projects[Math.max(0, active)].id)} alt="" />}
            </div>
            <div className="stories" data-hush>
              {projects.map((p, i) => {
                const x = t.projects[p.id]
                return (
                  <article key={p.id} data-on={i === Math.max(0, active)} onFocus={() => { if (i !== active) goTo(i) }}>
                    <h2>{x.title}</h2>
                    <p className="kind">{x.kind}</p>
                    <p>{x.text}</p>
                    <ul>{x.points.map((k) => <li key={k}>{k}</li>)}</ul>
                    <a className="btn" href={p.href} target="_blank" rel="noreferrer">{p.live ? t.work.visit : t.work.code}<span className="sr"> {x.title}</span></a>
                  </article>
                )
              })}
            </div>
            <div className="dots">
              {projects.map((p, i) => (
                <button key={p.id} type="button" aria-label={t.projects[p.id].title} aria-current={i === active} onClick={() => goTo(i)}><i /></button>
              ))}
            </div>
          </div>
        </section>

        <div className="paper">
          <Builder lang={lang} />

          <section className="steps wrap">
            <h2>{t.steps.title}</h2>
            <ol>{t.steps.items.map((s) => <li key={s.name}><i aria-hidden /><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol>
          </section>

          <section className="about wrap" id="about">
            <img className="face" src={`${base}zakaria.webp`} width={640} height={640} alt={t.hero.alt} loading="lazy" />
            <div className="bio">
              <h2>{t.about.title}</h2>
              {t.about.text.map((p) => <p key={p}>{p}</p>)}
              <dl>{t.about.jobs.map((j) => <div key={j.when}><dt>{j.when}</dt><dd>{j.what}</dd></div>)}</dl>
              <a className="link" href={`${base}cv.pdf`} target="_blank" rel="noreferrer">{t.about.cv}</a>
            </div>
          </section>

          <section className="extra wrap">
            <div>
              <h2>{t.faq.title}</h2>
              {t.faq.items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
            <div>
              <h2>{t.more.title}</h2>
              <ul className="more">
                {t.more.items.map((m) => <li key={m.name}><a href={m.href} target="_blank" rel="noreferrer"><b>{m.name}</b><span>{m.text}</span></a></li>)}
              </ul>
              <details className="certs">
                <summary>{t.about.certs}</summary>
                <ul dir="ltr">
                  {certificates.map((c) => <li key={c.name}>{c.href ? <a href={c.href} target="_blank" rel="noreferrer">{c.name}</a> : c.name}<span>{c.by}</span></li>)}
                </ul>
              </details>
            </div>
          </section>
        </div>
      </main>

      <footer className="end glass" onPointerUp={reglaze}>
        <p className="end-title">{b.end}</p>
        <a className="btn" href={wa(t.hello)} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden />{t.hero.whatsapp}</a>
        <div className="end-foot" data-hush>
          <span>Zakaria Ait Ahmad Ouali, Marrakech</span>
          <a href="https://github.com/zakariaouali" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/zakaria-ait-ahmad-ouali" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>

      <a className="float" data-on={past} href={wa(t.hello)} target="_blank" rel="noreferrer" aria-label={t.hero.whatsapp} tabIndex={past ? 0 : -1}><FaWhatsapp aria-hidden /></a>
    </>
  )
}
