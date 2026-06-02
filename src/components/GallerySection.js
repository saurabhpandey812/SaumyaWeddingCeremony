import React from 'react';
import { galleryImages } from '../data';

const GallerySection = () => (
  <section className="py-5 section-reveal">
    <div className="container">
      <div className="text-center mb-4">
        <p className="text-uppercase text-muted mb-2">Cherished Frames</p>
        <h2 className="fw-semibold">Memories in the Making</h2>
      </div>
      <div className="row g-4">
        {galleryImages.map((src, index) => (
          <div key={src} className="col-md-4">
            <div className="gallery-card rounded-4 overflow-hidden reveal-card">
              <img src={src} alt={`moment-${index + 1}`} className="w-100 h-100 object-cover" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
