import type { Restaurant } from "./types";

// 카카오 API 키가 없을 때 사용하는 샘플 데이터 (서울 시청 인근 가정)
export const MOCK_RESTAURANTS: Restaurant[] = [
  { id: "m1", name: "할매국밥", category: "국밥/탕", address: "서울 중구 세종대로 1길", distance: 120, phone: "02-000-0001", placeUrl: "https://map.kakao.com" },
  { id: "m2", name: "청담숯불갈비", category: "고기/구이", address: "서울 중구 무교로 12", distance: 240, phone: "02-000-0002", placeUrl: "https://map.kakao.com" },
  { id: "m3", name: "스시하나", category: "일식", address: "서울 중구 남대문로 8", distance: 310, phone: "02-000-0003", placeUrl: "https://map.kakao.com" },
  { id: "m4", name: "홍콩반점 시청점", category: "중식", address: "서울 중구 을지로 5", distance: 180, phone: "02-000-0004", placeUrl: "https://map.kakao.com" },
  { id: "m5", name: "파스타공방", category: "양식", address: "서울 중구 정동길 3", distance: 420, phone: "02-000-0005", placeUrl: "https://map.kakao.com" },
  { id: "m6", name: "종로김밥천국", category: "분식", address: "서울 중구 서소문로 22", distance: 90, phone: "02-000-0006", placeUrl: "https://map.kakao.com" },
  { id: "m7", name: "쌀국수미분당", category: "아시안", address: "서울 중구 남창동 4", distance: 350, phone: "02-000-0007", placeUrl: "https://map.kakao.com" },
  { id: "m8", name: "버거인더숲", category: "피자/버거", address: "서울 중구 태평로 9", distance: 500, phone: "02-000-0008", placeUrl: "https://map.kakao.com" },
  { id: "m9", name: "명동칼국수", category: "면류", address: "서울 중구 명동길 14", distance: 640, phone: "02-000-0009", placeUrl: "https://map.kakao.com" },
  { id: "m10", name: "돈까스공장", category: "일식", address: "서울 중구 삼일대로 2", distance: 220, phone: "02-000-0010", placeUrl: "https://map.kakao.com" },
  { id: "m11", name: "마라공방", category: "중식", address: "서울 중구 청계천로 6", distance: 470, phone: "02-000-0011", placeUrl: "https://map.kakao.com" },
  { id: "m12", name: "우삼겹부대찌개", category: "찌개/백반", address: "서울 중구 남대문시장 4길", distance: 160, phone: "02-000-0012", placeUrl: "https://map.kakao.com" },
  { id: "m13", name: "고기굽는남자", category: "고기/구이", address: "서울 중구 회현동 1가", distance: 380, phone: "02-000-0013", placeUrl: "https://map.kakao.com" },
  { id: "m14", name: "제주물회식당", category: "회/해물", address: "서울 중구 소공로 11", distance: 290, phone: "02-000-0014", placeUrl: "https://map.kakao.com" },
  { id: "m15", name: "카페모나미", category: "카페/디저트", address: "서울 중구 덕수궁길 7", distance: 210, phone: "02-000-0015", placeUrl: "https://map.kakao.com" },
  { id: "m16", name: "굽네통닭 시청점", category: "치킨", address: "서울 중구 서소문로 30", distance: 330, phone: "02-000-0016", placeUrl: "https://map.kakao.com" },
  { id: "m17", name: "그린포케볼", category: "샐러드/포케", address: "서울 중구 을지로1가 5", distance: 260, phone: "02-000-0017", placeUrl: "https://map.kakao.com" },
  { id: "m18", name: "엄마손백반", category: "찌개/백반", address: "서울 중구 남대문로 3길", distance: 140, phone: "02-000-0018", placeUrl: "https://map.kakao.com" },
];
