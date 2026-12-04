/* ===== 데이터: 여기만 수정하면 내용이 바뀝니다 =====
   main: true  → 상단 대표 프로젝트(큰 카드)
   cat         → 아카이브 필터 (plan | ai | dev)
   img         → assets/shots/ 이미지, 없으면 flow(사용자 흐름)를 대신 보여줌
   verify      → 기획 포인트
   links       → [라벨, URL] */
const PROJECTS = [
  {
    id: 'sion', main: true, cat: 'dev',
    period: '2026.01', org: '시온정보시스템 · 일본 현장실습', team: '팀',
    title: 'Sion · 상수도 관리 웹 시스템', sub: '일본 현지 기업 요구사항 기반 관리자 업무 시스템',
    summary: '일본 현지 기업의 요구사항을 바탕으로 고객 정보, 관할 구역, 요금 고지, 입금 및 연체 관리를 지원하는 JSP 기반 상수도 관리 웹 시스템입니다. 2026.01.06 ~ 01.30, DB 2 · 웹 2 · 디자인 2명으로 나눠 진행했습니다.',
    stack: ['PRD', 'IA', 'ERD', '화면설계서', '단위 테스트(PCL)', 'JSP', 'PostgreSQL', 'GitHub'],
    points: ['요구사항을 고객 · 계량기 · 검침 · 청구 · 납부 · 연체 객체로 정리', '페이지별 상세설계서 작성 (로그인 · 관할구역관리)', 'PCL 체크리스트 30항목 · 팀원 교차 테스트'],
    role: [
      '요구사항을 객체(고객 · 계량기 · 검침 · 청구서 · 납부 · 연체)와 관계로 정리하고 논리 스키마 · ERD · PostgreSQL 테이블 작성',
      '기본설계서 → 상세설계서 → 코딩 → PCL(단위 테스트) 순서로 진행, 담당 화면(로그인 · 관할구역관리)의 기본 · 상세설계서 작성',
      '대표님 요구사항(성명 · 금액 · 부족액 · 입금 이력)에 맞춰 부족액 조회 흐름과 화면 구성 정리',
      '관리자 로그인/로그아웃, 고객 목록 조회, 관할 구역 관리 화면 구현과 PostgreSQL 연동 참여',
      'PCL 체크리스트 작성: 로그인 10항목(미입력 · 인증 실패 메시지, CapsLock 경고 등), 관할구역관리 20항목(검색, 리셋, 결과 건수, 페이지네이션), 전 항목 OK와 화면 캡처 증빙',
      'GitHub 기능별 브랜치 · dev 기준 머지 흐름 정리와 충돌 해결 지원'
    ],
    verify: [
      '관리자는 로그인하면 자신의 관할 동 고객만 보도록 권한 범위를 정의',
      '부족액 = 청구금액 − 납부 합계로 정의해 입금 이력과 함께 확인',
      '회사 피드백에 맞춰 메뉴 · 화면 구성을 수정'
    ],
    problem: '처음에는 모든 정보를 관리하려고 테이블과 속성을 많이 만들어 관계가 복잡해졌고, 팀원 대부분이 GitHub 협업 경험이 적어 충돌이 잦았습니다.',
    solve: '담당자 피드백으로 불필요한 테이블을 정리하고 고객 정보를 중심으로 청구 · 입금 내역을 분리해 고객번호로 연결했습니다. 기능별 브랜치, 작업 전 pull, dev 브랜치 기준 머지 흐름을 정리해 계획보다 일찍 통합을 마쳤습니다.',
    flow: ['관리자 로그인', '관할 구역 · 고객 조회', '고객 상세 · 청구 내역', '입금 · 부족액 · 연체 확인'],
    fit: true, img: 'sion-main.jpg', imgNote: '메인 화면: 전체 고객 수 · 체납 고객 수 요약 (로컬 재현 · 데모 데이터)',
    gallery: [
      ['sion-district.jpg', '管轄区域管理: 관할 구역 · 고객명으로 고객 조회 (담당 화면)'],
      ['sion-login.jpg', '관리자 로그인 (담당 화면)']
    ],
    links: [['PRD', 'https://great-bearberry-6ec.notion.site/p/PRD-388a91dbc76d80378571c08fb6db6106'], ['IA', 'https://great-bearberry-6ec.notion.site/p/IA-388a91dbc76d8060bf49e03c467b2576'], ['ERD', 'https://great-bearberry-6ec.notion.site/p/ERD-388a91dbc76d80c398dccc3d9b251bd4'], ['화면설계서 · 로그인', 'https://drive.google.com/file/d/1rGl0uUaRyJXNlm2ULr34IkHSAmFk9E1I/view?usp=sharing'], ['화면설계서 · 관할구역관리', 'https://drive.google.com/file/d/1SioNrYgwQJdbxFR_eTgsMVpTO-QP3Ogz/view?usp=sharing'], ['데모 (전체 화면)', 'demo/sion/'], ['GitHub', 'https://github.com/daaaaahye/sion']]
  },
  {
    id: 'eardream', main: true, cat: 'plan',
    period: '2025.09 ~ 2025.10', org: '지역혁신 인재양성 연합 페스티벌', team: '팀', award: '최우수상',
    title: 'earDream', sub: '시니어 디지털 학습 앱',
    summary: '시니어의 디지털 기기 사용 어려움을 해결하기 위해 AI 진단, 챗봇 학습, 미션 수행, 보상 흐름을 설계한 디지털 학습 앱 기획 프로젝트입니다. 개발 전공 3명, 디자인 전공 2명이 함께했습니다.',
    stack: ['PRD', 'IA', 'User Flow', '페르소나', 'Prototype', 'Figma', 'Notion'],
    points: ['가상 페르소나로 시니어 사용자 문제 정의', '진단 → 맞춤 학습 → 미션 → 보상 → 마이페이지 흐름 설계', '프로토타입으로 핵심 기능 흐름 사전 검토'],
    role: [
      '서비스 기획과 IA 설계 참여',
      '사용자 진단부터 맞춤형 학습, 미션 수행, 보상, 마이페이지 확인까지 이어지는 주요 사용자 흐름 정리',
      '가상 페르소나와 주요 기능 흐름 정리',
      '앱 화면 제작 전 프로토타입으로 핵심 기능 흐름 검토'
    ],
    verify: [
      '주 사용자가 시니어라는 점을 고려해 한 화면에 한 가지 행동만 하도록 흐름을 단순화',
      '기능을 주요 메뉴별로 재분류해 IA 깊이를 줄임'
    ],
    problem: '기능이 늘어나며 구조가 복잡해졌고, 주 사용자가 시니어라 쉬운 흐름이 중요했습니다.',
    solve: '기능을 주요 메뉴별로 재분류하고 진단 → 맞춤 미션 → 수행 확인 → 보상 → 마이페이지 흐름을 IA에 반영했습니다. 연합 페스티벌 공모전에서 최우수상을 받았습니다.',
    flow: ['AI 디지털 역량 진단', '챗봇 맞춤 학습', '미션 수행 · 확인', '보상 지급', '마이페이지 성장 확인'],
    links: [['PRD', 'https://great-bearberry-6ec.notion.site/PRD-38ba91dbc76d80099248e8d349976130'], ['IA & User Flow', 'https://great-bearberry-6ec.notion.site/IA-User-Flow-38ba91dbc76d80b1985ac828a883d907'], ['가상 페르소나', 'https://great-bearberry-6ec.notion.site/38ba91dbc76d8013a287c35fee3d39aa'], ['상장', 'https://drive.google.com/file/d/1tqRhYfI_AsIOL73ubFCE2-QJ3BxVOfvT/view?usp=drive_link'], ['발표자료', 'https://drive.google.com/file/d/17wJaRl23UvJ4_muCf6KueNytFH67epI7/view?usp=drive_link']]
  },
  {
    id: 'pivot', main: true, cat: 'ai',
    period: '2026.04 ~ 2026.05', org: '서울시 빅데이터 활용 경진대회', team: '팀',
    title: 'Pivot Seoul', sub: '서울 공공데이터 기반 AI 의사결정 시뮬레이터',
    summary: '서울시 공공데이터를 기반으로 주거 · 커리어 · 돌봄 · 정책 선택을 비교하고, 사용자의 생애 조건에 맞는 의사결정을 돕는 AI 시뮬레이터입니다.',
    stack: ['PRD', 'IA', '기능/비기능 요구사항', 'ERD', 'API 명세', '데이터 정의서', 'Figma', 'Notion'],
    points: ['PRD Archive · 사용자/관리자 IA 구성', '기능 · 비기능 요구사항을 ID 체계로 관리', '결과 화면을 진단 → 비교 → 근거 순서로 설계'],
    role: [
      '서비스 주제 정리, PRD Archive 구성',
      '웹/앱 사용자 + 관리자 IA, 기능 · 비기능 요구사항 정리',
      'Spring Boot 백엔드와 FastAPI AI 서비스의 책임 분리 등 데이터 · AI 구조 정리',
      'Simulation Session · Scenario · Simulation Run · Scenario Result 중심 ERD와 데이터 정의서, API 명세서 작성 참여'
    ],
    verify: [
      '생애 단계 선택 → 조건 입력 → 현재 지역 vs 비교 지역 결과 → 데이터 근거 확인 흐름을 중심으로 구조화',
      '결과 화면을 한 줄 진단 → 임계점 → A/B 비교 → 위험 구간 → 회복 방법 → 이번 주 할 일 → 데이터 근거 순서로 구성',
      'AI 결과를 그대로 믿지 않도록 공공데이터 근거를 마지막에 함께 노출'
    ],
    flow: ['생애 단계 선택', '조건 입력', '현재 지역 vs 비교 지역 시뮬레이션', '결과 · 위험 구간 · 할 일', '데이터 근거 확인'],
    img: 'pivotseoul.jpg',
    links: [['PRD', 'https://peppered-firefly-03c.notion.site/p/PRD-35a42275b174805fb1e2f20746d116eb'], ['IA', 'https://peppered-firefly-03c.notion.site/p/IA-baccc2c614194eea9021b8825bff3307'], ['기능/비기능 문서', 'https://peppered-firefly-03c.notion.site/p/35442275b17480e29d42c6b34090a3fb'], ['요구사항 정의서 (Sheet)', 'https://docs.google.com/spreadsheets/d/1iq6O0wq1VlRZGbMFdC6h_AD3DG1V4RX43CUvAI4AXiA/edit?gid=1167980859#gid=1167980859'], ['ERD v4', 'https://peppered-firefly-03c.notion.site/p/ERD-v4-PRD-31756c20741d4a9bbfe9ccc99d5ef298'], ['API 명세서', 'https://peppered-firefly-03c.notion.site/p/api-35b42275b17480518ec9d218db1e71e5'], ['프로토타입', 'https://apron-nova-83477765.figma.site/'], ['공모전 제출 PDF', 'assets/docs/pivot-seoul-proposal.pdf'], ['GitHub', 'https://github.com/bigdata-seoul/pivotSeoul']]
  },

  /* ----- 아카이브 ----- */
  {
    id: 'haengdong', cat: 'plan', period: '2026.03 ~ 진행중', org: '캡스톤디자인', team: '팀',
    title: '동행가드', sub: '전동 휠체어 이동 안전 보조 서비스',
    summary: '전동 휠체어 이용자가 이동 중 마주치는 장애물 · 단차 · 충돌 위험을 센서로 감지하고, 앱과 관리자 웹에서 위험 상태와 누적 위험 구간을 확인할 수 있도록 기획한 이동 안전 보조 서비스입니다.',
    stack: ['PRD', 'IA', 'User Flow', 'ERD', 'API Mapping', 'API 명세', 'Figma Make'],
    role: [
      '사용자용 앱 IA, 관리자용 웹 IA 설계 (v3)',
      '화면별 기능/데이터 정의서, API Mapping, ERD 요구사항 정리',
      '컬러 시스템과 사용자 앱 · 관리자 웹 프로토타입 제작'
    ],
    problem: '센서의 위험 이벤트를 모두 보여주자 같은 위험 단계가 반복되어 기록이 길어졌습니다.',
    solve: '위험 단계가 바뀌는 시점을 중심으로 보여주는 방식을 제안하고, 백엔드 담당 팀원과 이벤트 요약 방식과 API 응답 구조를 함께 검토했습니다.',
    img: 'dg-web-dashboard.jpg', imgNote: '관리자 웹 Dashboard: 위험 이벤트 수, 단계별 비율, 위험 구간 TOP',
    gallery: [['dg-app.jpg', '앱: 센서 연결 → 주행 기록 → 주행 상세(위험 단계 이벤트) → 안전 지도'], ['dg-web-map.jpg', '관리자 웹: 위험 구간 지도와 구간 목록']],
    links: [['PRD v3', 'https://pinnate-eucalyptus-61f.notion.site/p/PRD_v3-368ff8dbb14b802fb3bce99ab3ce3d75'], ['IA · 사용자 앱', 'https://pinnate-eucalyptus-61f.notion.site/p/IA_v3_-APP-369ff8dbb14b8088a519d16a3fd48c58'], ['IA · 관리자 웹', 'https://pinnate-eucalyptus-61f.notion.site/p/IA_v3_-Web-369ff8dbb14b804ca305dd336d2936d5'], ['ERD', 'https://pinnate-eucalyptus-61f.notion.site/p/ERD-368ff8dbb14b8085b961c4cf750a4d0a'], ['API 명세서', 'https://pinnate-eucalyptus-61f.notion.site/p/API-369ff8dbb14b80f0b9aae2e0162cdbaa'], ['사용자 앱 프로토타입', 'https://www.figma.com/make/8YUh6kBzRrX9tZ0G9q2fxw/Real-time-Risk-Detection-App'], ['관리자 웹 프로토타입', 'https://www.figma.com/make/xfhe0DhImsHyXpFBvUTaLN/Admin-Dashboard-Prototype'], ['관리자 웹 (배포)', 'https://donghaeng-guard-admin.vercel.app/']]
  },
  {
    id: 'catchup', cat: 'ai', period: '2026.11', org: 'NEXT AI 교내 해커톤', team: '개인', award: '장려상',
    title: 'CatchUp AI', sub: '회의 요구사항 ↔ 구현 근거 검증 서비스',
    summary: '회의록 · 피드백에서 요구사항을 추출하고, 결정 변경 이력과 공개 GitHub 저장소의 실제 코드 근거를 연결해 구현 여부를 판정하는 AI 기반 검증 서비스입니다.',
    stack: ['요구사항 관리', 'AI 서비스 기획', 'Next.js', 'Gemini API', 'Supabase'],
    role: [
      '캡스톤 · 현장실습에서 겪은 "회의에서 정한 기능이 실제로 반영됐는가" 문제를 서비스로 정의',
      '요구사항 결정 상태(CONFIRMED · PROPOSED · UNCLEAR)와 구현 판정(VERIFIED · PARTIAL · MISMATCH · UNKNOWN) 기준 정의',
      '문서 입력 → 요구사항 추출 → 회의 변경 비교 → 코드 근거 조회 → 판정 리포트 흐름 설계와 1인 개발'
    ],
    verify: [
      'AI가 제시한 인용이 실제 원본에 있는지 검증하고, 확인되지 않으면 근거에서 제외',
      '최신 회의록에 다시 언급되지 않았다는 이유만으로 삭제로 단정하지 않는 보수적 판정 규칙'
    ],
    img: 'catchup.jpg', imgNote: '메인 화면',
    gallery: [['catchup-report.jpg', '분석 리포트: 요구사항 8건 판정 요약과 회의 변경 유형']],
    links: [['서비스', 'https://catchup-ai-liart.vercel.app/'], ['발표자료 PDF', 'assets/docs/catchup-ai-presentation.pdf'], ['GitHub', 'https://github.com/0613yunseo/catchup-ai']]
  },
  {
    id: 'glin', cat: 'ai', period: '2026.02', org: '', team: '팀',
    title: 'Glin', sub: 'Evidence 기반 PDF 요약 서비스',
    summary: '로컬 PDF 요약 결과와 원문 근거를 함께 확인할 수 있도록 설계한 AI 문서 요약 서비스입니다. 제공된 PRD를 바탕으로 IA, ERD, 기술스택 정의서, Supabase DB 구조, 프로토타입을 정리했습니다.',
    stack: ['IA', 'ERD', '기술스택 정의서', 'Supabase', 'Figma', 'Prototype'],
    role: [
      'PRD를 바탕으로 IA와 문서 · 페이지 · 라인 · 요약 · evidence ERD(7개 테이블) 설계',
      '기술 스택 정의서 v1.1 작성',
      '요약 문장을 누르면 원문 근거(page · line · quote)가 강조되는 화면 흐름 설계와 프로토타입 제작'
    ],
    fit: true, img: 'glin-upload.jpg', imgNote: '업로드 화면',
    gallery: [['glin-analysis.jpg', '요약 · 분석 화면: 요약 문장을 누르면 근거 구간과 원문 줄이 함께 강조됨']],
    links: [['PRD', 'https://helix-atom-185.notion.site/p/Product-Requirements-Document-PRD-PDF-MCP-Evidence-_-30ae258ba0988004aeabcaadb6c0dc72'], ['ERD v1.1', 'https://helix-atom-185.notion.site/p/ERD-v1-1_-30ae258ba098805681b9ebc623cfa358'], ['기술 스택 정의서', 'https://helix-atom-185.notion.site/p/v1-1_-30ae258ba09880f78347e707a43c3f5e'], ['프로토타입', 'https://www.figma.com/make/WWmT4rRQovmmHmyeetkhhY/Korean-Web-Dashboard-UI'], ['데모 (배포)', 'https://glin.vercel.app/upload'], ['GitHub', 'https://github.com/0613yunseo/Glin']]
  },
  {
    id: 'mido', cat: 'ai', period: '2025.12 ~ 2026.01', org: '어치브모먼트 블레이버스 인사이트톤', team: '팀', award: '본선 진출',
    title: 'Mido', sub: '과정 중심 AI 협업 가이드라인 시스템',
    summary: 'AI 결과물의 사후 검토 부담을 줄이기 위해, 팀 기준을 작업 과정 중에 제공하는 AI 협업 가이드라인 시스템입니다. 기존 Trenda 프로젝트 방향성을 바탕으로 문제를 다시 정의했습니다.',
    stack: ['문제 정의', 'PRD', 'IA', 'User Flow', '사업계획서', 'Figma'],
    role: ['문제 정의, PRD, 핵심 기능, 사용자 흐름 정리', '프로토타입 제작', '사업계획서 작성 참여'],
    img: 'mido.jpg',
    links: [['PRD', 'https://helix-atom-185.notion.site/p/PRD_0126-2f4e258ba0988006ac5ce33af8810a91'], ['사업계획서', 'https://helix-atom-185.notion.site/p/0118_-2ece258ba09880f988dbcfbc391d61d1'], ['프로토타입', 'https://daisy-power-83395279.figma.site/'], ['GitHub', 'https://github.com/siren8289/MIDO']]
  },
  {
    id: 'binteum', cat: 'plan', period: '2026.03 ~ 진행중', org: '창업동아리 뉴클리어스', team: '팀',
    title: '빈틈', sub: '목적 기반 카페 혼잡도 탐색 서비스',
    summary: '방문 전에 카페의 현재 · 예상 혼잡도와 공부 · 업무 · 대화 · 휴식 적합도를 확인하는 서비스입니다. 최근 제보가 있으면 현재 혼잡도를, 부족하면 요일 · 시간대 패턴과 누적 제보로 예상 혼잡도를 보여주고, 최근 제보 시각과 누적 제보 수로 신뢰도를 함께 표시합니다. PoC를 마치고 본 개발을 시작했습니다.',
    stack: ['PRD', 'IA', 'SRS', '정책 정의', 'Spring Boot'],
    role: [
      'PoC: 혼잡도 제보 등록 기능 담당 — 60분 이내 같은 카페 중복 제보 차단 정책 정의와 구현',
      '비회원 · 회원 · 관리자 접근 범위 정의를 인증 · 권한 가이드로 정리',
      'Git 협업 컨벤션 · PR 템플릿 작성과 PR 머지 관리'
    ],
    problem: '기획상 비회원도 홈 · 카페 탐색 · 상세 · 비교를 볼 수 있어야 하지만, 같은 화면에서 로그인 여부에 따라 보여줄 정보가 달라져야 했습니다.',
    solve: '공개 경로에서도 로그인 사용자는 인식하고 비회원은 공개 정보만 받도록 분기 기준을 정하고, 비회원 조회 범위를 가이드에 정리했습니다.',
    flow: ['목적 선택 (공부 · 업무 · 대화 · 휴식)', '주변 카페 혼잡도 탐색', '현재 / 예상 혼잡도 · 신뢰도 확인', '방문 후 혼잡도 제보'],
    links: [['GitHub', 'https://github.com/beentteum/beenteum']]
  },
  {
    id: 'trenda', cat: 'plan', period: '2025.10 ~ 2025.12', org: '미니 프로젝트 · 스터디', team: '팀',
    title: 'Trenda', sub: '디자인 · 개발 전공자 성장 관리 플랫폼',
    summary: '디자인 · 개발 전공자가 프로젝트, 포트폴리오, 트렌드 리서치, 성장 관리를 한 곳에서 진행할 수 있도록 기획한 플랫폼입니다.',
    stack: ['Pre-IA', 'IA', '와이어프레임', 'Prototype', 'Figma', 'Spring Boot'],
    role: ['Pre-IA와 IA 구조 설계', '커뮤니티 허브와 소개 웹 랜딩 와이어프레임 · 프로토타입 구성', '백엔드 구현 과정 참여'],
    img: 'trenda.jpg',
    links: [['PRD', 'https://helix-atom-185.notion.site/p/1128_PRD-2b9e258ba09880fab61af34a2f6ff23e'], ['IA', 'https://helix-atom-185.notion.site/p/1124_IA-2b5e258ba098803a8741f5c85846f57b'], ['웹 배포', 'https://trenda-vj5z.vercel.app/'], ['GitHub', 'https://github.com/siren8289/trenda']]
  },
  {
    id: 'eco', cat: 'plan', period: '2025.10 ~ 2025.11', org: '캡스톤 디자인 공모전', team: '팀',
    title: 'EcoCampus+', sub: '스마트 캠퍼스 ESG 플랫폼',
    summary: '학생의 에너지 절약 행동을 앱 미션, 포인트 보상, 캐릭터 성장 UX로 연결한 스마트 캠퍼스 ESG 플랫폼입니다.',
    stack: ['User Flow', '보상 UX', 'Prototype', 'Figma', 'React Native'],
    role: ['사용자 앱 Home 화면과 Character Growth 화면 중심의 사용자 흐름 구성', '서비스 흐름에 맞는 보상 경험 설계', '컬러 시스템 지정과 프로토타입 제작 참여'],
    img: 'ecocampus.jpg', imgNote: '실시간 강의실 점유 대시보드 프로토타입',
    links: [['PRD', 'https://helix-atom-185.notion.site/p/PRD-2-2-2f7e258ba09880ba97b0f447b3323e26'], ['IA', 'https://drive.google.com/file/d/1GNE1d-i4Q6o_drrgqrjwHaX19iUCV9t4/view?usp=drive_link'], ['프로토타입', 'https://probe-title-31527156.figma.site/dashboard'], ['GitHub', 'https://github.com/siren8289/ecoCampus']]
  },
  {
    id: 'meme', cat: 'dev', period: '2025.09 ~ 2025.12', org: '창업동아리 · 부회장', team: '팀',
    title: 'TrendArc · 밈 아카이브', sub: '참여형 밈 아카이브 웹',
    summary: '밈과 유행어의 기원, 확산 과정, 사용 맥락을 기록하고 사용자 투표 · 요청 · 신고로 함께 만드는 참여형 웹 아카이브입니다.',
    stack: ['PRD', 'IA', 'User Flow', 'Wireframe', 'Figma Maker', 'React'],
    role: ['부회장으로 프로젝트 진행과 개발 파트 조율', '디자인팀 프로토타입을 기반으로 구현 가능 범위와 기능 우선순위 조율', '밈 요청 · 투표 · 신고 흐름 정리와 담당 화면 UI 구현'],
    links: [['PRD', 'https://great-bearberry-6ec.notion.site/PRD-38ba91dbc76d800d813fdf77e84f9df6'], ['IA & User Flow', 'https://great-bearberry-6ec.notion.site/IA-User-Flow-38ba91dbc76d80948b35dad3dfbdddd1'], ['와이어프레임', 'https://drive.google.com/file/d/1t44QPk0FQ4eaKEHo02bePjYYKrzD-TxG/view?usp=drive_link'], ['GitHub', 'https://github.com/0613yunseo/Meme-Archive']]
  },
  {
    id: 'maumm', cat: 'dev', period: '2025.08', org: '사이드 프로젝트', team: '팀',
    title: 'Maumm', sub: '감정 기록 기반 성장형 모바일 서비스',
    summary: '감정 기록과 활동 데이터를 기반으로 마음 상태를 시각화하고 성장 리포트를 제공하는 모바일 서비스입니다.',
    stack: ['PRD', 'IA', 'Wireframe', 'React Native', 'Figma'],
    role: ['담당 페이지 화면 구현과 반복 UI 컴포넌트 분리', '페이지별 구조와 화면 흐름 이해'],
    links: [['PRD', 'https://helix-atom-185.notion.site/p/PRD_Re-254e258ba09880ba8ee1f09df87085d2'], ['IA', 'https://drive.google.com/file/d/1ndQPdxrDYcIfarW53IN4ECtkrKifwjbH/view?usp=drive_link'], ['와이어프레임', 'https://drive.google.com/file/d/1LzZ4JNUU_K09rWmoHz2MYnJTi6LTZ5hg/view?usp=drive_link'], ['GitHub', 'https://github.com/siren8289/Maumm_side-project']]
  },
  {
    id: 'minimo', cat: 'dev', period: '2025.05 ~ 2025.07', org: '창업동아리 VALUABLE', team: '팀',
    title: 'Minimo', sub: '1인 가구 공동구매 · 렌탈 플랫폼',
    summary: '1인 가구가 생활용품을 공동구매하거나 필요한 제품을 렌탈 · 공유할 수 있는 플랫폼입니다.',
    stack: ['PRD', 'IA', 'Wireframe', 'React'],
    role: ['Home → List → Detail 화면 이동 구조와 페이지별 데이터 구성 정리', '목록 · 공동구매 상세 · 렌탈 상세 · 상품 등록 화면 구현'],
    links: [['PRD', 'https://helix-atom-185.notion.site/p/5_3-PRD_Product-Requirements-Document_-1f7e258ba09880bf96ffc34e00e02d41'], ['IA', 'https://drive.google.com/file/d/16hZh8_2coj7OTbAbqYfISFpcqFZ3Wh6v/view?usp=drive_link'], ['와이어프레임', 'https://drive.google.com/file/d/1tmEe1PdFRvnOZjYSJJDM6bZW_wq8pd8R/view?usp=drive_link'], ['GitHub', 'https://github.com/siren8289/UXVERSE']]
  }
];

