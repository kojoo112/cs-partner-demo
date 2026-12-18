import { defaultContent } from './defaultContent'

export const clone = (v) => JSON.parse(JSON.stringify(v))
export const uid = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`

// 섹션 타입 메타
export const SECTION_TYPES = {
  hero: '메인 히어로',
  stats: '숫자 지표',
  audiences: '고객 유형',
  services: '서비스 목록',
  logistics: '물류 연계',
  process: '도입 절차',
  pricing: '요금제 카드',
  reviews: '고객 후기',
  faq: 'FAQ',
  contact: '상담 신청',
}

// 새 섹션 추가 시 기본값: 기본 콘텐츠의 같은 타입 데이터를 복제
export function newSectionData(type) {
  const base = defaultContent.sections.find((s) => s.type === type)
  return base ? clone(base.data) : {}
}

// 목록에 새 항목 추가 시 쓸 빈 템플릿
export function blankLike(sample) {
  if (Array.isArray(sample)) return []
  if (sample && typeof sample === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(sample)) out[k] = blankLike(v)
    return out
  }
  if (typeof sample === 'boolean') return false
  if (typeof sample === 'number') return 0
  return ''
}

export function itemTemplate(sectionType, key, currentList) {
  if (currentList && currentList.length) return blankLike(currentList[0])
  const base = defaultContent.sections.find((s) => s.type === sectionType)
  const list = base?.data?.[key]
  if (Array.isArray(list) && list.length) return blankLike(list[0])
  return ''
}

// 필드 라벨 (admin 표시용)
export const FIELD_LABELS = {
  brand: '회사명',
  brandEn: '영문명',
  logoImage: '로고 이미지 (경로/URL, 비우면 텍스트 로고)',
  logoImageLight: '푸터 로고 이미지 (흰색)',
  phone: '대표 전화번호',
  kakaoUrl: '카카오톡 채널 URL',
  kakaoLabel: '카카오 버튼 문구',
  phoneLabel: '전화 버튼 문구',
  hours: '상담 시간',
  email: '이메일',
  address: '주소',
  ceo: '대표자',
  bizNo: '사업자등록번호',
  copyright: '저작권 문구',
  eyebrow: '상단 작은 문구',
  label: '섹션 라벨',
  title: '제목',
  subtitle: '부제목',
  desc: '설명',
  note: '하단 안내',
  primaryLabel: '주 버튼 문구',
  secondaryLabel: '보조 버튼 문구',
  panelTitle: '패널 제목',
  panelCaption: '패널 캡션',
  panelRows: '패널 행',
  status: '상태',
  value: '값',
  unit: '단위',
  items: '항목',
  tag: '태그',
  points: '포인트',
  steps: '단계',
  plans: '요금제',
  name: '이름',
  price: '가격',
  badge: '뱃지',
  featured: '강조 카드',
  features: '포함 항목',
  ctaLabel: '버튼 문구',
  quote: '후기',
  company: '회사/업종',
  q: '질문',
  a: '답변',
  formTitle: '폼 제목',
  submitLabel: '제출 버튼 문구',
  typeOptions: '사업자 유형 옵션',
}

export const LONG_FIELDS = new Set(['title', 'subtitle', 'desc', 'a', 'quote', 'note'])
