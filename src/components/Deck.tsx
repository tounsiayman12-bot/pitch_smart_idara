import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import SlideHero from "./slides/SlideHero";
import SlideProblem from "./slides/SlideProblem";
import SlideTeam from "./slides/SlideTeam";
import SlideSolution from "./slides/SlideSolution";
import SlideMarket from "./slides/SlideMarket";
import SlideBusiness from "./slides/SlideBusiness";
import SlideRoadmap from "./slides/SlideRoadmap";
import SlideProof from "./slides/SlideProof";
import SlideThankYou from "./slides/SlideThankYou";

const slides = [
  { id: "cover", label: "Couverture", node: <SlideHero /> },
  { id: "problem", label: "Problème", node: <SlideProblem /> },
  { id: "team", label: "Équipe", node: <SlideTeam /> },
  { id: "solution", label: "Solution", node: <SlideSolution /> },
  { id: "market", label: "Marché", node: <SlideMarket /> },
  { id: "proof", label: "Preuves & Méthodes", node: <SlideProof /> },
  { id: "business", label: "Business Model", node: <SlideBusiness /> },
  { id: "roadmap", label: "Croissance", node: <SlideRoadmap /> },
  { id: "thankyou", label: "Merci", node: <SlideThankYou /> },
];

export default function Deck() {
  const [i, setI] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const next = useCallback(() => setI(p => Math.min(p + 1, slides.length - 1)), []);
  const prev = useCallback(() => setI(p => Math.max(p - 1, 0)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") next();
      if (e.key === "ArrowLeft" || e.key === "PageUp") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // Touch swipe
  useEffect(() => {
    let startX = 0;
    const onStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [next, prev]);

  const handleDownload = () => window.print();

  return (
    <div className="relative grain min-h-screen overflow-hidden">
      {/* Header */}
      <header className="no-print fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Smart Idara" className="h-12 w-auto md:h-14 object-contain" />
          <div className="hidden text-[10px] uppercase tracking-[0.3em] text-slate sm:block">
            Pitch Pre-Seed
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-xs tracking-[0.2em] text-slate-dim sm:inline">
            {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Menu"
            className="glass flex h-10 w-10 items-center justify-center rounded-full transition hover:border-gold/40"
          >
            {menuOpen ? <X className="h-4 w-4 text-gold-bright" /> : <Menu className="h-4 w-4 text-gold-bright" />}
          </button>
        </div>
      </header>

      {/* Side menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 24, stiffness: 220 }}
            className="no-print fixed right-0 top-0 z-30 flex h-full w-72 flex-col gap-2 border-l border-border bg-background-deep/95 px-5 pb-8 pt-24 backdrop-blur-xl"
          >
            <div className="mb-2 text-[10px] uppercase tracking-[0.25em] text-slate-dim">Sommaire</div>
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => { setI(idx); setMenuOpen(false); }}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all ${
                  i === idx ? "bg-gradient-gold text-gold-foreground shadow-glow" : "text-slate hover:bg-background-elev hover:text-foreground"
                }`}
              >
                <span className={`text-[10px] tracking-wider ${i === idx ? "text-gold-foreground/70" : "text-slate-dim"}`}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {s.label}
              </button>
            ))}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Slide content */}
      <main className="relative h-screen w-full pt-20">
        <AnimatePresence mode="wait">
          <motion.section
            key={slides[i].id}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            {slides[i].node}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Footer controls */}
      <footer className="no-print fixed inset-x-0 bottom-0 z-40 flex flex-col items-center gap-3 px-4 pb-5 md:px-8">
        {/* Dots */}
        <div className="flex items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setI(idx)}
              aria-label={`Aller à ${s.label}`}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-gradient-gold shadow-glow" : "w-2 bg-slate-dim/40 hover:bg-slate-dim"}`}
            />
          ))}
        </div>

        <div className="flex w-full max-w-3xl items-center justify-between gap-3">
          <button
            onClick={prev} disabled={i === 0}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-gold-bright transition hover:border-gold/40 disabled:opacity-30"
            aria-label="Précédent"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            onClick={handleDownload}
            className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-gold/30 bg-background-deep/70 px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-gold-bright backdrop-blur transition-all hover:border-gold hover:shadow-glow"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-gold opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
            <Download className="relative h-3.5 w-3.5 transition group-hover:text-gold-foreground" />
            <span className="relative transition group-hover:text-gold-foreground">Download PDF</span>
          </button>

          <button
            onClick={next} disabled={i === slides.length - 1}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-gold-bright transition hover:border-gold/40 disabled:opacity-30"
            aria-label="Suivant"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
