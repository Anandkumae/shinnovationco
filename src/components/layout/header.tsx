
"use client"

import Link from 'next/link';
import Logo from '../logo';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-10 w-10 text-primary" />
          <span className="text-lg font-bold font-headline text-primary">The Shinnovation Co</span>
        </Link>
      </div>
    </header>
  );
}
