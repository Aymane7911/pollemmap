"use client";
export default function Footer() {
  return (
    <footer style={{ background: "var(--forest)", color: "var(--cream)", padding: "60px 0 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontFamily: "Playfair Display, serif", fontSize: 28, fontWeight: 700, marginBottom: 8 }}>CREA</div>
            <div style={{ fontFamily: "DM Mono, monospace", fontSize: 10, color: "var(--sage)", letterSpacing: "0.2em", marginBottom: 16 }}>APIDOLOGIA</div>
            <p style={{ fontSize: 13, lineHeight: 1.8, color: "rgba(245,240,232,0.65)", maxWidth: 260 }}>
              Centro di Ricerca Agricoltura e Ambiente. Ricerca scientifica per la tutela delle api e degli impollinatori.
            </p>
          </div>
          {[
            { title: "Sezioni", links: ["Chi siamo", "Progetti", "Corsi", "Eventi"] },
            { title: "Laboratori", links: ["Analisi", "Entomologia", "Albi", "Archivio"] },
            { title: "Contatti", links: ["Via della Navicella 2/4", "00184 Roma", "P.IVA 08183101008", "Privacy Policy"] },
          ].map(({ title, links }) => (
            <div key={title}>
              <div style={{ fontFamily: "DM Mono, monospace", fontSize: 10, color: "var(--amber-light)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 20 }}>{title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map((l) => (
                  <a key={l} href="#" style={{ fontSize: 13, color: "rgba(245,240,232,0.6)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cream)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,232,0.6)")}
                  >{l}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(122,158,110,0.3)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontFamily: "DM Mono, monospace", fontSize: 11, color: "rgba(245,240,232,0.4)" }}>© 2026 CREA Apidologia</span>
          <div style={{ display: "flex", gap: 8 }}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Flag_of_Europe.svg/30px-Flag_of_Europe.svg.png" alt="EU" style={{ height: 16, opacity: 0.7 }} />
            <span style={{ fontFamily: "DM Mono, monospace", fontSize: 10, color: "rgba(245,240,232,0.4)", alignSelf: "center" }}>Supported by the EU & Ministero</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
