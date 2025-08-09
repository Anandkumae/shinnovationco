
"use client"

import Link from 'next/link';
import Logo from '../logo';
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Menu, Home, Target, BadgeCheck, Mail, DollarSign } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/#mission', label: 'Our Mission', icon: Target },
  { href: '/#why-us', label: 'Why Choose Us', icon: BadgeCheck },
  { href: '/pricing', label: 'Pricing', icon: DollarSign },
  { href: '/#contact', label: 'Contact Us', icon: Mail },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-10 w-10" />
          <span className="text-lg font-bold font-headline text-primary">The Shinnovation Co..</span>
        </Link>
        <div className="md:hidden">
           <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0">
               <SheetHeader className="p-6">
                  <SheetTitle className="sr-only">Main Menu</SheetTitle>
                   <SheetClose asChild>
                     <Link href="/" className="flex items-center gap-2 mb-8">
                      <Logo className="h-10 w-10" />
                      <span className="text-lg font-bold font-headline text-primary">The Shinnovation Co..</span>
                    </Link>
                   </SheetClose>
                </SheetHeader>
                <nav className="flex flex-col gap-4 px-6">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted",
                          (pathname === link.href || (link.href.startsWith("/#") && pathname === "/")) && "bg-muted text-primary"
                        )}
                      >
                        <link.icon className="h-5 w-5" />
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
