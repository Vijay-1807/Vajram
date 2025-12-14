import { ArticleCard } from "./ArticleCard";
import { Button } from "@/components/ui/button";

interface Article {
  id: string;
  image: string;
  category: string;
  date: string;
  title: string;
  link: string;
}

interface ArticleGridProps {
  title: string;
  articles: Article[];
  viewMoreLink?: string;
}

export function ArticleGrid({ title, articles, viewMoreLink }: ArticleGridProps) {
  return (
    <section className="container mx-auto px-4 mb-20">
      <h2 className="text-3xl font-bold font-serif mb-8 text-[#333]">{title}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-12">
        {articles.map((article) => (
          <ArticleCard key={article.id} {...article} />
        ))}
      </div>
      
      {viewMoreLink && (
        <div className="flex justify-center mt-12">
          <Button 
            variant="outline" 
            className="rounded-none border-black text-[10px] font-bold tracking-[0.2em] px-8 h-10 hover:bg-black hover:text-white transition-colors uppercase"
          >
            View More
          </Button>
        </div>
      )}
    </section>
  );
}
