"use client";

import type { Recommendation } from "@/lib/types";
import { CATEGORY_EMOJI, formatWon } from "@/lib/categories";

interface Props {
  items: Recommendation[];
}

export default function RestaurantList({ items }: Props) {
  if (items.length === 0) {
    return (
      <div className="empty">
        조건에 맞는 음식점이 없어요.<br />
        반경을 넓히거나 전날 메뉴 선택을 줄여보세요. 🥲
      </div>
    );
  }

  return (
    <div className="list">
      {items.map((r, i) => (
        <div key={r.id} className={`resto ${i === 0 ? "top" : ""}`}>
          {i === 0 && <span className="rank">🏆 오늘의 추천</span>}
          {i > 0 && i < 3 && <span className="rank">TOP {i + 1}</span>}
          <h3>
            {CATEGORY_EMOJI[r.category]} {r.name}
          </h3>
          <div className="meta">
            <span>{r.address}</span>
            {typeof r.distance === "number" && <span>· {r.distance}m</span>}
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
            <span className="cat">{r.category}</span>
            <span className="cat price">💰 1인 약 {formatWon(r.estPrice)}</span>
          </div>
          {r.reasons.length > 0 && (
            <p className="reason">✓ {r.reasons.join(" · ")}</p>
          )}
          <div className="links">
            {r.placeUrl && (
              <a href={r.placeUrl} target="_blank" rel="noreferrer">
                상세보기 →
              </a>
            )}
            {r.phone && <a href={`tel:${r.phone}`}>전화</a>}
          </div>
        </div>
      ))}
    </div>
  );
}
