import { motion } from "framer-motion";
import { ArrowDown, ShieldCheck, Sparkles } from "lucide-react";
import logo from "@/assets/logo.png";

export default function SlideHero() {
  return (
    <div className="relative grid h-full w-full place-items-center px-6 py-16 md:px-12">
      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
        <div className="absolute right-0 top-0 h-[28rem] w-[28rem] rounded-full bg-navy-glow/30 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center justify-center"
        >
          <img src={logo} alt="Smart Idara logo" className="h-40 w-auto object-contain drop-shadow-[0_10px_40px_hsl(43_53%_54%/0.45)] md:h-56 lg:h-64" />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="chip mb-6"
        >
          <Sparkles className="h-3 w-3" /> Pre-Seed · Avril 2026 · Sfax
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.9 }}
          className="display text-balance text-5xl font-light leading-[1.05] md:text-7xl lg:text-8xl"
        >
          Smart <span className="gold-text font-semibold italic">Idara</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="mt-6 max-w-2xl text-balance text-base text-slate md:text-lg"
        >
          La certification d'activité administrative de la Tunisie.
          Le <span className="text-gold-bright">Waze</span> de l'administration —{" "}
          <span className="text-foreground">LegalTech B2B</span> propulsée par Geofencing &amp; OCR.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
          className="mt-12 grid w-full max-w-3xl grid-cols-1 gap-4 md:grid-cols-3"
        >
          <Stat value="50K DT" label="Ask Seed" highlight />
          <Stat value="+45M DT" label="Marché de douleur" />
          <Stat value="2 000+" label="Cabinets cibles" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] text-slate-dim"
        >
          {["LegalTech B2B", "Geofencing + OCR", "API TunTrust ANCE", "Loi 2000-83"].map(t => (
            <span key={t} className="rounded-full border border-border/60 px-3 py-1.5">{t}</span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 1.4 }}
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-slate-dim"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </motion.div>
      </div>
    </div>
  );
}

function Stat({ value, label, highlight = false }: { value: string; label: string; highlight?: boolean }) {
  return (
    <div className={`glass rounded-2xl p-5 ${highlight ? "ring-1 ring-gold/30" : ""}`}>
      <div className={`display text-3xl font-semibold md:text-4xl ${highlight ? "gold-text" : "text-foreground"}`}>{value}</div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-slate">{label}</div>
    </div>
  );
}
