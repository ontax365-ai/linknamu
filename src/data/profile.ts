// 보여 주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.

export type LinkItem = {
  id: string;
  title: string;
  description?: string;
  url: string;
  icon: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 (예: "/profile.jpg"). 비워 두면 이름 첫 글자를 표시합니다. */
  image?: string;
};

export const profile: Profile = {
  name: "온택스세무회계",
  bio: "서울숲 인근 온택스세무회계 김동현 세무사입니다.",
  image: "/profile.png",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "깃허브",
    description: "github.com/ontax365-ai",
    url: "https://github.com/ontax365-ai",
    icon: "💻",
  },
  {
    id: "blog",
    title: "블로그",
    description: "blog.naver.com/ontax365",
    url: "https://blog.naver.com/ontax365",
    icon: "📝",
  },
  {
    id: "email",
    title: "이메일",
    description: "ontax365@gmail.com",
    url: "mailto:ontax365@gmail.com",
    icon: "✉️",
  },
  {
    id: "naver-map",
    title: "네이버지도",
    description: "naver.me/xQJWdoYk",
    url: "https://naver.me/xQJWdoYk",
    icon: "📍",
  },
];
