// components/AtlasPollen.tsx
import React, { useState, useMemo } from 'react';

// ==================== Types ====================
interface Species {
  id: number;
  name: string;
  family: string;
  pollenType: string;
  badges: string[];
  unifloral: boolean;
  iconType: 'chestnut' | 'clover' | 'olive' | 'sunflower';
  gradient: string;
}

interface FilterChip {
  label: string;
  value: string;
  isSpecial?: boolean;
}

// ==================== Data ====================
const speciesData: Species[] = [
  {
    id: 1,
    name: 'Castanea sativa',
    family: 'FAGACEAE',
    pollenType: 'Tricolporate',
    badges: ['Quick-video', 'HD'],
    unifloral: true,
    iconType: 'chestnut',
    gradient: 'linear-gradient(135deg, #fff8ee, #faeeda)',
  },
  {
    id: 2,
    name: 'Trifolium repens',
    family: 'FABACEAE',
    pollenType: 'Monosulcate',
    badges: ['HD', '3D'],
    unifloral: true,
    iconType: 'clover',
    gradient: 'linear-gradient(135deg, #e8f4ee, #d4ecdc)',
  },
  {
    id: 3,
    name: 'Olea europaea',
    family: 'OLEACEAE',
    pollenType: 'Tricolpate',
    badges: ['Quick-video', 'HD'],
    unifloral: false,
    iconType: 'olive',
    gradient: 'linear-gradient(135deg, #f0f0f8, #e4e4f4)',
  },
  {
    id: 4,
    name: 'Helianthus annuus',
    family: 'ASTERACEAE',
    pollenType: 'Stephanoporate',
    badges: ['HD'],
    unifloral: false,
    iconType: 'sunflower',
    gradient: 'linear-gradient(135deg, #fff0f0, #fde4e4)',
  },
  {
    id: 5,
    name: 'Rosa canina',
    family: 'ROSACEAE',
    pollenType: 'Tricolpate',
    badges: ['HD'],
    unifloral: false,
    iconType: 'chestnut',
    gradient: 'linear-gradient(135deg, #ffe8f0, #ffd6e4)',
  },
  {
    id: 6,
    name: 'Lavandula angustifolia',
    family: 'LAMIACEAE',
    pollenType: 'Hexacolpate',
    badges: ['Quick-video'],
    unifloral: true,
    iconType: 'olive',
    gradient: 'linear-gradient(135deg, #e8eef8, #d8e4f4)',
  },
  {
    id: 7,
    name: 'Brassica napus',
    family: 'BRASSICACEAE',
    pollenType: 'Tricolpate',
    badges: ['HD'],
    unifloral: false,
    iconType: 'sunflower',
    gradient: 'linear-gradient(135deg, #f8f4e8, #f0e8d8)',
  },
];

const filterChips: FilterChip[] = [
  { label: 'All', value: 'All', isSpecial: true },
  { label: 'Asteraceae', value: 'ASTERACEAE' },
  { label: 'Rosaceae', value: 'ROSACEAE' },
  { label: 'Fabaceae', value: 'FABACEAE' },
  { label: 'Lamiaceae', value: 'LAMIACEAE' },
  { label: 'Brassicaceae', value: 'BRASSICACEAE' },
  { label: 'Apiaceae', value: 'APIACEAE' },
  { label: 'Unifloral honeys', value: 'unifloral', isSpecial: true },
];