/* 학력 · 활동 · 자격 · 수상: [구분, [[기간, 내용], ...]] — 그룹마다 최신이 위 */
const MORE = [
  ['Education', [
    ['2024.03 ~ 2027.02', '한양여자대학교 빅데이터과 재학 (학점 3.98 / 4.5)']
  ]],
  ['Experience', [
    ['2026.03 ~', '캡스톤디자인 · 동행가드 — 사용자 앱 · 관리자 웹 IA, 기능/데이터 정의서'],
    ['2026.01', '시온정보시스템 일본 현장실습 — 상수도 관리 웹 시스템 설계 · 개발 (팀)'],
    ['2025.03 ~', '한양여자대학교 창업동아리 VALUABLE · 뉴클리어스 — 팀원에서 부회장']
  ]],
  ['Certificate', [
    ['2026.05', 'Microsoft AI-900 (Azure AI Fundamentals)'],
    ['2025.03', '데이터분석 준전문가 (ADsP) · 한국데이터산업진흥원']
  ]],
  ['Award', [
    ['2026.11', 'NEXT AI 교내 해커톤 장려상 · CatchUp AI'],
    ['2025.12 ~ 2026.01', '어치브모먼트 블레이버스 인사이트톤 본선 진출 · Mido'],
    ['2025.11', '지역혁신 인재양성 연합 페스티벌 공모전 최우수상 · earDream']
  ]]
];

