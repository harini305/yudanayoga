import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Programmes from '@/components/Programmes';
import Fees from '@/components/Fees';
import Life from '@/components/Life';
import Voices from '@/components/Voices';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import { BookingProvider } from '@/components/Booking';

export default function Home() {
  return (
    <BookingProvider>
      <a className="skip" href="#nosotros">Saltar al contenido</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Programmes />
        <Fees />
        <Life />
        <Voices />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </BookingProvider>
  );
}
