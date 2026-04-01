import { useState, useCallback } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingStrip from './components/BookingStrip';
import Suites from './components/Suites';
import Amenities from './components/Amenities';
import Experience from './components/Experience';
import GuestFeedback from './components/GuestFeedback';
import Location from './components/Location';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import MobileBottomBar from './components/MobileBottomBar';
import WhatsAppFab from './components/WhatsAppFab';

export default function App() {
  const [loading, setLoading] = useState(true);
  const handleLoaded = useCallback(() => setLoading(false), []);

  return (
    <>
      {loading && <Preloader onFinish={handleLoaded} />}
      <div className="min-h-screen overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <BookingStrip />
          <Suites />
          <Amenities />
          <Experience />
          <GuestFeedback />
          <Location />
          <FAQ />
          <FinalCTA />
          <ContactForm />
        </main>
        <Footer />
        <MobileBottomBar />
        <WhatsAppFab />
      </div>
    </>
  );
}
