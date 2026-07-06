export type FoodCategory =
  | "한식"
  | "국밥/탕"
  | "찌개/백반"
  | "고기/구이"
  | "중식"
  | "일식"
  | "회/해물"
  | "면류"
  | "분식"
  | "양식"
  | "피자/버거"
  | "치킨"
  | "아시안"
  | "샐러드/포케"
  | "카페/디저트"
  | "기타";

export interface Restaurant {
  id: string;
  name: string;
  category: FoodCategory;
  rawCategory?: string;
  address: string;
  distance?: number; // meters
  phone?: string;
  placeUrl?: string;
  lat?: number;
  lng?: number;
}

export interface Recommendation extends Restaurant {
  score: number;
  reasons: string[];
  estPrice: number; // 1인 추정가 (원)
}

export interface SearchResult {
  source: "kakao" | "mock";
  restaurants: Restaurant[];
}