/* 기획 역량: [분야, 내용] */
const STACK = [
  ['기획 문서', 'PRD · IA · User Flow · 기능/비기능 요구사항 · 화면설계서 · 사업계획서'],
  ['데이터 · 구조 설계', 'ERD · 데이터 정의서 · API Mapping · API 명세서 · SQL'],
  ['디자인 · 프로토타입', 'Figma · Figma Make · 와이어프레임 · 프로토타입 · 페르소나'],
  ['협업 도구', 'Notion · GitHub · Google Sheets'],
  ['개발 이해', 'Java · Spring Boot · JSP · React · Next.js · PostgreSQL'],
  ['AI 활용', 'ChatGPT · Claude · Codex · Gemini API']
];

/* ===== 렌더링 ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SHOT = 'assets/shots/';
// 수상 표시: 어디서 받았는지(대회명)까지 같이
const awardText = p => (p.org ? `${p.org} ${p.award}` : p.award);

// 이미지가 없으면 데이터 흐름을 그림 대신 보여줌
const visual = p => p.img
  ? `<img${p.fit ? ' class="fit"' : ''} src="${SHOT + p.img}" alt="${esc(p.title)} 화면" loading="lazy">`
  : p.flow
    ? `<ol class="flow">${p.flow.map(f => `<li>${esc(f)}</li>`).join('')}</ol>`
    : `<div class="noimg"><b>${esc(p.title)}</b><span>${esc(p.sub)}</span></div>`;

$('#featured').innerHTML = PROJECTS.filter(p => p.main).map((p, i) => `
  <button class="f-card" data-id="${p.id}">
    <div class="f-vis">${visual(p)}</div>
    <div class="f-body">
      <span class="p-tag"><span class="who${p.team === '개인' ? ' solo' : ''}">${esc(p.team)}</span> ${esc(p.period)}${p.award ? ` · <em>${esc(awardText(p))}</em>` : ''}</span>
      <h3>${esc(p.title)}</h3>
      <p class="f-sub">${esc(p.sub)}</p>
      <ul class="f-points">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="mini-tags">${p.stack.slice(0, 5).map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <span class="p-more">자세히 보기 →</span>
    </div>
  </button>`).join('');

$('#grid').innerHTML = PROJECTS.filter(p => !p.main).map(p => `
  <button class="p-card" data-cat="${p.cat}" data-id="${p.id}">
    ${p.img ? `<div class="p-thumb"><img${p.fit ? ' class="fit"' : ''} src="${SHOT + p.img}" alt="" loading="lazy"></div>` : `<div class="p-thumb ph"><span>${esc(p.title)}</span></div>`}
    <span class="p-tag"><span class="who${p.team === '개인' ? ' solo' : ''}">${esc(p.team)}</span> ${esc(p.period)}</span>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.sub)}</p>
    ${p.award ? `<span class="p-badge">${esc(awardText(p))}</span>` : ''}
    <div class="mini-tags">${p.stack.slice(0, 3).map(s => `<span>${esc(s)}</span>`).join('')}</div>
  </button>`).join('');

$('#more').innerHTML = MORE.map(([g, rows]) => `
  <div class="more-g">
    <h3>${g}</h3>
    <ul>${rows.map(([d, t]) => `<li><span class="when">${esc(d)}</span><span>${esc(t)}</span></li>`).join('')}</ul>
  </div>`).join('');

$('#stack').innerHTML = STACK.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

/* ===== GA 맞춤 이벤트 (배포 주소에서만 gtag가 있음) ===== */
const track = (name, params = {}) => { if (typeof window.gtag === 'function') window.gtag('event', name, params); };

