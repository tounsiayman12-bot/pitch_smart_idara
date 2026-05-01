import { motion } from "framer-motion";
import SlideShell from "./SlideShell";

const streams = [
  {
    tag: "Principal · SaaS B2B",
    title: "Abonnement mensuel",
    price: "50–150 DT/mois",
    body: "Dashboard illimité, logs certifiés, rapports PDF. Le cabinet refacture le coût au client final — ROI immédiat.",
    featured: true,
    icon: "📋",
  },
  {
    tag: "Add-on · Pay-per-use",
    title: "Module Litige",
    price: "20 DT/dossier",
    body: "Dossier de contestation complet avec argumentaire juridique opposable devant l'administration.",
    featured: false,
    icon: "⚖️",
  },
  {
    tag: "B2B · Data as a Service",
    title: "Données assureurs RCP",
    price: "Sur devis",
    body: "Logs comportementaux uniques sur administrations tunisiennes. Cible : STAR, GAT, COMAR.",
    featured: false,
    icon: "📊",
  },
  {
    tag: "Phase 3 · Marketplace",
    title: "Mise en relation avocats",
    price: "15% commission",
    body: "Connexion cabinets ↔ avocats pour contentieux administratifs complexes.",
    featured: false,
    icon: "🤝",
  },
];

const allocation = [
  { l: "R&D / Infrastructure", v: 40, dt: "20 000 DT" },
  { l: "Marketing & Acquisition", v: 30, dt: "15 000 DT" },
  { l: "Advisory & Conformité", v: 20, dt: "10 000 DT" },
  { l: "Opérations & Sales", v: 10, dt: "5 000 DT" },
];

const metrics = [
  { v: "1K DT", l: "MRR M+1", sub: "20 cabinets × 50 DT" },
  { v: "6–9K DT", l: "MRR M+8", sub: "65–80 cabinets actifs" },
  { v: "75%+", l: "Marge brute SaaS", sub: "Frais TunTrust 0,15 DT/cert." },
  { v: "36×", l: "LTV / CAC", sub: "3 600 DT ÷ 100 DT" },
];

const healthScoreItems = [
  { label: "Rétention (Churn ≤ 5%/mois)", poids: "30%", score: 9, note: "Lock-in archive légale" },
  { label: "Croissance MRR mensuelle", poids: "25%", score: 8, note: "+15–20%/mois via OECT" },
  { label: "ARPU > 75 DT", poids: "20%", score: 8, note: "Add-on + Module Litige" },
  { label: "CAC < 100 DT", poids: "15%", score: 8, note: "Canal OECT + parrainage" },
  { label: "Ratio LTV / CAC", poids: "10%", score: 10, note: "3 600 ÷ 100 = 36×" },
];

export default function SlideBusiness() {
  return (
    <SlideShell
      eyebrow="Business Model"
      title={<>Auto-financé. Refacturable. <span className="gold-text italic">Antifragile.</span></>}
      subtitle="4 sources de revenus. Le cabinet refacture le coût au client final — ROI immédiat."
    >
      {/* Revenue streams */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {streams.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className={`glass relative overflow-hidden rounded-2xl p-5 transition-all hover:border-gold/40 hover:shadow-glow ${s.featured ? "ring-1 ring-gold/40" : ""}`}
          >
            <div className="text-2xl">{s.icon}</div>
            <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-gold-bright">{s.tag}</div>
            <h3 className="display mt-2 text-xl font-semibold">{s.title}</h3>
            <div className="display mt-2 text-2xl font-bold gold-text">{s.price}</div>
            <p className="mt-3 text-xs leading-relaxed text-slate">{s.body}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        {/* Fund allocation */}
        <div className="glass-strong rounded-3xl p-6 lg:col-span-3">
          <span className="chip">Allocation des Fonds — 50 000 DT</span>
          <div className="mt-5 space-y-4">
            {allocation.map((a, i) => (
              <div key={a.l}>
                <div className="mb-1.5 flex items-baseline justify-between text-sm">
                  <span className="text-foreground">{a.l}</span>
                  <span className="text-slate">
                    <span className="font-bold text-gold-bright">{a.v}%</span> · {a.dt}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-background-deep">
                  <motion.div
                    initial={{ width: 0 }} whileInView={{ width: `${a.v}%` }}
                    viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.12 }}
                    className="h-full rounded-full bg-gradient-gold"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* KPI metrics */}
        <div className="grid gap-3 lg:col-span-2">
          {metrics.map((k) => (
            <div key={k.l} className="glass rounded-2xl p-4">
              <div className="display text-3xl font-bold gold-text">{k.v}</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-slate">{k.l}</div>
              <div className="mt-1 text-[11px] text-slate-dim">{k.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Health Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}
        className="glass-strong mt-8 rounded-3xl p-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <span className="chip">Health Score Business Model</span>
            <p className="mt-2 text-xs text-slate-dim">Méthodologie Canvas Architect — pondération 5 critères</p>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-dim">Score global</div>
            <div className="display text-4xl font-bold gold-text">8.55<span className="text-xl text-slate"> / 10</span></div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {healthScoreItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="grid grid-cols-12 items-center gap-3 rounded-xl border border-border/60 bg-background-deep/40 p-3"
            >
              <div className="col-span-2 flex items-center justify-center md:col-span-1">
                <div className="display flex h-10 w-10 items-center justify-center rounded-full bg-gradient-gold text-sm font-bold text-gold-foreground">
                  {item.score}
                </div>
              </div>
              <div className="col-span-10 md:col-span-5">
                <div className="text-sm font-medium text-foreground">{item.label}</div>
                <div className="text-[11px] text-slate-dim">{item.note}</div>
              </div>
              <div className="col-span-4 text-[10px] uppercase tracking-[0.2em] text-slate md:col-span-2">
                Poids {item.poids}
              </div>
              <div className="col-span-8 md:col-span-4">
                <div className="h-1.5 overflow-hidden rounded-full bg-background-deep">
                  <motion.div
                    initial={{ width: 0 }} whileInView={{ width: `${item.score * 10}%` }}
                    viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.1 }}
                    className="h-full rounded-full bg-gradient-gold"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-gold/20 bg-background-deep/60 p-4 text-xs text-slate">
          <span className="font-semibold text-gold-bright">Formule : </span>
          (9×0.30) + (8×0.25) + (8×0.20) + (8×0.15) + (10×0.10) ={" "}
          <span className="font-bold text-foreground">8.55 / 10</span>
        </div>
      </motion.div>
    </SlideShell>
  );
}
