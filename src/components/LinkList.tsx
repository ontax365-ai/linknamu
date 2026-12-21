"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모든 링크를 0회로 보여 줍니다.
  const [counts, setCounts] = useState<Counts>(() =>
    Object.fromEntries(links.map((link) => [link.id, 0])),
  );

  // 페이지가 열리면 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<Counts>) : null))
      .then((data) => {
        if (!cancelled && data) setCounts((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {
        // 불러오지 못하면 0회 표시를 그대로 둡니다.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleClick = (id: string) => {
    // 화면에는 바로 +1을 반영하고, 서버 응답이 오면 실제 값으로 맞춥니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 같은 탭에서 이동하는 링크(mailto 등)도 요청이 끝까지 전송되게 합니다.
    })
      .then((res) => (res.ok ? (res.json() as Promise<{ count: number }>) : null))
      .then((data) => {
        if (data) setCounts((prev) => ({ ...prev, [id]: data.count }));
      })
      .catch(() => {});
  };

  return (
    <ul className="flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            clicks={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
