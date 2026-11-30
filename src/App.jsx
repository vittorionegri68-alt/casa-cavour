import { useState, useEffect, useRef } from "react";
import { qanda } from "./qanda.jsx";
import { posts } from "./posts.jsx";
import poster3 from "./assets/poster3.webp";
import poster6 from "./assets/poster6.webp";
import room1 from "./assets/rooms/Cucina_1.webp";
import room2 from "./assets/rooms/Cucina_2.webp";
import room3 from "./assets/rooms/Room_1.webp";
import room4 from "./assets/rooms/Room_2.webp";
import room5 from "./assets/rooms/Room_3.webp";
import room6 from "./assets/rooms/Bagno_1.webp";
import room7 from "./assets/rooms/Giardino_1.webp";
import room8 from "./assets/rooms/Giardino_2.webp";
import room9 from "./assets/rooms/Panorama_1.webp";
import room10 from "./assets/rooms/Panorama_2.webp";
import room11 from "./assets/rooms/Panorama_3.webp";
import bertinoro from "./assets/rooms/Logo.jpg";

const IMG = {
  room1, room2, room3, room4, room5, room6,
  room7, room8, room9, room10, room11,
  bertinoro,
};

function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
    }}>{children}</div>
  );
}

const C = {
  bg:       "#faf8f4",
  bg2:      "#f3efe8",
  bg3:      "#ede8de",
  text:     "#1a1612",
  textMid:  "#5a5248",
  textSoft: "#9a9088",
  gold:     "#a0782a",
  border:   "rgba(160,120,42,0.15)",
  cardBg:   "#ffffff",
  shadow:   "0 4px 24px rgba(26,22,18,0.08)",
};

