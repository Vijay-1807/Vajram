import { Link } from "wouter";

interface InterviewCardProps {
  image: string;
  name: string;
  studio: string;
  title: string;
  link: string;
}

export function InterviewCard({ image, name, studio, title, link }: InterviewCardProps) {
  return (
    <div className="bg-gray-50 border border-gray-100 p-6 relative overflow-hidden group cursor-pointer">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center">
        <div className="flex-1">
          <div className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 font-sans">Interview With</div>
          <h3 className="text-4xl font-serif font-bold mb-1 text-gray-900">{name}</h3>
          <div className="text-sm italic text-gray-500 mb-6 font-serif">{studio}</div>
          
          <p className="text-xs font-bold leading-relaxed text-gray-800 font-sans group-hover:underline decoration-1 underline-offset-4 decoration-gray-400 transition-all">
            <Link href={link}>{title}</Link>
          </p>
        </div>
        
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-lg shrink-0">
           <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        </div>
      </div>
    </div>
  );
}
