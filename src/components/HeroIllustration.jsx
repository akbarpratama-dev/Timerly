import { useState, useEffect, useRef, useCallback } from "react";

import bgImg from "../assets/hero/background.png";
import lampImg from "../assets/hero/lamp.png";
import lampRaysImg from "../assets/hero/lamp-rays.png";
import timerFrameImg from "../assets/hero/timer-frame.png";
import characterBodyImg from "../assets/hero/character-body.png";
import characterHeadImg from "../assets/hero/character-head.png";
import characterHandImg from "../assets/hero/character-hand.png";
import laptopImg from "../assets/hero/laptop.png";
import booksImg from "../assets/hero/books.png";
import mugImg from "../assets/hero/mug.png";
import steamImg from "../assets/hero/steam.png";
import plantImg from "../assets/hero/plant.png";
import accentsImg from "../assets/hero/accents.png";
import notesImg from "../assets/hero/notes.png";

const DEMO_MS = 90_000;

function msToDisplay(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return {
    mm: String(Math.floor(s / 60)).padStart(2, "0"),
    ss: String(s % 60).padStart(2, "0"),
  };
}

export default function HeroIllustration() {
  const [displayTime, setDisplayTime] = useState({ mm: "01", ss: "30" });
  const [running, setRunning] = useState(false);

  const artRef = useRef(null);
  const statusRef = useRef(null);
  const remainingRef = useRef(DEMO_MS);
  const deadlineRef = useRef(0);
  const runningRef = useRef(false);
  const rafRef = useRef(0);
  const lastSecRef = useRef(-1);

  const updateDisplay = useCallback((ms) => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    if (s === lastSecRef.current) return;
    lastSecRef.current = s;
    setDisplayTime(msToDisplay(ms));
  }, []);

  const announce = useCallback((msg) => {
    if (statusRef.current) statusRef.current.textContent = msg;
  }, []);

  const stopTimer = useCallback(() => {
    if (runningRef.current) {
      remainingRef.current = Math.max(0, deadlineRef.current - performance.now());
    }
    runningRef.current = false;
    cancelAnimationFrame(rafRef.current);
    updateDisplay(remainingRef.current);
  }, [updateDisplay]);

  const tick = useCallback(() => {
    if (!runningRef.current) return;
    const r = deadlineRef.current - performance.now();
    remainingRef.current = Math.max(0, r);
    updateDisplay(remainingRef.current);
    if (remainingRef.current <= 0) {
      runningRef.current = false;
      setRunning(false);
      announce("Waktu contoh habis.");
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  }, [updateDisplay, announce]);

  const handleToggle = useCallback(() => {
    if (runningRef.current) {
      stopTimer();
      setRunning(false);
      announce("Timer dijeda.");
    } else {
      if (remainingRef.current <= 0) remainingRef.current = DEMO_MS;
      deadlineRef.current = performance.now() + remainingRef.current;
      runningRef.current = true;
      setRunning(true);
      announce("Timer berjalan.");
      rafRef.current = requestAnimationFrame(tick);
    }
  }, [stopTimer, tick, announce]);

  const handleReset = useCallback(() => {
    stopTimer();
    runningRef.current = false;
    remainingRef.current = DEMO_MS;
    lastSecRef.current = -1;
    setRunning(false);
    setDisplayTime({ mm: "01", ss: "30" });
    announce("Timer diulang.");
  }, [stopTimer, announce]);

  /* parallax */
  useEffect(() => {
    const art = artRef.current;
    if (!art) return;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion:reduce)");
    let pending = 0;
    const onMove = (e) => {
      if (reduced.matches || !fine.matches) return;
      const rect = art.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => {
        art.style.setProperty("--px", `${x * 8}px`);
        art.style.setProperty("--py", `${y * 6}px`);
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(pending);
      art.style.setProperty("--px", "0px");
      art.style.setProperty("--py", "0px");
    };
    art.addEventListener("pointermove", onMove);
    art.addEventListener("pointerleave", onLeave);
    return () => {
      art.removeEventListener("pointermove", onMove);
      art.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(pending);
    };
  }, []);

  /* intersection observer — pause when off-screen */
  useEffect(() => {
    const art = artRef.current;
    if (!art || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(([entry]) =>
      art.classList.toggle("is-offscreen", !entry.isIntersecting)
    );
    obs.observe(art);
    return () => obs.disconnect();
  }, []);

  /* cleanup RAF on unmount */
  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <>
      {/* Stage */}
      <div ref={artRef} className="hero-art" style={{ "--px": "0px", "--py": "0px" }}>

        {/* 1 — background */}
        <img src={bgImg} alt="" className="hero-layer hero-anim-bg-in" draggable={false} />

        {/* 2 — lamp */}
        <img
          src={lampImg} alt="" draggable={false}
          className="hero-layer hero-anim-enter"
          style={{ animationDelay: "100ms", animationDuration: "550ms" }}
        />

        {/* 3 — lamp-rays */}
        <img
          src={lampRaysImg} alt="" draggable={false}
          className="hero-layer hero-layer-lamp-rays hero-anim-enter"
          style={{ animationDelay: "100ms", animationDuration: "550ms" }}
        />

        {/* 4 — timer group: parallax > float > frame + HTML overlay */}
        <div className="hero-timer-parallax">
          <div className="hero-timer-float">
            <img src={timerFrameImg} alt="" className="hero-layer" draggable={false} />
            <div className="hero-timer-content">
              <div className="hero-timer-header">
                <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800 }}>
                  Contoh timer
                </span>
                <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 400 }}>
                  1 soal · 90 detik
                </span>
              </div>
              <div className="hero-timer-body">
                <span className="hero-timer-label">SISA WAKTU</span>
                <div
                  className="hero-timer-digits"
                  role="timer"
                  aria-label={`${displayTime.mm} menit ${displayTime.ss} detik`}
                >
                  <span>{displayTime.mm}</span>
                  <span className="hero-timer-colon">:</span>
                  <span>{displayTime.ss}</span>
                </div>
                <div className="hero-timer-actions">
                  <div className="hero-timer-divider" />
                  <div className="hero-timer-buttons">
                    <button
                      className="hero-timer-btn-primary"
                      onClick={handleToggle}
                      aria-pressed={running}
                    >
                      {running ? "Jeda" : "Jalankan"}
                    </button>
                    <button className="hero-timer-btn-link" onClick={handleReset}>
                      Ulangi
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5 — character-body (wrapper carries entrance, inner is static) */}
        <div
          className="hero-layer hero-anim-enter"
          style={{ animationDelay: "140ms", animationDuration: "600ms" }}
        >
          <img src={characterBodyImg} alt="" className="hero-layer" draggable={false} />
        </div>

        {/* 6 — character-head (wrapper entrance, inner nods) */}
        <div
          className="hero-layer hero-anim-enter"
          style={{ animationDelay: "140ms", animationDuration: "600ms" }}
        >
          <img src={characterHeadImg} alt="" className="hero-layer hero-layer-nod" draggable={false} />
        </div>

        {/* 7 — character-hand (wrapper entrance, inner types) */}
        <div
          className="hero-layer hero-anim-enter"
          style={{ animationDelay: "140ms", animationDuration: "600ms" }}
        >
          <img src={characterHandImg} alt="" className="hero-layer hero-layer-typing" draggable={false} />
        </div>

        {/* 8 — laptop */}
        <div
          className="hero-layer hero-anim-enter"
          style={{ animationDelay: "140ms", animationDuration: "600ms" }}
        >
          <img src={laptopImg} alt="" className="hero-layer" draggable={false} />
        </div>

        {/* 9 — books */}
        <img
          src={booksImg} alt="" draggable={false}
          className="hero-layer hero-anim-enter"
          style={{ animationDelay: "280ms", animationDuration: "550ms" }}
        />

        {/* 10 — mug */}
        <img
          src={mugImg} alt="" draggable={false}
          className="hero-layer hero-anim-enter"
          style={{ animationDelay: "320ms", animationDuration: "550ms" }}
        />

        {/* 11 — steam */}
        <img src={steamImg} alt="" className="hero-layer hero-layer-steam" draggable={false} />

        {/* 12 — plant */}
        <img
          src={plantImg} alt="" draggable={false}
          className="hero-layer hero-anim-enter"
          style={{ animationDelay: "350ms", animationDuration: "550ms" }}
        />

        {/* 13 — accents (counter-parallax wrapper) */}
        <div className="hero-accent-parallax">
          <img src={accentsImg} alt="" className="hero-layer hero-layer-accent" draggable={false} />
        </div>

        {/* 14 — notes */}
        <img
          src={notesImg} alt="" draggable={false}
          className="hero-layer hero-anim-enter"
          style={{ animationDelay: "360ms", animationDuration: "550ms" }}
        />

        {/* SR status announcements */}
        <div ref={statusRef} className="sr-only" aria-live="polite" aria-atomic="true" />
      </div>

      {/* Mobile external controls — hidden on md+ */}
      <div className="md:hidden mt-4 flex items-center gap-6 justify-center">
        <button
          className="font-heading font-black normal-case text-sm px-5 py-2.5 bg-primary border-3 border-black shadow-neo hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150"
          onClick={handleToggle}
          aria-pressed={running}
        >
          {running ? "Jeda" : "Jalankan"}
        </button>
        <button
          className="font-mono text-sm underline underline-offset-4 hover:opacity-60 transition-opacity"
          onClick={handleReset}
        >
          Ulangi
        </button>
      </div>
    </>
  );
}
