import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Scan, Stamp, FileCheck2, ShieldCheck, Footprints } from "lucide-react";
import SlideShell from "./SlideShell";

const pillars = [
  { n: "01", title: "Geofencing Hybride",
    body: "Détection automatique GPS + Wi-Fi Fingerprinting. Fallback béton CNSS, Recette, Municipalité. Zéro action requise du coursier." },
  { n: "02", title: "Certification ANCE",
    body: "CEV via API TunTrust. Log horodaté opposable légalement. Conformité Loi 2000-83. Priorité #1 MVP." },
  { n: "03", title: "OCR Ticket d'Attente",
    body: "Scan automatique IA du ticket guichet. Extraction heure, guichet, service. Preuve atomique inattaquable." },
];

const flow = [
  { icon: Footprints, label: "Coursier arrive" },
  { icon: MapPin, label: "Geofencing détecte" },
  { icon: FileCheck2, label: "Log créé auto" },
  { icon: Stamp, label: "CEV TunTrust appliqué" },
  { icon: Scan, label: "OCR ticket scanné" },
  { icon: ShieldCheck, label: "PDF certifié envoyé" },
];

export default function SlideSolution() {
  const [active, setActive] = useState(0);
  return (
    <SlideShell
      eyebrow="Solution & Architecture"
      title={<>Le <span className="gold-text italic">Tachygraphe</span> de l'administration tunisienne</>}
      subtitle="3 piliers technologiques. 1 promesse : ne plus jamais payer pour les fautes de l'administration."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {pillars.map((p, i) => (
          <motion.div key={p.n}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
            className="glass group relative overflow-hidden rounded-2xl p-6 transition-all hover:border-gold/40 hover:shadow-glow"
          >
            <div className="absolute -right-6 -top-6 select-none font-display text-[100px] font-bold leading-none text-gold/5 transition-all group-hover:text-gold/10">
              {p.n}
            </div>
            <span className="chip">Pilier {p.n}</span>
            <h3 className="display mt-4 text-2xl font-semibold">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate">{p.body}</p>
          </motion.div>
        ))}
      </div>

      {/* Interactive flow */}
      <div className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <span className="chip">Flux Utilisateur</span>
          <span className="text-[11px] text-slate-dim">Cliquez sur une étape</span>
        </div>

        <div className="glass-strong rounded-3xl p-5 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-y-6">
            {flow.map((step, i) => {
              const Icon = step.icon;
              const isActive = active === i;
              return (
                <div key={step.label} className="flex flex-1 items-center min-w-[110px]">
                  <button
                    onClick={() => setActive(i)}
                    className="group/step flex flex-col items-center gap-2 outline-none"
                  >
                    <span
                      className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ring-1 transition-all duration-500 ${
                        isActive
                          ? "bg-gradient-gold text-gold-foreground ring-gold shadow-glow scale-110"
                          : "bg-background-elev text-slate ring-border group-hover/step:ring-gold/40 group-hover/step:text-gold-bright"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                      {isActive && <span className="absolute inset-0 animate-pulse-gold rounded-2xl" />}
                    </span>
                    <span className={`text-center text-[11px] uppercase tracking-[0.12em] ${isActive ? "text-foreground" : "text-slate"}`}>
                      {step.label}
                    </span>
                  </button>
                  {i < flow.length - 1 && (
                    <div className="hidden flex-1 px-2 md:block">
                      <div className={`h-px transition-colors ${i < active ? "bg-gold" : "bg-border"}`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
            className="mt-6 rounded-xl border border-gold/20 bg-background-deep/50 p-4 text-sm text-slate"
          >
            <span className="mr-2 font-semibold text-gold-bright">Étape {active + 1}/{flow.length} —</span>
            {flow[active].label}. Le système enregistre, certifie et archive sans intervention humaine.
          </motion.div>
        </div>
      </div>

      <motion.blockquote
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="mt-8 border-l-2 border-gold pl-5 italic text-slate"
      >
        « Ne payez plus jamais pour les fautes de l'administration. Blindez vos dépôts avec la seule preuve certifiée — <span className="gold-text font-semibold not-italic">l'Immunité Logistique</span>. »
      </motion.blockquote>
    </SlideShell>
  );
}
