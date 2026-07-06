import type { FoodCategory } from "./types";

export const CATEGORIES: FoodCategory[] = [
  "한식",
  "국밥/탕",
  "찌개/백반",
  "고기/구이",
  "중식",
  "일식",
  "회/해물",
  "면류",
  "분식",
  "양식",
  "피자/버거",
  "치킨",
  "아시안",
  "샐러드/포케",
  "카페/디저트",
  "기타",
];

export const CATEGORY_EMOJI: Record<FoodCategory, string> = {
  한식: "🍚",
  "국밥/탕": "🍲",
  "찌개/백반": "🥘",
  "고기/구이": "🍖",
  중식: "🥟",
  일식: "🍣",
  "회/해물": "🍤",
  면류: "🍜",
  분식: "🍢",
  양식: "🍝",
  "피자/버거": "🍕",
  치킨: "🍗",
  아시안: "🍛",
  "샐러드/포케": "🥗",
  "카페/디저트": "🍰",
  기타: "🍽️",
};

// 카테고리별 1인 점심 평균가 추정 (원) — 카카오 API는 가격을 안 줘서 추정치 사용
export const CATEGORY_PRICE: Record<FoodCategory, number> = {
  분식: 6000,
  면류: 8000,
  "카페/디저트": 8000,
  "국밥/탕": 9000,
  "찌개/백반": 9000,
  한식: 9000,
  중식: 9000,
  "피자/버거": 9000,
  치킨: 10000,
  아시안: 10000,
  기타: 10000,
  "샐러드/포케": 11000,
  일식: 12000,
  양식: 13000,
  "회/해물": 15000,
  "고기/구이": 16000,
};

export function estimatePrice(category: FoodCategory): number {
  return CATEGORY_PRICE[category] ?? 10000;
}

export function formatWon(won: number): string {
  return `${won.toLocaleString("ko-KR")}원`;
}

// 카카오 category_name(예: "음식점 > 한식 > 육류,고기") -> FoodCategory
export function normalizeCategory(rawCategory: string): FoodCategory {
  const c = rawCategory || "";
  if (/국밥|설렁탕|곰탕|해장국|순대국|감자탕|삼계탕|육개장|해장|추어탕/.test(c)) return "국밥/탕";
  if (/백반|찌개|김치찌개|된장|부대찌개|한정식|가정식|쌈밥/.test(c)) return "찌개/백반";
  if (/육류|고기|구이|삼겹|갈비|곱창|막창|족발|보쌈/.test(c)) return "고기/구이";
  if (/회|해물|해산물|물회|조개|낙지|오징어|아구|굴|장어/.test(c)) return "회/해물";
  if (/일식|초밥|스시|돈까스|돈가스|우동|라멘|규동|일본|덮밥/.test(c)) return "일식";
  if (/중식|중국|짜장|짬뽕|마라|양꼬치/.test(c)) return "중식";
  if (/치킨|통닭|닭강정|후라이드/.test(c)) return "치킨";
  if (/피자|버거|햄버거|수제버거/.test(c)) return "피자/버거";
  if (/양식|이탈리|파스타|스테이크|리조또|브런치/.test(c)) return "양식";
  if (/국수|칼국수|냉면|막국수|잔치국수|면요리/.test(c)) return "면류";
  if (/분식|김밥|떡볶이|만두|튀김/.test(c)) return "분식";
  if (/아시안|베트남|쌀국수|태국|인도|팟타이|커리|카레|케밥/.test(c)) return "아시안";
  if (/샐러드|포케|샌드위치|샤브/.test(c)) return "샐러드/포케";
  if (/카페|디저트|베이커리|제과|빵|커피/.test(c)) return "카페/디저트";
  if (/한식|밥집|분식류/.test(c)) return "한식";
  return "기타";
}
