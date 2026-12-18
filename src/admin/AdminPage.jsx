import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useContent, moveItem } from '../store/ContentContext.jsx'
import { SECTION_TYPES, clone, newSectionData, uid } from '../data/schema'
import FieldEditor from './FieldEditor.jsx'
import Sortable from './Sortable.jsx'
import Icon from '../components/Icon.jsx'
import '../styles/admin.css'

const TABS = [
  { key: 'sections', label: '메인 섹션' },
  { key: 'nav', label: '네비게이션 메뉴' },
  { key: 'site', label: '테마·기본 정보' },
  { key: 'data', label: '데이터 관리' },
]

const sectionName = (s) => {
  const t = (s.data?.label || s.data?.title || s.data?.eyebrow || '').split('\n')[0]
  return t || SECTION_TYPES[s.type] || s.type
}

export default function AdminPage() {
  const { savedAt } = useContent()
  const [tab, setTab] = useState('sections')

  return (
    <div className="adm">
      <header className="adm-hdr">
        <div className="adm-brand">
          <strong>관리자</strong>
          <span>CMS Demo</span>
        </div>
        <span className="adm-saved">
          {savedAt ? `자동 저장됨 · ${savedAt.toLocaleTimeString('ko-KR')}` : ''}
        </span>
        <Link to="/" target="_blank" className="btn btn-outline btn-sm">
          <Icon name="external" size={15} /> 사이트 보기
        </Link>
      </header>

      <div className="adm-body">
        <nav className="adm-tabs">
          {TABS.map((t) => (
            <button key={t.key} className={tab === t.key ? 'is-on' : ''} onClick={() => setTab(t.key)}>
              {t.label}
            </button>
          ))}
        </nav>
        <main className="adm-main">
          {tab === 'sections' && <SectionsPanel />}
          {tab === 'nav' && <NavPanel />}
          {tab === 'site' && <SitePanel />}
          {tab === 'data' && <DataPanel />}
        </main>
      </div>
    </div>
  )
}

