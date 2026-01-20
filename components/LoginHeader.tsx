'use client';

import Image from 'next/image';

export default function LoginHeader() {
  return (
    <div className="w-full min-h-[30px] border border-b-[#121212] relative flex items-center justify-between bg-transparent px-7 sm:px-15 py-3">
      <Image src="https://i.imgur.com/TkzF2ZR.png" width={127} height={44} className="w-[127px] h-11" alt="logo" />
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Image src="https://i.imgur.com/u4BO1lN.png" width={40} height={35} alt="logo" />
        <span>English</span>
      </div>
    </div>
  );
}