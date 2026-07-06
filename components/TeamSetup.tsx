"use client";

import type { FoodCategory } from "@/lib/types";
import { CATEGORIES, CATEGORY_EMOJI } from "@/lib/categories";

export const BUDGET_OPTIONS: { label: string; value: number }[] = [
  { label: "상관없어", value: 0 },
  { label: "~8천원", value: 8000 },
  { label: "~1만원", value: 10000 },
  { label: "~1만3천", value: 13000 },
  { label: "~2만원", value: 20000 },
];

interface Props {
  headcount: number;
  setHeadcount: (n: number) => void;
  prevCategories: FoodCategory[];
  togglePrev: (c: FoodCategory) => void;
  budget: number;
  setBudget: (n: number) => void;
}

export default function TeamSetup({
  headcount,
  setHeadcount,
  prevCategories,
  togglePrev,
  budget,
  setBudget,
}: Props) {
  return (
    <div className="card">
      <h2>👥 팀 정보</h2>

      <div className="field">
        <span className="label">오늘 점심 인원</span>
        <div className="stepper">
          <button
            type="button"
            aria-label="인원 감소"
            onClick={() => setHeadcount(Math.max(1, headcount - 1))}
          >
            −
          </button>
          <span className="count">{headcount}명</span>
          <button
            type="button"
            aria-label="인원 증가"
            onClick={() => setHeadcount(Math.min(30, headcount + 1))}
          >
            +
          </button>
        </div>
      </div>

      <div className="field">
        <span className="label">1인 예산</span>
        <div className="chips">
          {BUDGET_OPTIONS.map((b) => (
            <button
              key={b.value}
              type="button"
              className={`chip ${budget === b.value ? "on" : ""}`}
              onClick={() => setBudget(b.value)}
            >
              💰 {b.label}
            </button>
          ))}
        </div>
        <p className="hint">예산을 넘는 밥집은 추천에서 밀려나요.</p>
      </div>

      <div className="field">
        <span className="label">전날 먹은 메뉴 (선택 · 중복 가능)</span>
        <div className="chips">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${prevCategories.includes(c) ? "on" : ""}`}
              onClick={() => togglePrev(c)}
            >
              {CATEGORY_EMOJI[c]} {c}
            </button>
          ))}
        </div>
        <p className="hint">선택한 메뉴는 오늘 추천에서 빠져요.</p>
      </div>
    </div>
  );
}