/* ---------------- 섹션 ---------------- */
function SectionsPanel() {
  const { content, update } = useContent()
  const { sections, nav } = content
  const [selId, setSelId] = useState(sections[0]?.id)
  const [newType, setNewType] = useState('services')
  const selIndex = sections.findIndex((s) => s.id === selId)
  const sel = sections[selIndex]

  const addSection = () => {
    const id = uid('sec')
    update((d) => {
      const at = selIndex >= 0 ? selIndex + 1 : d.sections.length
      d.sections.splice(at, 0, { id, type: newType, visible: true, data: newSectionData(newType) })
    })
    setSelId(id)
  }

  const removeSection = (s) => {
    const linked = nav.filter((n) => n.target === s.id)
    const msg =
      `'${sectionName(s)}' 섹션을 삭제할까요?` +
      (linked.length ? `\n연결된 메뉴 ${linked.length}개(${linked.map((n) => n.label).join(', ')})도 함께 삭제됩니다.` : '')
    if (!confirm(msg)) return
    update((d) => {
      d.sections = d.sections.filter((x) => x.id !== s.id)
      d.nav = d.nav.filter((n) => n.target !== s.id)
    })
    if (selId === s.id) setSelId(null)
  }

  const duplicate = (s, i) => {
    const id = uid('sec')
    update((d) => d.sections.splice(i + 1, 0, { ...clone(s), id }))
    setSelId(id)
  }

  return (
    <div className="split">
      <div className="pane pane-list">
        <div className="pane-head">
          <h2>섹션 배치</h2>
          <p>위에서부터 메인 페이지에 표시됩니다. 손잡이를 끌거나 화살표로 순서를 바꾸세요.</p>
        </div>
        <Sortable
          className="sec-list"
          items={sections}
          getKey={(s) => s.id}
          onMove={(a, b) => update((d) => moveItem(d.sections, a, b))}
          renderItem={(s, i, { handle, arrows }) => (
            <div className={`sec-row${s.id === selId ? ' is-sel' : ''}${s.visible ? '' : ' is-hidden'}`}>
              {handle}
              <button className="sec-row-main" onClick={() => setSelId(s.id)}>
                <span className="sec-type">{SECTION_TYPES[s.type]}</span>
                <span className="sec-name">{sectionName(s)}</span>
              </button>
              <div className="row-tools">
                <button
                  className="icon-btn"
                  title={s.visible ? '숨기기' : '표시하기'}
                  onClick={() => update((d) => (d.sections[i].visible = !d.sections[i].visible))}
                >
                  <Icon name={s.visible ? 'eye' : 'eyeOff'} size={16} />
                </button>
                {arrows}
                <button className="icon-btn" title="복제" onClick={() => duplicate(s, i)}>
                  <Icon name="copy" size={15} />
                </button>
                <button className="icon-btn danger" title="삭제" onClick={() => removeSection(s)}>
                  <Icon name="trash" size={15} />
                </button>
              </div>
            </div>
          )}
        />
        <div className="add-sec">
          <select value={newType} onChange={(e) => setNewType(e.target.value)}>
            {Object.entries(SECTION_TYPES).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
          <button className="btn btn-primary btn-sm" onClick={addSection}>
            <Icon name="plus" size={15} /> 섹션 추가
          </button>
        </div>
      </div>

      <div className="pane pane-edit">
        {sel ? (
          <>
            <div className="pane-head">
              <h2>
                {SECTION_TYPES[sel.type]} <small>#{sel.id}</small>
              </h2>
              <label className="f-check">
                <input
                  type="checkbox"
                  checked={sel.visible}
                  onChange={(e) => update((d) => (d.sections[selIndex].visible = e.target.checked))}
                />
                사이트에 표시
              </label>
            </div>
            <FieldEditor key={sel.id} path={['sections', selIndex, 'data']} sectionType={sel.type} />
          </>
        ) : (
          <p className="empty">왼쪽에서 편집할 섹션을 선택하세요.</p>
        )}
      </div>
    </div>
  )
}

/* ---------------- 네비게이션 ---------------- */
function NavPanel() {
  const { content, update } = useContent()
  const { nav, sections } = content
  const isUrl = (t) => /^https?:\/\//.test(t)

  return (
    <div className="pane">
      <div className="pane-head">
        <h2>네비게이션 메뉴</h2>
        <p>상단 메뉴와 모바일 메뉴에 같은 순서로 표시됩니다. 각 메뉴는 섹션 또는 외부 링크로 연결됩니다.</p>
      </div>
      <div className="nav-table-head">
        <span />
        <span>메뉴명</span>
        <span>연결 대상</span>
        <span />
      </div>
      <Sortable
        className="nav-list"
        items={nav}
        getKey={(n) => n.id}
        onMove={(a, b) => update((d) => moveItem(d.nav, a, b))}
        renderItem={(n, i, { handle, arrows }) => {
          const broken = !isUrl(n.target) && !sections.some((s) => s.id === n.target)
          return (
            <div className={`nav-row${n.visible ? '' : ' is-hidden'}`}>
              {handle}
              <input
                className="nav-label"
                value={n.label}
                placeholder="메뉴명"
                onChange={(e) => update((d) => (d.nav[i].label = e.target.value))}
              />
              <div className="nav-target">
                <select
                  value={isUrl(n.target) ? '__url' : n.target}
                  className={broken ? 'is-broken' : ''}
                  onChange={(e) =>
                    update((d) => (d.nav[i].target = e.target.value === '__url' ? 'https://' : e.target.value))
                  }
                >
                  {broken && <option value={n.target}>연결 끊김 — 다시 선택</option>}
                  {sections.map((s) => (
                    <option key={s.id} value={s.id}>
                      {SECTION_TYPES[s.type]} · {sectionName(s)}
                      {s.visible ? '' : ' (숨김)'}
                    </option>
                  ))}
                  <option value="__url">외부 링크 (URL)</option>
                </select>
                {isUrl(n.target) && (
                  <input
                    value={n.target}
                    onChange={(e) => update((d) => (d.nav[i].target = e.target.value))}
                    placeholder="https://"
                  />
                )}
              </div>
              <div className="row-tools">
                <button
                  className="icon-btn"
                  title={n.visible ? '숨기기' : '표시하기'}
                  onClick={() => update((d) => (d.nav[i].visible = !d.nav[i].visible))}
                >
                  <Icon name={n.visible ? 'eye' : 'eyeOff'} size={16} />
                </button>
                {arrows}
                <button
                  className="icon-btn danger"
                  title="삭제"
                  onClick={() => confirm(`'${n.label}' 메뉴를 삭제할까요?`) && update((d) => d.nav.splice(i, 1))}
                >
                  <Icon name="trash" size={15} />
                </button>
              </div>
            </div>
          )
        }}
      />
      <button
        className="add-btn"
        onClick={() =>
          update((d) => d.nav.push({ id: uid('nav'), label: '새 메뉴', target: d.sections[0]?.id || '', visible: true }))
        }
      >
        <Icon name="plus" size={14} /> 메뉴 추가
      </button>
    </div>
  )
}

/* ---------------- 기본 정보 ---------------- */
const THEMES = [
  { key: 'orange', label: '오렌지', desc: '그루핑 브랜드 컬러', swatch: ['#ff5c00', '#1f1f1f', '#fff1e8'] },
  { key: 'blue', label: '블루', desc: '신뢰감 있는 B2B 톤', swatch: ['#1d4ed8', '#0c1f45', '#eef3fe'] },
]

function SitePanel() {
  const { content, update } = useContent()
  const current = content.theme || 'orange'
  return (
    <div className="pane pane-narrow">
      <div className="pane-head">
        <h2>컬러 테마</h2>
        <p>사이트 전체의 버튼, 강조색, 어두운 섹션 색이 함께 바뀝니다.</p>
      </div>
      <div className="theme-grid" role="radiogroup" aria-label="컬러 테마">
        {THEMES.map((t) => (
          <button
            key={t.key}
            role="radio"
            aria-checked={current === t.key}
            className={`theme-card${current === t.key ? ' is-on' : ''}`}
            onClick={() => update((d) => (d.theme = t.key))}
          >
            <span className="theme-swatch">
              {t.swatch.map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </span>
            <strong>{t.label}</strong>
            <span>{t.desc}</span>
          </button>
        ))}
      </div>

      <div className="pane-head pane-head-gap">
        <h2>기본 정보 · 연락처</h2>
        <p>헤더, 푸터, 전화·카카오톡 상담 버튼에 공통으로 쓰입니다. 비워 둔 항목은 푸터에 표시되지 않습니다.</p>
      </div>
      <FieldEditor path={['site']} sectionType="site" />
    </div>
  )
}

/* ---------------- 데이터 ---------------- */
function DataPanel() {
  const { content, reset, replace } = useContent()
  const fileRef = useRef(null)

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'site-content.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importJson = async (file) => {
    try {
      const data = JSON.parse(await file.text())
      if (!data.site || !Array.isArray(data.sections) || !Array.isArray(data.nav)) throw new Error('형식 오류')
      replace(data)
      alert('불러오기 완료')
    } catch (e) {
      alert(`불러오기에 실패했습니다: ${e.message}`)
    }
  }

  return (
    <div className="pane pane-narrow">
      <div className="pane-head">
        <h2>데이터 관리</h2>
        <p>
          모든 변경 사항은 이 브라우저의 localStorage에 자동 저장됩니다. 다른 기기에서는 보이지 않으니, 옮길 때는
          JSON으로 내보내서 불러오세요.
        </p>
      </div>
      <div className="data-actions">
        <div className="data-card">
          <h3>내보내기</h3>
          <p>현재 콘텐츠 전체를 JSON 파일로 저장합니다.</p>
          <button className="btn btn-outline btn-sm" onClick={exportJson}>
            JSON 내보내기
          </button>
        </div>
        <div className="data-card">
          <h3>불러오기</h3>
          <p>내보낸 JSON 파일로 콘텐츠를 덮어씁니다.</p>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={(e) => e.target.files[0] && importJson(e.target.files[0])}
          />
          <button className="btn btn-outline btn-sm" onClick={() => fileRef.current.click()}>
            JSON 불러오기
          </button>
        </div>
        <div className="data-card">
          <h3>초기화</h3>
          <p>모든 수정 사항을 지우고 기본 데모 콘텐츠로 되돌립니다.</p>
          <button
            className="btn btn-danger btn-sm"
            onClick={() => confirm('모든 변경 사항이 사라집니다. 초기화할까요?') && reset()}
          >
            기본값으로 초기화
          </button>
        </div>
      </div>
    </div>
  )
}
