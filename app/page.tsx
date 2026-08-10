import { EditorialSection } from "@/components/EditorialSection";
import { Hero } from "@/components/Hero";
import { HomeClosing } from "@/components/HomeClosing";
import { MainLinks } from "@/components/MainLinks";
import { ManifestoSection } from "@/components/ManifestoSection";

export default function Home() {
  return (
    <main className="overflow-hidden bg-background">
      <Hero />
      <MainLinks />
      <ManifestoSection />
      <EditorialSection />
      <HomeClosing />
    </main>
  );
}
