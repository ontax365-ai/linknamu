import { MongoClient, type Collection } from "mongodb";

/** 링크 하나당 문서 하나: { _id: 링크 id, count: 클릭 수 } */
export type ClickDoc = { _id: string; count: number };

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/**
 * 환경 변수 값을 붙여 넣을 때 흔히 섞이는 군더더기를 걷어 냅니다.
 * 앞뒤 공백·줄바꿈·BOM, "MONGODB_URI=" 접두어, 감싼 따옴표를 제거합니다.
 */
function normalizeUri(raw: string): string {
  let v = raw.replace(/^\uFEFF/, "").trim();
  v = v.replace(/^MONGODB_URI\s*=\s*/i, "").trim();
  if (/^(["'`])[\s\S]*\1$/.test(v)) v = v.slice(1, -1).trim();
  return v;
}

/** 비밀번호 없이 값의 모양만 설명합니다(로그용). */
function describeUri(raw: string): string {
  const v = raw.trim();
  return JSON.stringify({
    length: raw.length,
    leadingOrTrailingSpace: raw !== v,
    hasNewline: /[\r\n]/.test(raw),
    hasNamePrefix: /^MONGODB_URI\s*=/i.test(v),
    startsWithQuote: /^["'`]/.test(v),
    // 처음 몇 글자의 종류만 표시합니다. 예: "aaaaaa" (a=영문, 0=숫자, 기호는 그대로)
    headShape: v.slice(0, 6).replace(/[A-Za-z]/g, "a").replace(/[0-9]/g, "0"),
  });
}

// 개발 모드의 핫 리로드나 서버리스 재호출마다 새 연결을 만들지 않도록 클라이언트를 재사용합니다.
function getClient(): Promise<MongoClient> {
  if (!globalForMongo._mongoClientPromise) {
    const raw = process.env.MONGODB_URI;
    if (!raw) {
      throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다. .env.local을 확인하세요.");
    }
    const uri = normalizeUri(raw);
    if (!/^mongodb(\+srv)?:\/\//.test(uri)) {
      throw new Error(`MONGODB_URI 형식이 올바르지 않습니다. 값의 모양: ${describeUri(raw)}`);
    }
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((err) => {
      // 연결에 실패하면 다음 요청에서 다시 시도할 수 있도록 캐시를 비웁니다.
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClientPromise;
}

/** 데이터베이스 이름은 연결 문자열의 경로(/linknamu)를 따릅니다. */
export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db().collection<ClickDoc>("clicks");
}
