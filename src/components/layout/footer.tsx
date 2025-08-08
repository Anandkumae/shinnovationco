
"use client";

import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-muted text-muted-foreground mt-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold font-headline text-primary">Shinnovation Co</h3>
            <p className="mt-2 text-sm">
              On-demand Home Services You Can Trust.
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
                <div className="flex mt-4 space-x-4">
                  <Link href="#" aria-label="Facebook">
                    <Facebook className="h-6 w-6 hover:text-primary transition-colors" />
                  </Link>
                  <Link href="#" aria-label="Twitter">
                    <Twitter className="h-6 w-6 hover:text-primary transition-colors" />
                  </Link>
                  <Link href="#" aria-label="Instagram">
                    <Instagram className="h-6 w-6 hover:text-primary transition-colors" />
                  </Link>
                  <Link href="https://www.linkedin.com/company/the-shinnovation-co/" aria-label="LinkedIn">
                    <Linkedin className="h-6 w-6 hover:text-primary transition-colors" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm">
           {year && <p>&copy; {year} Shinnovation Co. All rights reserved.</p>}
        </div>
      </div>
    </footer>
  );
}
