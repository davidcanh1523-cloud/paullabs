'use client';

import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export default function Logo({ className = '', showTagline = true }: LogoProps) {
  return (
    <Link href="/" className={`group flex items-center gap-3 transition ${className}`}>
      {/* Official Brand Logo Mark */}
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center transition group-hover:scale-105">
        <Image
          src="/logo.svg"
          alt="Paul Labs Logo"
          width={40}
          height={40}
          className="h-10 w-10 drop-shadow-md"
        />
      </div>

      {/* Brand Name & Tagline */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Paul<span className="text-sky-500 dark:text-sky-400">Labs</span>
          </span>
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" title="Systems Active" />
        </div>
        {showTagline && (
          <span className="text-[11px] font-medium tracking-wide text-slate-500 dark:text-slate-400 mt-1">
            Applied AI & Web Studio
          </span>
        )}
      </div>
    </Link>
  );
}
