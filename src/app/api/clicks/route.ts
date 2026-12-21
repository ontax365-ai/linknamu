import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

// 항상 최신 클릭 수를 돌려주도록 캐시를 끕니다.
export const dynamic = "force-dynamic";

const linkIds = new Set(links.map((link) => link.id));

/** 모든 링크의 클릭 수를 한 번에 돌려줍니다. 예: { "github": 42, "blog": 0 } */
export async function GET() {
  try {
    const collection = await getClicksCollection();
    const docs = await collection.find({ _id: { $in: Array.from(linkIds) } }).toArray();

    const counts: Record<string, number> = {};
    for (const id of Array.from(linkIds)) counts[id] = 0;
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json(counts);
  } catch (err) {
    console.error("[clicks] 조회 실패", err);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** 본문 { id } 로 받은 링크의 클릭 수를 1 올리고, 바뀐 값을 돌려줍니다. */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // profile.ts에 있는 링크만 집계해 임의의 id로 문서가 늘어나지 않게 합니다.
  if (typeof id !== "string" || !linkIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const collection = await getClicksCollection();
    const doc = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (err) {
    console.error("[clicks] 증가 실패", err);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
