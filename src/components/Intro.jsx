import React, { useEffect, useState, useCallback } from "react";
import OpeningCanvas from "./OpeningCanvas";

/* ── Counter ── */
function Counter({ end, suffix = "" }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = end / (1600 / 16);
    const t = setInterval(() => {
      start += step;
      if (start >= end) { setVal(end); clearInterval(t); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(t);
  }, [end]);
  return <>{val}{suffix}</>;
}

/* ══════════════════════════════════════════════════
   OPENING CINEMATIC
══════════════════════════════════════════════════ */
function OpeningScreen({ onDone }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1000),
      setTimeout(() => setPhase(3), 1600),
      setTimeout(() => setPhase(4), 2500),
      setTimeout(() => setPhase(5), 3200),
      setTimeout(() => setPhase(6), 4400),
      setTimeout(() => onDone(),    5100),
    ];
    return () => t.forEach(clearTimeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once only

  return (
    <div className={`opening ${phase >= 6 ? "opening-exit" : ""}`}>

      {/* Layered BG */}
      <div className="op-bg-base" />
      <div className={`op-stadium-bg ${phase >= 1 ? "show" : ""}`} />
      <div className="op-vignette" />
      <div className="opening-scanlines" />

      {/* Canvas — fire + sparks + shockwave */}
      <OpeningCanvas />

      {/* Light shafts */}
      <div className={`op-light-rays ${phase >= 2 ? "show" : ""}`}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="op-ray"
            style={{ "--angle": `${-22 + i * 5}deg`, "--delay": `${i * 0.06}s` }} />
        ))}
      </div>

      {/* Crowd silhouette */}
      <div className={`op-crowd-row ${phase >= 1 ? "show" : ""}`}>
        {Array.from({ length: 60 }).map((_, i) => (
          <div key={i} className="op-person"
            style={{
              height: `${38 + Math.random() * 28}px`,
              width: `${10 + Math.random() * 8}px`,
              animationDelay: `${Math.random() * 2}s`,
            }} />
        ))}
      </div>

      {/* Trophy */}
      <div className={`op-trophy-container ${phase >= 3 ? "show" : ""}`}>
        <div className="op-trophy-glow" />
        <div className="op-trophy-shine" />
        <div className="op-trophy-emoji">🏆</div>
        <div className="op-trophy-rays">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="op-trophy-ray"
              style={{ "--r": `${i * 20}deg`, "--len": `${110 + (i % 3) * 40}px` }} />
          ))}
        </div>
      </div>

      {/* Shockwave ring (CSS backup) */}
      {phase === 3 && <div className="op-shockwave" />}

      {/* IPL Text block */}
      <div className="op-text-center">
        <div className={`op-ipl-letters ${phase >= 4 ? "show" : ""}`}>
          {["I","P","L"].map((l, i) => (
            <span key={l} className="op-letter" style={{ animationDelay: `${i * 0.13}s` }}>{l}</span>
          ))}
        </div>
        <div className={`op-tagline ${phase >= 5 ? "show" : ""}`}>INDIAN PREMIER LEAGUE</div>
        <div className={`op-year   ${phase >= 5 ? "show" : ""}`}>SEASON · 2024</div>
        <div className={`op-progress ${phase >= 5 ? "show" : ""}`}>
          <div className="op-progress-fill" />
        </div>
      </div>

      {/* Corner brackets */}
      {["tl","tr","bl","br"].map((c) => (
        <div key={c} className={`corner ${c} ${phase >= 1 ? "show" : ""}`} />
      ))}

      {/* White flash */}
      {phase >= 6 && <div className="opening-flash" />}
    </div>
  );
}

/* ══════════════════════════════════════════════════
   MAIN INTRO PAGE
══════════════════════════════════════════════════ */
export default function Intro({ onEnter }) {
  const [showOpening, setShowOpening] = useState(true);
  const [introVisible, setIntroVisible] = useState(false);

  // useCallback keeps the reference stable so OpeningScreen's [] dep doesn't re-fire
  const handleOpeningDone = useCallback(() => {
    setShowOpening(false);
    setTimeout(() => setIntroVisible(true), 80);
  }, []);

  if (showOpening) return <OpeningScreen onDone={handleOpeningDone} />;

  return (
    <div className={`intro-wrap ${introVisible ? "intro-visible" : ""}`}>
      {/* Sparks */}
      <div className="sparks">
        {Array.from({ length: 32 }).map((_, i) => (
          <span key={i} className="spark" style={{
            left: `${8 + Math.random() * 84}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${2.5 + Math.random() * 3}s`,
          }} />
        ))}
      </div>

      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />

      {/* Navbar */}
      <header className="intro-topbar">
        <div className="intro-topbar-logo">🏏 IPL</div>
        <nav className="intro-topbar-nav">
          <span>Matches</span><span>Teams</span><span>Stats</span><span>Fantasy</span>
        </nav>
        <button className="intro-topbar-btn" onClick={onEnter}>BUY NOW</button>
      </header>

      {/* Hero */}
      <section className="intro-cinema-hero">
        <div className="trophy-wrap">
          <div className="trophy-glow" />
          <div className="trophy">
            <div className="trophy-top">🏆</div>
            <div className="trophy-rays">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="trophy-ray" style={{ transform: `rotate(${i * 30}deg)` }} />
              ))}
            </div>
          </div>
        </div>

        <div className="cinema-text">
          <p className="cinema-eyebrow">THE PRIZE</p>
          <h1 className="cinema-headline">
            <span className="ch-line">ONE</span>
            <span className="ch-line">TROPHY.</span>
            <span className="ch-line accent">EVERY</span>
            <span className="ch-line">DREAM.</span>
          </h1>
          <p className="cinema-sub">
            The most celebrated T20 league on earth.<br />
            Where legends are born and champions rise.
          </p>
          <button className="cinema-cta" onClick={onEnter}>
            <span>ENTER THE ARENA</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>

      {/* Stats */}
      <div className="cinema-stats-bar">
        {[
          { val: 17,   suffix: "",  label: "Seasons" },
          { val: 10,   suffix: "",  label: "Teams" },
          { val: 1100, suffix: "+", label: "Matches" },
          { val: 5,    suffix: "",  label: "MI Titles" },
          { val: 8000, suffix: "+", label: "Kohli Runs" },
        ].map((s) => (
          <div key={s.label} className="csb-item">
            <span className="csb-val"><Counter end={s.val} suffix={s.suffix} /></span>
            <span className="csb-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="cinema-scroll-hint" onClick={onEnter}>
        <span>Explore Dashboard</span>
        <div className="scroll-arrow" />
      </div>
    </div>
  );
}
