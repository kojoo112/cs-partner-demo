// 데모용 콘텐츠.
// 회사 정보·지표는 grouping.ai 공개 페이지(과거 정보 포함) 기준이고,
// 요금제·후기·상담 현황 등은 mock 입니다.

export const defaultContent = {
  theme: 'orange', // 'orange' | 'blue'
  site: {
    brand: '그루핑',
    brandEn: 'GROUPING',
    logoImage: 'logo.png', // public/ 기준 경로 또는 URL. 비우면 텍스트 로고
    logoImageLight: 'logo-white.png', // 어두운 푸터용
    phone: '031-829-7730',
    kakaoUrl: 'http://pf.kakao.com/_TEWxixj/chat',
    kakaoLabel: '카카오톡 상담',
    phoneLabel: '전화 상담',
    hours: '평일 09:00 - 17:00 (주말·공휴일 문의는 익영업일 답변)',
    email: 'info@grouping.ai',
    address: '경기도 고양시 덕양구 향동로 201',
    ceo: '',
    bizNo: '729-86-02044',
    copyright: 'Copyright 2021 Grouping Co., Ltd. All Rights Reserved. · Demo site',
  },

  nav: [
    { id: 'nav-1', label: '고객 유형', target: 'sec-audiences', visible: true },
    { id: 'nav-2', label: '서비스', target: 'sec-services', visible: true },
    { id: 'nav-3', label: '물류 연계', target: 'sec-logistics', visible: true },
    { id: 'nav-4', label: '요금제', target: 'sec-pricing', visible: true },
    { id: 'nav-5', label: '자주 묻는 질문', target: 'sec-faq', visible: true },
  ],

  sections: [
    {
      id: 'sec-hero',
      type: 'hero',
      visible: true,
      data: {
        eyebrow: '패션 이커머스 CX 대행 · 4PL 풀필먼트',
        title: '고객 문의는 그루핑이,\n대표님은 판매에만.',
        subtitle:
          '스마트스토어, 자사몰, 오픈마켓 문의를 전담 CX팀이 대신 처리합니다. 교환·반품이 생기면 그루핑 풀필먼트 센터의 회수·검품·재출고까지 한 번에 이어집니다.',
        primaryLabel: '무료 상담 신청',
        secondaryLabel: '요금제 보기',
        panelTitle: '오늘 처리 현황',
        panelCaption: '오전 11시 기준 · 데모 데이터',
        panelRows: [
          { label: '채팅 문의', value: '1,284건', status: '응대 완료' },
          { label: '전화 문의', value: '362건', status: '응대 완료' },
          { label: '교환·반품 접수', value: '97건', status: '물류 전달' },
          { label: '리뷰 답변', value: '415건', status: '진행 중' },
        ],
      },
    },
    {
      id: 'sec-stats',
      type: 'stats',
      visible: true,
      data: {
        items: [
          { value: '350', unit: '곳+', label: '누적 고객사' },
          { value: '65', unit: '만건+', label: '월 평균 발송량' },
          { value: '99.9', unit: '%', label: '당일 출고율' },
          { value: '99.9', unit: '%', label: '재계약률' },
        ],
      },
    },
    {
      id: 'sec-audiences',
      type: 'audiences',
      visible: true,
      data: {
        label: '고객 유형',
        title: '규모가 달라도 고민은 비슷합니다',
        subtitle: '운영 형태에 맞춰 상담 범위와 보고 방식을 다르게 설계합니다.',
        items: [
          {
            tag: '1인 사업자',
            title: '혼자 운영하는 패션 스토어',
            desc: '상품 등록하다가 문의 알림에 끊기는 일이 반복된다면, 반복 문의부터 넘겨 주세요.',
            points: ['배송·교환 문의 1차 응대', '주간 문의 요약 리포트', '월 300건부터 시작'],
          },
          {
            tag: '마케팅 사업자',
            title: '광고·공구를 돌리는 팀',
            desc: '캠페인 오픈 직후 몰리는 문의를 시간대별 인력 배치로 받아냅니다.',
            points: ['캠페인 기간 탄력 증원', '인플루언서 공구 전용 응대 스크립트', '문의 유형별 전환 데이터 공유'],
          },
          {
            tag: '업체',
            title: '자사몰·다채널 브랜드',
            desc: '채널이 많을수록 응대 기준이 흩어집니다. 하나의 기준으로 묶어 운영합니다.',
            points: ['전담 매니저 배정', '채널 통합 상담 기록', '물류·WMS 연동 처리'],
          },
        ],
      },
    },
    {
      id: 'sec-services',
      type: 'services',
      visible: true,
      data: {
        label: '서비스',
        title: '맡길 수 있는 업무',
        subtitle: '필요한 것만 골라서 시작하고, 나중에 범위를 늘릴 수 있습니다.',
        items: [
          { title: '채팅·게시판 상담', desc: '톡톡, 카카오 채널, 상품 Q&A, 1:1 게시판 응대' },
          { title: '전화 상담', desc: '대표번호 착신 전환 또는 전용 번호 발급 후 응대' },
          { title: '교환·반품 처리', desc: '접수, 회수 요청, 검수 결과 안내까지 처리' },
          { title: '리뷰 관리', desc: '리뷰 답글 작성, 부정 리뷰 사전 대응 보고' },
          { title: '주문·배송 모니터링', desc: '미출고, 배송 지연 건 선제 안내 문자 발송' },
          { title: 'VOC 리포트', desc: '주간·월간 문의 유형 분석과 개선 제안' },
        ],
      },
    },
    {
      id: 'sec-logistics',
      type: 'logistics',
      visible: true,
      data: {
        label: '물류 연계',
        title: '상담에서 끝나지 않고\n물류까지 이어집니다',
        desc: '교환·반품 문의가 들어오면 CX 상담원이 그루핑 풀필먼트 센터에 바로 회수를 요청합니다. 셀러가 택배사, 창고, 고객 사이를 오갈 필요가 없습니다.',
        points: [
          '김포·고양·양주·이천·파주 풀필먼트 센터 운영 (총 11,500평)',
          '국내 주요 쇼핑몰 95% 연동',
          '재고 오차율 0.01%, 패션 검품(QC) 경력 10년 이상 팀',
        ],
        steps: [
          { title: '문의 접수', desc: '고객 교환·반품 요청 확인' },
          { title: '회수 요청', desc: '연계 택배사 회수 접수' },
          { title: '입고 검품', desc: '프리미엄 QC 검품 후 사진 공유' },
          { title: '재출고·환불', desc: '마감 전 주문 당일 출고' },
        ],
      },
    },
    {
      id: 'sec-process',
      type: 'process',
      visible: true,
      data: {
        label: '도입 절차',
        title: '계약부터 응대 시작까지 평균 5영업일',
        items: [
          { title: '상담 신청', desc: '채널, 월 문의량, 주요 상품을 알려 주세요.' },
          { title: '운영 진단', desc: '최근 문의 샘플을 보고 응대 범위를 정합니다.' },
          { title: '매뉴얼 작성', desc: '상품·정책 기준으로 응대 스크립트를 만듭니다.' },
          { title: '응대 시작', desc: '첫 2주는 매일 결과를 공유하며 조정합니다.' },
        ],
      },
    },
    {
      id: 'sec-pricing',
      type: 'pricing',
      visible: true,
      data: {
        label: '요금제',
        title: '월 문의량에 맞춰 고르세요',
        subtitle: 'VAT 별도 · 약정 없이 월 단위 계약',
        note: '* 표시된 금액은 데모용 예시이며, 실제 견적은 문의 유형과 채널 수에 따라 달라집니다.',
        plans: [
          {
            name: 'Basic',
            price: '290,000',
            unit: '원 / 월',
            desc: '처음 CS를 맡겨 보는 1인 사업자',
            badge: '',
            featured: false,
            features: ['월 문의 300건까지', '채팅·게시판 상담', '평일 주간 응대', '주간 요약 리포트'],
            ctaLabel: 'Basic 상담하기',
          },
          {
            name: 'Standard',
            price: '590,000',
            unit: '원 / 월',
            desc: '광고·공구로 문의가 들쭉날쭉한 팀',
            badge: '가장 많이 선택',
            featured: true,
            features: ['월 문의 1,000건까지', '채팅 + 전화 상담', '교환·반품 물류 연계', '캠페인 기간 증원 1회', '주간 VOC 리포트'],
            ctaLabel: 'Standard 상담하기',
          },
          {
            name: 'Pro',
            price: '별도 협의',
            unit: '',
            desc: '다채널 운영 브랜드·업체',
            badge: '',
            featured: false,
            features: ['문의량 맞춤 설계', '전담 매니저 배정', '주말·야간 응대 옵션', '물류센터 입출고 대행', 'WMS·주문 시스템 연동'],
            ctaLabel: 'Pro 견적 받기',
          },
        ],
      },
    },
    {
      id: 'sec-reviews',
      type: 'reviews',
      visible: true,
      data: {
        label: '고객 후기',
        title: '먼저 맡겨 본 분들의 이야기',
        items: [
          { quote: '저녁마다 문의 답장하느라 퇴근이 없었는데, 이제는 아침에 리포트만 봅니다.', name: '김OO 대표', company: '여성의류 스마트스토어' },
          { quote: '공구 오픈 날 문의가 평소 8배였는데 누락 없이 처리됐어요. 반품 회수까지 알아서 해줘서 놀랐습니다.', name: '이OO 팀장', company: '패션 마케팅 에이전시' },
          { quote: '채널별로 다르던 응대 기준이 하나로 정리된 게 제일 큽니다.', name: '박OO 실장', company: '패션 자사몰' },
        ],
      },
    },
    {
      id: 'sec-faq',
      type: 'faq',
      visible: true,
      data: {
        label: 'FAQ',
        title: '자주 묻는 질문',
        items: [
          { q: '최소 계약 기간이 있나요?', a: '없습니다. 월 단위로 계약하며, 해지는 다음 달 시작 7일 전까지 알려 주시면 됩니다.' },
          { q: '상담원이 우리 상품을 잘 알 수 있을까요?', a: '시작 전 상품·정책 기준으로 매뉴얼을 함께 만들고, 첫 2주 동안 매일 응대 결과를 공유하며 보완합니다.' },
          { q: '그루핑 풀필먼트를 꼭 함께 써야 하나요?', a: '아닙니다. CX 대행만 이용하실 수 있고, 기존에 쓰시는 창고가 있다면 그쪽으로 회수 요청을 넣어 드립니다.' },
          { q: '문의량이 요금제 기준을 넘으면 어떻게 되나요?', a: '초과분은 건당 단가로 정산하며, 두 달 연속 초과 시 상위 요금제를 안내해 드립니다.' },
        ],
      },
    },
    {
      id: 'sec-contact',
      type: 'contact',
      visible: true,
      data: {
        label: '상담 신청',
        title: '지금 문의량만 알려 주셔도\n견적이 나옵니다',
        desc: '영업일 기준 하루 안에 담당 매니저가 연락드립니다.',
        formTitle: '간편 상담 신청',
        submitLabel: '신청하기',
        typeOptions: ['1인 사업자', '마케팅 사업자', '업체'],
      },
    },
  ],
}
