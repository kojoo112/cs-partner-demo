import { useState } from 'react'
import Icon from '../components/Icon.jsx'

const list = (v) => (Array.isArray(v) ? v : [])

function Head({ label, title, subtitle, index, light }) {
  return (
    <div className={`sec-head${light ? ' is-light' : ''}`}>
      {label && (
        <p className="sec-label">
          {index != null && <span className="sec-num">{String(index).padStart(2, '0')}</span>}
          {label}
        </p>
      )}
      {title && <h2 className="sec-title">{title}</h2>}
      {subtitle && <p className="sec-sub">{subtitle}</p>}
    </div>
  )
}

export function Hero({ d, site, scrollTo }) {
  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          {d.eyebrow && <p className="hero-eyebrow">{d.eyebrow}</p>}
          <h1 className="hero-title">{d.title}</h1>
          <p className="hero-sub">{d.subtitle}</p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => scrollTo('contact')}>
              {d.primaryLabel}
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => scrollTo('pricing')}>
              {d.secondaryLabel}
            </button>
          </div>
          <p className="hero-tel">
            <Icon name="phone" size={16} /> 바로 통화 <a href={`tel:${site.phone}`}>{site.phone}</a>
            <span className="muted"> · {site.hours}</span>
          </p>
        </div>
        <aside className="hero-panel">
          <div className="panel-top">
            <strong>{d.panelTitle}</strong>
            <span className="live-dot">LIVE</span>
          </div>
          <table className="panel-table">
            <tbody>
              {list(d.panelRows).map((r, i) => (
                <tr key={i}>
                  <th>{r.label}</th>
                  <td className="num">{r.value}</td>
                  <td>
                    <span className={`chip ${r.status === '진행 중' ? 'chip-warn' : ''}`}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="panel-cap">{d.panelCaption}</p>
        </aside>
      </div>
    </div>
  )
}

export function Stats({ d }) {
  return (
    <div className="wrap">
      <ul className="stats">
        {list(d.items).map((s, i) => (
          <li key={i}>
            <p className="stat-val">
              {s.value}
              <small>{s.unit}</small>
            </p>
            <p className="stat-label">{s.label}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Audiences({ d, index }) {
  return (
    <div className="wrap">
      <Head {...d} index={index} />
      <div className="aud-grid">
        {list(d.items).map((a, i) => (
          <article className="aud-card" key={i}>
            <span className="aud-tag">{a.tag}</span>
            <h3>{a.title}</h3>
            <p>{a.desc}</p>
            <ul className="check-list">
              {list(a.points).map((p, j) => (
                <li key={j}>
                  <Icon name="check" size={16} stroke={2.2} />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}

export function Services({ d, index }) {
  return (
    <div className="wrap">
      <Head {...d} index={index} />
      <div className="svc-grid">
        {list(d.items).map((s, i) => (
          <div className="svc-item" key={i}>
            <span className="svc-no">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Logistics({ d, index }) {
  return (
    <div className="wrap logi">
      <div className="logi-copy">
        <Head label={d.label} title={d.title} index={index} light />
        <p className="logi-desc">{d.desc}</p>
        <ul className="check-list is-light">
          {list(d.points).map((p, j) => (
            <li key={j}>
              <Icon name="check" size={16} stroke={2.2} />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <ol className="logi-steps">
        {list(d.steps).map((s, i) => (
          <li key={i}>
            <span className="step-idx">STEP {i + 1}</span>
            <strong>{s.title}</strong>
            <span>{s.desc}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Process({ d, index }) {
  return (
    <div className="wrap">
      <Head {...d} index={index} />
      <ol className="proc">
        {list(d.items).map((s, i) => (
          <li key={i}>
            <span className="proc-idx">{i + 1}</span>
            <div>
              <strong>{s.title}</strong>
              <p>{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Pricing({ d, index, scrollTo }) {
  return (
    <div className="wrap">
      <Head {...d} index={index} />
      <div className="plans">
        {list(d.plans).map((p, i) => (
          <article className={`plan${p.featured ? ' is-featured' : ''}`} key={i}>
            <div className="plan-top">
              <h3>{p.name}</h3>
              {p.badge && <span className="plan-badge">{p.badge}</span>}
            </div>
            <p className="plan-desc">{p.desc}</p>
            <p className="plan-price">
              <strong>{p.price}</strong>
              {p.unit && <span>{p.unit}</span>}
            </p>
            <ul className="plan-feat">
              {list(p.features).map((f, j) => (
                <li key={j}>
                  <Icon name="check" size={16} stroke={2.2} />
                  {f}
                </li>
              ))}
            </ul>
            <button
              className={`btn btn-block ${p.featured ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => scrollTo('contact', p.name)}
            >
              {p.ctaLabel}
            </button>
          </article>
        ))}
      </div>
      {d.note && <p className="plans-note">{d.note}</p>}
    </div>
  )
}

export function Reviews({ d, index }) {
  return (
    <div className="wrap">
      <Head {...d} index={index} />
      <div className="rev-grid">
        {list(d.items).map((r, i) => (
          <figure className="rev" key={i}>
            <blockquote>“{r.quote}”</blockquote>
            <figcaption>
              <strong>{r.name}</strong>
              <span>{r.company}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

export function Faq({ d, index }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="wrap faq-wrap">
      <Head {...d} index={index} />
      <div className="faq">
        {list(d.items).map((f, i) => (
          <div className={`faq-item${open === i ? ' is-open' : ''}`} key={i}>
            <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <span>Q.</span>
              {f.q}
              <i className="faq-sign" />
            </button>
            {open === i && <p className="faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Contact({ d, site, index, presetPlan }) {
  const [sent, setSent] = useState(false)
  const opts = list(d.typeOptions)
  return (
    <div className="wrap contact">
      <div className="contact-copy">
        <Head label={d.label} title={d.title} subtitle={d.desc} index={index} light />
        <div className="contact-btns">
          <a className="btn btn-white btn-lg" href={`tel:${site.phone}`}>
            <Icon name="phone" size={18} /> {site.phoneLabel} {site.phone}
          </a>
          <a className="btn btn-kakao btn-lg" href={site.kakaoUrl} target="_blank" rel="noreferrer">
            <Icon name="chat" size={18} fill /> {site.kakaoLabel}
          </a>
        </div>
        <p className="contact-hours">{site.hours}</p>
      </div>
      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault()
          setSent(true)
        }}
      >
        <h3>{d.formTitle}</h3>
        {sent ? (
          <p className="form-done">데모 화면입니다. 실제로 전송되지 않았어요.</p>
        ) : (
          <>
            <label>
              사업자 유형
              <div className="seg">
                {opts.map((o, i) => (
                  <label key={o} className="seg-opt">
                    <input type="radio" name="type" defaultChecked={i === 0} />
                    <span>{o}</span>
                  </label>
                ))}
              </div>
            </label>
            <label>
              상호 / 담당자명
              <input type="text" placeholder="예) 온콜상회 김대표" required />
            </label>
            <label>
              연락처
              <input type="tel" placeholder="010-0000-0000" required />
            </label>
            <label>
              월 평균 문의량
              <select defaultValue={presetPlan ? `${presetPlan} 희망` : ''}>
                <option value="">선택해 주세요</option>
                <option>300건 미만</option>
                <option>300 - 1,000건</option>
                <option>1,000건 이상</option>
                {presetPlan && <option>{presetPlan} 희망</option>}
              </select>
            </label>
            <button className="btn btn-primary btn-block btn-lg">{d.submitLabel}</button>
          </>
        )}
      </form>
    </div>
  )
}

export const RENDERERS = {
  hero: Hero,
  stats: Stats,
  audiences: Audiences,
  services: Services,
  logistics: Logistics,
  process: Process,
  pricing: Pricing,
  reviews: Reviews,
  faq: Faq,
  contact: Contact,
}

// 배경 톤 (타입별)
export const TONE = {
  hero: 'tone-hero',
  stats: 'tone-stats',
  logistics: 'tone-dark',
  contact: 'tone-brand',
  services: 'tone-soft',
  reviews: 'tone-soft',
}
