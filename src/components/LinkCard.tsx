import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  /** 이 링크의 누적 클릭 수 */
  clicks: number;
  onClick?: () => void;
};

export default function LinkCard({ link, clicks, onClick }: LinkCardProps) {
  return (
    <a
      href={link.url}
      onClick={onClick}
      target="_blank"
      rel="noopener noreferrer"
      data-link-id={link.id}
      className="group flex w-full items-center gap-4 rounded-[1.75rem] border border-white/70 bg-white/45 px-5 py-4 shadow-[0_8px_30px_-12px_rgba(150,90,50,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_12px_34px_-12px_rgba(150,90,50,0.32)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e59a6b]/70 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)] dark:hover:bg-white/[0.1] sm:px-6 sm:py-[1.125rem]"
    >
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/70 text-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-white/10 dark:shadow-none"
      >
        {link.icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-semibold text-[#2e231d] dark:text-[#fbf3ec]">
          {link.title}
        </span>
        {link.description && (
          <span className="truncate text-[13px] text-[#8c7868] dark:text-[#b9a596]">
            {link.description}
          </span>
        )}
      </span>
      <span
        aria-label={`클릭 ${clicks}회`}
        className="shrink-0 text-xs tabular-nums text-[#a08c7d] dark:text-[#9a8577]"
      >
        {clicks.toLocaleString("ko-KR")}회
      </span>
      <span
        aria-hidden="true"
        className="text-[#c4a690] transition duration-300 group-hover:translate-x-0.5 group-hover:text-[#b8774e] dark:text-[#7d6a5d] dark:group-hover:text-[#e5b08c]"
      >
        →
      </span>
    </a>
  );
}
