"use client";

import Image from 'next/image';

export const Preloader = ({ visible }: { visible: boolean }) => {
  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center bg-background transition-opacity duration-1000 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="animate-pulse">
        <Image
          src="/file_00000000031861f8a766e71ab147eb79.png"
          alt="Loading..."
          width={100}
          height={100}
          priority
          unoptimized
        />
      </div>
    </div>
  );
};
