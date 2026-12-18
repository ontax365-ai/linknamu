import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      data-link-id={link.id}
      className="group flex w-full items-center gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:border-emerald-400"
    >
      <span aria-hidden="true" className="text-2xl">
        {link.icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-semibold text-neutral-900 dark:text-neutral-50">
          {link.title}
        </span>
        {link.description && (
          <span className="truncate text-sm text-neutral-500 dark:text-neutral-400">
            {link.description}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className="text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-500"
      >
        →
      </span>
    </a>
  );
}
