"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────
interface PollenEntry {
  id: string;
  name: string;
  family: string;
  type: string;
  apertures: string;
  size: string;
  view: string;
}

interface PollenIllustrationProps {
  type: string;
  size?: number;
}

// ─── Sample pollen data ───────────────────────────────────────────────────────
const pollenList = [
  { id: "acanthus-mollis", name: "Acanthus mollis", family: "Acanthaceae", type: "Tricolpate", apertures: "3-colpate", size: "Medium", view: "EV1" },
  { id: "ajuga-reptans", name: "Ajuga reptans", family: "Lamiaceae", type: "Hexacolpate", apertures: "6-colpate", size: "Small", view: "EV1" },
  { id: "helianthus-annuus", name: "Helianthus annuus", family: "Asteraceae", type: "Tricolporate", apertures: "3-colporate", size: "Large", view: "PV" },
  { id: "olea-europaea", name: "Olea europaea", family: "Oleaceae", type: "Tricolporate", apertures: "3-colporate", size: "Small", view: "EV2" },
  { id: "trifolium-repens", name: "Trifolium repens", family: "Fabaceae", type: "Tricolporate", apertures: "3-colporate", size: "Medium", view: "EV1" },
  { id: "castanea-sativa", name: "Castanea sativa", family: "Fagaceae", type: "Tricolporate", apertures: "3-porate", size: "Small", view: "EV1" },
];

const pollenTypes = ["All types", "Tricolpate", "Tricolporate", "Monosulcate", "Hexacolpate", "Stephanoporate"];

const glossaryTerms = [
  { term: "Exine", def: "The outer wall of a pollen grain, resistant and highly sculptured." },
  { term: "Colpus", def: "An elongated aperture (furrow) in the pollen wall." },
  { term: "Aperture", def: "Any thinning or opening in the pollen wall through which the pollen tube emerges." },
  { term: "Intine", def: "The inner layer of the pollen wall, composed mainly of cellulose." },
  { term: "Tricolpate", def: "Pollen with three colpi (furrows), common in eudicots." },
  { term: "Palynology", def: "The scientific study of pollen grains and other spores." },
];

