import type { FoodCategory, Restaurant, Recommendation } from "./types";
import { estimatePrice, formatWon } from "./categories";

export interface RecommendInput {
  restaurants: Restaurant[];
  headcount: number;
  prevCategories: FoodCategory[]; // 전날 먹은 메뉴 카테고리들
  budget?: number; // 1인 예산 (원). 0 또는 미지정이면 제한 없음
}

// 단체(6인 이상)에 적합한 카테고리 (넓은 좌석/회식 성격)
const GROUP_FRIENDLY: FoodCategory[] = [
  "고기/구이",
  "한식",
  "중식",
  "국밥/탕",
  "찌개/백반",
  "회/해물",
];
// 소규모(1~2인)에 부담 없는 카테고리
const SMALL_FRIENDLY: FoodCategory[] = [
  "분식",
  "일식",
  "면류",
  "카페/디저트",
  "피자/버거",
  "치킨",
  "샐러드/포케",
];

export function recommend({
  restaurants,
  headcount,
  prevCategories,
  budget = 0,
}: RecommendInput): Recommendation[] {
  const prev = new Set(prevCategories);

  const scored: Recommendation[] = restaurants.map((r) => {
    let score = 50;
    const reasons: string[] = [];
    const price = estimatePrice(r.category);

    // 0) 1인 예산 반영 (추정가 기준)
    if (budget > 0) {
      if (price > budget) {
        score -= 35; // 예산 초과 → 강한 감점
      } else {
        score += 10;
        reasons.push(`예산 안 (약 ${formatWon(price)})`);
      }
    }

    // 1) 전날 메뉴 제외/감점
    if (prev.has(r.category)) {
      score -= 40;
    } else if (prevCategories.length > 0) {
      score += 12;
      reasons.push("어제 안 먹은 메뉴");
    }

    // 2) 인원수 반영
    if (headcount >= 6) {
      if (GROUP_FRIENDLY.includes(r.category)) {
        score += 18;
        reasons.push(`${headcount}명 단체에 딱`);
      }
    } else if (headcount <= 2) {
      if (SMALL_FRIENDLY.includes(r.category)) {
        score += 10;
        reasons.push("소규모에 부담 없음");
      }
    } else {
      // 3~5인: 무난한 한식/양식/백반 살짝 가점
      if (
        r.category === "한식" ||
        r.category === "양식" ||
        r.category === "찌개/백반"
      ) {
        score += 6;
      }
    }

    // 3) 거리 가점 (가까울수록 좋음)
    if (typeof r.distance === "number") {
      if (r.distance <= 200) {
        score += 15;
        reasons.push("도보 3분 이내");
      } else if (r.distance <= 400) {
        score += 8;
      } else if (r.distance > 800) {
        score -= 8;
      }
    }

    // 4) 살짝의 랜덤성 (매일 똑같은 추천 방지)
    score += Math.random() * 6;

    return { ...r, score: Math.round(score), reasons, estPrice: price };
  });

  return scored.sort((a, b) => b.score - a.score);
}
