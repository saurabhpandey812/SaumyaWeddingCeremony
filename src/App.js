import { useEffect } from 'react';
import './App.css';
import HeroSection from './components/HeroSection';
import RitualsSection from './components/RitualsSection';
import QuoteSection from './components/QuoteSection';
import FamilySection from './components/FamilySection';
import StorySection from './components/StorySection';
import VenueSection from './components/VenueSection';
import FooterSection from './components/FooterSection';
import InvitationCard from './components/InvitationCard';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // One-time reveal to prevent blink/flicker when scrolling
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '-10% 0px -10% 0px',
      }
    );

    const targets = document.querySelectorAll('.section-reveal');
    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="App">
      <HeroSection />
      <RitualsSection />
      <QuoteSection />
      <FamilySection />
      <StorySection />
      <InvitationCard />

      <VenueSection />
      <FooterSection />
    </div>
  );
}

export default App;
