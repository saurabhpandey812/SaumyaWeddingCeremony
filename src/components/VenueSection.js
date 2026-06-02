import React from 'react';

const locationDetails = [
  {
    id: 'tilak',
    title: 'Tilak Sanskar',
    tagline: 'Parivaarik Aashirvaad • Vivah Ka Shubh Aarambh',
    location: 'Kaituka',
    description:
      `welcomes the first ritual with warm lamps, handcrafted rangolis and the promise of laughter echoing through the mango groves.`,
    address: 'Vill+Post:Kaituka, Saran, Bihar',
    timing: '11:00 AM • 20 June 2026',
    mapLink: 'https://maps.app.goo.gl/w92mR4UG8xbajzLy5',
    embedLink: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d370.7596595970393!2d84.99248529142072!3d25.95758756416632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed35c21f0ad83b%3A0x2a030b43faaa67af!2sUncha%20kaituka!5e1!3m2!1sen!2sin!4v1780410666942!5m2!1sen!2sin',
    chip: 'Tilak',
  },
  {
    id: 'baraat',
    // title: 'Jaha Pe Baraat Jayegi',
    // tagline: 'Baraat Ka Safar • Path to the Mandap',
    title: 'Baraat Ka Agman',
    tagline: 'Shaurya, Sangeet Aur Anand Ka Utsav',
    location: 'Dhamsar',
    description:
      ' becomes a living melody, where music, movement, and tradition unite to welcome Saumya & Rohit.',
    address: 'Vill+Post: Dhamsar, Saran, Bihar',
    timing: '05:00 PM • 22 June 2026',
    mapLink: 'https://maps.app.goo.gl/3nvSRfJAU2A4xWGW8',
    // Coordinates-based query shows a clear pin/point (Tilak-like)
    embedLink: 'https://maps.google.com/maps?q=26.0571398,84.6266542&z=16&output=embed',
    // embedLink: 'https://maps.google.com/maps?q=Kapera+Madarpur+Primary+School&output=embed',
    chip: 'Baraat'
  }
];

const VenueSection = () => (
  <section id="venue" className="venue-section section-reveal royal-section">
    <div className="venue-light" aria-hidden="true" />
    <div className="container">
      <header className="venue-headline">
        <p className="royal-kicker venue-pretitle">Voyage of Vows</p>
        <h2 className="royal-heading venue-title">Tilak and Baraat Ceremony Location</h2>
        <p className="royal-muted venue-poem">
        Dhamsar transforms into a festive symphony, where music, laughter, and timeless traditions come together to celebrate the union of Saumya & Rohit
        </p>
      </header>
      <div className="venue-maps ">
        {locationDetails.map((location) => (
          <article key={location.id} className="map-card reveal-card royal-glass">
            <div className="map-card-top ">
              <div className="map-chip">{location.chip}</div>
              <h3>{location.title}</h3>
              <p className="map-tagline">{location.tagline}</p>
            </div>
            <div className="map-frame">
              <iframe
                className="map-embed"
                // src="https://maps.app.goo.gl/dGWMRHHVuYdKKCg5A"
                src={location.embedLink}
                title={`${location.title} Map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="map-card-body">
              <p className="map-description"> <strong>{location.location}</strong> {location.description}</p>
              <p className="map-address">{location.address}</p>
              <p className="map-timing fw-bold">{location.timing}</p>
              <a href={location.mapLink} target="_blank" rel="noreferrer" className="map-link">
                Open Map Link ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default VenueSection;
