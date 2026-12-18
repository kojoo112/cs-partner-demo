import { useEffect, useState } from 'react'
import { useContent } from '../store/ContentContext.jsx'
import { RENDERERS, TONE } from './Sections.jsx'
import Icon from '../components/Icon.jsx'
import '../styles/site.css'

const HEADER_H = 68

// public/ 상대 경로는 배포 base(/cs-partner-demo/)를 붙이고, URL은 그대로 쓴다
const assetUrl = (p) => (/^(https?:)?\/\//.test(p) || p.startsWith('data:') ? p : import.meta.env.BASE_URL + p.replace(/^\//, ''))

function Logo({ site }) {
  if (site.logoImage) {
    return <img src={assetUrl(site.logoImage)} alt={site.brand} className="logo-img" />
  }
  return (
    <>
      <span className="logo-mark" aria-hidden="true">
        <i />
        <i />
      </span>
      <span className="logo-text">
        {site.brand}
        <small>{site.brandEn}</small>
      </span>
    </>
  )
}

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - HEADER_H + 1
  window.scrollTo({ top: y, behavior: 'smooth' })
}

export default function SitePage() {
  const { content } = useContent()
  const { site, nav, sections } = content
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [presetPlan, setPresetPlan] = useState('')

  const visible = sections.filter((s) => s.visible && RENDERERS[s.type])
  const visibleNav = nav.filter((n) => n.visible)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const goNav = (item) => {
    setMenuOpen(false)
    if (/^https?:\/\//.test(item.target)) {
      window.open(item.target, '_blank', 'noreferrer')
    } else {
      scrollToId(item.target)
    }
  }

  // 섹션 타입으로 스크롤 (버튼에서 사용)
  const scrollToType = (type, plan) => {
    const s = visible.find((x) => x.type === type)
    if (plan) setPresetPlan(plan)
    if (s) scrollToId(s.id)
  }

  // 라벨이 있는 섹션에 01, 02 … 번호 부여
  const labeled = visible.filter((s) => s.data?.label).map((s) => s.id)

  return (
    <div className="site">
      <header className={`hdr${scrolled ? ' is-scrolled' : ''}`}>
        <div className="wrap hdr-in">
          <a
            href="#top"
            className="logo"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <Logo site={site} />
          </a>
          <nav className="hdr-nav" aria-label="주요 메뉴">
            {visibleNav.map((n) => (
              <button key={n.id} onClick={() => goNav(n)}>
                {n.label}
              </button>
            ))}
          </nav>
          <div className="hdr-cta">
            <a className="hdr-tel" href={`tel:${site.phone}`}>
              <Icon name="phone" size={16} />
              {site.phone}
            </a>
            <button className="btn btn-primary btn-sm" onClick={() => scrollToType('contact')}>
              상담 신청
            </button>
          </div>
          <button className="hdr-burger" onClick={() => setMenuOpen(true)} aria-label="메뉴 열기">
            <Icon name="menu" size={24} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer" role="dialog" aria-modal="true">
          <div className="drawer-top">
            <Logo site={site} />
            <button onClick={() => setMenuOpen(false)} aria-label="메뉴 닫기">
              <Icon name="close" size={24} />
            </button>
          </div>
          <nav className="drawer-nav">
            {visibleNav.map((n) => (
              <button key={n.id} onClick={() => goNav(n)}>
                {n.label}
                <Icon name="arrow" size={18} />
              </button>
            ))}
          </nav>
          <div className="drawer-foot">
            <a className="btn btn-outline btn-block" href={`tel:${site.phone}`}>
              <Icon name="phone" size={18} /> {site.phoneLabel} {site.phone}
            </a>
            <a className="btn btn-kakao btn-block" href={site.kakaoUrl} target="_blank" rel="noreferrer">
              <Icon name="chat" size={18} fill /> {site.kakaoLabel}
            </a>
            <p className="muted">{site.hours}</p>
          </div>
        </div>
      )}

      <main id="top">
        {visible.map((s) => {
          const R = RENDERERS[s.type]
          const idx = s.data?.label ? labeled.indexOf(s.id) + 1 : null
          return (
            <section key={s.id} id={s.id} className={`sec sec-${s.type} ${TONE[s.type] || ''}`}>
              <R
                d={s.data || {}}
                site={site}
                index={idx}
                scrollTo={scrollToType}
                presetPlan={presetPlan}
                key={s.type === 'contact' ? presetPlan : undefined}
              />
            </section>
          )
        })}
      </main>

      <footer className="ftr">
        <div className="wrap ftr-in">
          <div>
            <p className="ftr-brand">
              {site.logoImageLight ? (
                <img src={assetUrl(site.logoImageLight)} alt={site.brand} className="ftr-logo" />
              ) : (
                site.brand
              )}
            </p>
            <p>
              {[site.ceo && `대표 ${site.ceo}`, site.bizNo && `사업자등록번호 ${site.bizNo}`]
                .filter(Boolean)
                .join(' · ')}
              <br />
              {site.address}
              <br />
              {site.email} · 고객센터 {site.phone}
            </p>
          </div>
          <p className="ftr-copy">{site.copyright}</p>
        </div>
      </footer>

      {/* 데스크톱: 우측 플로팅 / 모바일: 하단 고정 바 */}
      <div className="float-cta">
        <a href={`tel:${site.phone}`} className="fc-tel">
          <Icon name="phone" size={20} />
          <span>{site.phoneLabel}</span>
        </a>
        <a href={site.kakaoUrl} target="_blank" rel="noreferrer" className="fc-kakao">
          <Icon name="chat" size={20} fill />
          <span>{site.kakaoLabel}</span>
        </a>
      </div>
    </div>
  )
}
