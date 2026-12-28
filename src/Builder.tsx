import { useState, type CSSProperties } from 'react'
import { FaBagShopping, FaBed, FaCarSide, FaLocationDot, FaStethoscope, FaUtensils, FaWhatsapp } from 'react-icons/fa6'
import { builder, trades, type Trade } from './builder-text'
import { content, EMAIL, wa, type Lang } from './content'
import { ui } from './ui'


const colours = ['#0077a8', '#0b7a5a', '#b3325f', '#96590a']
const icons = { cars: FaCarSide, riad: FaBed, food: FaUtensils, clinic: FaStethoscope, shop: FaBagShopping }
interface Request { id: number; item: number; done: boolean }

export default function Builder({ lang }: { lang: Lang }) {
  const [name, setName] = useState('')
  const [trade, setTrade] = useState<Trade>('cars')
  const [plan, setPlan] = useState(1)
  const [colour, setColour] = useState(0)
  const [requests, setRequests] = useState<Request[]>([])
  const t = builder[lang]
  const plans = content[lang].prices
  const shop = t.trades[trade]
  const Icon = icons[trade]
  const typed = name.trim()
  const last = requests[0]

  const ask = (item: number) => setRequests((r) => [{ id: (r[0]?.id ?? 0) + 1, item, done: false }, ...r].slice(0, 3))
  const swap = <T,>(set: (v: T) => void) => (v: T) => { set(v); setRequests([]) }

  return (
    <section className="builder" id="prices" style={{ '--pick': colours[colour] } as CSSProperties}>
      <div className="wrap builder-grid">
        <div className="controls">
          <h2>{ui[lang].site[0]} <em>{ui[lang].site[1]}</em></h2>
          <p className="lead">{t.text}</p>

          <label className="bigfield">
            <span>{t.name}</span>
            <input type="text" value={name} maxLength={28} autoComplete="organization" placeholder="Atlas Cars" onChange={(e) => setName(e.target.value)} />
          </label>

          <fieldset className="chips">
            <legend>{t.trade}</legend>
            {trades.map((id) => {
              const I = icons[id]
              return (
                <label key={id}>
                  <input type="radio" name="trade" checked={trade === id} onChange={() => swap(setTrade)(id)} />
                  <span><I aria-hidden />{t.trades[id].label}</span>
                </label>
              )
            })}
          </fieldset>

          <fieldset className="swatches">
            <legend>{t.colour}</legend>
            {colours.map((c, i) => (
              <label key={c}>
                <input type="radio" name="colour" checked={colour === i} onChange={() => setColour(i)} />
                <span style={{ background: c }} /><b className="sr">{t.colours[i]}</b>
              </label>
            ))}
          </fieldset>

          <fieldset className="plans">
            <legend>{t.plan}</legend>
            {plans.plans.map((p, i) => (
              <label key={p.name}>
                <input type="radio" name="plan" checked={plan === i} onChange={() => swap(setPlan)(i)} />
                <span>
                  <b>{p.name}</b>
                  <strong>{p.from && <small>{plans.from} </small>}{p.price} {plans.currency}</strong>
                  <em>{p.text}</em>
                </span>
              </label>
            ))}
          </fieldset>
          <p className="care">{plans.care}</p>
        </div>

        <div className="demo">
          <div className="phone" role="group" aria-label={t.phone}>
            <div className="screen">
              {plan === 1 && last && (
                <p className="toast" key={last.id}><FaWhatsapp aria-hidden /><span><b>WhatsApp</b>{t.received(shop.items[last.item])}</span></p>
              )}
              <div className="site-head"><b>{typed || t.sample}</b><i /></div>
              <div className="site-hero" key={trade}>
                <Icon aria-hidden />
                <p>{shop.line}</p>
              </div>
              {plan === 0 ? (
                <div className="site-one">
                  <p><FaLocationDot aria-hidden />{t.find}</p>
                  <div className="map"><FaLocationDot aria-hidden /></div>
                  <p className="site-chat"><FaWhatsapp aria-hidden />{t.chat}</p>
                </div>
              ) : (
                <ul className="site-list">
                  {shop.items.map((item, i) => (
                    <li key={item}><Icon aria-hidden /><span>{item}</span><button type="button" onClick={() => ask(i)}>{shop.act}<span className="sr"> {item}</span></button></li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          {plan === 2 && (
            <div className="board">
              <h3>{t.board}<b>{requests.length}</b></h3>
              <ul>
                {requests.map((r) => (
                  <li key={r.id}>
                    <span>{shop.items[r.item]}</span>
                    {r.done ? <em>{t.confirmed}</em> : <button type="button" onClick={() => setRequests((all) => all.map((x) => (x.id === r.id ? { ...x, done: true } : x)))}>{t.confirm}</button>}
                  </li>
                ))}
                {requests.length === 0 && [0, 1].map((i) => <li key={i} className="ghost" aria-hidden />)}
              </ul>
            </div>
          )}
          <p className="hint" aria-live="polite">{t.hint[plan]}</p>
          <a className="btn" href={wa(t.message(typed, shop.label, plans.plans[plan].name))} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden />{t.send}</a>
          <p className="mail">{t.mail} <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
      </div>
    </section>
  )
}
