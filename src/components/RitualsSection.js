import React from 'react';
import { rituals } from '../data';

const RitualsSection = () => (
  <section id="events" className="py-5 section-reveal royal-section">
    <div className="container">
      <div className="text-center mb-5">
        <p className="royal-kicker mb-2">Ceremonial Journey</p>
        <h2 className="fw-semibold royal-heading">Sacred Rituals &amp; Dates</h2>
        <p className="royal-muted mx-auto">
          Every ritual is a step toward promising a lifetime of love, laughter, and shared dreams.
        </p>
      </div>
      <div className="row g-4">
        {rituals.map((ritual) => (
          <div key={ritual.title} className="col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm ritual-card h-100 reveal-card">
              <div
                className="ritual-card-visual "
                style={{ backgroundImage: `url(${ritual.image})` }}
                role="presentation"
              />
              <div className="card-body p-0">
             
                <h5 className="fw-bold ritual-title">{ritual.title}</h5>
                <p className="card-subtitle ritual-date mb-3">{ritual.date}</p>
                <p className="card-text ritual-desc">{ritual.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default RitualsSection;
