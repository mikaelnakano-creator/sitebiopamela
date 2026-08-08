import { EditorialSection } from "@/components/EditorialSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MainLinks } from "@/components/MainLinks";

export default function Home() {
  return (
    <main>
      <Hero />
      <MainLinks />
      <EditorialSection />
      <Footer />
    </main>
  );
}
