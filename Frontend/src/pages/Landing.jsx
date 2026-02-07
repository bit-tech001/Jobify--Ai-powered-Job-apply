import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/PricingCard";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* <Navbar /> */}
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </div>
  );
}
