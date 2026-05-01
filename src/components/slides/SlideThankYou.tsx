import { motion } from "framer-motion";
import { Mail, MapPin, Globe } from "lucide-react";
import logo from "@/assets/logo.png";

const stats = [
  { v: "50 000 DT", l: "Ask Seed" },
  { v: "M+8", l: "Break-even" },
  { v: "36×", l: "LTV / CAC" },
  { v: "2 000+", l: "Cabinets cibles" },
];

const contacts = [
  { icon: Mail, label: "contact@smartidara.tn" },
  { icon: MapPin, label: "Sfax Innovation III — Technopôle de Sfax" },
  { icon: Globe, label: "smartidara.tn" },
];

export default function SlideThankYou() {
  return (
    <div className="relative h-full w-full overflow-y-auto px-6 py-12 md:px-12 md:py-16">
      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -right-24 bottom-1/4 h-[28rem] w-[28rem] rounded-full bg-gold-bright/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* Logo */}
        <motion.img
          src={logo} alt="Smart Idara"
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 h-32 w-auto object-contain drop-shadow-[0_8px_30px_hsl(43_53%_54%/0.5)] md:h-40"
        />

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="display text-balance text-5xl font-light leading-[1.05] md:text-7xl"
        >
          Merci pour votre{" "}
          <span className="gold-text italic">attention.</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mt-6 max-w-2xl text-balance text-base text-slate md:text-lg"
        >
          Bâtissons ensemble l'infrastructure de confiance entre le secteur privé et l'État tunisien.
          La fenêtre est ouverte — maintenant.
        </motion.p>

        <div className="gold-line my-10 w-32" />

        {/* Key stats recap */}
        <div className="grid w-full grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
              className="glass rounded-2xl p-5"
            >
              <div className="display text-3xl font-bold gold-text md:text-4xl">{s.v}</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-slate">{s.l}</div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-12 w-full"
        >
          <p className="display text-balance text-xl italic text-foreground/90 md:text-2xl">
            « On ne combat pas l'administration avec des mots.{" "}
            <span className="gold-text not-italic">On la combat avec des preuves certifiées.</span> »
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {contacts.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.label}
                  className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm text-slate"
                >
                  <Icon className="h-4 w-4 text-gold-bright" />
                  {c.label}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Smart Capital line */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.25em] text-slate-dim"
        >
          {["Smart Capital", "Avril 2026", "Pre-Seed", "Sfax Innovation III"].map((t, idx) => (
            <span key={t} className="flex items-center gap-3">
              {idx > 0 && <span className="text-gold/50">•</span>}
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
