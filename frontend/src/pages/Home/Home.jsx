import Hero from "../../components/Hero/Hero";
import Featured from "../../components/Featured/Featured";
import WhyChoose from "../../components/WhyChoose/WhyChoose";
import About from "../../components/About/About";
import BestSellers from "../../components/BestSellers/BestSellers";
import Gallery from "../../components/Gallery/Gallery";
import Testimonials from "../../components/Testimonials/Testimonials";
import Newsletter from "../../components/Newsletter/Newsletter";

function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <WhyChoose />
      <About />
      <BestSellers />
      <Gallery />
      <Testimonials />
      <Newsletter />
    </>
  );
}

export default Home;