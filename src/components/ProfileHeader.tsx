import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-gradient-to-b from-white to-[#f6e3d3] p-[5px] shadow-[0_18px_40px_-12px_rgba(160,95,55,0.45),0_4px_12px_-4px_rgba(160,95,55,0.2)] dark:from-[#4a382d] dark:to-[#2c221c] dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]">
        <div className="relative h-[150px] w-[150px] overflow-hidden rounded-full bg-[#e8a77c]">
          {profile.image ? (
            <Image
              src={profile.image}
              alt={`${profile.name} 프로필 사진`}
              fill
              sizes="150px"
              className="object-cover"
              priority
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center text-5xl font-bold text-white"
            >
              {profile.name.charAt(0)}
            </span>
          )}
        </div>
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight text-[#2e231d] dark:text-[#fbf3ec]">
        {profile.name}
      </h1>
      <p className="mt-2.5 max-w-[19rem] text-[15px] leading-relaxed text-[#7a675b] dark:text-[#c9b6a8]">
        {profile.bio}
      </p>
    </header>
  );
}
