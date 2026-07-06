import { NextResponse } from "next/server";
import { normalizeCategory } from "@/lib/categories";
import { MOCK_RESTAURANTS } from "@/lib/mockData";
import type { Restaurant, SearchResult } from "@/lib/types";

const KAKAO_URL = "https://dapi.kakao.com/v2/local/search";

interface KakaoDoc {
  id: string;
  place_name: string;
  category_name: string;
  address_name: string;
  road_address_name: string;
  phone: string;
  place_url: string;
  distance: string;
  x: string; // lng
  y: string; // lat
}

function mapDoc(d: KakaoDoc): Restaurant {
  return {
    id: d.id,
    name: d.place_name,
    category: normalizeCategory(d.category_name),
    rawCategory: d.category_name,
    address: d.road_address_name || d.address_name,
    distance: d.distance ? Number(d.distance) : undefined,
    phone: d.phone || undefined,
    placeUrl: d.place_url,
    lng: d.x ? Number(d.x) : undefined,
    lat: d.y ? Number(d.y) : undefined,
  };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  const query = searchParams.get("query")?.trim();
  const radius = searchParams.get("radius") || "1000";

  const key = process.env.KAKAO_REST_API_KEY;

  // 키가 없으면 목업 데이터로 폴백
  if (!key) {
    const result: SearchResult = { source: "mock", restaurants: MOCK_RESTAURANTS };
    return NextResponse.json(result);
  }

  try {
    let url: string;
    if (query) {
      // 지역/키워드 검색: "강남역 맛집" 등
      const q = /맛집|음식|식당/.test(query) ? query : `${query} 맛집`;
      const p = new URLSearchParams({
        query: q,
        category_group_code: "FD6",
        size: "15",
      });
      if (lat && lng) {
        p.set("x", lng);
        p.set("y", lat);
        p.set("radius", radius);
        p.set("sort", "distance");
      }
      url = `${KAKAO_URL}/keyword.json?${p.toString()}`;
    } else if (lat && lng) {
      // 현재 위치 기반: 카테고리(FD6) + 거리순
      const p = new URLSearchParams({
        category_group_code: "FD6",
        x: lng,
        y: lat,
        radius,
        sort: "distance",
        size: "15",
      });
      url = `${KAKAO_URL}/category.json?${p.toString()}`;
    } else {
      return NextResponse.json(
        { error: "위치(lat/lng) 또는 검색어(query)가 필요합니다." },
        { status: 400 }
      );
    }

    const res = await fetch(url, {
      headers: { Authorization: `KakaoAK ${key}` },
      cache: "no-store",
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: `카카오 API 오류 (${res.status})`, detail: text },
        { status: 502 }
      );
    }

    const data = (await res.json()) as { documents: KakaoDoc[] };
    const restaurants = (data.documents || []).map(mapDoc);
    const result: SearchResult = { source: "kakao", restaurants };
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { error: "검색 중 오류가 발생했습니다.", detail: String(e) },
      { status: 500 }
    );
  }
}
