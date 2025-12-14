import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";

interface HeroProps {
  image: string;
  title: string;
  category: string;
  link: string;
}

export function Hero({ image, title, category, link }: HeroProps) {
  return (
    <section className="relative w-full mb-16">
      <div className="w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden relative group cursor-pointer">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay gradient if needed, keeping it clean for now like screenshot */}
      </div>
      
      <div className="container mx-auto px-4 mt-6 flex justify-between items-end">
        <div>
          <Link href={link}>
            <a className="text-2xl md:text-3xl font-bold font-serif hover:underline decoration-1 underline-offset-4 decoration-gray-400 transition-all">
              {title}
            </a>
          </Link>
        </div>
        
        <div className="flex gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 stroke-[1.5]" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronRight className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}
