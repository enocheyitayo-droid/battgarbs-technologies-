import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { About, CtaBand, Hero, Portfolio, Stats } from "@/components/sections";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <Providers>
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Stats />
        <CtaBand />
      </main>
      <Footer />
    </Providers>
  );
}
