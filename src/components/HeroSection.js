// import React, { useEffect, useState } from 'react';

// const targetDate = new Date('2026-06-22T00:00:00');

// const getTimeLeft = () => {
//   const now = new Date();
//   const diff = Math.max(targetDate - now, 0);

//   const days = Math.floor(diff / (1000 * 60 * 60 * 24));
//   const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//   const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
//   const seconds = Math.floor((diff % (1000 * 60)) / 1000);

//   return { days, hours, minutes, seconds };
// };

// const formatTwoDigits = (value) => value.toString().padStart(2, '0');

// const HeroSection = () => {
//   const [timeLeft, setTimeLeft] = useState(getTimeLeft());

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTimeLeft(getTimeLeft());
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <header className="hero section-reveal text-center text-white d-flex align-items-center justify-content-center">
//       <div className="container position-relative">
//         <p className="hero-wish text-uppercase mb-1">With the blessings of our families</p>
//         <h1>
//           Saumya <span className="hero-heart"> &amp; </span> Rohit
//         </h1>
//         <p className="lead hero-lead">
//         Together with our families, we invite you to witness the beginning of our forever.
//         </p>
//         <p className="hero-countdown-quote">
//           “Every second brings us closer to forever.”
//         </p>
//         <div className="hero-countdown-wrapper">
//           <div className="hero-countdown d-flex flex-wrap justify-content-center gap-4">
//             <span className="countdown-card text-center">
//               <strong>{timeLeft.days}</strong>
//               <small>Days</small>
//             </span>
//             <span className="countdown-card text-center">
//               <strong>{formatTwoDigits(timeLeft.hours)}</strong>
//               <small>Hours</small>
//             </span>
//             <span className="countdown-card text-center">
//               <strong>{formatTwoDigits(timeLeft.minutes)}</strong>
//               <small>Minutes</small>
//             </span>
//             <span className="countdown-card text-center">
//               <strong>{formatTwoDigits(timeLeft.seconds)}</strong>
//               <small>Seconds</small>
//             </span>
//           </div>
//         </div>
//         <div className="hero-dates d-flex flex-wrap justify-content-center gap-3 mt-4">
//           <span className="btn btn-sm btn-outline-light text-uppercase">Tilak • 20 June 2026</span>
//           <span className="btn btn-sm btn-outline-light text-uppercase">
//             Shubh Vivah • 22 June 2026
//           </span>
//           <span className="btn btn-sm btn-outline-light text-uppercase">Vidai • 23 June 2026</span>
//         </div>
//         <div className="hero-cta d-flex flex-wrap justify-content-center gap-3 mt-4">
//           <a href="#events" className="btn btn-light text-primary px-4">
//             Explore Rituals
//           </a>
//           <a href="#family" className="btn btn-outline-light px-4">
//             Meet the Families
//           </a>
//           <a href="#invitation" className="btn btn-outline-light px-4">
//             Invitation
//           </a>
//           <a href="#venue" className="btn btn-outline-light px-4">
//             Venue
//           </a>
//         </div>
//         <p className="hero-verse mt-4">
//           {/* “यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः। तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम॥” */}
//           "समा जीव शरदः शतम्।
//           पश्येम शरदः शतम्॥"
//         </p>
//       </div>
//     </header>
//   );
// };

// export default HeroSection;


import React, { useEffect, useState } from "react";
import './hero.css';

const targetDate = new Date("2026-06-22T00:00:00");

const getTimeLeft = () => {
  const now = new Date();
  const diff = Math.max(targetDate - now, 0);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const HeroSection = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const heroBg = `${process.env.PUBLIC_URL}/images/Hero.png`;

  return (
    <section className="hero-section">
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-hidden="true"
      />
      <div className="hero-overlay"></div>

      <div className="container hero-content">

        <p className="ganesh-mantra">॥ श्री गणेशाय नमः ॥</p>

        <p className="family-blessing">
          WITH THE BLESSINGS OF OUR FAMILIES
        </p>

        <h1 className="couple-name">
          Saumya <span>&</span> Rohit
        </h1>

        <p className="hero-subtitle">
          Together with our families, we request the honor of your presence
          as we celebrate the sacred union of our hearts.
        </p>

        <div className="wedding-date-card glass-card">
          <h4>Shubh Vivah</h4>
          <p>22 June 2026 • Monday</p>
        </div>

        <div className="countdown-box">

          <div className="count-item glass-card">
            <h2>{timeLeft.days}</h2>
            <span>Days</span>
          </div>

          <div className="count-item glass-card">
            <h2>{String(timeLeft.hours).padStart(2, "0")}</h2>
            <span>Hours</span>
          </div>

          <div className="count-item glass-card">
            <h2>{String(timeLeft.minutes).padStart(2, "0")}</h2>
            <span>Minutes</span>
          </div>

          <div className="count-item glass-card">
            <h2>{String(timeLeft.seconds).padStart(2, "0")}</h2>
            <span>Seconds</span>
          </div>

        </div>

        <div className="event-timeline">

          <div className="event-card glass-card">
            <span>20 Jun</span>
            <p>Tilak</p>
          </div>

          <div className="event-card glass-card">
            <span>21 Jun</span>
            <p>Katha Matkora</p>
          </div>

          <div className="event-card glass-card">
            <span>21 Jun</span>
            <p>Haldi</p>
          </div>

          <div className="event-card glass-card">
            <span>21 Jun</span>
            <p>Mehendi</p>
          </div>

          <div className="event-card glass-card active">
            <span>22 Jun</span>
            <p>Shubh Vivah</p>
          </div>

          <div className="event-card glass-card">
            <span>23 Jun</span>
            <p>Vidai</p>
          </div>

        </div>

        <div className="hero-buttons">

          <a href="#events" className="btn btn-gold">
            Explore Rituals
          </a>

          <a href="#family" className="btn btn-outline-light">
            Meet Families
          </a>

          <a href="#venue" className="btn btn-outline-light">
            Venue
          </a>

        </div>

        <p className="hero-quote">
          “Two souls, one destiny, one beautiful forever.”
        </p>

      </div>
    </section>
  );
};

export default HeroSection;