/* ===== 필터 ===== */
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
  track('filter_select', { filter: b.textContent.trim() });
  $$('.p-card').forEach(c => c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f));
});

/* ===== 모달 ===== */
const modal = $('#modal');
let lastFocus;
const block = (h, items) => items && items.length ? `<div class="m-block"><h4>${h}</h4><ul>${items.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>` : '';
let curIdx = -1;
function openModal(id, via = 'card') {
  const wasOpen = modal.classList.contains('open');
  curIdx = PROJECTS.findIndex(x => x.id === id);
  const p = PROJECTS[curIdx], n = PROJECTS.length;
  track('open_project', { project_id: p.id, project_title: p.title, open_via: via });
  const prev = PROJECTS[(curIdx - 1 + n) % n], next = PROJECTS[(curIdx + 1) % n];
  $('#mCount').textContent = `${curIdx + 1} / ${n}`;
  $('#mPrevT').textContent = prev.title; $('#mPrev').setAttribute('aria-label', `이전 프로젝트: ${prev.title}`);
  $('#mNextT').textContent = next.title; $('#mNext').setAttribute('aria-label', `다음 프로젝트: ${next.title}`);
  $('#mMeta').textContent = [p.period, p.team === '개인' ? '개인 프로젝트' : p.team, p.org, p.award].filter(Boolean).join(' · ');
  $('#mTitle').textContent = p.title;
  $('#mSum').textContent = p.summary;
  $('#mTags').innerHTML = p.stack.map(s => `<span>${esc(s)}</span>`).join('');
  $('#mBody').innerHTML =
    (p.img ? `<figure class="m-img"><img src="${SHOT + p.img}" alt="${esc(p.title)} 화면">${p.imgNote ? `<figcaption>${esc(p.imgNote)}</figcaption>` : ''}</figure>` + (p.gallery ? p.gallery.map(([f, c]) => `<figure class="m-img"><img src="${SHOT + f}" alt="${esc(p.title)} ${esc(c)}" loading="lazy"><figcaption>${esc(c)}</figcaption></figure>`).join('') : '')
      : '') + (p.flow ? `<div class="m-flow"><h4>사용자 흐름</h4><ol class="flow">${p.flow.map(f => `<li>${esc(f)}</li>`).join('')}</ol></div>` : '') +
    block('담당 역할', p.role) +
    block('기획 포인트', p.verify) +
    (p.problem ? `<div class="m-block"><h4>문제</h4><p>${esc(p.problem)}</p></div><div class="m-block"><h4>해결 · 결과</h4><p>${esc(p.solve)}</p></div>` : '') +
    (p.links ? `<div class="m-links">${p.links.map(([l, u]) => `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join('')}</div>` : '');
  const sheet = $('.sheet');
  sheet.scrollTop = 0;
  if (wasOpen) { sheet.classList.remove('swap'); void sheet.offsetWidth; sheet.classList.add('swap'); return; }
  lastFocus = document.activeElement;
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#mClose').focus();
}
const step = (d, how = 'arrow') => openModal(PROJECTS[(curIdx + d + PROJECTS.length) % PROJECTS.length].id, `${how}_${d < 0 ? 'prev' : 'next'}`);
$('#mPrev').addEventListener('click', () => step(-1));
$('#mNext').addEventListener('click', () => step(1));
addEventListener('keydown', e => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'ArrowLeft') step(-1, 'key');
  if (e.key === 'ArrowRight') step(1, 'key');
});
// 휴대폰: 좌우로 밀어서 넘기기
let tx = null, ty = null;
modal.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
modal.addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1, 'swipe');
  tx = null;
}, { passive: true });
function closeModal() {
  if (!modal.classList.contains('open')) return;
  track('close_project', { project_id: PROJECTS[curIdx].id });
  modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
$('#projects').addEventListener('click', e => { const c = e.target.closest('[data-id]'); if (c) openModal(c.dataset.id); });
$('#mClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ===== 스크롤: 진행바, 네비 강조, 등장 효과 ===== */
const nav = $('#nav'), bar = $('#progress');
function onScroll() {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  nav.classList.toggle('scrolled', h.scrollTop > 10);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// 메뉴 강조: 화면 상단 40% 지점을 지난 마지막 섹션 (히어로에서는 없음)
const links = $$('[data-link]'), secs = ['about', 'projects', 'career', 'skills', 'contact'].map(id => $('#' + id));
function spy() {
  const line = innerHeight * .4;
  let cur = '';
  secs.forEach(s => { if (s.getBoundingClientRect().top <= line) cur = s.id; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = 'contact';
  links.forEach(a => a.classList.toggle('active', a.dataset.link === cur));
}
addEventListener('scroll', spy, { passive: true }); spy();

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
  $$('[data-count]', e.target).forEach(countUp);
}), { threshold: .08 });
$$('.reveal').forEach(el => io.observe(el));


function countUp(el) {
  const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
  const t0 = performance.now();
  (function tick(t) {
    const k = Math.min((t - t0) / 1200, 1), v = end * (1 - Math.pow(1 - k, 3));
    el.textContent = v.toFixed(dec) + suf;
    if (k < 1) requestAnimationFrame(tick);
  })(t0);
}

/* ===== 히어로 사진 틸트 ===== */
const photo = $('.hero-photo img');
if (matchMedia('(hover:hover)').matches) {
  $('#hero').addEventListener('mousemove', e => {
    const x = (e.clientX / innerWidth - .5) * 8, y = (e.clientY / innerHeight - .5) * -8;
    photo.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg)`;
  });
  $('#hero').addEventListener('mouseleave', () => photo.style.transform = '');
}

/* 섹션 도달: 화면 가운데에 들어온 섹션을 한 번씩 기록 */
const seen = new Set();
const sio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && !seen.has(e.target.id)) { seen.add(e.target.id); track('section_view', { section: e.target.id }); }
}), { rootMargin: '-45% 0px -45% 0px' });
['about', 'projects', 'career', 'skills', 'contact'].forEach(id => sio.observe($('#' + id)));

/* 버튼 · 링크 클릭: 어디서 무엇을 눌렀는지 */
document.addEventListener('click', e => {
  const a = e.target.closest('a.btn, a[href^="mailto:"], .ap-btn');
  if (!a) return;
  const where = a.closest('.sheet') ? 'project_modal' : (a.closest('section') || {}).id || 'page';
  track('cta_click', { label: a.textContent.replace('↗', '').trim(), location: where });
});
