
"use client";

import { Linkedin } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Logo from '../logo';

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-muted text-muted-foreground mt-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <Logo className="h-10 w-10" />
              <h3 className="text-lg font-bold font-headline text-primary">The Shinnovation Co</h3>
            </div>
            <p className="mt-2 text-sm">
              Building technology that brings people together and promotes well-being. Our dual-focus approach creates meaningful connections in the digital age.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold text-foreground">Quick Links</h4>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                  <li><Link href="/faq" className="hover:text-primary transition-colors">FAQs</Link></li>
                  <li><Link href="/#contact" className="hover:text-primary transition-colors">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Legal</h4>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                  <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Follow Us</h4>
                <div className="flex mt-4">
                  <Link href="https://www.linkedin.com/company/the-shinnovation-co/" aria-label="LinkedIn" className="ml-4">
                    <Linkedin className="h-6 w-6 hover:text-primary transition-colors" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm">
           {year && <p>&copy; {year} The Shinnovation Co. All rights reserved.</p>}
        </div>
      </div>
    </footer>
  );
}
