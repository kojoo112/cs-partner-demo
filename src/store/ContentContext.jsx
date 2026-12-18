import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { defaultContent } from '../data/defaultContent'
import { clone } from '../data/schema'

// 기본 콘텐츠 구조가 바뀌면 버전을 올려 예전 저장본 대신 새 기본값을 쓰게 한다
const STORAGE_KEY = 'grouping-demo-content-v2'
const ContentContext = createContext(null)

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      // 나중에 추가된 기본 정보 필드(예: 로고)는 기본값으로 채운다
      return { ...saved, site: { ...defaultContent.site, ...saved.site } }
    }
  } catch {
    /* 손상된 데이터는 기본값으로 */
  }
  return clone(defaultContent)
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(load)
  const [savedAt, setSavedAt] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
    setSavedAt(new Date())
  }, [content])

  // 컬러 프리셋 적용
  useEffect(() => {
    document.documentElement.dataset.theme = content.theme || 'orange'
  }, [content.theme])

  // 다른 탭(admin ↔ 사이트)에서 바뀐 내용 반영
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) setContent(JSON.parse(e.newValue))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  // 불변 업데이트: draft를 직접 수정하는 함수를 받는다
  const update = useCallback((mutator) => {
    setContent((prev) => {
      const next = clone(prev)
      mutator(next)
      return next
    })
  }, [])

  const reset = useCallback(() => setContent(clone(defaultContent)), [])
  const replace = useCallback((data) => setContent(clone(data)), [])

  return (
    <ContentContext.Provider value={{ content, update, reset, replace, savedAt }}>
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  return useContext(ContentContext)
}

export function moveItem(list, from, to) {
  if (to < 0 || to >= list.length || from === to) return
  const [it] = list.splice(from, 1)
  list.splice(to, 0, it)
}
