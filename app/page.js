import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CaseStudies from "./components/CaseStudies";
import UpcomingWebinar from "./components/UpcomingWebinar";
import Trending from "./components/Trending";
import Footer from "./components/Footer";
import CardsCarousel from "./components/CardsCarousel";

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CardsCarousel />
      <CaseStudies />
      <UpcomingWebinar />
      <Trending />
      <Footer />
    </main>
  );
}
