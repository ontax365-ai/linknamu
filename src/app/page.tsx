import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

// 와이어프레임 구성: 위쪽에 원형 프로필 사진 · 이름 · 한 줄 소개, 아래쪽에 링크 카드 세로 목록
export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-16 pt-6 sm:max-w-lg">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <section className="mt-6">
        <ProfileHeader profile={profile} />
      </section>

      <section className="mt-12">
        <LinkList links={links} />
      </section>
    </main>
  );
}
