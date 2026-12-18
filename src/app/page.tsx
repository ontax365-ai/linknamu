import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

// 와이어프레임 구성: 위쪽에 원형 프로필 사진 · 이름 · 한 줄 소개, 아래쪽에 링크 카드 세로 목록
export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      {/* 장식용 빛 번짐: 유리 카드 뒤에 은은한 색 깊이를 줍니다 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#ffd9b8]/60 blur-3xl dark:bg-[#7a4a2e]/25" />
        <div className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-[#ffc9a8]/50 blur-3xl dark:bg-[#8a5236]/20" />
        <div className="absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#fff1d6]/70 blur-3xl dark:bg-[#5c3b26]/25" />
      </div>

      <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-7 pb-20 pt-6 sm:max-w-[30rem] sm:px-8">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>

        <section className="mt-8 sm:mt-10">
          <ProfileHeader profile={profile} />
        </section>

        <section className="mt-12 sm:mt-14">
          <LinkList links={links} />
        </section>
      </main>
    </div>
  );
}
