import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { Menu } from './components/sections/Menu';
import { Promo } from './components/sections/Promo';
import { Gallery } from './components/sections/Gallery';
import { Testimonials } from './components/sections/Testimonials';
import { HowToOrder } from './components/sections/HowToOrder';
import { Location } from './components/sections/Location';
import { Footer } from './components/sections/Footer';
import { StickyOrderButton } from './components/sections/StickyOrderButton';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Menu />
      <Promo />
      <Gallery />
      <Testimonials />
      <HowToOrder />
      <Location />
      <Footer />
      <StickyOrderButton />
    </div>
  );
}