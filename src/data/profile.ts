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
  name: "홍길동",
  bio: "한 줄 소개가 들어갈 자리입니다",
  image: "/profile-dummy.svg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    description: "github.com/username",
    url: "https://github.com/",
    icon: "💻",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "linkedin.com/in/username",
    url: "https://www.linkedin.com/",
    icon: "💼",
  },
  {
    id: "blog",
    title: "Blog",
    description: "blog.example.com",
    url: "https://example.com/",
    icon: "✍️",
  },
];
