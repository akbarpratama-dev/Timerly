import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import heroTimerImg from "../assets/hero-timer.webp";

const DEMO_SECONDS = 90;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.12 },
  }),
};

export default function HeroSection({ onStart }) {
  const [timeLeft, setTimeLeft] = useState(DEMO_SECONDS);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) { setRunning(false); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, timeLeft]);

  const handleToggle = () => { if (timeLeft > 0) setRunning((r) => !r); };
  const handleReset = () => { setRunning(false); setTimeLeft(DEMO_SECONDS); };

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const ss = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="min-h-screen flex flex-col bg-main text-black selection:bg-primary selection:text-black">

      {/* ── Header ── */}
      <header className="border-b-3 border-black bg-main sticky top-0 z-10">
        <div className="max-w-[1160px] mx-auto px-5 md:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={heroTimerImg}
              alt=""
              aria-hidden="true"
              className="w-8 h-8 object-contain"
            />
            <span className="font-heading font-black text-lg tracking-tight">Timerly</span>
          </div>
          <a
            href="#cara-latihan"
            className="font-mono text-sm underline underline-offset-4 decoration-1 hover:opacity-60 transition-opacity"
          >
            Cara latihan
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <main className="flex-1 max-w-[1160px] mx-auto w-full px-5 md:px-8">
        <section className="py-14 md:py-24 grid grid-cols-1 md:grid-cols-[1fr_460px] gap-10 md:gap-12 items-center">

          {/* Left: Copy */}
          <motion.div
            className="flex flex-col items-start gap-6"
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              custom={0}
              variants={fadeUp}
              className="font-heading font-black normal-case text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[0.9] tracking-tight"
            >
              Latihan soal.
              <br />
              Kuasai waktunya.
            </motion.h1>

            <motion.p
              custom={1}
              variants={fadeUp}
              className="font-mono text-base md:text-[0.95rem] leading-relaxed max-w-[460px] text-black/75"
            >
              Biasakan diri dengan batas waktu ujian. Siapkan soal latihanmu,
              tentukan waktu untuk tiap soal, lalu lihat berapa lama kamu
              mengerjakannya.
            </motion.p>

            <motion.div custom={2} variants={fadeUp}>
              <button
                onClick={onStart}
                className="font-heading font-black text-sm md:text-base px-7 py-3.5 bg-primary border-3 border-black shadow-neo hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-black/25"
              >
                Mulai latihan
              </button>
            </motion.div>
          </motion.div>

          {/* Right: Demo Timer Panel */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="w-full shrink-0"
          >
            <div className="border-3 border-black shadow-[8px_8px_0px_0px_#000]">
              {/* Panel header bar */}
              <div className="bg-primary border-b-3 border-black px-5 py-3 flex items-center justify-between">
                <span className="font-heading font-black text-sm">Contoh timer</span>
                <span className="font-mono text-xs">1 soal · 90 detik</span>
              </div>

              {/* Panel body */}
              <div className="bg-card px-8 pt-8 pb-9 flex flex-col items-center gap-5">
                <p className="font-mono text-[0.65rem] tracking-[0.18em] uppercase text-black/40 self-center">
                  Sisa waktu
                </p>

                <motion.div
                  key={timeLeft === DEMO_SECONDS ? "reset" : undefined}
                  aria-live="polite"
                  aria-label={`${mm} menit ${ss} detik`}
                  className="font-mono font-bold text-[5.5rem] md:text-[6.5rem] leading-none tracking-tighter tabular-nums"
                >
                  <motion.span
                    key={mm}
                    initial={{ opacity: 0.4, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {mm}
                  </motion.span>
                  <span className="opacity-50">:</span>
                  <motion.span
                    key={ss}
                    initial={{ opacity: 0.4, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {ss}
                  </motion.span>
                </motion.div>

                <div className="w-full h-[3px] bg-black" />

                <div className="flex items-center gap-6">
                  <button
                    onClick={handleToggle}
                    disabled={timeLeft === 0}
                    className="font-heading font-black text-sm px-7 py-3 bg-primary border-3 border-black shadow-neo hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-neo focus:outline-none focus-visible:ring-4 focus-visible:ring-black/25"
                  >
                    {running ? "Jeda" : "Jalankan"}
                  </button>
                  <button
                    onClick={handleReset}
                    className="font-mono text-sm underline underline-offset-4 decoration-1 hover:opacity-60 transition-opacity"
                  >
                    Ulangi
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Divider ── */}
        <div className="border-t-3 border-black" />

        {/* ── Cara Latihan ── */}
        <section id="cara-latihan" className="py-12 md:py-16 flex flex-col gap-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            className="font-heading font-black normal-case text-3xl md:text-4xl"
          >
            Cara latihan
          </motion.h2>

          <div className="border-3 border-black grid grid-cols-1 md:grid-cols-3 shadow-[6px_6px_0px_0px_#000]">
            <StepCard
              number={1}
              title="Atur batas waktunya"
              desc="Siapkan soal latihanmu. Masukkan jumlah soal dan durasi untuk tiap soal."
              divider
              delay={0}
            />
            <StepCard
              number={2}
              title="Kerjakan dengan timer"
              desc="Perhatikan sisa waktu sambil mengerjakan setiap soal."
              divider
              delay={0.1}
            />
            <StepCard
              number={3}
              title="Tinjau waktu pengerjaan"
              desc="Lihat waktu yang kamu habiskan per soal dan rata-rata waktu pengerjaan. Pakai hasilnya untuk mengatur target di latihan berikutnya."
              delay={0.2}
            />
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t-3 border-black">
        <div className="max-w-[1160px] mx-auto px-5 md:px-8 py-5">
          <span className="font-heading font-black text-sm">Timerly</span>
        </div>
      </footer>
    </div>
  );
}

function StepCard({ number, title, desc, divider, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.42, ease: "easeOut", delay }}
      className={[
        "bg-card p-6 md:p-8 flex flex-col gap-3",
        divider
          ? "border-b-3 md:border-b-0 md:border-r-3 border-black"
          : "",
      ].join(" ")}
    >
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 shrink-0 bg-primary border-2 border-black flex items-center justify-center">
          <span className="font-heading font-black text-xs leading-none">{number}</span>
        </div>
        <h3 className="font-heading font-black normal-case text-sm md:text-base leading-tight">{title}</h3>
      </div>
      <p className="font-mono text-xs md:text-sm leading-relaxed text-black/70 pl-10">
        {desc}
      </p>
    </motion.div>
  );
}
