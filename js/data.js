// 제휴 사례 데이터. CLAUDE.md의 스키마를 따른다.
// file:// 환경에서도 동작하도록 fetch가 아닌 일반 <script> 태그로 로드되는 전역 배열로 둔다.
const CASES = [
  {
    id: "2026-04-baemin-bts-jongno-cafe",
    title: "배달의민족 x 종로·중구 소상공인 카페: BTS 컴백 연계 상생 프로젝트",
    date: "2026-04-20",
    partnershipType: "영업마케팅",
    partnershipSubtype: "공동 마케팅",
    summary: "BTS 컴백 시즌 관광 수요를 지역 소상공인 카페 매출로 연결한 무상 지원 프로젝트",
    participants: [
      {
        name: "배달의민족(우아한형제들)",
        type: "대기업",
        provides: "음료 원재료·레시피, 아이스컵 2만 개 무상 지원, 픽업 주문 할인 쿠폰 제공(종로·중구 카페 450여 곳 대상)",
        expects: "플랫폼 픽업 주문 활성화, 지역 상생 이미지 제고"
      },
      {
        name: "종로·중구 소규모 카페 100곳",
        type: "소상공인",
        provides: "매장 공간과 인력을 활용한 BTS 테마 한정판 음료 판매",
        expects: "관광객 유입에 따른 매출 증대 (참여 매장 일 평균 픽업 주문 11배, 픽업 매출 430% 증가)"
      }
    ],
    source: {
      name: "전자신문",
      url: "https://www.etnews.com/20260420000125",
      publishedAt: "2026-04-20"
    },
    tags: ["공동마케팅", "무상지원", "관광연계소비"]
  },
  {
    id: "2026-04-starbucks-community-store-markets",
    title: "스타벅스 커뮤니티 스토어 x 경동시장·광장시장: 상생기금 환경개선 프로젝트",
    date: "2026-04-20",
    partnershipType: "자산공유",
    partnershipSubtype: "인프라 활용",
    summary: "매장 판매 품목당 300원씩 적립한 상생기금으로 전통시장 환경을 개선하는 협력 모델",
    participants: [
      {
        name: "스타벅스코리아",
        type: "대기업",
        provides: "커뮤니티 스토어(경동1960점·광장마켓점) 운영, 판매 품목당 300원 상생기금 적립(누적 52억원)",
        expects: "지역사회 연계 브랜드 이미지 제고, ESG 성과 창출"
      },
      {
        name: "경동시장·광장시장 상인회",
        type: "소상공인",
        provides: "커뮤니티 스토어 입점 부지 및 시장 공간 제공",
        expects: "이정표 교체, 보행로 재포장, 화장실 리모델링 등 환경개선을 통한 방문객 유입 증가"
      }
    ],
    source: {
      name: "일간스포츠",
      url: "https://isplus.com/article/view/isp202604200206",
      publishedAt: "2026-04-20"
    },
    tags: ["상생기금", "환경개선", "ESG"]
  },
  {
    id: "2026-06-samsung-komsco-onnuri",
    title: "삼성전자 x 한국조폐공사: 디지털온누리상품권 연계 상생 소비 모델",
    date: "2026-06-10",
    partnershipType: "영업마케팅",
    partnershipSubtype: "공동 마케팅",
    summary: "대기업 제품구매 페이백 혜택을 온누리상품권으로 지급해 전통시장 소비로 순환시키는 민간 협력형 모델",
    participants: [
      {
        name: "삼성전자",
        type: "대기업",
        provides: "제품 구매 고객 대상 페이백 혜택 재원",
        expects: "소비자 구매 혜택을 통한 판매 촉진, 지역경제 환원 이미지 제고"
      },
      {
        name: "한국조폐공사",
        type: "공공기관",
        provides: "디지털온누리상품권 발행·지급·사용·환수 플랫폼 운영",
        expects: "온누리상품권 유통 활성화, 상품권 사용처(전통시장) 확대"
      },
      {
        name: "전통시장·골목상권 소상공인",
        type: "소상공인",
        provides: "온누리상품권 가맹점으로서 결제 인프라 제공",
        expects: "대기업 소비 프로모션 연계를 통한 매출 증대"
      }
    ],
    source: {
      name: "헤럴드경제",
      url: "https://biz.heraldcorp.com/article/10767873",
      publishedAt: "2026-06-10"
    },
    tags: ["온누리상품권", "페이백", "민관협력"]
  },
  {
    id: "2026-02-coupangeats-market-fee-waiver",
    title: "쿠팡이츠 x 전통시장·영세 소상공인: 선별적 포장 수수료 면제 상생 요금제",
    date: "2026-02-26",
    partnershipType: "영업마케팅",
    partnershipSubtype: "유통망 활용",
    summary: "매출 하위 20% 영세 매장의 포장 수수료를 2027년 3월까지 면제하는 선별적 상생 요금제",
    participants: [
      {
        name: "쿠팡이츠",
        type: "대기업",
        provides: "포장 수수료 면제(하위 20% 매장 대상, 월 단위 100% 환급), 온라인 판매 교육·컨설팅",
        expects: "플랫폼 입점 소상공인 저변 확대, 장기적 생태계 안정화"
      },
      {
        name: "전통시장·영세 소상공인",
        type: "소상공인",
        provides: "플랫폼 입점을 통한 온라인 주문 채널 개방",
        expects: "수수료 부담 완화를 통한 디지털 전환과 자생력 강화"
      }
    ],
    source: {
      name: "더페어",
      url: "https://www.thefairnews.co.kr/news/articleView.html?idxno=70223",
      publishedAt: "2026-02-26"
    },
    tags: ["수수료면제", "디지털전환", "선별적상생"]
  },
  {
    id: "2023-04-samsungcard-data-alliance",
    title: "삼성카드 x CJ올리브네트웍스·네이버클라우드·NICE평가정보·롯데멤버스: 데이터 얼라이언스",
    date: "2023-04-18",
    partnershipType: "복합",
    partnershipSubtype: "전방위 협업",
    summary: "5개사가 보유 데이터를 결합해 공동 데이터 상품을 기획·판매하는 전략적 데이터 협력체 결성",
    participants: [
      {
        name: "삼성카드",
        type: "대기업",
        provides: "회원·카드 결제 기반 고객 데모 데이터 및 승인 데이터",
        expects: "데이터 결합·분석을 통한 신규 데이터 상품 기획, 공공·지자체 데이터 사업 공동 참여"
      },
      {
        name: "네이버클라우드",
        type: "대기업",
        provides: "검색·클릭 기반 관심사·트렌드 데이터, 데이터 분석 플랫폼",
        expects: "클라우드 기반 데이터 분석 사업 확대"
      },
      {
        name: "롯데멤버스",
        type: "대기업",
        provides: "L.POINT 회원 4200만명의 유통·외식·엔터테인먼트 소비 데이터",
        expects: "제휴사와의 데이터 결합을 통한 신규 수익원 확보"
      },
      {
        name: "CJ올리브네트웍스",
        type: "대기업",
        provides: "온라인 쇼핑 기반 택배 품목·배송지 데이터, IT 인프라 구축",
        expects: "물류 데이터 사업 확장 및 IT 서비스 수요 창출"
      },
      {
        name: "NICE평가정보",
        type: "대기업",
        provides: "신용조회회사(CB) 보유 신용·소득 정보",
        expects: "신용 데이터 활용 범위 확대를 통한 신사업 기회 확보"
      }
    ],
    source: {
      name: "한국경제",
      url: "https://www.hankyung.com/economy/article/2023051705381",
      publishedAt: "2023-04-18"
    },
    tags: ["데이터제휴", "MOU", "공동상품개발"]
  },
  {
    id: "2016-08-emart-nobrand-dangjin-market",
    title: "이마트 노브랜드 상생스토어 x 당진전통시장: 대형마트-전통시장 동반입점",
    date: "2016-08-31",
    partnershipType: "자산공유",
    partnershipSubtype: "인프라 활용",
    summary: "대형마트 PB 매장과 전통시장을 한 건물에 동반 입점시켜 고객을 상호 유입시키는 상생스토어 모델",
    participants: [
      {
        name: "이마트(노브랜드)",
        type: "대기업",
        provides: "PB상품 매장 운영, 브랜드 집객력, 시설 투자",
        expects: "전통시장 상권 내 신규 매장 확보, 젊은 고객층 유입"
      },
      {
        name: "당진전통시장 상인회",
        type: "소상공인",
        provides: "시장 내 유휴 공간(2층) 제공, 기존 고객 기반",
        expects: "대형마트 집객 효과에 따른 방문객·주차장 이용 증가(2015년 2,153대→2017년 5,019대), 상호 이용률 75%"
      }
    ],
    source: {
      name: "THE FACT",
      url: "https://m.tf.co.kr/amp/all/1654016.htm",
      publishedAt: "2016-08-31"
    },
    tags: ["동반입점", "상생스토어", "오프라인유통"]
  },
  {
    id: "2023-04-lottemart-mokryeon-market",
    title: "롯데마트 x 대구 목련시장: '품질 상생 업무협약'을 통한 위생·환경 개선",
    date: "2023-04-25",
    partnershipType: "기술",
    partnershipSubtype: "기술 지원 및 컨설팅",
    summary: "'1점 1전통시장' 프로젝트의 일환으로 롯데마트가 인근 전통시장의 위생관리와 환경개선을 지원하는 협약",
    participants: [
      {
        name: "롯데마트·롯데중앙연구소",
        type: "대기업",
        provides: "식품위생 컨설팅 인력(안전센터), 친환경 장바구니 1,000여 개·종량제 봉투 8,000여 개 지원",
        expects: "협력 시장 이미지 제고를 통한 인근 매장(대구율하점) 지역 연계 마케팅 효과"
      },
      {
        name: "대구 목련시장 상인회",
        type: "소상공인",
        provides: "컨설팅 대상 점포 개방, 시장 인프라",
        expects: "식품위생법 등 관리 법규 이해도 제고와 위생 수준 개선을 통한 고객 신뢰 회복"
      }
    ],
    source: {
      name: "뉴시스",
      url: "https://www.newsis.com/view/NISX20230510_0002298123",
      publishedAt: "2023-05-10"
    },
    tags: ["품질상생협약", "위생컨설팅", "1점1전통시장"]
  },
  {
    id: "2025-10-naver-roundup-league-global",
    title: "네이버 x 스마트스토어 소상공인: '라운드업 리그' 글로벌 진출 지원",
    date: "2025-10-21",
    partnershipType: "신시장진출",
    partnershipSubtype: "해외 시장 진출",
    summary: "스마트스토어 성장 사업자를 대상으로 컨설팅과 해외 시장 탐방을 지원해 글로벌 진출을 돕는 프로그램",
    participants: [
      {
        name: "네이버",
        type: "대기업",
        provides: "비즈니스 컨설팅, 해외 인사이트 트립(도쿄 시부야 현지 탐방), 일본 이커머스·유통 전문가 강연 주선",
        expects: "스마트스토어 입점 사업자 성장을 통한 플랫폼 거래액 확대, 글로벌 판로 지원 성공사례 확보"
      },
      {
        name: "스마트스토어 입점 브랜드(코나포유·페노비스·말랑하니 등 14개 브랜드)",
        type: "소상공인",
        provides: "자사 제품과 브랜드 스토리, 시장 검증 참여",
        expects: "해외 시장성 검증과 신규 판로 확보(참여 브랜드 중 13개 해외 진출 예정)"
      }
    ],
    source: {
      name: "뉴데일리",
      url: "https://biz.newdaily.co.kr/site/data/html/2025/10/21/2025102100072.html",
      publishedAt: "2025-10-21"
    },
    tags: ["글로벌진출", "셀러지원", "이커머스"]
  },
  {
    id: "2026-05-cu-gs25-coupangeats-quickcommerce",
    title: "CU·GS25 x 쿠팡이츠: 편의점 새벽 3~6시 배달 서비스 확대 제휴",
    date: "2026-05-19",
    partnershipType: "자산공유",
    partnershipSubtype: "인프라 활용",
    summary: "편의점 양강 CU·GS25가 쿠팡이츠와 손잡고 오전 3~6시 배달 서비스를 확대해 심야 퀵커머스 경쟁력을 강화한 제휴",
    participants: [
      {
        name: "쿠팡이츠",
        type: "대기업",
        provides: "배달 플랫폼과 라이더 네트워크, GS25·CU 점포를 대상으로 한 오전 3~6시 배달 서비스 연동",
        expects: "심야 퀵커머스 이용자 확대와 배달 물량 증가를 통한 플랫폼 경쟁력 강화"
      },
      {
        name: "GS25(GS리테일)",
        type: "대기업",
        provides: "수도권·주요 광역시 약 1,000개 점포망과 상품 공급, 24시간 운영 인프라",
        expects: "심야 배달 매출 확대(심야 배달 매출 초기 대비 42.7% 증가, 전체 배달 매출 중 심야 비중 17.4%→21.7% 상승)를 통한 가맹점 추가 수익 창출"
      },
      {
        name: "CU(BGF리테일)",
        type: "대기업",
        provides: "수도권·주요 광역시 약 2,000개 점포망과 상품 공급, 24시간 운영 인프라",
        expects: "심야 배달 매출 신장(2026년 1~4월 전년 대비 120.0% 증가)을 통한 고정 상권 한계 극복과 객단가 상승"
      }
    ],
    source: {
      name: "서울신문",
      url: "https://www.seoul.co.kr/news/economy/distribution/2026/05/19/20260519031002",
      publishedAt: "2026-05-19"
    },
    tags: ["퀵커머스", "심야배달", "O4O"]
  }
];
