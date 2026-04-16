"use client";

import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { ProgramSection } from "@/components/program-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/lib/language-context";

export default function Home() {
  const { dir } = useLanguage();

  return (
    <div className="min-h-screen" dir={dir}>
      <Header />
      <main>
        <HeroSection />
        <ProgramSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
