import React from 'react';
import { families } from '../data';

const ICONS = {
  'Groom & Family': '🤵',
  'Bride & Family': '👰'
};

const getValue = (members, label) => {
  const match = members.find((member) => member.startsWith(`${label}:`));
  return match ? match.split(':')[1].trim() : '';
};

const filterMembers = (members, labels) =>
  members.filter((member) => labels.some((label) => member.startsWith(label)));

const FamilySection = () => (
  <section id="family" className="py-5 section-reveal family-section royal-section">
    <div className="container">
      <div className="text-center mb-5">
        <p className="royal-kicker mb-2 family-subtitle">Family Ties</p>
        <h2 className="fw-semibold family-heading">
          <span className="family-heading-icon">✨</span>
          Blessed by Generations
          <span className="family-heading-icon">✨</span>
        </h2>
        <p className="royal-muted mx-auto family-intro">
          Every name below represents the love, blessings, and tradition that brought Saumya &amp; Rohit together.
        </p>
      </div>
      <div className="row g-4">
        {families.map((family) => {
          const isGroom = family.side.includes('Groom');
          const directionLabel = isGroom ? 'His' : 'Her';
          const primaryLabel = isGroom ? 'The Groom' : 'The Bride';
          const primaryName = getValue(family.members, isGroom ? 'Groom' : 'Bride');
          const parents = filterMembers(family.members, ['Father', 'Mother']);
          const hierarchy = filterMembers(family.members, ['Brother', "Married Sisters & Brothers-in-Law", 'Sisters']);
          const littleOnes = filterMembers(family.members, ['Our Loving Nieces & Nephews']);
          const compliments = filterMembers(family.members, ['Uncles']);

          return (
            <div key={family.side} className="col-lg-6 col-md-6">
              <div className="family-card reveal-card royal-glass">
                <div className="family-card-inner">
                  <div className="family-card-header">
                    <div className="family-card-icon" aria-hidden>
                      {ICONS[family.side] ?? '💫'}
                    </div>
                    <div>
                      <h3 className="family-card-heading mb-1">{family.side}</h3>
                      <p className="royal-muted family-address">{family.address}</p>
                    </div>
                  </div>

                  <div className="family-block">
                    <p className="family-block-title">{primaryLabel}</p>
                    <p className="family-block-description">{primaryName}</p>
                  </div>

                  {parents.length > 0 && (
                    <div className="family-block">
                      <p className="family-block-title">{directionLabel} Loving Parents</p>
                      <ul className="family-block-list">
                        {parents.map((member) => (
                          <li key={member}>{member.replace(': ', ': ')}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {hierarchy.length > 0 && (
                    <div className="family-block">
                      <p className="family-block-title">Family Hierarchy</p>
                      <ul className="family-block-list">
                        {hierarchy.map((member) => (
                          <li key={member}>{member}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {littleOnes.length > 0 && (
                    <div className="family-block">
                      <p className="family-block-title">With Love From the Little Ones</p>
                      <ul className="family-block-list">
                        {littleOnes.map((member) => (
                          <li key={member}>{member}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {compliments.length > 0 && (
                    <div className="family-block">
                      <p className="family-block-title">With Best Compliments From (The Uncles)</p>
                      <ul className="family-block-list">
                        {compliments.map((member) => (
                          <li key={member}>{member}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default FamilySection;
