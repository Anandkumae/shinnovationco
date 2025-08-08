
"use client"

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image src="https://placehold.co/40x40.png" alt="Shinnovation Co Logo" width={32} height={32} data-ai-hint="logo" />
          <span className="text-lg font-bold font-headline">Shinnovation Co</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/#services" className="transition-colors hover:text-primary">Services</Link>
          <Link href="/#why-us" className="transition-colors hover:text-primary">Why Us</Link>
          <Link href="/#contact" className="transition-colors hover:text-primary">Contact</Link>
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <Link href="/join-provider">
            <Button variant="secondary">Join as a Provider</Button>
          </Link>
          <Link href="/#services">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Book a Service</Button>
          </Link>
        </div>
        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-6 p-6">
                <Link href="/" className="flex items-center gap-2 mb-4" onClick={() => setIsSheetOpen(false)}>
                  <Image src="https://placehold.co/40x40.png" alt="Shinnovation Co Logo" width={32} height={32} data-ai-hint="logo" />
                  <span className="text-lg font-bold font-headline">Shinnovation Co</span>
                </Link>
                <nav className="grid gap-4 text-lg">
                  <Link href="/#services" className="transition-colors hover:text-primary" onClick={() => setIsSheetOpen(false)}>Services</Link>
                  <Link href="/#why-us" className="transition-colors hover:text-primary" onClick={() => setIsSheetOpen(false)}>Why Us</Link>
                  <Link href="/#contact" className="transition-colors hover:text-primary" onClick={() => setIsSheetOpen(false)}>Contact</Link>
                </nav>
                <div className="grid gap-4 pt-4">
                   <Link href="/#services" onClick={() => setIsSheetOpen(false)}>
                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Book a Service</Button>
                  </Link>
                  <Link href="/join-provider" onClick={() => setIsSheetOpen(false)}>
                    <Button variant="secondary" className="w-full">Become a Provider</Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
