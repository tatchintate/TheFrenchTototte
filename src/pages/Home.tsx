import Navbar from "./component/Navbar";
import HeroSection from "./component/HeroSection";
import ProductSection from "./component/ProductSection";
import TechnologieSection from "./component/TechnologieSection";
import PlugSection from "./component/PlugSection";
import AutonomieSection from "./component/AutonomieSection";
import MusiqueSection from "./component/MusiqueSection";
import MynthosSection from "./component/MynthosSection";
import TestimonialSection from "./component/TestimonialSection";
import ShopSection from "./component/ShopSection";
import Footer from "./component/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProductSection />
        <TechnologieSection />
        <PlugSection />
        <AutonomieSection />
        <MusiqueSection />
        <MynthosSection />
        <TestimonialSection />
        <ShopSection />
      </main>
      <Footer />
    </>
  );
}
