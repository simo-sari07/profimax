import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Featuresgrid from "./components/Featuresgrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-[#FF6B00] selection:text-white">
      <Header />
      <Hero />
      <Featuresgrid />
      <Features />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
