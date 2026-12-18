import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative h-24 w-24 overflow-hidden rounded-full bg-emerald-600 ring-4 ring-white shadow-md dark:ring-neutral-800 sm:h-28 sm:w-28">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            fill
            sizes="112px"
            className="object-cover"
            priority
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center text-4xl font-bold text-white"
          >
            {profile.name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-5 text-xl font-bold text-neutral-900 dark:text-neutral-50 sm:text-2xl">
        {profile.name}
      </h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">
        {profile.bio}
      </p>
    </header>
  );
}
