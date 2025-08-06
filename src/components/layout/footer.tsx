"use client";

import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <footer className="bg-secondary text-secondary-foreground mt-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold font-headline">Service Hub</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Professional Services at Your Doorstep.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold">Quick Links</h4>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="#" className="hover:underline">About Us</Link></li>
                  <li><Link href="#" className="hover:underline">FAQs</Link></li>
                  <li><Link href="#" className="hover:underline">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold">Legal</h4>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="#" className="hover:underline">Terms of Service</Link></li>
                  <li><Link href="#" className="hover:underline">Privacy Policy</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold">Services</h4>
                <ul className="mt-4 space-y-2 text-sm">
                  <li><Link href="#" className="hover:underline">Cleaning</Link></li>
                  <li><Link href="#" className="hover:underline">AC Repair</Link></li>
                  <li><Link href="#" className="hover:underline">Plumbing</Link></li>
                  <li><Link href="#" className="hover:underline">More...</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold">Follow Us</h4>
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
                  <Link href="#" aria-label="LinkedIn">
                    <Linkedin className="h-6 w-6 hover:text-primary transition-colors" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-4 text-center text-sm text-muted-foreground">
           <p>&copy; {isClient ? year : new Date().getFullYear()} Service Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