function DiagDivider({ topColor, botColor, flip = false }) {
  return (
    <div style={{ background: botColor, lineHeight: 0 }}>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 60 }}>
        <polygon points={flip ? "0,0 1440,60 1440,0" : "0,60 1440,0 1440,60"} fill={topColor} />
      </svg>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = ["Appartamento", "Posizione", "Esperienze", "Testimonianze", "Blog", "QA", "Contatti"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      background: scrolled ? "rgba(250,248,244,0.96)" : "rgba(250,248,244,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${scrolled ? "rgba(160,120,42,0.18)" : "rgba(160,120,42,0.08)"}`,
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
          <img src={IMG.bertinoro} alt="Bertinoro" style={{ height: 36, width: 36, objectFit: "contain", filter: "brightness(0) saturate(100%) invert(45%) sepia(60%) saturate(600%) hue-rotate(10deg) brightness(85%)" }} />
          <div style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "1.2rem", color: C.gold, letterSpacing: "0.08em", fontWeight: 700, lineHeight: 1.1 }}>
            CASA<br /><span style={{ fontSize: "0.82rem", letterSpacing: "0.18em" }}>CAVOUR</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="desk-nav">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ color: C.textMid, textDecoration: "none", fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = C.gold} onMouseLeave={e => e.target.style.color = C.textMid}>
              {l}
            </a>
          ))}
          <a href="https://airbnb.com/h/casacavour-bertinoro" target="_blank" rel="noopener noreferrer"
            style={{ background: C.gold, color: "#fff", padding: "0.5rem 1.3rem", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", transition: "background 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#8a6520"}
            onMouseLeave={e => e.currentTarget.style.background = C.gold}>
            PRENOTA ORA
          </a>
          <div style={{ display: "flex", gap: "0.25rem", borderLeft: `1px solid ${C.border}`, paddingLeft: "1rem" }}>
            <a href="https://www.casa-cavour.com/" style={{ color: C.gold, textDecoration: "none", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", transition: "color 0.2s", padding: "0.2rem 0.3rem" }}>IT</a>
            <span style={{ color: C.border, fontSize: "0.7rem", alignSelf: "center" }}>|</span>
            <a href="https://en.casa-cavour.com/" style={{ color: C.textSoft, textDecoration: "none", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", transition: "color 0.2s", padding: "0.2rem 0.3rem" }}
              onMouseEnter={e => e.currentTarget.style.color = C.gold} onMouseLeave={e => e.currentTarget.style.color = C.textSoft}>EN</a>
            <span style={{ color: C.border, fontSize: "0.7rem", alignSelf: "center" }}>|</span>
            <a href="https://nl.casa-cavour.com/" style={{ color: C.textSoft, textDecoration: "none", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", transition: "color 0.2s", padding: "0.2rem 0.3rem" }}
              onMouseEnter={e => e.currentTarget.style.color = C.gold} onMouseLeave={e => e.currentTarget.style.color = C.textSoft}>NL</a>
          </div>
        </div>
        <button onClick={() => setOpen(!open)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "0.5rem", flexDirection: "column", gap: 5 }} className="burger">
          <div style={{ width: 24, height: 2, background: C.gold }} />
          <div style={{ width: 24, height: 2, background: C.gold }} />
          <div style={{ width: 24, height: 2, background: C.gold }} />
        </button>
      </div>
      {open && (
        <div style={{ background: C.bg, padding: "1rem 1.5rem 1.5rem", borderTop: `1px solid ${C.border}` }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              style={{ display: "block", color: C.textMid, textDecoration: "none", padding: "0.65rem 0", fontSize: "0.9rem", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", borderBottom: `1px solid ${C.border}` }}>
              {l}
            </a>
          ))}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "1rem" }}>
            <a href="https://airbnb.com/h/casacavour-bertinoro" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-block", background: C.gold, color: "#fff", padding: "0.7rem 1.75rem", fontWeight: 800, fontSize: "0.82rem", letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none" }}>
              PRENOTA ORA
            </a>
            <div style={{ display: "flex", gap: "0.25rem", alignItems: "center" }}>
              <a href="https://www.casa-cavour.com/" style={{ color: C.gold, textDecoration: "none", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", padding: "0.3rem 0.4rem" }}>IT</a>
              <span style={{ color: C.border, fontSize: "0.75rem" }}>|</span>
              <a href="https://en.casa-cavour.com/" style={{ color: C.textSoft, textDecoration: "none", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", padding: "0.3rem 0.4rem" }}>EN</a>
              <span style={{ color: C.border, fontSize: "0.75rem" }}>|</span>
              <a href="https://nl.casa-cavour.com/" style={{ color: C.textSoft, textDecoration: "none", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", padding: "0.3rem 0.4rem" }}>NL</a>
            </div>
          </div>
        </div>
      )}
      <style>{`@media(max-width:768px){.desk-nav{display:none!important}.burger{display:flex!important}}`}</style>
    </nav>
  );
}

function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 120); }, []);
  return (
    <section style={{ position: "relative", minHeight: "100vh", background: C.bg, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(140deg,#f5efe3 0%,#faf8f4 50%,#f0ece2 100%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-5%", right: "-3%", width: "45vw", height: "45vw", border: "1px solid rgba(160,120,42,0.1)", transform: "rotate(12deg)" }} />
        <div style={{ position: "absolute", top: "3%", right: "3%", width: "32vw", height: "32vw", border: "1px solid rgba(160,120,42,0.06)", transform: "rotate(12deg)" }} />
        <div style={{ position: "absolute", top: "44%", left: 0, width: "30%", height: 1, background: "linear-gradient(90deg,transparent,rgba(160,120,42,0.2),transparent)" }} />
      </div>
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "0 2rem", minHeight: "100vh", display: "flex", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "3rem", width: "100%", paddingTop: "5rem", paddingBottom: "3rem", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 320px", minWidth: 0 }}>
            <div style={{ opacity: loaded?1:0, transform: loaded?"translateY(0)":"translateY(18px)", transition: "all 0.7s ease 0.15s", display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "1.3rem" }}>
              <span style={{ display: "inline-block", width: 32, height: 1, background: C.gold }} />
              <span style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif" }}>Bertinoro · Colline Romagnole · Forlì-Cesena</span>
            </div>
            <h1 style={{ opacity: loaded?1:0, transform: loaded?"translateY(0)":"translateY(28px)", transition: "all 0.85s ease 0.3s", fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(2.6rem,5.5vw,5rem)", fontWeight: 700, color: C.text, lineHeight: 1.04, letterSpacing: "-0.02em", margin: "0 0 1.2rem" }}>
              Vivi la Romagna<br /><span style={{ color: C.gold, fontStyle: "italic" }}>come un Romagnolo.</span>
            </h1>
            <p style={{ opacity: loaded?1:0, transform: loaded?"translateY(0)":"translateY(24px)", transition: "all 0.85s ease 0.46s", fontSize: "clamp(0.93rem,1.8vw,1.08rem)", color: C.textMid, lineHeight: 1.82, margin: "0 0 2rem", fontFamily: "'DM Sans',sans-serif" }}>
              Casa Cavour e un appartamento vacanze con cucina completamente attrezzata nel centro storico di Bertinoro, borgo medievale sulle colline romagnole noto come il <em style={{ color: C.text }}>"Balcone della Romagna"</em> per il panorama sulla Pianura Padana e sulla costa adriatica. Situato in Via Cavour, a pochi passi dalla piazza principale e dalla celebre tradizione del vino della condivisione, e pensato per coppie e viaggiatori che vogliono scoprire la Romagna autentica: cantine, borghi medievali, Sangiovese, Piadina Romagnola. A 15 min da Cesena, 20 min da Forli, 40 min da Rimini, 35 min da San Marino, 60 min da Bologna. Disponibile per soggiorni brevi in italiano, inglese e olandese.
            </p>
            <div style={{ opacity: loaded?1:0, transform: loaded?"translateY(0)":"translateY(24px)", transition: "all 0.85s ease 0.6s", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="https://airbnb.com/h/casacavour-bertinoro" target="_blank" rel="noopener noreferrer"
                style={{ background: C.gold, color: "#fff", padding: "0.95rem 2rem", fontSize: "0.8rem", fontWeight: 800, letterSpacing: "0.13em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", boxShadow: "0 4px 20px rgba(160,120,42,0.25)", transition: "all 0.25s", whiteSpace: "nowrap" }}
                onMouseEnter={e => { e.currentTarget.style.background="#8a6520"; e.currentTarget.style.transform="translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background=C.gold; e.currentTarget.style.transform="translateY(0)"; }}>
                Prenota su Airbnb ↗
              </a>
              <a href="#appartamento" style={{ border: "1.5px solid rgba(160,120,42,0.35)", color: C.textMid, padding: "0.95rem 1.75rem", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", transition: "all 0.25s", whiteSpace: "nowrap" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=C.gold; e.currentTarget.style.color=C.text; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(160,120,42,0.35)"; e.currentTarget.style.color=C.textMid; }}>
                Scopri di più
              </a>
            </div>
            <div style={{ opacity: loaded?1:0, transition: "opacity 0.8s ease 0.78s", display: "flex", gap: "2rem", marginTop: "2.5rem", paddingTop: "1.75rem", borderTop: `1px solid ${C.border}`, flexWrap: "wrap" }}>
              {[["2","Camere da letto"],["4","Ospiti max"],["15 min","da Cesena"],["60 min","da Bologna"]].map(([v,l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "1.3rem", color: C.gold, fontWeight: 700 }}>{v}</div>
                  <div style={{ fontSize: "0.66rem", color: C.textSoft, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: "0 1 420px", maxWidth: 420, width: "100%", opacity: loaded?1:0, transform: loaded?"translateY(0) rotate(-1deg)":"translateY(30px) rotate(-1deg)", transition: "all 1.1s cubic-bezier(0.16,1,0.3,1) 0.5s" }}>
            <div style={{ boxShadow: "0 20px 60px rgba(26,22,18,0.15), 0 0 0 1px rgba(160,120,42,0.12)" }}>
              <img src={poster6} alt="Casa Cavour Bertinoro" style={{ width: "100%", display: "block" }} />
            </div>
          </div>
        </div>
      </div>
      <DiagDivider topColor={C.bg} botColor={C.bg2} />
    </section>
  );
}

function Apartment() {
  const [active, setActive] = useState(0);
  const rooms = [
    { src: IMG.room1 }, { src: IMG.room2 }, { src: IMG.room3 },
    { src: IMG.room4 }, { src: IMG.room5 }, { src: IMG.room6 },
    { src: IMG.room7 }, { src: IMG.room8 }, { src: IMG.room9 },
    { src: IMG.room10 }, { src: IMG.room11 },
  ];
  return (
    <section id="appartamento" style={{ background: C.bg2, padding: "7rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }} className="apt-grid">
          <Reveal>
            <div style={{ marginBottom: "0.75rem", overflow: "hidden", boxShadow: C.shadow }}>
              <img src={rooms[active].src} loading="lazy" decoding="async" alt="Casa Cavour apartment" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block", transition: "opacity 0.35s" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "0.35rem", marginBottom: "0.35rem" }}>
              {rooms.slice(0,6).map((r,i) => (
                <div key={i} onClick={() => setActive(i)} style={{ cursor: "pointer", overflow: "hidden", border: active===i ? `2px solid ${C.gold}` : "2px solid transparent", transition: "border 0.2s" }}>
                  <img src={r.src} loading="lazy" decoding="async" alt="" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block", filter: active===i?"none":"brightness(0.7) saturate(0.8)", transition: "filter 0.2s" }} />
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "0.35rem" }}>
              {rooms.slice(6).map((r,i) => (
                <div key={i+6} onClick={() => setActive(i+6)} style={{ cursor: "pointer", overflow: "hidden", border: active===i+6 ? `2px solid ${C.gold}` : "2px solid transparent", transition: "border 0.2s" }}>
                  <img src={r.src} loading="lazy" decoding="async" alt="" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block", filter: active===i+6?"none":"brightness(0.7) saturate(0.8)", transition: "filter 0.2s" }} />
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <div style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: "0.85rem", display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <span style={{ width: 26, height: 1, background: C.gold, display: "inline-block" }} /> L'Appartamento
              </div>
              <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(1.8rem,3.5vw,3rem)", color: C.text, fontWeight: 700, lineHeight: 1.1, marginBottom: "1.2rem", letterSpacing: "-0.02em" }}>
                Casa tua<br /><span style={{ color: C.gold, fontStyle: "italic" }}>dal primo giorno.</span>
              </h2>
              <p style={{ fontSize: "0.94rem", color: C.textMid, lineHeight: 1.85, fontFamily: "'DM Sans',sans-serif", marginBottom: "1.2rem" }}>
                <strong style={{ color: C.text }}>Casa Cavour</strong> è un appartamento vacanze con cucina completamente attrezzata nel centro storico di Bertinoro (FC) — borgo medievale sulle colline romagnole, nella provincia di Forlì-Cesena, soprannominato il <em>"Balcone della Romagna"</em>. Ideale per un weekend romantico, per l'enoturismo tra le cantine romagnole o per rigenerarsi lontano dalla routine. Fino a 4 persone.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6px", background: C.border, marginBottom: "2rem" }}>
                {[
                  ["🛋️","Arredamento curato","Design italiano selezionato"],
                  ["👨‍🍳","Cucina completa","Mercato locale a 2 min"],
                  ["💻","WiFi fibra","Per lo smart working"],
                  ["🚗","Parcheggio pubblico","nelle vicinanze"],
                  ["🌡️","A/C & riscaldamento","Comfort in ogni stagione"],
                  ["🛁","Bagno di qualità","Prodotti premium inclusi"],
                ].map(([ic,t,s]) => (
                  <div key={t} style={{ background: C.cardBg, padding: "1.1rem", transition: "background 0.25s" }}
                    onMouseEnter={e => e.currentTarget.style.background=C.bg2}
                    onMouseLeave={e => e.currentTarget.style.background=C.cardBg}>
                    <div style={{ fontSize: "1.25rem", marginBottom: "0.4rem" }}>{ic}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.8rem", color: C.text, fontWeight: 600, marginBottom: "0.2rem" }}>{t}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.72rem", color: C.textSoft }}>{s}</div>
                  </div>
                ))}
              </div>
              <a href="https://airbnb.com/h/casacavour-bertinoro" target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: C.gold, color: "#fff", padding: "0.9rem 1.8rem", fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", boxShadow: "0 4px 18px rgba(160,120,42,0.22)", transition: "all 0.25s" }}
                onMouseEnter={e => { e.currentTarget.style.background="#8a6520"; e.currentTarget.style.transform="translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background=C.gold; e.currentTarget.style.transform="translateY(0)"; }}>
                Verifica disponibilità su Airbnb ↗
              </a>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:768px){.apt-grid{grid-template-columns:1fr!important;gap:2.5rem!important}}`}</style>
      <DiagDivider topColor={C.bg2} botColor={C.bg} flip />
    </section>
  );
}

function Location() {
  return (
    <section id="posizione" style={{ background: C.bg, padding: "7rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ marginBottom: "3.5rem" }}>
            <div style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: "0.85rem", display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <span style={{ width: 26, height: 1, background: C.gold, display: "inline-block" }} /> Posizione Strategica
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(1.9rem,4vw,3.2rem)", color: C.text, fontWeight: 700, lineHeight: 1.1, maxWidth: 600, letterSpacing: "-0.02em" }}>
              Al centro di tutto<br /><span style={{ color: C.gold, fontStyle: "italic" }}>ciò che conta.</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }} className="loc-grid">
          <Reveal>
            <div>
              <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: C.textSoft, marginBottom: "1.1rem" }}>DISTANZE PRINCIPALI</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6px", background: C.border }}>
                {[
                  ["📍","Bertinoro Centro storico","A piedi","2 min"],
                  ["🏰","Rocca Albornoziana","A piedi","8 min"],
                  ["🍷","Cantine & Vigneti","In auto","10 min"],
                  ["🏙️","Cesena","In auto","15 min"],
                  ["🏖️","Cesenatico & Riviera","In auto","30 min"],
                  ["🏔️","Repubblica di San Marino","In auto","35 min"],
                  ["🌊","Rimini & spiagge","In auto","40 min"],
                  ["🌆","Ravenna","In auto","50 min"],
                  ["🎓","Bologna","In auto / treno","60 min"],
                  ["✈️","Aeroporto di Bologna","In auto","65 min"],
                ].map(([ic,dest,modo,time]) => (
                  <div key={dest} style={{ background: C.cardBg, padding: "0.85rem 1rem", display: "flex", alignItems: "center", gap: "0.75rem", transition: "background 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.background=C.bg2}
                    onMouseLeave={e => e.currentTarget.style.background=C.cardBg}>
                    <span style={{ fontSize: "1.05rem", flexShrink: 0 }}>{ic}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.84rem", color: C.text, fontWeight: 500 }}>{dest}</div>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.7rem", color: C.textSoft, marginTop: 2 }}>{modo}</div>
                    </div>
                    <div style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "0.95rem", color: C.gold, fontWeight: 600, whiteSpace: "nowrap" }}>{time}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal delay={100}>
              <h3 style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: C.textSoft, marginBottom: "1.1rem" }}>COSA FARE NEI DINTORNI</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6px", background: C.border }}>
                {[
                  { icon:"🍷", title:"Enoturismo tra le Cantine di Romagna", desc:"Albana DOCG e Sangiovese di Romagna — i vigneti sono a 10 minuti. Cantine storiche, degustazioni e Strada dei Vini. Il territorio ideale per un weekend enogastronomico." },
                  { icon:"🚴", title:"Ciclovia & Sentieri", desc:"Percorsi cicloturistici collinari tra borghi medievali, oliveti e panorami adriatici." },
                  { icon:"🌅", title:"Tramonto sul Balcone", desc:"La terrazza panoramica di Bertinoro offre uno dei tramonti più belli della Romagna, vista Adriatico." },
                  { icon:"🍝", title:"Cucina Romagnola Autentica", desc:"Piadina, tagliatelle al ragù, squacquerone fresco. Osterie a 5 min dove mangiano i locali — niente turismo, solo Romagna vera." },
                  { icon:"💑", title:"Weekend Romantico sulle Colline", desc:"Tramonto sul Balcone, cena in un'osteria storica, colazione con prodotti locali. Bertinoro è uno dei posti più romantici della Romagna." },
                  { icon:"🏖️", title:"Riviera Adriatica", desc:"Cesenatico, Rimini e le spiagge a soli 30–40 min in auto." },
                  { icon:"🏰", title:"San Marino & Borghi Medievali", desc:"La Serenissima Repubblica a 35 min. Borghi medievali intatti nei dintorni, ideali per escursioni di mezza giornata." },
                  { icon:"🌿", title:"Staccare dalla Routine vicino a Bologna", desc:"Bertinoro dista solo 60 minuti in auto da Bologna: colline, silenzio e paesaggi adriatici a portata di mano per chi vuole rigenerarsi senza allontanarsi troppo." },
                ].map(({icon,title,desc}) => (
                  <div key={title} style={{ display: "flex", gap: "1rem", marginBottom: "0.6px", alignItems: "flex-start", background: C.cardBg, padding: "0.85rem 1rem", transition: "background 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.background=C.bg2}
                    onMouseLeave={e => e.currentTarget.style.background=C.cardBg}>
                    <span style={{ fontSize: "1.25rem", flexShrink: 0, marginTop: 2 }}>{icon}</span>
                    <div>
                      <div style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "1rem", color: C.text, fontWeight: 600, marginBottom: "0.2rem" }}>{title}</div>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.82rem", color: C.textMid, lineHeight: 1.65 }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.loc-grid{grid-template-columns:1fr!important;gap:2rem!important}}`}</style>
      <DiagDivider topColor={C.bg} botColor={C.bg2} flip />
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="esperienze" style={{ background: C.bg2, padding: "7rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
            <div style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: "0.85rem" }}>Semplice dall'inizio alla fine</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(1.9rem,4vw,3.2rem)", color: C.text, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              Il tuo soggiorno romagnolo,<br /><span style={{ color: C.gold, fontStyle: "italic" }}>senza complicazioni.</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 0, position: "relative" }}>
          <div style={{ position: "absolute", top: "3.1rem", left: "10%", right: "10%", height: 1, background: `linear-gradient(90deg,transparent,${C.border},${C.border},transparent)`, pointerEvents: "none" }} />
          {[
            { n:"01", t:"Cerca & Prenota", b:"Trovaci su Airbnb. Leggi le recensioni di chi ha già vissuto la Romagna da qui." },
            { n:"02", t:"Confermiamo", b:"Ricevi accesso completo, consigli locali e suggerimenti personalizzati per il tuo soggiorno." },
            { n:"03", t:"Check-in autonomo", b:"Arriva quando vuoi. Le chiavi ti aspettano, nessuna coda, nessuna reception." },
            { n:"04", t:"Vivi da locale", b:"Mercato mattutino, aperitivo in collina, cantina storica. Questa è la tua Bertinoro." },
          ].map(({n,t,b}) => (
            <Reveal key={n} delay={parseInt(n)*60}>
              <div style={{ padding: "2rem 1.5rem", textAlign: "center" }}>
                <div style={{ width: 50, height: 50, border: `1px solid ${C.border}`, margin: "0 auto 1.3rem", display: "flex", alignItems: "center", justifyContent: "center", background: C.cardBg, position: "relative", zIndex: 1, boxShadow: C.shadow }}>
                  <span style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", color: C.gold, fontSize: "0.88rem", fontWeight: 700 }}>{n}</span>
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "1.12rem", color: C.text, marginBottom: "0.6rem", fontWeight: 600 }}>{t}</h3>
                <p style={{ fontSize: "0.85rem", color: C.textMid, lineHeight: 1.75, fontFamily: "'DM Sans',sans-serif", margin: 0 }}>{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <DiagDivider topColor={C.bg2} botColor={C.bg} flip />
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonianze" style={{ background: C.bg, padding: "7rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ marginBottom: "3.5rem" }}>
            <div style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: "0.85rem" }}>Esperienze Reali</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(1.9rem,4vw,3.2rem)", color: C.text, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              Cosa dicono<br /><span style={{ color: C.gold, fontStyle: "italic" }}>i nostri ospiti.</span>
            </h2>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.5px", background: C.border }}>
          {[
            { q:"Siamo venuti per un weekend e siamo rimasti una settimana. L'appartamento è stupendo e Bertinoro è una scoperta incredibile. Lo abbiamo raccontato a tutti.", n:"Sophie & Marc", o:"Parigi, Francia", s:5 },
            { q:"Come nomade digitale cercavo WiFi affidabile, spazio per lavorare e bellezza intorno a me. Casa Cavour ha soddisfatto tutto. Il mese più produttivo della mia vita.", n:"James R.", o:"Londra, UK", s:5 },
            { q:"Non è solo un alloggio — è un'esperienza. I consigli del host ci hanno portato in una cantina di famiglia che non era nemmeno su Google Maps.", n:"Claudia M.", o:"Monaco, Germania", s:5 },
            { q:"Weekend romantico perfetto. Bertinoro di sera è magica, e avere un appartamento tutto nostro, con la cucina, ha reso tutto ancora più speciale.", n:"Luca & Sara", o:"Milano, Italia", s:5 },
          ].map(({q,n,o,s}) => (
            <Reveal key={n} delay={80}>
              <div style={{ background: C.cardBg, padding: "2.25rem", height: "100%", boxSizing: "border-box", transition: "background 0.3s" }}
                onMouseEnter={e => e.currentTarget.style.background=C.bg2}
                onMouseLeave={e => e.currentTarget.style.background=C.cardBg}>
                <div style={{ color: C.gold, fontSize: "0.9rem", letterSpacing: "0.06em", marginBottom: "1rem" }}>{"★".repeat(s)}</div>
                <p style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "1.05rem", color: C.text, lineHeight: 1.75, fontStyle: "italic", marginBottom: "1.75rem" }}>"{q}"</p>
                <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: "1.1rem" }}>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", color: C.text, fontSize: "0.85rem", fontWeight: 600 }}>{n}</div>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", color: C.textSoft, fontSize: "0.75rem", marginTop: 3 }}>{o}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={160}>
          <div style={{ marginTop: "2.25rem", display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
            <div style={{ color: C.textSoft, fontSize: "0.73rem", fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.12em", textTransform: "uppercase" }}>Su Airbnb</div>
            {["⭐ 5.0 / 5","100% Consiglierebbe","Superhost"].map(b => (
              <div key={b} style={{ border: `1px solid ${C.border}`, padding: "0.3rem 0.85rem", fontSize: "0.72rem", color: C.gold, fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.08em", background: C.cardBg }}>{b}</div>
            ))}
          </div>
        </Reveal>
      </div>
      <DiagDivider topColor={C.bg} botColor={C.bg2} flip />
    </section>
  );
}

function About() {
  return (
    <section style={{ background: C.bg2, padding: "7rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="about-grid">
        <Reveal>
          <div style={{ boxShadow: "0 20px 60px rgba(26,22,18,0.12), 0 0 0 1px rgba(160,120,42,0.1)", overflow: "hidden" }}>
            <img src={poster3} loading="lazy" decoding="async" alt="Visita Casa Cavour Bertinoro" style={{ width: "100%", display: "block", transition: "transform 0.6s ease" }}
              onMouseEnter={e => e.currentTarget.style.transform="scale(1.02)"}
              onMouseLeave={e => e.currentTarget.style.transform="scale(1)"} />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <div style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: "0.85rem", display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <span style={{ width: 26, height: 1, background: C.gold, display: "inline-block" }} /> La Nostra Storia
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(1.7rem,3vw,2.7rem)", color: C.text, fontWeight: 700, lineHeight: 1.15, marginBottom: "1.2rem", letterSpacing: "-0.02em" }}>
              Una gemma nascosta,<br /><span style={{ color: C.gold, fontStyle: "italic" }}>custodita con cura.</span>
            </h2>
            <p style={{ fontSize: "0.94rem", color: C.textMid, lineHeight: 1.85, fontFamily: "'DM Sans',sans-serif", marginBottom: "1rem" }}>
              Casa Cavour si trova in Via Cavour, nel cuore del centro storico di Bertinoro — borgo medievale sulle colline romagnole nella provincia di Forlì-Cesena, soprannominato il <em>"Balcone della Romagna"</em> per la sua vista panoramica sull'Adriatico.
            </p>
            <p style={{ fontSize: "0.94rem", color: C.textMid, lineHeight: 1.85, fontFamily: "'DM Sans',sans-serif", marginBottom: "1.75rem" }}>
              L'appartamento è stato progettato per chi vuole vivere la Romagna autentica: affitto breve con cucina attrezzata, ideale per coppie in cerca di un weekend romantico, per gli amanti dell'enoturismo e per chi vuole usare Bertinoro come base per esplorare la Romagna, il mare e i borghi medievali dell'Emilia-Romagna.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                "15 min da Cesena · 30 min da Cesenatico",
                "35 min dalla Repubblica di San Marino",
                "40 min da Rimini e dalla Riviera Adriatica",
                "Accesso diretto alla Strada dei Vini e dei Sapori",
                "Accesso diretto alla Strada dei Vini: Sangiovese, Albana DOCG e cantine storiche a 10 min",
                "Base ideale per esplorare Forlì, Cesena, Ravenna, San Marino e la Riviera Adriatica",
                "A passi dai migliori ristoranti e osterie tipiche della Romagna",
              ].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                  <span style={{ color: C.gold, fontSize: "0.6rem", marginTop: "0.3rem", flexShrink: 0 }}>◆</span>
                  <span style={{ fontSize: "0.87rem", color: C.textMid, fontFamily: "'DM Sans',sans-serif", lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;gap:2.5rem!important}}`}</style>
      <DiagDivider topColor={C.bg2} botColor={C.bg} flip />
    </section>
  );
}

function slugify(id) {
  return String(id)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Interpreta la sintassi [[etichetta|id-articolo-target]] dentro il testo di
// un paragrafo del blog e la trasforma in link cliccabili verso la pagina
// statica dell'articolo target (stessa sintassi usata da
// generate-blog-pages.mjs per le pagine /post/). Si appoggia allo slugify già
// esistente per calcolare l'URL, così le due implementazioni restano
// sincronizzate senza dover mantenere una mappa separata. Il link si apre
// sempre in una nuova scheda: l'utente non perde il punto in cui si trovava
// nell'articolo che sta leggendo.
const INTERNAL_LINK_RE = /\[\[([^\]|]+)\|([^\]]+)\]\]/g;
function renderTestoConLink(testo) {
  const parts = [];
  let lastIndex = 0;
  let match;
  let key = 0;
  INTERNAL_LINK_RE.lastIndex = 0;
  while ((match = INTERNAL_LINK_RE.exec(testo)) !== null) {
    if (match.index > lastIndex) parts.push(testo.slice(lastIndex, match.index));
    const [, label, targetId] = match;
    const href = `https://www.casa-cavour.com/post/${slugify(targetId)}.html`;
    parts.push(
      <a key={key++} href={href} target="_blank" rel="noopener noreferrer"
        style={{ color: C.gold, textDecoration: "underline", textDecorationColor: "rgba(160,120,42,0.4)", textUnderlineOffset: "2px" }}>
        {label}
      </a>
    );
    lastIndex = INTERNAL_LINK_RE.lastIndex;
  }
  if (lastIndex < testo.length) parts.push(testo.slice(lastIndex));
  return parts;
}

function Blog() {
  const [aperto, setAperto] = useState(null);
  const [condiviso, setCondiviso] = useState(null);
  const sectionRef = useRef(null);
  // GA4: l'apertura di un articolo nella home vale come visita alla sua pagina /post/
  useEffect(() => {
    if (aperto === null || typeof window.gtag !== "function") return;
    const post = posts.find(p => p.id === aperto);
    if (!post) return;
    window.gtag("event", "page_view", {
      page_location: `https://www.casa-cavour.com/post/${slugify(post.id)}.html`,
      page_title: `${post.titolo} | Casa Cavour Bertinoro`,
    });
  }, [aperto]);
  const visibili = posts.filter(p => p.attivo).sort((a, b) => new Date(b.data) - new Date(a.data));

  async function condividi(post) {
    const url = `https://www.casa-cavour.com/post/${slugify(post.id)}.html`;
    if (navigator.share) {
      try {
        await navigator.share({ title: post.titolo, text: `${post.sommario}\n\n${url}` });
        return;
      } catch {
        // utente ha annullato la condivisione nativa, nessuna azione necessaria
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCondiviso(post.id);
      setTimeout(() => setCondiviso(null), 2000);
    } catch {
      window.prompt("Copia il link dell'articolo:", url);
    }
  }

  function chiudi() {
    setAperto(null);
    setTimeout(() => {
      if (sectionRef.current) {
        sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  }

  return (
    <section ref={sectionRef} id="blog" style={{ background: C.bg2, padding: "7rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ marginBottom: "3.5rem" }}>
            <div style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: "0.85rem", display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <span style={{ width: 26, height: 1, background: C.gold, display: "inline-block" }} /> Storie & Consigli
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(1.9rem,4vw,3.2rem)", color: C.text, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              Scopri la Romagna<br /><span style={{ color: C.gold, fontStyle: "italic" }}>con i nostri occhi.</span>
            </h2>
          </div>
        </Reveal>
        {aperto === null && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem", alignItems: "stretch" }} className="blog-grid">
            {visibili.map((post, i) => (
              <Reveal key={post.id} delay={i * 80}>
                <div onClick={() => setAperto(post.id)}
                  style={{ background: C.cardBg, padding: "2rem", cursor: "pointer", height: "100%", transition: "all 0.3s ease", boxShadow: C.shadow }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(26,22,18,0.14)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = C.shadow; }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <span style={{ fontSize: "0.62rem", letterSpacing: "0.18em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", border: `1px solid ${C.border}`, padding: "0.2rem 0.6rem" }}>{post.categoria}</span>
                    <span style={{ fontSize: "0.68rem", color: C.textSoft, fontFamily: "'DM Sans',sans-serif" }}>{new Date(post.data).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "1.25rem", color: C.text, fontWeight: 700, lineHeight: 1.2, marginBottom: "0.85rem", letterSpacing: "-0.01em" }}>{post.titolo}</h3>
                  <p style={{ fontSize: "0.83rem", color: C.textMid, lineHeight: 1.75, fontFamily: "'DM Sans',sans-serif", marginBottom: "1.25rem" }}>{post.sommario}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: C.gold, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif" }}>
                    Leggi di piu <span>↗</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
        {aperto !== null && (() => {
          const post = visibili.find(p => p.id === aperto);
          if (!post) return null;
          return (
            <Reveal>
              <div style={{ maxWidth: 760, margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
                  <button onClick={chiudi}
                    style={{ background: "none", border: `1px solid ${C.border}`, padding: "0.45rem 1rem", fontSize: "0.72rem", color: C.textMid, fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = C.gold; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textMid; }}>
                    ← Tutti gli articoli
                  </button>
                  <button onClick={() => condividi(post)}
                    style={{ background: "none", border: `1px solid ${C.border}`, padding: "0.45rem 1rem", fontSize: "0.72rem", color: C.textMid, fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = C.gold; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textMid; }}>
                    {condiviso === post.id ? "Link copiato ✓" : "Condividi ↗"}
                  </button>
                </div>
                <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1.25rem" }}>
                  <span style={{ fontSize: "0.62rem", letterSpacing: "0.18em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", border: `1px solid ${C.border}`, padding: "0.2rem 0.6rem" }}>{post.categoria}</span>
                  <span style={{ fontSize: "0.68rem", color: C.textSoft, fontFamily: "'DM Sans',sans-serif" }}>{new Date(post.data).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}</span>
                </div>
                <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", color: C.text, fontWeight: 700, lineHeight: 1.1, marginBottom: "1rem", letterSpacing: "-0.02em" }}>{post.titolo}</h2>
                <p style={{ fontSize: "1rem", color: C.gold, lineHeight: 1.75, fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontStyle: "italic", marginBottom: "2rem", paddingBottom: "2rem", borderBottom: `1px solid ${C.border}` }}>{post.sommario}</p>
                {post.contenuto.map((blocco, i) => {
                  if (blocco.tipo === "paragrafo") {
                    return <p key={i} style={{ fontSize: "0.95rem", color: C.textMid, lineHeight: 1.9, fontFamily: "'DM Sans',sans-serif", marginBottom: "1.25rem" }}>{renderTestoConLink(blocco.testo)}</p>;
                  }
                  if (blocco.tipo === "titoletto") {
                    return <h3 key={i} style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "1.35rem", color: C.text, fontWeight: 700, marginBottom: "0.6rem", marginTop: "2rem", letterSpacing: "-0.01em" }}>{blocco.testo}</h3>;
                  }
                  if (blocco.tipo === "link") {
                    const isInstagram = blocco.testo.includes("instagram");
                    const isFacebook = blocco.testo.includes("facebook");
                    const label = blocco.etichetta ? blocco.etichetta : isInstagram ? "Instagram" : isFacebook ? "Facebook" : "Link";
                    const icona = isInstagram
                      ? <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg>
                      : isFacebook
                      ? <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M15 3h-2.5C10 3 8.5 4.6 8.5 7.2V10H6v3.2h2.5V21h3.3v-7.8h2.6l.5-3.2h-3.1V7.5c0-.9.3-1.5 1.6-1.5H15V3z" /></svg>
                      : null;
                    return (
                      <a key={i} href={blocco.testo} target="_blank" rel="noopener noreferrer"
                        style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "transparent", color: C.gold, padding: "0.6rem 1.2rem", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", border: `1.5px solid ${C.gold}`, marginRight: "0.75rem", marginBottom: "0.5rem", transition: "all 0.2s" }}
                        onMouseEnter={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.color = "#fff"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.gold; }}>
                        {icona}{label} ↗
                      </a>
                    );
                  }
                  if (blocco.tipo === "download") {
                    return (
                      <div key={i} style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "1.5rem 0" }}>
                        {blocco.src1 && (
                          <a href={blocco.src1} download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: C.gold, color: "#fff", padding: "0.75rem 1.5rem", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", transition: "background 0.2s" }}
                            onMouseEnter={e => e.currentTarget.style.background = "#8a6520"} onMouseLeave={e => e.currentTarget.style.background = C.gold}>↓ {blocco.label1}</a>
                        )}
                        {blocco.src2 && (
                          <a href={blocco.src2} download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "transparent", color: C.gold, padding: "0.75rem 1.5rem", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", border: `1.5px solid ${C.gold}`, transition: "all 0.2s" }}
                            onMouseEnter={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.color = "#fff"; }} onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.gold; }}>↓ {blocco.label2}</a>
                        )}
                      </div>
                    );
                  }
                  return null;
                })}
                <div style={{ marginTop: "3rem", padding: "2rem", background: C.bg3, borderLeft: `3px solid ${C.gold}` }}>
                  <p style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "1.1rem", color: C.text, marginBottom: "1rem", fontStyle: "italic" }}>
                    Vuoi vivere la Romagna autentica da Casa Cavour?
                  </p>
                  <a href="https://airbnb.com/h/casacavour-bertinoro" target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: C.gold, color: "#fff", padding: "0.75rem 1.5rem", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", transition: "background 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#8a6520"}
                    onMouseLeave={e => e.currentTarget.style.background = C.gold}>
                    Verifica disponibilita su Airbnb ↗
                  </a>
                </div>
                <div style={{ marginTop: "2.5rem", paddingTop: "2rem", borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "center" }}>
                  <button onClick={chiudi}
                    style={{ background: "transparent", border: `1px solid ${C.gold}`, color: C.gold, fontFamily: "'DM Sans',sans-serif", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", padding: "0.65rem 2rem", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.color = "#fff"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.gold; }}>
                    ← Tutti gli articoli
                  </button>
                </div>
              </div>
            </Reveal>
          );
        })()}
      </div>
      <style>{`@media(max-width:600px){.blog-grid{grid-template-columns:1fr!important;}}`}</style>
      <DiagDivider topColor={C.bg2} botColor={C.bg} flip />
    </section>
  );
}

function QA() {
  const [aperto, setAperto] = useState(null);
  const toggle = (id) => { setAperto(prev => prev === id ? null : id); };
  return (
    <section id="qa" style={{ background: C.bg, padding: "7rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: "1rem", textAlign: "center" }}>
            Domande frequenti
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(2rem,4vw,3rem)", color: C.text, fontWeight: 700, lineHeight: 1.1, marginBottom: "0.75rem", letterSpacing: "-0.02em", textAlign: "center" }}>
            Hai domande su Casa Cavour?
          </h2>
          <p style={{ fontSize: "0.95rem", color: C.textMid, lineHeight: 1.85, fontFamily: "'DM Sans',sans-serif", textAlign: "center", maxWidth: 560, margin: "0 auto 3.5rem" }}>
            Tutto quello che vuoi sapere prima di prenotare il tuo soggiorno a Bertinoro, nel cuore delle colline romagnole.
          </p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", alignItems: "start" }} className="qa-grid">
          {qanda.map((item, index) => {
            const isOpen = aperto === item.id;
            return (
              <Reveal key={item.id} delay={index * 40}>
                <div style={{ background: C.cardBg, border: `1px solid ${isOpen ? C.gold : C.border}`, transition: "border-color 0.3s ease", overflow: "hidden" }}>
                  <button onClick={() => toggle(item.id)}
                    style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "1.25rem", background: "none", border: "none", cursor: "pointer", textAlign: "left", gap: "0.75rem" }}>
                    <span style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "0.95rem", color: isOpen ? C.gold : C.text, fontWeight: 700, lineHeight: 1.3, transition: "color 0.3s ease" }}>
                      {item.domanda}
                    </span>
                    <span style={{ flexShrink: 0, width: 24, height: 24, border: `1.5px solid ${isOpen ? C.gold : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: isOpen ? C.gold : C.textSoft, fontSize: "1rem", fontWeight: 300, transition: "all 0.3s ease", transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}>
                      +
                    </span>
                  </button>
                  <div style={{ maxHeight: isOpen ? "400px" : "0px", overflow: "hidden", transition: "max-height 0.4s ease" }}>
                    <div style={{ padding: "1rem 1.25rem 1.25rem", borderTop: `1px solid ${C.border}` }}>
                      <p style={{ fontSize: "0.85rem", color: C.textMid, lineHeight: 1.8, fontFamily: "'DM Sans',sans-serif", margin: 0 }}>
                        {item.risposta}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={200}>
          <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
            <p style={{ fontSize: "0.9rem", color: C.textSoft, fontFamily: "'DM Sans',sans-serif", marginBottom: "1.25rem" }}>
              Non hai trovato la risposta che cercavi?
            </p>
            <a href="https://www.airbnb.com/rooms/1374591120957342823" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "transparent", color: C.gold, padding: "0.75rem 1.75rem", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", border: `1.5px solid ${C.gold}`, transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.gold; }}>
              Prenota e scopri di più ↗
            </a>
          </div>
        </Reveal>
      </div>
      <style>{`
        @media(max-width:1024px){.qa-grid{grid-template-columns:repeat(2,1fr)!important;}}
        @media(max-width:600px){.qa-grid{grid-template-columns:1fr!important;}}
      `}</style>
    </section>
  );
}

function FinalCTA() {
  return (
    <section style={{ background: C.bg, padding: "9rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(155deg,rgba(160,120,42,0.05) 0%,transparent 55%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%) rotate(12deg)", width: "60vw", height: "60vw", border: "1px solid rgba(160,120,42,0.07)", maxWidth: 700, pointerEvents: "none" }} />
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: "1.3rem" }}>Pronto a partire?</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(2rem,5vw,3.8rem)", color: C.text, fontWeight: 700, lineHeight: 1.05, marginBottom: "1.3rem", letterSpacing: "-0.025em" }}>
            Il tuo capitolo romagnolo<br /><span style={{ color: C.gold, fontStyle: "italic" }}>inizia qui.</span>
          </h2>
          <p style={{ fontSize: "1rem", color: C.textMid, lineHeight: 1.85, fontFamily: "'DM Sans',sans-serif", marginBottom: "2.5rem" }}>
            Le date disponibili si esauriscono presto — specialmente durante la vendemmia, i weekend primaverili e l'estate. Controlla ora la disponibilità su Airbnb.
          </p>
          <a href="https://airbnb.com/h/casacavour-bertinoro" target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.7rem", background: C.gold, color: "#fff", padding: "1.15rem 2.75rem", fontSize: "0.85rem", fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", boxShadow: "0 8px 32px rgba(160,120,42,0.28)", transition: "all 0.3s" }}
            onMouseEnter={e => { e.currentTarget.style.background="#8a6520"; e.currentTarget.style.transform="translateY(-3px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background=C.gold; e.currentTarget.style.transform="translateY(0)"; }}>
            Controlla disponibilità su Airbnb ↗
          </a>
          <div style={{ marginTop: "1.5rem", fontSize: "0.74rem", color: C.textSoft, fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.1em" }}>
            Prenotazione sicura · Conferma immediata · Cancellazione flessibile
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contatti() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    if (form.website.value) { setSent(true); return; } // honeypot: bot, finge successo
    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
      website: "",
      source: location.hostname + location.pathname,
    };
    try {
      setSending(true);
      setError(false);
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("bad status");
      if (typeof window.gtag === "function") window.gtag("event", "generate_lead");
      setSent(true);
      form.reset();
    } catch (err) {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "0.85rem 1rem",
    fontFamily: "'DM Sans',sans-serif",
    fontSize: "0.9rem",
    color: C.text,
    background: "#fff",
    border: `1.5px solid ${C.border}`,
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contatti" style={{ background: C.bg2, padding: "7rem 2rem" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <Reveal>
          <div style={{ fontSize: "0.67rem", letterSpacing: "0.28em", color: C.gold, textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif", marginBottom: "1.1rem", display: "flex", alignItems: "center", gap: "0.65rem" }}>
            <span style={{ width: 26, height: 1, background: C.gold, display: "inline-block" }} /> Contatti
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "clamp(1.8rem,3.5vw,3rem)", color: C.text, fontWeight: 700, lineHeight: 1.1, marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Una domanda prima<br /><span style={{ color: C.gold, fontStyle: "italic" }}>di prenotare?</span>
          </h2>
          <p style={{ fontSize: "0.94rem", color: C.textMid, lineHeight: 1.85, fontFamily: "'DM Sans',sans-serif", marginBottom: "2.2rem" }}>
            Scrivici per disponibilità, richieste particolari o qualsiasi altra informazione. Rispondiamo di solito entro poche ore.
          </p>

          {sent ? (
            <div style={{ padding: "1.5rem", background: "#fff", border: `1.5px solid ${C.gold}`, fontFamily: "'DM Sans',sans-serif", fontSize: "0.92rem", color: C.text }}>
              Messaggio inviato. Ti risponderemo il prima possibile.
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
              <input type="text" name="name" placeholder="Nome" required style={inputStyle} />
              <input type="email" name="email" placeholder="Email" required style={inputStyle} />
              <textarea name="message" placeholder="Messaggio" rows={4} required style={{ ...inputStyle, resize: "vertical" }} />
              <button type="submit" disabled={sending}
                style={{ alignSelf: "flex-start", background: C.gold, color: "#fff", padding: "0.95rem 2.2rem", fontSize: "0.8rem", fontWeight: 800, letterSpacing: "0.13em", textTransform: "uppercase", border: "none", cursor: sending ? "default" : "pointer", opacity: sending ? 0.7 : 1, fontFamily: "'DM Sans',sans-serif", transition: "all 0.25s" }}
                onMouseEnter={e => { if (!sending) e.currentTarget.style.background = "#8a6520"; }}
                onMouseLeave={e => { e.currentTarget.style.background = C.gold; }}>
                {sending ? "Invio in corso…" : "Invia messaggio"}
              </button>
              {error && (
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.82rem", color: "#b4453a" }}>
                  Non siamo riusciti a inviare il messaggio. Riprova, oppure scrivici su Instagram.
                </div>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: C.bg3, borderTop: `1px solid ${C.border}`, padding: "4rem 2rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.9rem" }}>
              <img src={IMG.bertinoro} alt="Bertinoro" style={{ height: 30, width: 30, objectFit: "contain", filter: "brightness(0) saturate(100%) invert(45%) sepia(60%) saturate(600%) hue-rotate(10deg) brightness(85%)" }} />
              <div style={{ fontFamily: "'Cormorant Garamond','Playfair Display',serif", fontSize: "1.1rem", color: C.gold, letterSpacing: "0.08em", fontWeight: 700 }}>CASA CAVOUR</div>
            </div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.82rem", color: C.textMid, lineHeight: 1.75, marginBottom: "0.65rem" }}>
              Via Cavour · Bertinoro (FC)<br />Emilia-Romagna · Italia 47032
            </div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.76rem", color: C.textSoft, lineHeight: 1.7 }}>
              Affitto breve nel centro storico di Bertinoro, colline romagnole (FC).<br />Base ideale per enoturismo, weekend romantici e relax in Romagna.
            </div>
          </div>
          <div>
            <div style={{ fontSize: "0.67rem", letterSpacing: "0.18em", textTransform: "uppercase", color: C.textSoft, fontFamily: "'DM Sans',sans-serif", marginBottom: "0.85rem" }}>Naviga</div>
            {[["Appartamento","appartamento"],["Posizione","posizione"],["Esperienze","esperienze"],["Testimonianze","testimonianze"],["Blog","blog"],["Domande","qa"],["Contatti","contatti"]].map(([label, anchor]) => (
              <a key={anchor} href={`#${anchor}`} style={{ display: "block", color: C.textMid, textDecoration: "none", fontSize: "0.83rem", fontFamily: "'DM Sans',sans-serif", marginBottom: "0.5rem", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color=C.gold} onMouseLeave={e => e.target.style.color=C.textMid}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <div style={{ fontSize: "0.67rem", letterSpacing: "0.18em", textTransform: "uppercase", color: C.textSoft, fontFamily: "'DM Sans',sans-serif", marginBottom: "0.85rem" }}>Prenota</div>
            <a href="https://airbnb.com/h/casacavour-bertinoro" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-block", background: C.gold, color: "#fff", padding: "0.55rem 1.1rem", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", fontFamily: "'DM Sans',sans-serif", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background="#8a6520"}
              onMouseLeave={e => e.currentTarget.style.background=C.gold}>
              Airbnb ↗
            </a>
            <div style={{ marginTop: "1.25rem", fontFamily: "'DM Sans',sans-serif", fontSize: "0.74rem", color: C.textSoft, lineHeight: 1.7 }}>Disponibile su Airbnb.<br />Fino a 4 ospiti.</div>
            <div style={{ display: "flex", gap: "0.6rem", marginTop: "1rem" }}>
              <a href="https://www.instagram.com/bnb_bertinoro/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: "50%", border: `1.5px solid ${C.border}`, color: C.textSoft, transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = C.gold; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textSoft; }}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61577458010505" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: "50%", border: `1.5px solid ${C.border}`, color: C.textSoft, transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = C.gold; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textSoft; }}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M15 3h-2.5C10 3 8.5 4.6 8.5 7.2V10H6v3.2h2.5V21h3.3v-7.8h2.6l.5-3.2h-3.1V7.5c0-.9.3-1.5 1.6-1.5H15V3z" /></svg>
              </a>
            </div>
            <a
              href="https://search.google.com/local/writereview?placeid=ChIJv7pX_ManLBMRfb0j1GUxPbs"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "block", marginTop: "1rem", fontFamily: "'DM Sans',sans-serif", fontSize: "0.74rem", color: C.textSoft, textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = C.gold}
              onMouseLeave={e => e.currentTarget.style.color = C.textSoft}
            >
              ★ Leggi le recensioni su Google
            </a>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
          <div style={{ fontSize: "0.72rem", color: C.textSoft, fontFamily: "'DM Sans',sans-serif" }}>© {new Date().getFullYear()} Casa Cavour · Bertinoro · CIN IT040003C28FEZ8O7L · Tutti i diritti riservati</div>
          <a href="/privacy.html" style={{ fontSize: "0.72rem", color: C.textSoft, fontFamily: "'DM Sans',sans-serif", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color=C.gold} onMouseLeave={e => e.target.style.color=C.textSoft}>
            Privacy Policy
          </a>
          <a href="https://www.aim-vns.com" style={{ fontSize: "0.72rem", color: C.textSoft, fontFamily: "'DM Sans',sans-serif", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color=C.gold} onMouseLeave={e => e.target.style.color=C.textSoft}>
            Visibilità AI a cura di AI'm by VNS
          </a>
          <div style={{ fontSize: "0.72rem", color: C.textSoft, fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.1em" }}>CON ♥ IN ROMAGNA</div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.footer-grid{grid-template-columns:1fr!important;gap:2rem!important}}`}</style>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        body{background:#faf8f4;color:#1a1612;-webkit-font-smoothing:antialiased;}
        ::selection{background:rgba(160,120,42,0.18);color:#1a1612;}
        ::-webkit-scrollbar{width:5px;}
        ::-webkit-scrollbar-track{background:#faf8f4;}
        ::-webkit-scrollbar-thumb{background:rgba(160,120,42,0.3);border-radius:3px;}
      `}</style>
      <Nav />
      <Hero />
      <Apartment />
      <Location />
      <HowItWorks />
      <Testimonials />
      <About />
      <Blog />
      <QA />
      <Contatti />
      <FinalCTA />
      <Footer />
    </>
  );
}