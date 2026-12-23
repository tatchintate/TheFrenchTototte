
import HeroSection from "./component/HeroSection";
import Mask from "./component/Mask";
import Navbar from "./component/Navbar";
import PlugSection from "./component/PlugSection";
import ProductSection from "./component/ProductSection";


export default function Home() {
  return (
    <>
     {/* section Navbar  */}
     <Navbar />

      {/* section HeroBanner  */}
     <HeroSection />

     <ProductSection />

     <Mask />

     <PlugSection />
    </>
  );
}