// ==================== Helper Components ====================
const SpeciesIcon: React.FC<{ type: Species['iconType'] }> = ({ type }) => {
  switch (type) {
    case 'chestnut':
      return (
        <svg viewBox="0 0 90 90" width="72" height="72">
          <circle cx="45" cy="45" r="30" fill="rgba(200,131,10,0.15)" />
          <circle cx="45" cy="45" r="20" fill="rgba(200,131,10,0.3)" />
          <circle cx="45" cy="45" r="10" fill="rgba(200,131,10,0.6)" />
          <circle cx="45" cy="15" r="3.5" fill="#c8830a" />
          <circle cx="45" cy="75" r="3.5" fill="#c8830a" />
          <circle cx="19" cy="30" r="3.5" fill="#c8830a" />
          <circle cx="71" cy="30" r="3.5" fill="#c8830a" />
          <circle cx="19" cy="60" r="3.5" fill="#c8830a" />
          <circle cx="71" cy="60" r="3.5" fill="#c8830a" />
        </svg>
      );
    case 'clover':
      return (
        <svg viewBox="0 0 90 90" width="72" height="72">
          <ellipse cx="45" cy="45" rx="32" ry="24" fill="rgba(50,130,80,0.15)" />
          <ellipse cx="45" cy="45" rx="22" ry="16" fill="rgba(50,130,80,0.3)" />
          <ellipse cx="45" cy="45" rx="10" ry="7" fill="rgba(50,130,80,0.6)" />
          <line x1="13" y1="45" x2="77" y2="45" stroke="rgba(50,130,80,0.4)" strokeWidth="1" strokeDasharray="3 2" />
        </svg>
      );
    case 'olive':
      return (
        <svg viewBox="0 0 90 90" width="72" height="72">
          <polygon points="45,12 72,57 18,57" fill="rgba(80,80,180,0.15)" stroke="rgba(80,80,180,0.4)" strokeWidth="1" />
          <circle cx="45" cy="42" r="16" fill="rgba(80,80,180,0.2)" />
          <circle cx="45" cy="42" r="8" fill="rgba(80,80,180,0.5)" />
          <circle cx="45" cy="26" r="3" fill="rgb(100,100,200)" />
          <circle cx="32" cy="52" r="3" fill="rgb(100,100,200)" />
          <circle cx="58" cy="52" r="3" fill="rgb(100,100,200)" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg viewBox="0 0 90 90" width="72" height="72">
          <circle cx="45" cy="45" r="28" fill="rgba(180,60,60,0.1)" />
          <circle cx="45" cy="45" r="19" fill="rgba(180,60,60,0.2)" />
          <circle cx="45" cy="45" r="10" fill="rgba(180,60,60,0.5)" />
          <circle cx="45" cy="17" r="2.5" fill="rgba(180,60,60,0.8)" />
          <circle cx="70" cy="32" r="2.5" fill="rgba(180,60,60,0.8)" />
          <circle cx="70" cy="58" r="2.5" fill="rgba(180,60,60,0.8)" />
          <circle cx="45" cy="73" r="2.5" fill="rgba(180,60,60,0.8)" />
          <circle cx="20" cy="58" r="2.5" fill="rgba(180,60,60,0.8)" />
          <circle cx="20" cy="32" r="2.5" fill="rgba(180,60,60,0.8)" />
        </svg>
      );
    default:
      return null;
  }
};

