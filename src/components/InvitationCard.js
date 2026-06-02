// import './InvitationCard.css';

// const InvitationCard = () => (
//   <section id="invitation" className="invitation-card-section section-reveal ">
//     <div className="invitation-card-wrapper">
//       <div className="invitation-card-inner">
//         <div className="border-pattern top" />
//         <div className="border-pattern bottom" />

//         <div className="corner-decoration top-left" />
//         <div className="corner-decoration top-right" />
//         <div className="corner-decoration bottom-left" />
//         <div className="corner-decoration bottom-right" />

//         <div className="mandala-pattern left" />
//         <div className="mandala-pattern right" />

//         <div className="card-content">
//           <header className="card-header">
//             <div className="header-symbol">ॐ</div>
//             <h1 className="card-title">Wedding Invitation</h1>
//             <p className="card-subtitle">With the blessings of our families</p>
//             <span className="card-divider" />
//           </header>

//           <div className="couple-block">
//           <article className="couple-card">
//               <h2 className="couple-label">Bride</h2>
//               <p className="couple-name">Saumya Pandey</p>
//               <div className="family-details">
//                 <p>
//                   <span>Father:</span> Mr. Satya Prakash Pandey
//                 </p>
//                 <p>
//                   <span>Mother:</span> Mrs. Saroj Pandey
//                 </p>
//                 <p>
//                   <span>Elder Brother:</span> Saurabh Pandey
//                 </p>
//                 <div className="address-block">
//                   <p className="address-label">Address</p>
//                   <p>
//                     Vill+Post - Dhamsar
//                     <br />
//                     District - Saran
//                     <br />
//                     Bihar
//                   </p>
//                 </div>
//               </div>
//             </article>
//             <article className="couple-card">
//               <h2 className="couple-label">Groom</h2>
//               <p className="couple-name">Rohit Sharma</p>
//               <div className="family-details">
//                 <p>
//                   <span>Father:</span> Late Mr. Dinesh Sharma
//                 </p>
//                 <p>
//                   <span>Mother:</span> Mrs. Meena Sharma
//                 </p>
//                 <p>
//                   <span>Younger Brother:</span> Rohan Sharma
//                 </p>
//                 <div className="address-block">
//                   <p className="address-label">Address</p>
//                   <p>
//                     Vill+Post - Kaituka
//                     <br />
//                     District - Saran
//                     <br />
//                     Bihar
//                   </p>
//                 </div>
//               </div>
//             </article>
           
//           </div>

//           <div className="card-divider" />

//           <div className="rituals-block">
//             <p className="rituals-title">Wedding Ceremonies</p>
//             <div className="rituals-list">
//               {[
//                 ['20 June 2026', 'Tilak Ceremony'],
//                 ['21 June 2026', 'Katha Matkora'],
//                 ['21 June 2026', 'Haldi & Mehandi'],
//                 ['22 June 2026', 'Shubh Vivah'],
//                 ['23 June 2026', 'Vidai'],
//               ].map(([date, title]) => (
//                 <div className="ritual-row" key={date}>
//                   <span className="ritual-date">{date}</span>
//                   <span className="ritual-name">{title}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <footer className="card-footer">
//             <p>Your presence will be a blessing to the couple</p>
//             <div className="footer-symbols">✦ ❖ ✦</div>
//           </footer>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// export default InvitationCard;



import "./InvitationCard.css";

const ceremonies = [
  ["20 June 2026", "Tilak Ceremony"],
  ["21 June 2026", "Katha Matkora"],
  ["21 June 2026", "Haldi Ceremony"],
  ["21 June 2026", "Mehendi Ceremony"],
  ["22 June 2026", "Shubh Vivah"],
  ["23 June 2026", "Vidai"],
];

const InvitationCard = () => {
  return (
    <section
      id="invitation"
      className="invitation-card-section section-reveal"
    >
      <div className="invitation-card-wrapper">
        <div className="invitation-card-inner">
          <div className="border-pattern top" />
          <div className="border-pattern bottom" />

          <div className="corner-decoration top-left" />
          <div className="corner-decoration top-right" />
          <div className="corner-decoration bottom-left" />
          <div className="corner-decoration bottom-right" />

          <div className="card-content">
            {/* Header */}
            <header className="card-header">
              <div className="header-symbol">ॐ</div>

              <h1 className="card-title">
                Wedding Invitation
              </h1>

              <p className="card-subtitle">
                With The Blessings Of Our Families
              </p>

              <div className="monogram">
                S ✦ R
              </div>

              <p className="royal-quote">
                Two Hearts, One Destiny
                <br />
                Bound Forever By Love & Blessings
              </p>

              <span className="card-divider" />
            </header>

            {/* Invitation Message */}
            <div className="invitation-message">
              <p>
                Together with immense joy and gratitude, we cordially invite
                you to grace the wedding celebrations of
              </p>

              <h2 className="couple-heading">
                Saumya Pandey
                <span>&</span>
                Rohit Sharma
              </h2>

              <p>
                As they embark upon a beautiful journey of love, companionship
                and lifelong togetherness.
              </p>
            </div>

            {/* Bride Groom Cards */}
            <div className="couple-block">
              {/* Bride */}
              <article className="couple-card">
                <div className="card-icon">👰</div>

                <h2 className="couple-label">Bride</h2>

                <p className="couple-name">
                  Saumya Pandey
                </p>

                <div className="family-details">
                  <p>
                    <span>Father :</span>
                    Mr. Satya Prakash Pandey
                  </p>

                  <p>
                    <span>Mother :</span>
                    Mrs. Saroj Pandey
                  </p>

                  <p>
                    <span>Brother :</span>
                    Saurabh Pandey
                  </p>

                  <div className="address-block">
                    <p className="address-label">
                      Residence
                    </p>

                    <p>
                      Vill+Post - Dhamsar
                      <br />
                      District - Saran
                      <br />
                      Bihar
                    </p>
                  </div>
                </div>
              </article>

              {/* Groom */}
              <article className="couple-card">
                <div className="card-icon">🤵</div>

                <h2 className="couple-label">Groom</h2>

                <p className="couple-name">
                  Rohit Sharma
                </p>

                <div className="family-details">
                  <p>
                    <span>Father :</span>
                    Late Mr. Dinesh Sharma
                  </p>

                  <p>
                    <span>Mother :</span>
                    Mrs. Meena Sharma
                  </p>

                  <p>
                    <span>Brother :</span>
                    Rohan Sharma
                  </p>

                  <div className="address-block">
                    <p className="address-label">
                      Residence
                    </p>

                    <p>
                      Vill+Post - Kaituka
                      <br />
                      District - Saran
                      <br />
                      Bihar
                    </p>
                  </div>
                </div>
              </article>
            </div>

            {/* Divider */}
            <div className="card-divider" />

            {/* Ceremony Section */}
            <section className="rituals-block">
              <h3 className="rituals-title">
                Wedding Celebrations
              </h3>

              <div className="rituals-list">
                {ceremonies.map(([date, title]) => (
                  <div
                    key={`${date}-${title}`}
                    className="ritual-row"
                  >
                    <span className="ritual-date">
                      {date}
                    </span>

                    <span className="ritual-name">
                      {title}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Blessing */}
            <div className="blessing-section">
              <p className="blessing-text">
                “May this sacred union be blessed with endless love,
                prosperity, happiness and divine grace.”
              </p>
            </div>

            {/* Footer */}
            <footer className="card-footer">
              <p>
                Your Presence Will Be A Cherished Blessing
              </p>

              <div className="footer-symbols">
                ✦ ❖ ✦
              </div>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvitationCard;
