"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const sections = [
  {
    id: "profiles",
    title: "Pollen Profiles",
    tag: "100+ species · HD",
    desc: "HD optical microscopy photographs with 3 views per species (EV1, EV2, PV). Direct morphological comparison between pollen species.",
    href: "/pollenatlas/profiles",
  },
  {
    id: "quick-video",
    title: "Quick-Video",
    tag: "Simulation · Microscope",
    desc: "Videos simulating the focus shift of an optical microscope across different focal planes of the pollen grain.",
    href: "/pollenatlas/quick-video",
  },
  {
    id: "pollen-honey",
    title: "Pollen & Honey",
    tag: "Melissopalynology",
    desc: "Iconographic tables of pollen spectra for the main UAE unifloral and multifloral honeys.",
    href: "/pollenatlas/honey",
  },
  {
    id: "families",
    title: "Botanical Families",
    tag: "Classification",
    desc: "Browse by botanical family: Fabaceae, Asteraceae, Lamiaceae and more. Intra-family pollen comparison.",
    href: "/pollenatlas/families",
  },
  {
    id: "partner",
    title: "Partner With Us",
    tag: "Collaboration",
    desc: "Join PollenAtlas as an institutional partner. Collaborate on research, co-publish datasets, and expand the UAE pollen reference.",
    href: "/pollenatlas/partner",
  },
  {
    id: "3d",
    title: "3D Models",
    tag: "In development",
    desc: "Interactive three-dimensional models of pollen grains for spatial understanding of morphology.",
    icon: "🧊",
    href: "/pollenatlas/3d",
  },
];

const experts = [
  { name: "Dr. Sarah Al Hamdan", role: "Palynology · FRC UAE" },
  { name: "Prof. Marco Fontana", role: "Apiculture Research · Italy" },
  { name: "Dr. Aisha Al Mansouri", role: "Botany · UAE University" },
  { name: "Dr. James Okonkwo", role: "Melissopalynology · Kenya" },
  { name: "Prof. Laila Benali", role: "Plant Sciences · Morocco" },
  { name: "Dr. Yusuf Al Rashidi", role: "Entomology · FRC UAE" },
  { name: "Dr. Elena Sorokina", role: "Microscopy · Russia" },
  { name: "Prof. Ahmed Khalil", role: "Biodiversity · Egypt" },
];

// Logo data – adjust individual widths here
const logoItems = [
{ src: "/FRC_logo.png", alt: "FRC", width: 120, padding: "5px 5px", containerWidth: "150px" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/d/db/FAO_logo.svg", alt: "FAO", width: 100, padding: "5px 5px", containerWidth: "100px" },
  { src: "/Guinness.svg", alt: "Guinness World Records", width: 100, padding: "10px 10px", containerWidth: "100px" },
  { src: "/fea1.png", alt: "FEA", width: 120, padding: "5px 5px", containerWidth: "100px" },
];

export default function PollenAtlasHome() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [videoOpacity, setVideoOpacity] = useState(1);
  const expertRef = useRef<HTMLDivElement>(null);
const [expertVisible, setExpertVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const fadeStart = 0;
      const fadeEnd = window.innerHeight * 0.6;
      const opacity = Math.max(0, 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart));
      setVideoOpacity(opacity);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
const observer = new IntersectionObserver(
  ([entry]) => { setExpertVisible(entry.isIntersecting); }, // remove the `if` check
  { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
);
  if (expertRef.current) observer.observe(expertRef.current);
  return () => observer.disconnect();
}, []);

  return (
    <div
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: "#fff",
        minHeight: "100vh",
        color: "#2c1a0e",
      }}
    >
      <style>{`
        .expert-row::-webkit-scrollbar { height: 3px; }
        .expert-row::-webkit-scrollbar-track { background: transparent; }
        .expert-row::-webkit-scrollbar-thumb { background: #c8a478; border-radius: 2px; }
      `}</style>

      {/* ── NAV ── */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 48px",
          height: 64,
          background: "#ede0c8",
          borderBottom: "1px solid #c8a478",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              border: "1.5px solid #b5651d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#b5651d" }} />
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, color: "#2c1a0e", letterSpacing: "-0.01em" }}>
            UAEAtlas
          </span>
        </div>

        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {[
            { label: "Who We Are", href: "/pollenatlas/about" },
            { label: "Atlas", href: "/pollenatlas/profiles" },
            { label: "Partner With Us", href: "/pollenatlas/partner" },
            { label: "Log In", href: "/pollenatlas/login" },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              style={{
                fontFamily: "sans-serif",
                fontSize: 13,
                color: "#5a3e28",
                textDecoration: "none",
                letterSpacing: "0.02em",
              }}
            >
              {label}
            </Link>
          ))}
          <a
            href="http://pollenatlas.net"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "sans-serif",
              fontSize: 12,
              color: "#fff",
              background: "#b5651d",
              padding: "7px 18px",
              borderRadius: 3,
              textDecoration: "none",
              letterSpacing: "0.02em",
            }}
          >
            Visit Site ↗
          </a>
        </div>
      </nav>

      {/* ── HERO (title + logos) ── */}
      {/* ── HERO with background video ── */}
