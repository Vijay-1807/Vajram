import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#333333] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Top Section with Subscribe */}
        <div className="border border-gray-600 p-8 md:p-12 text-center bg-white text-black mb-16 max-w-4xl mx-auto">
          <h3 className="text-2xl font-serif mb-4">Subscribe</h3>
          <p className="text-sm text-gray-500 mb-8 font-sans">
            Get our latest article and updates delivered straight to your inbox.
          </p>
          <div className="max-w-md mx-auto space-y-4">
            <Input 
              type="email" 
              placeholder="EMAIL" 
              className="rounded-none border-black h-12 text-xs placeholder:text-gray-400 font-sans tracking-wide" 
            />
            <Button className="w-full rounded-none bg-[#222] hover:bg-black h-12 text-xs tracking-[0.1em] font-bold">
              SUBSCRIBE
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-t border-gray-700 pt-12">
          {/* Brand Column */}
          <div className="col-span-1">
             <div className="flex flex-col items-start mb-6">
                <div className="text-3xl font-serif leading-none tracking-tighter border border-white p-1 px-2 text-white mb-2">
                  V
                </div>
                <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-gray-400">Volume Zero</span>
            </div>
            <div className="text-sm text-gray-400 font-serif">
              Architecture & Design Magazine
            </div>
          </div>

          {/* Links Columns */}
          <div className="col-span-1 space-y-4">
            <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-700 pb-2">Sections</h4>
            <ul className="space-y-2 text-sm font-sans text-gray-300">
              <li><Link href="/architecture" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">Architecture</Link></li>
              <li><Link href="/interior" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">Interior</Link></li>
              <li><Link href="/products" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">Products</Link></li>
            </ul>
          </div>

          <div className="col-span-1 space-y-4">
            <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-700 pb-2">Events</h4>
            <ul className="space-y-2 text-sm font-sans text-gray-300">
              <li><Link href="/competitions" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">Competitions</Link></li>
              <li><Link href="/awards" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">Awards</Link></li>
            </ul>
          </div>

          <div className="col-span-1 space-y-4">
            <h4 className="text-sm uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-700 pb-2">Company</h4>
            <ul className="space-y-2 text-sm font-sans text-gray-300">
              <li><Link href="/about" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">About</Link></li>
              <li><Link href="/contact" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">Contact</Link></li>
              <li><Link href="/submit" className="hover:text-white underline decoration-transparent hover:decoration-white transition-all">Submit Work</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-700 text-xs text-gray-500 font-sans">
          <div className="flex gap-4 mb-4 md:mb-0">
            <Facebook className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
            <Twitter className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
            <Linkedin className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
            <Instagram className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
          </div>
          
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-white transition-colors">Terms and Conditions</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
          
          <div className="mt-4 md:mt-0">
            © All rights reserved. Volume Zero Private Limited
          </div>
        </div>
      </div>
    </footer>
  );
}
