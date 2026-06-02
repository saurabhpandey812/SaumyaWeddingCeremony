import React from 'react';
import { quotes } from '../data';

const QuoteSection = () => (
  <section className="quote-section text-white py-5 section-reveal">
    <div className="container">
      <div className="quote-heading text-center mb-5">
        <p className="quote-heading-subtitle">Words of</p>
        <h2 className="quote-heading-title mb-0">
          <span aria-hidden="true" className="quote-heading-icon">
            ✨
          </span>
          Love, Faith &amp; Blessings
          <span aria-hidden="true" className="quote-heading-icon">
            ✨
          </span>
        </h2>
      </div>
      <div className="row gy-4">
        {quotes.map((quote) => (
          <div key={quote.author} className="col-md-4">
            <div className="quote-card h-100 p-4 reveal-card">
              <p className="quote-text fs-5">“{quote.text}”</p>
              <p className="quote-author mb-0 fw-semibold">{quote.author}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default QuoteSection;
