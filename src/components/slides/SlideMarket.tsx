import { motion } from "framer-motion";
import { useState } from "react";
import SlideShell from "./SlideShell";

const market = [
  { id: "TAM", label: "TAM", title: "MENA", value: "50 000+ cabinets", note: "> 30M DT/an", r: 150, color: "hsl(217 60% 30%)" },
  { id: "SAM", label: "SAM", title: "Tunisie", value: "4 000 cabinets", note: "2.4M DT/an", r: 95, color: "hsl(217 50% 45%)" },
  { id: "SOM", label: "SOM", title: "Sfax · Beachhead An 1", value: "100 cabinets", note: "120K DT", r: 50, color: "hsl(43 53% 54%)" },
];

const validation = [
  { v: "2 000+", l: "Cabinets actifs Tunisie" },
  { v: "15–30", l: "Démarches / sem." },
  { v: "+45M DT", l: "Pénalités évitables" },
  { v: "3,25%", l: "Break-even requis" },
  { v: "10/20", l: "Pilotes prêts à payer dès S1" },
  { v: "36×", l: "LTV / CAC" },
];

const mrr = [
  { m: "M+1", v: 1 }, { m: "M+3", v: 3 }, { m: "M+6", v: 6 },
  { m: "M+8", v: 9 }, { m: "M+12", v: 20 }, { m: "M+18", v: 40 },
];

export default function SlideMarket() {
  const [hover, setHover] = useState<string | null>("SOM");
  const focused = market.find(m => m.id === hover) ?? market[2];
  const maxMrr = 40;

  return (
    <SlideShell
      eyebrow="Opportunité & Marché"
      title={<>Une fenêtre ouverte sur un <span className="gold-text italic">marché de douleur</span> structurel</>}
      subtitle="5% du marché suffit pour atteindre la rentabilité. Le MENA est le relais de croissance."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Concentric circles */}
        <div className="glass-strong relative flex flex-col items-center rounded-3xl p-6">
          <div className="mb-4 flex w-full items-center justify-between">
            <span className="chip">TAM · SAM · SOM</span>
            <span className="text-[11px] text-slate-dim">Survolez les cercles</span>
          </div>

          <div className="relative grid w-full place-items-center" style={{ minHeight: 340 }}>
            <svg viewBox="0 0 360 340" className="h-full w-full max-w-md">
              <defs>
                <radialGradient id="ringGlow" cx="50%" cy="50%">
                  <stop offset="0%" stopColor="hsl(43 53% 54% / 0.0)" />
                  <stop offset="100%" stopColor="hsl(43 53% 54% / 0.15)" />
                </radialGradient>
              </defs>
              <circle cx="180" cy="170" r="150" fill="url(#ringGlow)" />
              {market.map((m, i) => (
                <motion.g
                  key={m.id}
                  initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.7 }}
                  style={{ transformOrigin: "180px 170px" }}
                >
                  <circle
                    cx="180" cy="170" r={m.r}
                    fill={m.color}
                    fillOpacity={hover === m.id ? 0.35 : 0.18}
                    stroke={m.id === "SOM" ? "hsl(43 80% 65%)" : "hsl(43 53% 54% / 0.4)"}
                    strokeWidth={hover === m.id ? 2 : 1}
                    style={{ cursor: "pointer", transition: "all 0.4s" }}
                    onMouseEnter={() => setHover(m.id)}
                    onFocus={() => setHover(m.id)}
                    tabIndex={0}
                  />
                  <text x="180" y={170 - m.r + 18} textAnchor="middle"
                    className="pointer-events-none fill-gold-bright font-bold"
                    style={{ fontSize: 12, letterSpacing: "0.2em" }}>
                    {m.label}
                  </text>
                </motion.g>
              ))}
              <circle cx="180" cy="170" r="3" fill="hsl(43 80% 65%)" />
            </svg>

            {/* Tooltip */}
            <motion.div
              key={focused.id}
              initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
              className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-xl border border-gold/30 bg-background-deep/90 px-4 py-2 text-center backdrop-blur"
            >
              <div className="text-[10px] uppercase tracking-[0.25em] text-slate-dim">{focused.label} · {focused.title}</div>
              <div className="display text-xl font-bold gold-text">{focused.value}</div>
              <div className="text-[11px] text-slate">{focused.note}</div>
            </motion.div>
          </div>
        </div>

        {/* Validation grid */}
        <div className="glass rounded-3xl p-6">
          <span className="chip">Validation Terrain</span>
          <h3 className="display mt-3 text-2xl font-semibold">Signaux marché</h3>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {validation.map((v, i) => (
              <motion.div key={v.l}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="rounded-xl border border-border/70 bg-background-deep/50 p-3"
              >
                <div className="display text-xl font-bold text-foreground">{v.v}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-slate">{v.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* MRR projection */}
      <div className="glass-strong mt-6 rounded-3xl p-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="chip">Projection MRR</span>
            <h3 className="display mt-2 text-2xl font-semibold">De 1K à 40K DT en 18 mois</h3>
          </div>
          <div className="text-right text-[11px] uppercase tracking-[0.2em] text-slate">
            Break-even <span className="text-gold-bright">M+8</span> · 65 cabinets
          </div>
        </div>

        <div className="flex h-44 items-end gap-3">
          {mrr.map((p, i) => (
            <div key={p.m} className="flex flex-1 flex-col items-center gap-2">
              <div className="display text-xs font-bold text-gold-bright">{p.v}K</div>
              <motion.div
                initial={{ height: 0 }} whileInView={{ height: `${(p.v / maxMrr) * 100}%` }}
                viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.08 }}
                className={`w-full rounded-t-md ${p.m === "M+8" ? "bg-gradient-gold shadow-glow" : "bg-gradient-to-t from-navy-glow/80 to-navy-glow/20"}`}
              />
              <div className="text-[10px] uppercase tracking-wider text-slate">{p.m}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}
