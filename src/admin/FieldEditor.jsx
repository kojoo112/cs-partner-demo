import { useState } from 'react'
import { useContent, moveItem } from '../store/ContentContext.jsx'
import { FIELD_LABELS, LONG_FIELDS, itemTemplate } from '../data/schema'
import Sortable from './Sortable.jsx'
import Icon from '../components/Icon.jsx'

export function getIn(obj, path) {
  return path.reduce((o, k) => (o == null ? o : o[k]), obj)
}
function setIn(obj, path, value) {
  const last = path[path.length - 1]
  const parent = getIn(obj, path.slice(0, -1))
  parent[last] = value
}

const labelOf = (k) => FIELD_LABELS[k] || k

/** 객체의 모든 필드를 타입에 맞는 입력 UI로 렌더링 */
export default function FieldEditor({ path, sectionType }) {
  const { content } = useContent()
  const obj = getIn(content, path) || {}
  return (
    <div className="fields">
      {Object.keys(obj).map((k) => (
        <Field key={k} k={k} value={obj[k]} path={[...path, k]} sectionType={sectionType} />
      ))}
    </div>
  )
}

function Field({ k, value, path, sectionType }) {
  const { update } = useContent()
  const set = (v) => update((d) => setIn(d, path, v))

  if (typeof value === 'boolean') {
    return (
      <label className="f-check">
        <input type="checkbox" checked={value} onChange={(e) => set(e.target.checked)} />
        {labelOf(k)}
      </label>
    )
  }
  if (Array.isArray(value)) {
    const isObjList = value.length
      ? typeof value[0] === 'object'
      : typeof itemTemplate(sectionType, k, value) === 'object'
    return isObjList ? (
      <ObjectList k={k} list={value} path={path} sectionType={sectionType} />
    ) : (
      <StringList k={k} list={value} path={path} />
    )
  }
  if (value && typeof value === 'object') {
    return (
      <fieldset className="f-group">
        <legend>{labelOf(k)}</legend>
        <FieldEditor path={path} sectionType={sectionType} />
      </fieldset>
    )
  }
  const long = LONG_FIELDS.has(k) || String(value).length > 60 || String(value).includes('\n')
  return (
    <label className="f">
      <span className="f-label">{labelOf(k)}</span>
      {long ? (
        <textarea rows={3} value={value} onChange={(e) => set(e.target.value)} />
      ) : (
        <input
          type={typeof value === 'number' ? 'number' : 'text'}
          value={value}
          onChange={(e) => set(typeof value === 'number' ? Number(e.target.value) : e.target.value)}
        />
      )}
    </label>
  )
}

function StringList({ k, list, path }) {
  const { update } = useContent()
  return (
    <div className="f">
      <span className="f-label">
        {labelOf(k)} <em>{list.length}</em>
      </span>
      <Sortable
        className="str-list"
        items={list}
        getKey={(_, i) => i}
        onMove={(a, b) => update((d) => moveItem(getIn(d, path), a, b))}
        renderItem={(v, i, { handle, arrows }) => (
          <div className="str-row">
            {handle}
            <input value={v} onChange={(e) => update((d) => (getIn(d, path)[i] = e.target.value))} />
            {arrows}
            <button
              type="button"
              className="icon-btn danger"
              title="삭제"
              onClick={() => update((d) => getIn(d, path).splice(i, 1))}
            >
              <Icon name="trash" size={15} />
            </button>
          </div>
        )}
      />
      <button type="button" className="add-btn" onClick={() => update((d) => getIn(d, path).push(''))}>
        <Icon name="plus" size={14} /> {labelOf(k)} 추가
      </button>
    </div>
  )
}

function ObjectList({ k, list, path, sectionType }) {
  const { update } = useContent()
  const [open, setOpen] = useState(null)

  const titleOf = (it) => {
    const first = Object.values(it).find((v) => typeof v === 'string' && v.trim())
    return first ? first.split('\n')[0] : '(빈 항목)'
  }

  return (
    <div className="f">
      <span className="f-label">
        {labelOf(k)} <em>{list.length}</em>
      </span>
      <Sortable
        className="obj-list"
        items={list}
        getKey={(_, i) => i}
        onMove={(a, b) => {
          update((d) => moveItem(getIn(d, path), a, b))
          setOpen(null)
        }}
        renderItem={(it, i, { handle, arrows }) => (
          <div className={`obj-card${open === i ? ' is-open' : ''}`}>
            <div className="obj-head">
              {handle}
              <button type="button" className="obj-title" onClick={() => setOpen(open === i ? null : i)}>
                <span className="obj-idx">{i + 1}</span>
                {titleOf(it)}
              </button>
              {arrows}
              <button
                type="button"
                className="icon-btn"
                title="복제"
                onClick={() => update((d) => getIn(d, path).splice(i + 1, 0, structuredClone(it)))}
              >
                <Icon name="copy" size={15} />
              </button>
              <button
                type="button"
                className="icon-btn danger"
                title="삭제"
                onClick={() => {
                  if (!confirm(`'${titleOf(it)}' 항목을 삭제할까요?`)) return
                  update((d) => getIn(d, path).splice(i, 1))
                  setOpen(null)
                }}
              >
                <Icon name="trash" size={15} />
              </button>
            </div>
            {open === i && (
              <div className="obj-body">
                <FieldEditor path={[...path, i]} sectionType={sectionType} />
              </div>
            )}
          </div>
        )}
      />
      <button
        type="button"
        className="add-btn"
        onClick={() => {
          update((d) => getIn(d, path).push(itemTemplate(sectionType, k, getIn(d, path))))
          setOpen(list.length)
        }}
      >
        <Icon name="plus" size={14} /> {labelOf(k)} 추가
      </button>
    </div>
  )
}
