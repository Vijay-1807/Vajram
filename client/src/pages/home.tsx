import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { ArticleGrid } from "@/components/home/ArticleGrid";
import { InterviewCard } from "@/components/home/InterviewCard";

// Import assets
import heroImg from "@assets/stock_images/modern_minimalist_ar_95e68022.jpg";
import jewelryImg from "@assets/stock_images/modern_luxury_jewelr_8bc60f73.jpg";
import concreteImg from "@assets/stock_images/modern_concrete_hous_0ccc6da0.jpg";
import livingImg from "@assets/stock_images/modern_living_room_i_ce14c36d.jpg";
import tropicalImg from "@assets/stock_images/tropical_modern_hous_a171b066.jpg";

export default function Home() {
  const latestArticles = [
    {
      id: "1",
      image: jewelryImg,
      category: "Architecture",
      date: "11 Dec 2025",
      title: "Rajasthan Jewellers by Place Design Studio",
      link: "/article/1"
    },
    {
      id: "2",
      image: concreteImg,
      category: "Architecture",
      date: "09 Dec 2025",
      title: "The Greystone Residence by Imarat Designers",
      link: "/article/2"
    },
    {
      id: "3",
      image: livingImg,
      category: "Interior",
      date: "08 Dec 2025",
      title: "Vasudha by A Design canto",
      link: "/article/3"
    },
    {
      id: "4",
      image: tropicalImg,
      category: "Architecture",
      date: "05 Dec 2025",
      title: "House of Contrast by Alok Kothari Architects",
      link: "/article/4"
    }
  ];

  const mostVisitedArticles = [
    {
        id: "5",
        image: tropicalImg,
        category: "Architecture",
        date: "07 Aug 2025",
        title: "Aksharam - The Rustleaf by Design Interactions 16",
        link: "/article/5"
    },
    {
        id: "6",
        image: concreteImg,
        category: "Architecture",
        date: "05 Aug 2025",
        title: "Vishram Vadi nu Ghar by Ikshhana Design Studio",
        link: "/article/6"
    },
    {
        id: "7",
        image: jewelryImg,
        category: "Architecture",
        date: "04 Aug 2025",
        title: "The House of Volumes by Modo Designs & Anarr Gunjaria Interiors",
        link: "/article/7"
    },
    {
        id: "8",
        image: heroImg,
        category: "Architecture",
        date: "03 Aug 2025",
        title: "Solum by Thomas Parambil Architects",
        link: "/article/8"
    }
  ];

  const architectureArticles = [
    { id: "a1", image: concreteImg, category: "Architecture", date: "02 Aug 2025", title: "Transposed Courtyard House by Studio MSA", link: "#" },
    { id: "a2", image: tropicalImg, category: "Architecture", date: "01 Aug 2025", title: "Haritham by The K Company", link: "#" },
    { id: "a3", image: heroImg, category: "Architecture", date: "30 Jul 2025", title: "Brick House Bistro by Alliance Architects", link: "#" },
    { id: "a4", image: jewelryImg, category: "Architecture", date: "28 Jul 2025", title: "Ethereal Whisper by Project 51 A (h)", link: "#" },
    { id: "a5", image: livingImg, category: "Architecture", date: "25 Jul 2025", title: "Carved Home by Cadence Architects", link: "#" },
    { id: "a6", image: tropicalImg, category: "Architecture", date: "22 Jul 2025", title: "The Greystone Residence by Imarat Designers", link: "#" },
  ];

  const interiorArticles = [
    { id: "i1", image: livingImg, category: "Interior", date: "04 Dec 2025", title: "Vasudha by A Design canto", link: "#" },
    { id: "i2", image: jewelryImg, category: "Interior", date: "04 Dec 2025", title: "Overseas Inhabitance by Flow Studio", link: "#" },
    { id: "i3", image: heroImg, category: "Interior", date: "01 Dec 2025", title: "Shivay Serene by Reborn Design Studio", link: "#" },
    { id: "i4", image: tropicalImg, category: "Interior", date: "28 Nov 2025", title: "Sunset Soiree by Salmon Pink And Co.", link: "#" },
    { id: "i5", image: concreteImg, category: "Interior", date: "25 Nov 2025", title: "Praana Residence by Aanai Design Studio", link: "#" },
    { id: "i6", image: livingImg, category: "Interior", date: "20 Nov 2025", title: "Jain House by Amoeba Design", link: "#" },
  ];

  const newsArticles = [
     { id: "n3", image: heroImg, category: "News", date: "15 Dec 2025", title: "Flying into the Future: Most Futuristic Airports Designed Around the World", link: "#" },
     { id: "n4", image: jewelryImg, category: "News", date: "14 Dec 2025", title: "Mukesh Ambani House: A Detailed Look at the Structural Grandeur", link: "#" },
  ];

  return (
    <div className="min-h-screen bg-white text-[#333]">
      <Navbar />
      
      <main>
        <Hero 
          image={heroImg}
          title="R-House by K.N.Associates"
          category="Architecture"
          link="/article/hero"
        />
        
        <ArticleGrid 
          title="Latest" 
          articles={latestArticles} 
        />

        <ArticleGrid 
          title="Most Visited" 
          articles={mostVisitedArticles} 
          viewMoreLink="/most-visited"
        />

        {/* News Section with Interviews */}
        <section className="container mx-auto px-4 mb-20">
          <h2 className="text-3xl font-bold font-serif mb-8 text-[#333]">News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InterviewCard 
              image={tropicalImg}
              name="Cheng Tsung"
              studio="FENG Design Studio"
              title="An interview with Architect Cheng Tsung Feng of Cheng Tsung Feng Design Studio - The Jury of Tiny House 2025 Architecture Competition"
              link="#"
            />
            <InterviewCard 
              image={livingImg}
              name="Shabna K"
              studio="Zero Studio"
              title="An interview with Architect Shabna K of Zero Studio - The Jury of Tiny House 2025 Architecture Competition"
              link="#"
            />
          </div>
          <ArticleGrid 
            title="" 
            articles={newsArticles} 
          />
        </section>

        <ArticleGrid 
          title="Architecture" 
          articles={architectureArticles} 
          viewMoreLink="/architecture"
          columns={3}
        />

         <ArticleGrid 
          title="Interior" 
          articles={interiorArticles} 
          viewMoreLink="/interior"
          columns={3}
        />
      </main>
      
      <Footer />
    </div>
  );
}
