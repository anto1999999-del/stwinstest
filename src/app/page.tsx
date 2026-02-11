import Hero from "@/components/Hero";
import CarGrid from "@/components/CarGrid";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import WeBuyCars from "@/components/WeBuyCars";
import QuoteRequest from "@/components/QuoteRequest";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <CarGrid />
      <Services />
      <Testimonials />
      <WeBuyCars />
      <QuoteRequest />
      <Footer />
    </main>
  );
}
