"use client";

import { useState } from "react";

export interface LocationValue {
  lat?: number;
  lng?: number;
  query: string;
  radius: number;
}

interface Props {
  value: LocationValue;
  onChange: (v: LocationValue) => void;
}

export default function LocationPicker({ value, onChange }: Props) {
  const [geoState, setGeoState] = useState<"idle" | "loading" | "ok" | "error">(
    "idle"
  );

  const useCurrentLocation = () => {
    if (!("geolocation" in navigator)) {
      setGeoState("error");
      return;
    }
    setGeoState("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({
          ...value,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          query: "",
        });
        setGeoState("ok");
      },
      () => setGeoState("error"),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <div className="card">
      <h2>📍 위치</h2>

      <div className="field">
        <span className="label">현재 위치로 찾기</span>
        <button type="button" className="btn ghost" onClick={useCurrentLocation}>
          {geoState === "loading" ? "위치 확인 중…" : "📡 내 위치 사용"}
        </button>
        {geoState === "ok" && value.lat && (
          <p className="hint ok">
            위치 확인됨 ({value.lat.toFixed(4)}, {value.lng?.toFixed(4)})
          </p>
        )}
        {geoState === "error" && (
          <p className="hint">위치 권한이 없어요. 아래에 지역을 직접 입력해 주세요.</p>
        )}
      </div>

      <div className="field">
        <span className="label">또는 지역·주소로 찾기</span>
        <div className="loc-row">
          <input
            className="input"
            placeholder="예: 강남역, 판교, 여의도"
            value={value.query}
            onChange={(e) =>
              onChange({ ...value, query: e.target.value, lat: undefined, lng: undefined })
            }
          />
        </div>
      </div>

      <div className="field">
        <span className="label">검색 반경</span>
        <select
          className="select"
          value={value.radius}
          onChange={(e) => onChange({ ...value, radius: Number(e.target.value) })}
        >
          <option value={500}>500m (도보 7분)</option>
          <option value={1000}>1km (도보 15분)</option>
          <option value={2000}>2km</option>
        </select>
      </div>
    </div>
  );
}
