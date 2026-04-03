import { getLayout, getStoreData } from "@/lib/db";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import NewsletterSection from "@/components/NewsletterSection";
import VisualBuilder from "@/components/VisualBuilder";

export default async function Home() {
  const layout = await getLayout();
  const data = await getStoreData();

  const renderComponent = (type: string) => {
    switch (type) {
      case "HeroSection":
        return <Hero />;
      case "FeaturedProducts":
        return <FeaturedProducts products={data.products} />;
      case "NewsletterSection":
        return <NewsletterSection />;
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen flex flex-col relative pb-20">
      {/* Dynamic Content injected by Headless DB Layout */}
      {layout.map((item) => (
        <div key={item.id} id={`section-${item.id}`}>
          {renderComponent(item.type)}
        </div>
      ))}
      
      {/* Visual Builder Sidebar Overlay */}
      <VisualBuilder initialLayout={layout} />
    </main>
  );
}