<section
  style={{
    background: "#fff",
    position: "relative",
    overflow: "hidden",
  }}
>
  {/* Background video */}
  <video
    autoPlay
    muted
    loop
    playsInline
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      zIndex: 0,
    }}
  >
    <source src="/pollen.mp4" type="video/mp4" />
  </video>

  {/* Optional dark overlay – adjust opacity or remove */}
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.3)",
      zIndex: 1,
    }}
  />

  {/* Content container – keep everything exactly as you had */}
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "250px 64px 100px",
      gap: 80,
      position: "relative",
      zIndex: 2,
    }}
  >
    {/* LEFT: Title + description + CTAs */}
    <div style={{ flex: "1 1 auto", minWidth: 0, transform: "translateY(-160px)" }}>
      <div
        style={{
          fontFamily: "monospace",
          fontSize: 11,
          color: "#fff",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: 20,
        }}
      >
        Online Pollen Atlas · UAE · Since 2026
      </div>

      <h1
        style={{
          fontSize: "clamp(52px, 7vw, 90px)",
          fontWeight: 700,
          lineHeight: 1.05,
          color: "#fff",
          letterSpacing: "-0.025em",
          marginBottom: 28,
        }}
      >
        UAE Atlas
      </h1>

      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 17,
          lineHeight: 1.75,
          color: "#fff",
          maxWidth: 520,
          marginBottom: 40,
          fontWeight: 400,
        }}
      >
        An online atlas dedicated to HD optical microscopy photographs of UAE pollen species —
        enabling direct morphological comparison for researchers, beekeepers and palynologists.
      </p>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link
          href="/pollenatlas"
          style={{
            background: "#b5651d",
            color: "#fff",
            padding: "13px 30px",
            fontSize: 14,
            fontWeight: 600,
            fontFamily: "sans-serif",
            textDecoration: "none",
            borderRadius: 3,
            letterSpacing: "0.03em",
          }}
        >
          Browse Pollen Atlas →
        </Link>
      </div>
    </div>

    {/* RIGHT: Horizontal logos row */}
    <div
  style={{
    flexShrink: 0,
    display: "grid",
    gridTemplateColumns: "1fr",
    justifyItems: "center",
    justifyContent: "center",   // center the row horizontally
    alignItems: "center", 
    gap: "32px 48px",
    maxWidth: "100%",
    transform: "translateY(-140px)"
  }}
