import { motion } from "framer-motion";
import HeroIllustration from "./HeroIllustration";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.12 },
  }),
};

export default function HeroSection({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col bg-main text-black selection:bg-primary selection:text-black">

      {/* ── Header ── */}
      <header className="border-b-3 border-black bg-main sticky top-0 z-10">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-14 flex items-center justify-between">
          <span className="font-heading font-black normal-case text-lg tracking-tight">Timerly</span>
          <a
            href="#cara-latihan"
            className="font-mono text-sm underline underline-offset-4 decoration-1 hover:opacity-60 transition-opacity"
          >
            Cara latihan
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <main className="flex-1 max-w-[1200px] mx-auto w-full px-5 md:px-8">
        <section className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] gap-10 md:gap-10 items-center">

          {/* Left: Copy */}
          <motion.div
            className="flex flex-col items-start gap-6"
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              custom={0}
              variants={fadeUp}
              className="font-heading font-black normal-case text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5rem] leading-[0.9] tracking-tight"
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
                className="font-heading font-black normal-case text-sm md:text-base px-7 py-3.5 bg-primary border-3 border-black shadow-neo hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-black/25"
              >
                Mulai latihan
              </button>
            </motion.div>
          </motion.div>

          {/* Right: Animated Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <HeroIllustration />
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
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-5">
          <span className="font-heading font-black normal-case text-sm">Timerly</span>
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
        divider ? "border-b-3 md:border-b-0 md:border-r-3 border-black" : "",
      ].join(" ")}
    >
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 shrink-0 bg-primary border-2 border-black flex items-center justify-center">
          <span className="font-heading font-black normal-case text-xs leading-none">{number}</span>
        </div>
        <h3 className="font-heading font-black normal-case text-sm md:text-base leading-tight">{title}</h3>
      </div>
      <p className="font-mono text-xs md:text-sm leading-relaxed text-black/70 pl-10">{desc}</p>
    </motion.div>
  );
}
