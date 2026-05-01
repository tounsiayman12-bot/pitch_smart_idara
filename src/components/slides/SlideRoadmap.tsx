import { motion } from "framer-motion";
import { Scale, Building2, Database, Rocket } from "lucide-react";
import SlideShell from "./SlideShell";

const moats = [
  { icon: Scale, n: "01", title: "Légalité", body: "Intégration ANCE TunTrust + Loi 2000-83. Partenariat institutionnel non réplicable rapidement." },
  { icon: Building2, n: "02", title: "Institution", body: "Ordre CEC adopte Smart Idara comme standard. 500+ cabinets captifs en un accord." },
  { icon: Database, n: "03", title: "Data Unique", body: "Base comportementale sur administrations tunisiennes. N'existe nulle part au monde arabe. Irréplicable." },
];

const circles = [
  { period: "M1–M3", name: "Cercle 1 · Les Pionniers", target: "20 cabinets Sfax",
    bullets: ["WhatsApp 10 DT", "Badge Fondateur", "Kit Ambassador", "MRR 1 000 DT", "NPS > 50"] },
  { period: "M4–M9", name: "Cercle 2 · Les Institutionnels", target: "Ordre CEC Sfax",
    bullets: ["Pitch Ordre CEC", "Partenariat Avocats", "LinkedIn 3×/sem", "80 cabinets", "Label Startup Act"] },
  { period: "M10+", name: "Cercle 3 · Standard de marché", target: "Assureurs RCP",
    bullets: ["STAR/GAT/COMAR", "Edara Certified", "Tunis / Sousse", "300–500 cabinets", "Série A"] },
];

export default function SlideRoadmap() {
  return (
    <SlideShell
      eyebrow="Croissance & Scalabilité"
      title={<>De Sfax au MENA — en <span className="gold-text italic">3 cercles inattaquables</span></>}
      subtitle="Institutionnalisation progressive + moat défensif à 3 couches."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {moats.map((m, i) => (
          <motion.div key={m.n}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 transition-all hover:border-gold/40 hover:shadow-glow"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold-bright ring-1 ring-gold/30">
                <m.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-slate-dim">Couche {m.n}</div>
                <h3 className="display text-xl font-semibold">{m.title}</h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate">{m.body}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {circles.map((c, i) => (
          <motion.div key={c.name}
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.15 }}
            className="glass-strong relative overflow-hidden rounded-3xl p-6"
          >
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-gold/20" />
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-gold/10" />
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold-bright">{c.period}</div>
            <h3 className="display mt-2 text-xl font-semibold">{c.name}</h3>
            <div className="mt-1 text-sm text-slate">→ {c.target}</div>
            <ul className="mt-4 space-y-2">
              {c.bullets.map(b => (
                <li key={b} className="flex items-center gap-2 text-sm text-slate">
                  <span className="h-1 w-4 bg-gold/60" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mt-12 flex flex-col items-center gap-4 rounded-3xl border border-gold/30 bg-gradient-to-br from-navy-deep via-background-elev to-background-deep p-8 text-center shadow-glow"
      >
        <Rocket className="h-8 w-8 text-gold-bright" />
        <h3 className="display text-3xl font-semibold md:text-4xl">
          Vision <span className="gold-text italic">Série A</span> — 18 à 36 mois
        </h3>
        <p className="max-w-2xl text-sm text-slate">
          Devenir le standard de certification administrative du monde arabe. Smart Idara, infrastructure légale invisible mais incontournable.
        </p>
      </motion.div>
    </SlideShell>
  );
}
