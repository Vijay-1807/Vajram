import { Link } from "wouter";

interface ArticleCardProps {
  image: string;
  category: string;
  date: string;
  title: string;
  link: string;
}

export function ArticleCard({ image, category, date, title, link }: ArticleCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-[4/3] overflow-hidden mb-4 bg-gray-100">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      
      <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-gray-500 font-sans mb-2 border-b border-gray-100 pb-2">
        <span className="hover:text-black transition-colors underline decoration-transparent hover:decoration-gray-400 underline-offset-4">{category}</span>
        <span>{date}</span>
      </div>
      
      <h3 className="text-lg font-bold font-serif leading-tight group-hover:underline decoration-1 underline-offset-4 decoration-gray-400 transition-all">
        <Link href={link}>{title}</Link>
      </h3>
    </div>
  );
}
