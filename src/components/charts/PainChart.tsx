import { motion } from "framer-motion";

export default function PainChart() {
  const max = 45;
  const idara = 1.8; // ~150 DT/mo * 12 = 1800 DT vs 45M DT loss — visualised proportionally
  return (
    <div className="glass-strong relative h-full overflow-hidden rounded-2xl p-6">
      <div className="mb-1 text-[10px] uppercase tracking-[0.25em] text-slate-dim">Pain vs. Solution</div>
      <h3 className="display mb-6 text-2xl font-semibold">Le coût de l'inaction</h3>

      <div className="space-y-7">
        {/* Pain bar */}
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-sm text-slate">Pertes annuelles cabinets</span>
            <span className="display text-2xl font-bold text-destructive">45M DT</span>
          </div>
          <div className="relative h-7 overflow-hidden rounded-full bg-background-deep ring-1 ring-border">
            <motion.div
              initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-destructive/60 via-destructive to-destructive/80 shadow-[0_0_20px_hsl(0_75%_55%/0.5)]"
            />
            <div className="pointer-events-none absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent_30%,hsl(0_0%_100%/0.18)_50%,transparent_70%)] bg-[length:200%_100%]" />
          </div>
        </div>

        {/* Solution bar */}
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-sm text-slate">Coût Smart Idara / cabinet / an</span>
            <span className="display text-2xl font-bold gold-text">~1.8K DT</span>
          </div>
          <div className="relative h-7 overflow-hidden rounded-full bg-background-deep ring-1 ring-border">
            <motion.div
              initial={{ width: 0 }} whileInView={{ width: `${(idara / max) * 100}%` }} viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-gold shadow-glow"
            />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.1 }}
        className="mt-7 flex items-baseline gap-3 border-t border-border/60 pt-5"
      >
        <span className="display text-5xl font-bold gold-text">36×</span>
        <span className="text-sm text-slate">LTV / CAC — chaque dinar investi en revient 36.</span>
      </motion.div>
    </div>
  );
}