>
  {logoItems.map((logo) => {
    // Use the containerWidth from the logo object, fallback to '180px'
    const containerWidth = logo.containerWidth || "180px";

    return (
      <div
        key={logo.alt}
        style={{
          background: "#fff",
          padding: logo.padding,
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: containerWidth,
          boxSizing: "border-box",    // ensures padding is inside the width
        }}
      >
        <img
          src={logo.src}
          alt={logo.alt}
          style={{
            width: logo.width,
            height: "auto",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>
    );
  })}
</div>
  </div>
</section>

      {/* ── EXPERT STRIP (now further down) ── */}
      <div
  ref={expertRef}
  style={{
    borderTop: "1px solid #e0d0b8",
    padding: "32px 64px 44px",
    marginTop: 10,
    background: "#fff",
    opacity: expertVisible ? 1 : 0,
    transform: expertVisible ? "translateY(0)" : "translateY(32px)",
    transition: "opacity 0.7s ease, transform 0.7s ease",
  }}
>
        <div style={{ marginBottom: 24, display: "flex", alignItems: "baseline", gap: 14 }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 10,
              color: "#b5651d",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Scientific Committee
          </div>
          <div style={{ width: 28, height: 1, background: "#c8a478" }} />
        </div>

        <div
          className="expert-row"
          style={{
            display: "flex",
            gap: 32,
            overflowX: "auto",
            paddingBottom: 8,
            scrollbarWidth: "thin",
            scrollbarColor: "#c8a478 transparent",
            cursor: "grab",
          }}
        >
          {experts.map((expert, i) => (
            <div
              key={i}
              style={{
                flexShrink: 0,
                width: 150,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 110,
                  height: 110,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #f5f5f5 0%, #ebebeb 100%)",
                  border: "2px dashed #c8a478",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                }}
              >
                <span style={{ fontSize: 30, opacity: 0.35 }}>👤</span>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: 8,
                    color: "#8b5e3c",
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                  }}
                >
                  Photo
                </span>
              </div>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#2c1a0e",
                    lineHeight: 1.3,
                    marginBottom: 5,
                  }}
                >
                  {expert.name}
                </div>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: 10,
                    color: "#8b5e3c",
                    letterSpacing: "0.05em",
                    lineHeight: 1.5,
                  }}
                >
                  {expert.role}
                </div>
              </div>
            </div>
          ))}

          <div
            style={{
              flexShrink: 0,
              width: 110,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              opacity: 0.35,
            }}
          >
            <div
              style={{
                width: 110,
                height: 110,
                borderRadius: "50%",
                border: "2px dashed #c8a478",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                color: "#8b5e3c",
              }}
            >
              +
            </div>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 8,
                color: "#8b5e3c",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                textAlign: "center",
              }}
            >
              More soon
            </span>
          </div>
        </div>
      </div>

      {/* ── ABOUT STRIP ── */}
      <section
        style={{ padding: "80px 64px", background: "#fff", borderTop: "1px solid #e0d0b8" }}
      >
        <div
          style={{
            maxWidth: 940,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 72,
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 10,
                color: "#b5651d",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              About
            </div>
            <h2
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: "#2c1a0e",
                lineHeight: 1.15,
                marginBottom: 20,
              }}
            >
              Scientific microscopy
              <br />
              for UAE apiculture
            </h2>
            <p
              style={{
                fontFamily: "sans-serif",
                fontSize: 14,
                lineHeight: 1.8,
                color: "#5a3e28",
                marginBottom: 14,
              }}
            >
              UAEAtlas was founded in 2026 as a project of FRC, a leading research center for
              apiculture in the UAE. HD images are produced by our in-house researchers using 100×
              optical microscopy.
            </p>
            <p
              style={{ fontFamily: "sans-serif", fontSize: 14, lineHeight: 1.8, color: "#5a3e28" }}
            >
              The portal enables direct comparison of UAE pollen species and pollen spectra of local
              unifloral honeys — an essential reference for beekeepers, researchers and palynologists
              across the region.
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              border: "1px solid #e0d0b8",
              borderRadius: 4,
              padding: "40px 40px 36px",
              position: "relative",
            }}
          >
            <div
              style={{
                fontSize: 60,
                lineHeight: 0.8,
                color: "#b5651d",
                opacity: 0.25,
                marginBottom: 20,
                fontStyle: "italic",
              }}
            >
              "
            </div>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.7,
                fontStyle: "italic",
                color: "#2c1a0e",
                marginBottom: 24,
              }}
            >
              The morphology of a pollen grain is the plant's fingerprint. Every aperture and exine
              sculpture tells its evolutionary story.
            </p>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 10,
                color: "#8b5e3c",
                letterSpacing: "0.1em",
              }}
            >
              — FRC Research Team, UAE
            </div>
          </div>
        </div>
      </section>

      {/* SECTIONS GRID */}
      <section style={{ padding: "80px 64px", background: "#faf7f2" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <div style={{ marginBottom: 48, textAlign: "center" }}>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 10,
                color: "#b5651d",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              What's Inside
            </div>
            <h2 style={{ fontSize: 36, fontWeight: 700, color: "#2c1a0e", lineHeight: 1.1 }}>
              Portal Contents
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
              gap: 18,
            }}
          >
            {sections.map((section) => (
              <Link key={section.id} href={section.href} style={{ textDecoration: "none" }}>
                <div
                  onMouseEnter={() => setHovered(section.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    background: "#fff",
                    border: `1px solid ${hovered === section.id ? "#b5651d" : "#e0d0b8"}`,
                    borderRadius: 4,
                    padding: "28px 28px 24px",
                    cursor: "pointer",
                    transition: "border-color 0.18s, transform 0.18s",
                    transform: hovered === section.id ? "translateY(-2px)" : "none",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 14,
                    }}
                  >
                    <span style={{ fontSize: 24 }}>{section.icon}</span>
                    <span
                      style={{
                        fontFamily: "monospace",
                        fontSize: 9,
                        color: "#8b5e3c",
                        letterSpacing: "0.09em",
                        textTransform: "uppercase",
                      }}
                    >
                      {section.tag}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      color: "#2c1a0e",
                      marginBottom: 10,
                      lineHeight: 1.2,
                    }}
                  >
                    {section.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "sans-serif",
                      fontSize: 13,
                      lineHeight: 1.7,
                      color: "#5a3e28",
                      margin: 0,
                    }}
                  >
                    {section.desc}
                  </p>
                  <div
                    style={{
                      marginTop: 10,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <div style={{ width: 14, height: 1, background: "#b5651d" }} />
                    <span
                      style={{
                        fontFamily: "monospace",
                        fontSize: 9,
                        color: "#b5651d",
                        letterSpacing: "0.12em",
                      }}
                    >
                      Explore
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "72px 48px", background: "#3d1f0a", textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 10,
              color: "rgba(200,164,120,0.7)",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Official Website
          </div>
          <h2
            style={{
              fontSize: "clamp(30px, 4vw, 52px)",
              fontWeight: 700,
              color: "#faf7f2",
              marginBottom: 18,
              lineHeight: 1.1,
            }}
          >
            Access the full catalogue
          </h2>
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: 15,
              lineHeight: 1.7,
              color: "rgba(250,247,242,0.6)",
              marginBottom: 36,
            }}
          >
            Quick-videos, HD iconographic tables and pollen spectra of UAE unifloral honeys — all
            available on pollenatlas.net
          </p>
          <a
            href="http://pollenatlas.net"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: "#b5651d",
              color: "#fff",
              padding: "14px 40px",
              fontSize: 14,
              fontFamily: "sans-serif",
              fontWeight: 600,
              textDecoration: "none",
              borderRadius: 3,
              letterSpacing: "0.03em",
            }}
          >
            Go to pollenatlas.net ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <div
        style={{
          padding: "22px 48px",
          background: "#2c1a0e",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 5, height: 5, background: "#b5651d", borderRadius: "50%" }} />
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 11,
              color: "rgba(250,247,242,0.3)",
              letterSpacing: "0.07em",
            }}
          >
            UAEAtlas · UAE · 2026
          </span>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <a
            href="http://pollenatlas.net"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "monospace",
              fontSize: 11,
              color: "rgba(250,247,242,0.3)",
              textDecoration: "none",
            }}
          >
            pollenatlas.net ↗
          </a>
        </div>
      </div>
    </div>
  );
}