// ─── Pollen SVG illustration ──────────────────────────────────────────────────
function PollenIllustration({ type, size = 80 }: PollenIllustrationProps) {
  const colors: Record<string, string> = {
    Tricolporate: "#c8830a",
    Tricolpate: "#b07030",
    Monosulcate: "#8a9e6e",
    Hexacolpate: "#6a8e9e",
    Stephanoporate: "#9e7a6e",
  };
  const c = colors[type] || "#c8830a";
  return (
    <svg viewBox="0 0 80 80" width={size} height={size}>
      <circle cx="40" cy="40" r="26" fill="none" stroke={c} strokeWidth="1" strokeDasharray="4 3" opacity="0.5" />
      <circle cx="40" cy="40" r="18" fill={c} fillOpacity="0.15" />
      <circle cx="40" cy="40" r="10" fill={c} fillOpacity="0.4" />
      <circle cx="40" cy="17" r="3" fill={c} opacity="0.75" />
      <circle cx="57" cy="28" r="3" fill={c} opacity="0.75" />
      <circle cx="57" cy="52" r="3" fill={c} opacity="0.75" />
      <circle cx="40" cy="63" r="3" fill={c} opacity="0.75" />
      <circle cx="23" cy="52" r="3" fill={c} opacity="0.75" />
      <circle cx="23" cy="28" r="3" fill={c} opacity="0.75" />
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function PollenAtlasDetail() {
  const [selectedType, setSelectedType] = useState("All types");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPollen, setSelectedPollen] = useState<PollenEntry>(pollenList[0]);

  const filtered = pollenList.filter(p => {
    const matchType = selectedType === "All types" || p.type === selectedType;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.family.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#faf7f2",
      minHeight: "100vh",
      color: "#2c2416",
    }}>

      {/* NAV */}
      <nav style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "0 40px", height: 56, background: "#fff",
        borderBottom: "1px solid #e8e0d0", position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 24, height: 24, borderRadius: "50%", border: "1.5px solid #c8830a", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#c8830a" }} />
          </div>
          <Link href="/pollenatlas" style={{ fontSize: 16, fontWeight: 700, color: "#2c2416", textDecoration: "none" }}>PollenAtlas</Link>
          <span style={{ color: "#c8b090", margin: "0 6px", fontSize: 14 }}>/</span>
          <span style={{ fontFamily: "monospace", fontSize: 11, color: "#b89060", letterSpacing: "0.06em" }}>Atlas</span>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {[
            { label: "Who We Are", href: "/pollenatlas/about" },
            { label: "Atlas", href: "/pollenatlas/profiles" },
            { label: "Pollen & Honey", href: "/pollenatlas/honey" },
            { label: "Credits", href: "/pollenatlas/credits" },
            { label: "Log In", href: "/pollenatlas/login" },
          ].map(({ label, href }) => (
            <Link key={label} href={href} style={{ fontFamily: "sans-serif", fontSize: 12, color: "#6a5a3a", textDecoration: "none" }}>
              {label}
            </Link>
          ))}
          <a href="http://pollenatlas.net" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "sans-serif", fontSize: 11, color: "#fff", background: "#c8830a", padding: "6px 14px", borderRadius: 3, textDecoration: "none" }}>
            Visit Site ↗
          </a>
          <div style={{ width: 32, height: 32, background: "transparent", border: "1px solid #e0d4be", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Flag_of_the_United_Arab_Emirates.svg/32px-Flag_of_the_United_Arab_Emirates.svg.png" alt="UAE" style={{ width: 20, height: 14, objectFit: "cover" }} />
          </div>
        </div>
      </nav>

      {/* HERO BANNER */}
      <div style={{
        background: "linear-gradient(90deg, #2c2416 0%, #3d3020 60%, #4a3a28 100%)",
        padding: "40px 40px 36px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative pollen row */}
        <div style={{ position: "absolute", right: 40, top: "50%", transform: "translateY(-50%)", display: "flex", gap: 24, opacity: 0.25 }}>
          {["Tricolporate", "Monosulcate", "Tricolpate", "Stephanoporate", "Hexacolpate"].map(t => (
            <PollenIllustration key={t} type={t} size={56} />
          ))}
        </div>
        <div style={{ maxWidth: 900, position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "monospace", fontSize: 10, color: "rgba(200,131,10,0.75)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>
            Online Pollen Atlas · UAE
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 700, color: "#faf7f2", lineHeight: 1.05, marginBottom: 10 }}>PollenAtlas</h1>
          <p style={{ fontFamily: "sans-serif", fontSize: 14, color: "rgba(250,247,242,0.6)", maxWidth: 520 }}>
            HD optical microscopy photographs of UAE pollen species — for researchers, beekeepers and palynologists.
          </p>
        </div>
      </div>

      {/* POLLEN GALLERY STRIP */}
      <div style={{ background: "#c8830a", padding: "6px 40px", overflow: "hidden" }}>
        <style>{`@keyframes strip-tick{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}.strip-t{display:flex;white-space:nowrap;animation:strip-tick 24s linear infinite;width:max-content;}`}</style>
        <div className="strip-t">
          {[...pollenList, ...pollenList].map((p, i) => (
            <span key={i} style={{ fontFamily: "monospace", fontSize: 10, color: "rgba(255,255,255,0.85)", letterSpacing: "0.1em", padding: "0 24px" }}>
              {p.name} · {p.type}
            </span>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT: 3-column layout like image 2 */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 40px", display: "grid", gridTemplateColumns: "240px 1fr 280px", gap: 32, alignItems: "start" }}>

        {/* LEFT: Pollen Gallery list */}
        <div>
          <div style={{ background: "#c8830a", padding: "10px 14px", borderRadius: "3px 3px 0 0" }}>
            <span style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 700, color: "#fff" }}>Pollen Gallery</span>
          </div>
          <div style={{ border: "1px solid #e8e0d0", borderTop: "none", background: "#fff", borderRadius: "0 0 3px 3px", overflow: "hidden" }}>
            {/* Search */}
            <div style={{ padding: "10px 12px", borderBottom: "1px solid #e8e0d0" }}>
              <input
                placeholder="Search species or family..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  width: "100%", fontFamily: "sans-serif", fontSize: 12, padding: "6px 10px",
                  border: "1px solid #e0d4be", borderRadius: 3, background: "#faf7f2",
                  color: "#2c2416", boxSizing: "border-box", outline: "none",
                }}
              />
            </div>
            {/* Type filters */}
            <div style={{ padding: "8px 12px", borderBottom: "1px solid #e8e0d0", display: "flex", flexWrap: "wrap", gap: 4 }}>
              {pollenTypes.slice(0, 5).map(t => (
                <button key={t} onClick={() => setSelectedType(t)} style={{
                  fontFamily: "monospace", fontSize: 9, padding: "3px 8px", borderRadius: 2, cursor: "pointer",
                  letterSpacing: "0.06em",
                  background: selectedType === t ? "#c8830a" : "transparent",
                  color: selectedType === t ? "#fff" : "#b89060",
                  border: `1px solid ${selectedType === t ? "#c8830a" : "#e0d4be"}`,
                }}>
                  {t}
                </button>
              ))}
            </div>
            {/* Species list */}
            {filtered.map(p => (
              <div key={p.id} onClick={() => setSelectedPollen(p)} style={{
                padding: "10px 14px", borderBottom: "1px solid #f0e8d8", cursor: "pointer",
                background: selectedPollen?.id === p.id ? "#fdf5e8" : "transparent",
                borderLeft: selectedPollen?.id === p.id ? "3px solid #c8830a" : "3px solid transparent",
              }}>
                <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#2c2416", fontWeight: selectedPollen?.id === p.id ? 600 : 400 }}>{p.name}</div>
                <div style={{ fontFamily: "monospace", fontSize: 9, color: "#b89060", marginTop: 2, letterSpacing: "0.07em" }}>{p.family}</div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ padding: "20px 14px", fontFamily: "sans-serif", fontSize: 12, color: "#b89060", textAlign: "center" }}>No results found</div>
            )}
          </div>
          <div style={{ marginTop: 8, padding: "8px 0" }}>
            <Link href="/pollenatlas/profiles" style={{
              display: "block", background: "#c8830a", color: "#fff", padding: "9px 14px",
              fontFamily: "sans-serif", fontSize: 12, fontWeight: 600, textDecoration: "none",
              borderRadius: 3, textAlign: "center",
            }}>View Full Atlas →</Link>
          </div>
        </div>

        {/* MIDDLE: How it works / Selected pollen detail */}
        <div>
          <div style={{ background: "#c8830a", padding: "10px 14px", borderRadius: "3px 3px 0 0" }}>
            <span style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 700, color: "#fff" }}>How it works</span>
          </div>
          <div style={{ border: "1px solid #e8e0d0", borderTop: "none", background: "#fff", borderRadius: "0 0 3px 3px", padding: "20px 20px" }}>
            {selectedPollen ? (
              <div>
                <div style={{ display: "flex", gap: 20, marginBottom: 20, paddingBottom: 20, borderBottom: "1px solid #f0e8d8", alignItems: "center" }}>
                  <PollenIllustration type={selectedPollen.type} size={90} />
                  <div>
                    <h2 style={{ fontSize: 22, fontWeight: 700, color: "#2c2416", marginBottom: 4, lineHeight: 1.1, fontStyle: "italic" }}>{selectedPollen.name}</h2>
                    <div style={{ fontFamily: "monospace", fontSize: 10, color: "#b89060", letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: 10 }}>{selectedPollen.family}</div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {[selectedPollen.type, selectedPollen.apertures, selectedPollen.size].map(tag => (
                        <span key={tag} style={{
                          fontFamily: "monospace", fontSize: 9, padding: "3px 9px",
                          background: "#fdf5e8", border: "1px solid #e8d0a0",
                          borderRadius: 2, color: "#b07030", letterSpacing: "0.07em",
                        }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3 view placeholders */}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontFamily: "sans-serif", fontSize: 12, fontWeight: 600, color: "#2c2416", marginBottom: 10 }}>Microscopy Views (HD)</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                    {["EV1", "EV2", "PV"].map(view => (
                      <div key={view} style={{
                        background: "#faf7f2", border: "1px solid #e0d4be", borderRadius: 3,
                        aspectRatio: "1", display: "flex", flexDirection: "column",
                        alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer",
                      }}>
                        <PollenIllustration type={selectedPollen.type} size={48} />
                        <span style={{ fontFamily: "monospace", fontSize: 9, color: "#b89060", letterSpacing: "0.1em" }}>{view}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ fontFamily: "sans-serif", fontSize: 13, lineHeight: 1.75, color: "#6a5a3a" }}>
                  <p>Through the <strong>Atlas</strong> menu you can access the search page and the full list of pollen species present in the atlas. Use the search engine by directly inserting the species or family name.</p>
                  <p>Each sheet shows a slideshow with microscopy views and morphological characteristics. Registered users can also access downloadable PDF files in A4 format and high-resolution images.</p>
                  <p>Words in amber with the "i" icon show additional descriptions. The PollenAtlas is an evolving site — new UAE species and honey sections are added regularly.</p>
                </div>
              </div>
            ) : (
              <p style={{ fontFamily: "sans-serif", fontSize: 13, color: "#6a5a3a" }}>Select a species from the gallery to view its profile.</p>
            )}
          </div>

          {/* Example pollen profile box */}
          <div style={{ marginTop: 16 }}>
            <div style={{ background: "#c8830a", padding: "10px 14px", borderRadius: "3px 3px 0 0" }}>
              <span style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 700, color: "#fff" }}>An example of pollen profile</span>
            </div>
            <div style={{ border: "1px solid #e8e0d0", borderTop: "none", background: "#fff", padding: "14px 16px", borderRadius: "0 0 3px 3px" }}>
              <Link href="/pollenatlas/profiles/ajuga-reptans" style={{ fontFamily: "sans-serif", fontSize: 13, color: "#c8830a", textDecoration: "none", fontStyle: "italic" }}>
                See Ajuga reptans →
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT: What you can see + Join Us */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <div style={{ background: "#c8830a", padding: "10px 14px", borderRadius: "3px 3px 0 0" }}>
              <span style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 700, color: "#fff" }}>What you can see</span>
            </div>
            <div style={{ border: "1px solid #e8e0d0", borderTop: "none", background: "#fff", padding: "16px 16px", borderRadius: "0 0 3px 3px" }}>
              <p style={{ fontFamily: "sans-serif", fontSize: 13, lineHeight: 1.75, color: "#6a5a3a", margin: 0 }}>
                The pollens on this website have been prepared by collecting flowers of UAE plants just before anthesis. These flowers have been classified by dichotomous key.
              </p>
              <p style={{ fontFamily: "sans-serif", fontSize: 13, lineHeight: 1.75, color: "#6a5a3a", margin: "10px 0 0" }}>
                The pollens have been photographed in their natural state, without any treatment. High-resolution photographs were taken using an optical microscope with immersion oil (100× objective).
              </p>
            </div>
          </div>

          {/* UAE Honey section */}
          <div>
            <div style={{ background: "#c8830a", padding: "10px 14px", borderRadius: "3px 3px 0 0" }}>
              <span style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 700, color: "#fff" }}>UAE Honey Spectra</span>
            </div>
            <div style={{ border: "1px solid #e8e0d0", borderTop: "none", background: "#fff", padding: "16px 16px", borderRadius: "0 0 3px 3px" }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                {["Sidr", "Ghaf", "Mangrove"].map(h => (
                  <span key={h} style={{
                    fontFamily: "monospace", fontSize: 9, padding: "4px 10px",
                    background: "#fdf5e8", border: "1px solid #e8d0a0",
                    borderRadius: 2, color: "#b07030", letterSpacing: "0.07em",
                  }}>{h}</span>
                ))}
              </div>
              <p style={{ fontFamily: "sans-serif", fontSize: 13, lineHeight: 1.7, color: "#6a5a3a", margin: 0 }}>
                Iconographic pollen spectra for the main UAE unifloral and multifloral honeys — Sidr, Ghaf, Mangrove and more.
              </p>
              <Link href="/pollenatlas/honey" style={{
                display: "inline-block", marginTop: 12, fontFamily: "sans-serif",
                fontSize: 12, color: "#c8830a", textDecoration: "none",
              }}>View Honey Spectra →</Link>
            </div>
          </div>

          {/* Quick-Video */}
          <div>
            <div style={{ background: "#c8830a", padding: "10px 14px", borderRadius: "3px 3px 0 0" }}>
              <span style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 700, color: "#fff" }}>Quick-Video</span>
            </div>
            <div style={{ border: "1px solid #e8e0d0", borderTop: "none", background: "#fff", padding: "16px 16px", borderRadius: "0 0 3px 3px" }}>
              <p style={{ fontFamily: "sans-serif", fontSize: 13, lineHeight: 1.7, color: "#6a5a3a", margin: 0 }}>
                Videos simulating the focus shift of an optical microscope across the different focal planes of the pollen grain.
              </p>
              <Link href="/pollenatlas/quick-video" style={{
                display: "inline-block", marginTop: 12, fontFamily: "sans-serif",
                fontSize: 12, color: "#c8830a", textDecoration: "none",
              }}>Watch Quick-Videos →</Link>
            </div>
          </div>

          {/* Join Us */}
          <div>
            <div style={{ background: "#c8830a", padding: "10px 14px", borderRadius: "3px 3px 0 0" }}>
              <span style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 700, color: "#fff" }}>Join Us</span>
            </div>
            <div style={{ border: "1px solid #e8e0d0", borderTop: "none", background: "#fff", padding: "16px 16px", borderRadius: "0 0 3px 3px", textAlign: "center" }}>
              <p style={{ fontFamily: "sans-serif", fontSize: 13, color: "#6a5a3a", marginBottom: 14 }}>Subscribers can access additional content, HD downloads and PDF sheets.</p>
              <a href="http://pollenatlas.net/register" target="_blank" rel="noopener noreferrer" style={{
                display: "inline-block", background: "#c8830a", color: "#fff",
                padding: "9px 24px", fontFamily: "sans-serif", fontSize: 12,
                fontWeight: 600, textDecoration: "none", borderRadius: 3,
              }}>Subscribe now</a>
            </div>
          </div>

          {/* Supported by */}
          <div style={{ border: "1px solid #e8e0d0", background: "#fff", padding: "14px 16px", borderRadius: 3 }}>
            <div style={{ fontFamily: "monospace", fontSize: 9, color: "#b89060", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10, textAlign: "center" }}>Supported by</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
              <div style={{ fontFamily: "sans-serif", fontSize: 11, color: "#6a5a3a", textAlign: "center" }}>FRC · UAE Ministry of Climate Change & Environment</div>
            </div>
          </div>
        </div>
      </div>

      {/* GLOSSARY SECTION */}
      <section style={{ background: "#fff", borderTop: "1px solid #e8e0d0", padding: "60px 40px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <div style={{ marginBottom: 32, textAlign: "center" }}>
            <div style={{ fontFamily: "monospace", fontSize: 10, color: "#c8830a", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>Reference</div>
            <h2 style={{ fontSize: 28, fontWeight: 700, color: "#2c2416" }}>Palynology Glossary</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {glossaryTerms.map(({ term, def }) => (
              <div key={term} style={{ border: "1px solid #e8e0d0", borderRadius: 3, padding: "16px 18px", background: "#faf7f2" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#2c2416", marginBottom: 6 }}>{term}</div>
                <p style={{ fontFamily: "sans-serif", fontSize: 12, lineHeight: 1.65, color: "#6a5a3a", margin: 0 }}>{def}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <Link href="/pollenatlas/glossary" style={{ fontFamily: "sans-serif", fontSize: 13, color: "#c8830a", textDecoration: "none" }}>
              View Full Glossary →
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <div style={{ padding: "20px 40px", background: "#1e1810", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 5, height: 5, background: "#c8830a", borderRadius: "50%" }} />
          <span style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(250,247,242,0.3)" }}>PollenAtlas · UAE · 2026</span>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <a href="http://pollenatlas.net" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(250,247,242,0.3)", textDecoration: "none" }}>pollenatlas.net ↗</a>
          <span style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(250,247,242,0.2)" }}>Development by DigiSin</span>
        </div>
      </div>
    </div>
  );
}