// ==================== Main Component ====================
const AtlasPollen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Filtered species logic
  const filteredSpecies = useMemo(() => {
    let filtered = speciesData;

    // Apply family / unifloral filter
    if (activeFilter !== 'All') {
      if (activeFilter === 'unifloral') {
        filtered = filtered.filter((s) => s.unifloral);
      } else {
        filtered = filtered.filter((s) => s.family === activeFilter);
      }
    }

    // Apply search query (species name or family)
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.family.toLowerCase().includes(query) ||
          s.pollenType.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [activeFilter, searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Already handled by useMemo, but we keep for form submission consistency
  };

  return (
    <div className="ap-root">
      <style jsx>{`
        /* All original styles go here, with minor adjustments for React */
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .ap-root {
          background: #f5f0e8;
          min-height: 100vh;
          color: #1a2e1a;
        }
        .ap-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 36px;
          background: #1a2e1a;
        }
        .ap-logo {
          font-size: 17px;
          font-weight: 500;
          color: #f5f0e8;
          letter-spacing: 0.04em;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ap-logo-dot {
          width: 8px;
          height: 8px;
          background: #c8830a;
          border-radius: 50%;
        }
        .ap-nav-links {
          display: flex;
          gap: 28px;
        }
        .ap-nav-links a {
          font-size: 13px;
          color: rgba(245, 240, 232, 0.65);
          text-decoration: none;
          letter-spacing: 0.06em;
          cursor: pointer;
        }
        .ap-nav-links a:hover {
          color: #f5f0e8;
        }
        .ap-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 560px;
          overflow: hidden;
        }
        .ap-hero-left {
          padding: 72px 48px 56px;
          background: #1a2e1a;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .ap-eyebrow {
          font-size: 11px;
          letter-spacing: 0.22em;
          color: #c8830a;
          text-transform: uppercase;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ap-eyebrow::before {
          content: '';
          display: block;
          width: 28px;
          height: 1px;
          background: #c8830a;
        }
        .ap-hero-h1 {
          font-size: 52px;
          font-weight: 500;
          line-height: 1.0;
          color: #f5f0e8;
          letter-spacing: -0.02em;
          margin-bottom: 22px;
          font-family: Georgia, 'Times New Roman', serif;
        }
        .ap-hero-h1 em {
          font-style: italic;
          color: #c8830a;
        }
        .ap-hero-sub {
          font-size: 15px;
          line-height: 1.75;
          color: rgba(245, 240, 232, 0.65);
          margin-bottom: 40px;
          max-width: 380px;
          font-weight: 400;
        }
        .ap-hero-btns {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .ap-btn-primary {
          padding: 14px 28px;
          background: #c8830a;
          color: #1a2e1a;
          font-size: 14px;
          font-weight: 500;
          border: none;
          border-radius: 2px;
          cursor: pointer;
          letter-spacing: 0.03em;
        }
        .ap-btn-primary:hover {
          background: #a86e08;
        }
        .ap-btn-outline {
          padding: 14px 28px;
          background: transparent;
          color: #f5f0e8;
          font-size: 14px;
          border: 1px solid rgba(245, 240, 232, 0.35);
          border-radius: 2px;
          cursor: pointer;
          letter-spacing: 0.03em;
        }
        .ap-btn-outline:hover {
          background: rgba(245, 240, 232, 0.08);
        }
        .ap-hero-right {
          background: #2a4a2a;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 2px;
        }
        .ap-pollen-cell {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 28px 16px;
          background: rgba(255, 255, 255, 0.04);
        }
        .ap-pollen-cell:nth-child(1) {
          background: rgba(200, 131, 10, 0.12);
        }
        .ap-pollen-cell:nth-child(3) {
          background: rgba(200, 131, 10, 0.06);
        }
        .ap-pollen-label {
          font-size: 11px;
          letter-spacing: 0.1em;
          color: rgba(245, 240, 232, 0.55);
          text-align: center;
          font-family: 'Courier New', monospace;
        }
        .ap-ticker {
          background: #c8830a;
          padding: 11px 0;
          overflow: hidden;
        }
        .ap-ticker-inner {
          display: flex;
          white-space: nowrap;
          animation: marquee 22s linear infinite;
          width: max-content;
        }
        .ap-ticker-item {
          font-size: 11px;
          font-family: 'Courier New', monospace;
          color: #1a2e1a;
          letter-spacing: 0.14em;
          padding: 0 28px;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .ap-search-section {
          padding: 56px 36px;
          background: #f5f0e8;
        }
        .ap-search-label {
          font-size: 11px;
          letter-spacing: 0.18em;
          color: #c8830a;
          text-transform: uppercase;
          margin-bottom: 18px;
        }
        .ap-search-bar {
          display: flex;
          gap: 0;
          max-width: 600px;
          margin-bottom: 20px;
        }
        .ap-search-input {
          flex: 1;
          padding: 14px 18px;
          background: #fff;
          border: 1px solid #d4c9b0;
          border-right: none;
          font-size: 15px;
          color: #1a2e1a;
          border-radius: 2px 0 0 2px;
          outline: none;
          font-family: inherit;
        }
        .ap-search-btn {
          padding: 14px 22px;
          background: #1a2e1a;
          color: #f5f0e8;
          border: none;
          font-size: 14px;
          cursor: pointer;
          border-radius: 0 2px 2px 0;
          letter-spacing: 0.05em;
        }
        .ap-search-btn:hover {
          background: #2a4a2a;
        }
        .ap-filters {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .ap-filter-chip {
          padding: 6px 14px;
          background: #fff;
          border: 1px solid #d4c9b0;
          border-radius: 40px;
          font-size: 12px;
          color: #5a6e5a;
          cursor: pointer;
          letter-spacing: 0.04em;
        }
        .ap-filter-chip.active {
          background: #1a2e1a;
          color: #f5f0e8;
          border-color: #1a2e1a;
        }
        .ap-filter-chip:hover:not(.active) {
          background: #f0ece0;
        }
        .ap-section {
          padding: 0 36px 64px;
          background: #f5f0e8;
        }
        .ap-section-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 28px;
        }
        .ap-section-title {
          font-size: 22px;
          font-weight: 500;
          color: #1a2e1a;
          font-family: Georgia, serif;
        }
        .ap-section-link {
          font-size: 12px;
          color: #c8830a;
          letter-spacing: 0.08em;
          cursor: pointer;
        }
        .ap-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .ap-pollen-card {
          background: #fff;
          border: 1px solid #e0d8c8;
          border-radius: 4px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.15s;
        }
        .ap-pollen-card:hover {
          transform: translateY(-2px);
        }
        .ap-card-img {
          height: 130px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ap-card-body {
          padding: 14px 16px;
        }
        .ap-card-title {
          font-size: 14px;
          font-weight: 500;
          color: #1a2e1a;
          margin-bottom: 4px;
          font-family: Georgia, serif;
          font-style: italic;
        }
        .ap-card-family {
          font-size: 11px;
          color: #8a7a5a;
          letter-spacing: 0.08em;
          font-family: 'Courier New', monospace;
          margin-bottom: 8px;
        }
        .ap-card-badges {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .ap-badge {
          padding: 2px 8px;
          border-radius: 2px;
          font-size: 10px;
          letter-spacing: 0.06em;
        }
        .ap-badge-video {
          background: #e8f0e4;
          color: #2a5a2a;
        }
        .ap-badge-hd {
          background: #faeeda;
          color: #6b3800;
        }
        .ap-badge-3d {
          background: #e8e4f0;
          color: #3a2a6a;
        }
        .ap-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          padding: 44px 36px;
          background: #1a2e1a;
        }
        .ap-stat {
          text-align: center;
        }
        .ap-stat-num {
          font-size: 38px;
          font-weight: 500;
          color: #f5f0e8;
          font-family: Georgia, serif;
          line-height: 1;
          margin-bottom: 8px;
        }
        .ap-stat-label {
          font-size: 10px;
          color: rgba(245, 240, 232, 0.5);
          letter-spacing: 0.16em;
          font-family: 'Courier New', monospace;
        }
        .ap-footer {
          padding: 28px 36px;
          background: #0f1f0f;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .ap-footer-text {
          font-size: 12px;
          color: rgba(245, 240, 232, 0.35);
          letter-spacing: 0.06em;
        }
        @media (max-width: 768px) {
          .ap-hero {
            grid-template-columns: 1fr;
          }
          .ap-hero-right {
            min-height: 300px;
          }
          .ap-hero-h1 {
            font-size: 36px;
          }
          .ap-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .ap-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          .ap-nav-links {
            display: none;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="ap-nav">
        <div className="ap-logo">
          <div className="ap-logo-dot"></div>
          Atlas Pollen
        </div>
        <div className="ap-nav-links">
          <a>Species</a>
          <a>Families</a>
          <a>Quick-Video</a>
          <a>About</a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="ap-hero">
        <div className="ap-hero-left">
          <div className="ap-eyebrow">HD Optical Microscopy</div>
          <h1 className="ap-hero-h1">
            Explore the world<br />of <em>pollen</em><br />in high detail
          </h1>
          <p className="ap-hero-sub">
            A scientific portal dedicated to HD optical microscopy photographs,
            enabling direct morphological comparison between pollen species and
            Quick-video visualization.
          </p>
          <div className="ap-hero-btns">
            <button className="ap-btn-primary">Browse Species →</button>
            <button className="ap-btn-outline">Quick-Video Library</button>
          </div>
        </div>
        <div className="ap-hero-right">
          <div className="ap-pollen-cell">
            <svg viewBox="0 0 80 80" width="70" height="70">
              <circle cx="40" cy="40" r="28" fill="none" stroke="#c8830a" strokeWidth="1.2" strokeDasharray="4 3" />
              <circle cx="40" cy="40" r="18" fill="rgba(200,131,10,0.18)" />
              <circle cx="40" cy="40" r="8" fill="rgba(200,131,10,0.45)" />
              <circle cx="40" cy="18" r="3" fill="#c8830a" opacity="0.7" />
              <circle cx="40" cy="62" r="3" fill="#c8830a" opacity="0.7" />
              <circle cx="18" cy="40" r="3" fill="#c8830a" opacity="0.7" />
              <circle cx="62" cy="40" r="3" fill="#c8830a" opacity="0.7" />
            </svg>
            <span className="ap-pollen-label">Tricolporate</span>
          </div>
          <div className="ap-pollen-cell">
            <svg viewBox="0 0 80 80" width="70" height="70">
              <ellipse cx="40" cy="40" rx="30" ry="22" fill="none" stroke="rgba(245,240,232,0.3)" strokeWidth="1" />
              <ellipse cx="40" cy="40" rx="22" ry="14" fill="rgba(122,158,110,0.2)" />
              <ellipse cx="40" cy="40" rx="10" ry="6" fill="rgba(122,158,110,0.5)" />
              <line x1="10" y1="40" x2="70" y2="40" stroke="rgba(245,240,232,0.2)" strokeWidth="0.5" />
            </svg>
            <span className="ap-pollen-label">Monosulcate</span>
          </div>
          <div className="ap-pollen-cell">
            <svg viewBox="0 0 80 80" width="70" height="70">
              <polygon points="40,10 65,55 15,55" fill="none" stroke="#c8830a" strokeWidth="1" opacity="0.6" />
              <circle cx="40" cy="40" r="16" fill="rgba(200,131,10,0.15)" />
              <circle cx="40" cy="40" r="8" fill="rgba(200,131,10,0.4)" />
              <circle cx="40" cy="24" r="2.5" fill="#c8830a" opacity="0.8" />
              <circle cx="28" cy="50" r="2.5" fill="#c8830a" opacity="0.8" />
              <circle cx="52" cy="50" r="2.5" fill="#c8830a" opacity="0.8" />
            </svg>
            <span className="ap-pollen-label">Tricolpate</span>
          </div>
          <div className="ap-pollen-cell">
            <svg viewBox="0 0 80 80" width="70" height="70">
              <circle cx="40" cy="40" r="26" fill="none" stroke="rgba(245,240,232,0.25)" strokeWidth="1" />
              <circle cx="40" cy="40" r="19" fill="rgba(90,140,160,0.15)" />
              <circle cx="40" cy="40" r="10" fill="rgba(90,140,160,0.4)" />
              <circle cx="40" cy="21" r="2" fill="rgba(245,240,232,0.5)" />
              <circle cx="55" cy="31" r="2" fill="rgba(245,240,232,0.5)" />
              <circle cx="55" cy="49" r="2" fill="rgba(245,240,232,0.5)" />
              <circle cx="40" cy="59" r="2" fill="rgba(245,240,232,0.5)" />
              <circle cx="25" cy="49" r="2" fill="rgba(245,240,232,0.5)" />
              <circle cx="25" cy="31" r="2" fill="rgba(245,240,232,0.5)" />
            </svg>
            <span className="ap-pollen-label">Stephanoporate</span>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="ap-ticker">
        <div className="ap-ticker-inner">
          {Array(2)
            .fill([
              'Apis mellifera · ',
              'Tricolpate · ',
              'Castanea sativa · ',
              'Monosulcate · ',
              'HD Microscopy · ',
              'Helianthus annuus · ',
              'Quick-Video · ',
              'Trifolium repens · ',
              'Morphology Atlas · ',
              'Olea europaea · ',
            ])
            .flat()
            .map((text, idx) => (
              <span key={idx} className="ap-ticker-item">
                {text}
              </span>
            ))}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="ap-search-section">
        <div className="ap-search-label">Species Search</div>
        <form onSubmit={handleSearch} className="ap-search-bar">
          <input
            type="text"
            className="ap-search-input"
            placeholder="Search by species, family, or pollen type…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="ap-search-btn">
            Search
          </button>
        </form>
        <div className="ap-filters">
          {filterChips.map((chip) => (
            <span
              key={chip.label}
              className={`ap-filter-chip ${activeFilter === chip.value ? 'active' : ''}`}
              onClick={() => setActiveFilter(chip.value)}
            >
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      {/* Featured Species Grid */}
      <div className="ap-section">
        <div className="ap-section-header">
          <div className="ap-section-title">Featured species</div>
          <span className="ap-section-link">View all 50+ species →</span>
        </div>
        <div className="ap-grid">
          {filteredSpecies.map((species) => (
            <div key={species.id} className="ap-pollen-card">
              <div className="ap-card-img" style={{ background: species.gradient }}>
                <SpeciesIcon type={species.iconType} />
              </div>
              <div className="ap-card-body">
                <div className="ap-card-title">{species.name}</div>
                <div className="ap-card-family">{species.family}</div>
                <div className="ap-card-badges">
                  {species.badges.map((badge) => (
                    <span
                      key={badge}
                      className={`ap-badge ${
                        badge === 'Quick-video'
                          ? 'ap-badge-video'
                          : badge === 'HD'
                          ? 'ap-badge-hd'
                          : 'ap-badge-3d'
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="ap-stats">
        <div className="ap-stat">
          <div className="ap-stat-num">50+</div>
          <div className="ap-stat-label">Pollen species</div>
        </div>
        <div className="ap-stat">
          <div className="ap-stat-num">2014</div>
          <div className="ap-stat-label">Founded</div>
        </div>
        <div className="ap-stat">
          <div className="ap-stat-num">HD</div>
          <div className="ap-stat-label">Optical microscopy</div>
        </div>
        <div className="ap-stat">
          <div className="ap-stat-num">11</div>
          <div className="ap-stat-label">European countries</div>
        </div>
      </div>

      {/* Footer */}
      <div className="ap-footer">
        <span className="ap-footer-text">Atlas Pollen · CREA Apidology · Since 2014</span>
        <span className="ap-footer-text">pollenatlas.net</span>
      </div>
    </div>
  );
};

export default AtlasPollen;