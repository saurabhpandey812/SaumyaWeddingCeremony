import React from 'react';

const StorySection = () => (
  <section id="story" className="py-5 section-reveal royal-section royal-section--soft">
    <div className="container">
      <div className="row align-items-center gx-5">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h2 className="fw-semibold royal-heading">
          A Blessed Union
          </h2>

          <p className="royal-muted fs-5">
            With the blessings of their families and the grace of destiny,
            Saumya and Rohit are embarking on a beautiful journey of togetherness.
          </p>

          <p className="royal-muted">
            We warmly invite you to join us in celebrating this joyous occasion
            and bless the couple as they begin a new chapter of life.
          </p>

          <div className="story-highlights d-flex flex-wrap gap-3 mt-4">
            <span className="royal-badge">Family Blessings</span>
            <span className="royal-badge">Sacred Traditions</span>
            <span className="royal-badge">Together Forever</span>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="story-card p-4 rounded-4 reveal-card royal-glass">
            <p className="fs-5 mb-3">
              “Two families, one celebration, and a lifetime of happiness ahead.”
            </p>

            <p className="royal-muted mb-0">
              Marriage is the union of hearts, families, and traditions.
              Your presence and blessings will make this celebration truly memorable.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default StorySection;