import { useEffect, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa6'
import { certificates, content, EMAIL, PHONE, type Lang, type Project } from './content'

const base = import.meta.env.BASE_URL
const langs: { id: Lang; label: string; name: string }[] = [
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'ar', label: 'ع', name: 'العربية' },
]

const wa = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`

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

function Shot({ name, alt, eager }: { name: string; alt: string; eager?: boolean }) {
  return (
    <img
      className="shot"
      src={`${base}work/${name}-1280.webp`}
      srcSet={`${base}work/${name}-720.webp 720w, ${base}work/${name}-1280.webp 1280w`}
      sizes="(max-width: 860px) 92vw, 720px"
      width={1280}
      height={720}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}

function Details({ p, href, label }: { p: Project; href: string; label: string }) {
  return (
    <div className="details">
      <h3>{p.title}</h3>
      <p className="kind">{p.kind}</p>
      <p>{p.text}</p>
      <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
      <a className="link" href={href} target="_blank" rel="noreferrer">
        {label}<span className="sr"> {p.title}</span>
      </a>
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(firstLang)
  const [business, setBusiness] = useState(0)
  const [need, setNeed] = useState(0)
  const [name, setName] = useState('')
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = t.title
  }, [lang, t.title])

  const pick = (l: Lang) => {
    setLang(l)
    history.replaceState(null, '', `?lang=${l}${location.hash}`)
    try { localStorage.setItem('lang', l) } catch { /* storage can be blocked */ }
  }

  const message = t.contact.message(t.contact.businesses[business], t.contact.needs[need], name.trim())
  const shot = (p: Project) => `${t.work.shot} ${p.title}`
  const { martisana, ibk, terraya, clinic } = t.projects

  return (
    <>
      <a className="skip" href="#work">{t.skip}</a>

      <div className="wall">
        <header className="bar wrap">
          <a className="name" href="#top">Zakaria Ouali</a>
          <nav>
            <a href="#work">{t.nav.work}</a>
            <a href="#prices">{t.nav.prices}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <div className="langs">
            {langs.map((l) => (
              <button key={l.id} type="button" lang={l.id} aria-label={l.name} aria-pressed={lang === l.id} onClick={() => pick(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
        </header>

        <section className="hero wrap" id="top">
          <div>
            <h1>{t.hero.title}</h1>
            <p className="lead">{t.hero.text}</p>
            <div className="actions">
              <a className="btn" href={wa(t.hello)} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden />{t.hero.whatsapp}</a>
              <a className="quiet" href="#work">{t.hero.work}</a>
            </div>
          </div>
          <div className="window">
            <img src={`${base}zakaria.webp`} width={640} height={640} alt={t.hero.alt} />
          </div>
        </section>
      </div>

      <main>
        <section className="work wrap" id="work">
          <h2>{t.work.title}</h2>

          <article className="feature">
            <div className="stage">
              <Shot name="martisana" alt={shot(martisana)} eager />
              <img className="phone" src={`${base}work/martisana-phone.webp`} width={440} height={952} alt="" loading="lazy" />
            </div>
            <Details p={martisana} href="https://martisana.com" label={t.work.visit} />
          </article>

          <article className="row">
            <Shot name="ibk" alt={shot(ibk)} />
            <Details p={ibk} href="https://www.ibkbakery.com" label={t.work.visit} />
          </article>

          <article className="row">
            <div className="pair">
              <Shot name="doctor" alt={shot(clinic)} />
              <Shot name="clinic-admin" alt="" />
            </div>
            <Details p={clinic} href="https://zakariaouali.github.io/DrDouggouj/" label={t.work.visit} />
          </article>

          <article className="row">
            <Shot name="terraya" alt={shot(terraya)} />
            <Details p={terraya} href="https://github.com/zakariaouali/TERRAYA" label={t.work.code} />
          </article>

          <div className="more">
            <h3>{t.more.title}</h3>
            <ul>
              {t.more.items.map((m) => (
                <li key={m.name}><a className="link" href={m.href} target="_blank" rel="noreferrer">{m.name}</a><span>{m.text}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="prices" id="prices">
          <div className="wrap">
            <h2>{t.prices.title}</h2>
            <p className="lead">{t.prices.text}</p>
            <ul className="plans">
              {t.prices.plans.map((p) => (
                <li key={p.name}>
                  <div><h3>{p.name}</h3><p>{p.text}</p></div>
                  <p className="price">{p.from && <small>{t.prices.from}</small>} <strong>{p.price}</strong> {t.prices.currency}</p>
                </li>
              ))}
            </ul>
            <p className="care">{t.prices.care}</p>
          </div>
        </section>

        <section className="steps wrap">
          <h2>{t.steps.title}</h2>
          <ol>
            {t.steps.items.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
          </ol>
        </section>

        <section className="about wrap">
          <div>
            <h2>{t.about.title}</h2>
            {t.about.text.map((p) => <p key={p}>{p}</p>)}
            <dl>{t.about.jobs.map((j) => <div key={j.when}><dt>{j.when}</dt><dd>{j.what}</dd></div>)}</dl>
            <details className="certs">
              <summary>{t.about.certs}</summary>
              <ul dir="ltr">
                {certificates.map((c) => (
                  <li key={c.name}>{c.href ? <a href={c.href} target="_blank" rel="noreferrer">{c.name}</a> : c.name}<span>{c.by}</span></li>
                ))}
              </ul>
            </details>
            <a className="link" href={`${base}cv.pdf`} target="_blank" rel="noreferrer">{t.about.cv}</a>
          </div>
          <div>
            <h2>{t.faq.title}</h2>
            {t.faq.items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <div className="ask">
              <h2>{t.contact.title}</h2>
              <p className="lead">{t.contact.text}</p>
              <fieldset>
                <legend>{t.contact.business}</legend>
                {t.contact.businesses.map((b, i) => (
                  <label key={b}><input type="radio" name="business" checked={business === i} onChange={() => setBusiness(i)} /><span>{b}</span></label>
                ))}
              </fieldset>
              <fieldset>
                <legend>{t.contact.need}</legend>
                {t.contact.needs.map((n, i) => (
                  <label key={n}><input type="radio" name="need" checked={need === i} onChange={() => setNeed(i)} /><span>{n}</span></label>
                ))}
              </fieldset>
              <label className="field">{t.contact.name}
                <input type="text" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
              </label>
            </div>
            <div className="send">
              <h3>{t.contact.preview}</h3>
              <p className="bubble" aria-live="polite">{message}</p>
              <a className="btn" href={wa(message)} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden />{t.contact.send}</a>
              <p className="mail">{t.contact.or} <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <span>Zakaria Ait Ahmad Ouali, Marrakech</span>
        <a href="https://github.com/zakariaouali" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/zakaria-ait-ahmad-ouali" target="_blank" rel="noreferrer">LinkedIn</a>
      </footer>
    </>
  )
}
