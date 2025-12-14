import { Link } from "wouter";
import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="w-full border-b border-gray-100 bg-white sticky top-0 z-50">
      {/* Top Bar - hidden on mobile usually, but keeping simple for now */}
      <div className="container mx-auto px-4 py-2 flex justify-between items-center text-[10px] uppercase tracking-widest text-gray-500 font-sans border-b border-gray-50 mb-2 hidden md:flex">
        <div>Volume Zero - Architectural Design Magazine | Interior Design Magazine</div>
        <div className="flex gap-4">
          <Link href="/signup" className="hover:text-black transition-colors">Sign up</Link>
          <Link href="/signin" className="hover:text-black transition-colors">Sign in</Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4 flex justify-between items-center h-16">
        {/* Logo */}
        <Link href="/">
          <a className="flex flex-col items-center group">
            <div className="text-3xl font-serif leading-none tracking-tighter border border-black p-1 px-2 group-hover:bg-black group-hover:text-white transition-colors duration-300">
              V
            </div>
            <span className="text-[8px] uppercase tracking-[0.2em] mt-1 font-bold">Volume Zero</span>
          </a>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-6">
          <Link href="/products">
            <a className="bg-[#666] hover:bg-black text-white px-4 py-2 text-[10px] font-bold tracking-widest uppercase transition-colors hidden md:block">
              Products
            </a>
          </Link>
          <Link href="/submit">
            <a className="border border-black hover:bg-black hover:text-white px-4 py-2 text-[10px] font-bold tracking-widest uppercase transition-colors hidden md:block">
              Submit
            </a>
          </Link>
          
          <button className="text-gray-600 hover:text-black transition-colors">
            <Search className="w-6 h-6 stroke-[1.5]" />
          </button>
          
          <button className="text-gray-800 hover:text-black transition-colors">
            <Menu className="w-8 h-8 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </header>
  );
}
