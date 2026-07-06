"use client";

import { useState } from "react";
import TeamSetup from "@/components/TeamSetup";
import LocationPicker, { LocationValue } from "@/components/LocationPicker";
import RestaurantList from "@/components/RestaurantList";
import { recommend } from "@/lib/recommend";
import type { FoodCategory, Recommendation, SearchResult } from "@/lib/types";

export default function Home() {
  const [headcount, setHeadcount] = useState(4);
  const [budget, setBudget] = useState(0);
  const [prevCategories, setPrevCategories] = useState<FoodCategory[]>([]);
  const [location, setLocation] = useState<LocationValue>({
    query: "",
    radius: 1000,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Recommendation[] | null>(null);
  const [source, setSource] = useState<"kakao" | "mock" | null>(null);

  const togglePrev = (c: FoodCategory) => {
    setPrevCategories((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const canSearch =
    (location.lat != null && location.lng != null) || location.query.trim().length > 0;

  const search = async () => {
    setLoading(true);
    setError(null);
    try {
      const p = new URLSearchParams();
      if (location.lat != null && location.lng != null) {
        p.set("lat", String(location.lat));
        p.set("lng", String(location.lng));
      }
      if (location.query.trim()) p.set("query", location.query.trim());
      p.set("radius", String(location.radius));

      const res = await fetch(`/api/restaurants?${p.toString()}`);
      const data = (await res.json()) as SearchResult & { error?: string };
      if (!res.ok || data.error) {
        throw new Error(data.error || "검색 실패");
      }

      const ranked = recommend({
        restaurants: data.restaurants,
        headcount,
        prevCategories,
        budget,
      });
      setResults(ranked);
      setSource(data.source);
    } catch (e) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류");
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrap">
      <header className="app-header">
        <div style={{ fontSize: 46 }}>🍚🥢</div>
        <h1>오늘 점심 뭐 먹지</h1>
        <p>엄마가 차려주듯, 오늘 딱 맞는 밥집 골라줄게</p>
      </header>

      <TeamSetup
        headcount={headcount}
        setHeadcount={setHeadcount}
        prevCategories={prevCategories}
        togglePrev={togglePrev}
        budget={budget}
        setBudget={setBudget}
      />

      <LocationPicker value={location} onChange={setLocation} />

      <button className="btn" onClick={search} disabled={!canSearch || loading}>
        {loading ? "밥집 고르는 중…" : "🍚 오늘 밥집 골라줘"}
      </button>

      {loading && <div className="spinner" />}
      {error && <p className="hint" style={{ textAlign: "center", marginTop: 14 }}>⚠️ {error}</p>}

      {results && !loading && (
        <div style={{ marginTop: 22 }}>
          <div className="summary-bar">
            <span className="pill">
              👥 <b>{headcount}명</b>
            </span>
            {budget > 0 && (
              <span className="pill">
                💰 <b>~{budget.toLocaleString("ko-KR")}원</b>
              </span>
            )}
            {prevCategories.length > 0 && (
              <span className="pill">
                🚫 어제: <b>{prevCategories.join(", ")}</b>
              </span>
            )}
            <span className="pill">
              🔎 <b>{results.length}곳</b>
            </span>
          </div>

          {source === "mock" && (
            <p className="hint" style={{ textAlign: "center", marginBottom: 12 }}>
              ℹ️ 지금은 <b>샘플 데이터</b>예요. 카카오 API 키를 넣으면 실제 위치로 검색됩니다.
            </p>
          )}

          <RestaurantList items={results} />
        </div>
      )}

      <p className="footer-note">오늘도 맛있게 드세요 🧡</p>
    </div>
  );
}
