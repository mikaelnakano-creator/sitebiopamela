import { EditorialSection } from "@/components/EditorialSection";
import { Hero } from "@/components/Hero";
import { HomeClosing } from "@/components/HomeClosing";
import { MainLinks } from "@/components/MainLinks";

export default function Home() {
  return (
    <main className="overflow-hidden bg-background">
      <Hero />
      <MainLinks />
      <EditorialSection />
      <HomeClosing />
    </main>
  );
}
