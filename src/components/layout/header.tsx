import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Wrench } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Wrench className="h-6 w-6 text-primary" />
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
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-6 p-6">
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <Wrench className="h-6 w-6 text-primary" />
                  <span className="text-lg font-bold font-headline">Shinnovation Co</span>
                </Link>
                <nav className="grid gap-4 text-lg">
                  <Link href="/#services" className="transition-colors hover:text-primary">Services</Link>
                  <Link href="/#why-us" className="transition-colors hover:text-primary">Why Us</Link>
                  <Link href="/#contact" className="transition-colors hover:text-primary">Contact</Link>
                </nav>
                <div className="grid gap-4 pt-4">
                  <Link href="/#services">
                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Book a Service</Button>
                  </Link>
                  <Link href="/join-provider">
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
