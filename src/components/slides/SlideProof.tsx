import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Info } from "lucide-react";
import SlideShell from "./SlideShell";

interface ProofItem {
  value: string;
  label: string;
  color: string;
  method: string;
  formula: string;
  source: string;
}

const proofItems: ProofItem[] = [
  {
    value: "+45M DT",
    label: "Marché de la douleur / an",
    color: "from-amber-500/20 to-amber-600/10",
    method: "Estimation conservatrice bottom-up",
    formula: "2 000 cabinets × 15 démarches/sem × 5% taux pénalité × 300 DT moy. × 52 semaines",
    source: "Source : Ordre National des Experts-Comptables (OECT) + hypothèse terrain validée pilotes S1",
  },
  {
    value: "36×",
    label: "Ratio LTV / CAC",
    color: "from-gold/20 to-gold/10",
    method: "Calcul SaaS standard",
    formula: "LTV = 50 DT/mois × 72 mois (6 ans lock-in archive) = 3 600 DT\nCAC = 100 DT (canal OECT + parrainage)\nRatio = 3 600 ÷ 100 = 36×",
    source: "Source : Benchmark SaaS B2B — LTV/CAC > 3× = viable, > 10× = excellent (Canvas Architect)",
  },
  {
    value: "65 cabinets",
    label: "Break-even à M+8",
    color: "from-emerald-500/20 to-emerald-600/10",
    method: "Seuil de rentabilité opérationnelle",
    formula: "Charges fixes/mois : ~6 000 DT\nMRR par cabinet : 50 DT (base) + variable\n65 × 50 DT = 3 250 DT + add-ons ≈ 6 000 DT\nSoit 3,25% du marché total de 2 000 cabinets",
    source: "Source : Projection financière Smart Idara — Canvas Architect Méthodologie P6.1",
  },
  {
    value: "8.55/10",
    label: "Health Score Business Model",
    color: "from-blue-500/20 to-blue-600/10",
    method: "Formule pondérée Canvas Architect",
    formula: "Rétention 30% × 9 = 2.70\nCroissance MRR 25% × 8 = 2.00\nARPU 20% × 8 = 1.60\nCAC 15% × 8 = 1.20\nLTV/CAC 10% × 10 = 1.00\nTotal = 8.55/10",
    source: "Source : Méthodologie Canvas Architect (13 étapes) — Score INVESTOR READY",
  },
  {
    value: "10/20",
    label: "Pilotes prêts à payer S1",
    color: "from-purple-500/20 to-purple-600/10",
    method: "Test Willingness-To-Pay terrain",
    formula: "Groupe WhatsApp Premium envoyé à 20 cabinets pilotes identifiés à Sfax\nOffre symbolique 10 DT/mois\n10 cabinets ont payé spontanément sans demander de réduction",
    source: "Source : Test terrain direct — Sfax Route de Teniour & Gremda, Semaines 1-2",
  },
  {
    value: "12–18 mois",
    label: "Barrière à l'entrée concurrents",
    color: "from-red-500/20 to-red-600/10",
    method: "Analyse moat défensif à 3 couches",
    formula: "Couche 1 : Intégration API TunTrust/ANCE = partenariat institutionnel (4–6 mois)\nCouche 2 : Accord Ordre CEC Sfax = processus institutionnel (3–6 mois)\nCouche 3 : Base data comportementale = irréplicable sans volume",
    source: "Source : Analyse concurrentielle Smart Idara — Rapport Stratégique Avril 2026",
  },
];

export default function SlideProof() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <SlideShell
      eyebrow="Preuves & Méthodes"
      title={<>Chaque chiffre a une <span className="gold-text italic">source vérifiable.</span></>}
      subtitle="Survolez n'importe quelle valeur pour voir la formule exacte et la méthode de calcul."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {proofItems.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}
          >
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={`glass relative w-full overflow-hidden rounded-2xl bg-gradient-to-br ${item.color} p-5 text-left transition-all hover:border-gold/40 hover:shadow-glow`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="display text-3xl font-bold gold-text md:text-4xl">{item.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate">{item.label}</div>
                </div>
                <Info className="h-4 w-4 flex-shrink-0 text-gold-bright" />
              </div>

              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-4 space-y-2 border-t border-gold/20 pt-3"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-bright">
                      {item.method}
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-[11px] leading-relaxed text-slate">
                      {item.formula}
                    </pre>
                    <div className="text-[10px] italic text-slate-dim">{item.source}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}
        className="glass-strong mt-8 rounded-3xl p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h4 className="display text-lg font-semibold">Méthodologie globale</h4>
            <p className="text-xs text-slate-dim">Canvas Architect — 13 étapes · Faiez Ghorbel</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Bottom-up market sizing", "Terrain validation S1", "SaaS benchmark LTV/CAC", "Weighted scoring model"].map(tag => (
              <span key={tag} className="rounded-full border border-gold/30 bg-background-deep/60 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold-bright">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-slate">
          Toutes les estimations sont conservatrices et seront validées terrain avec les 20 cabinets pilotes de Sfax.
          Le seul chiffre non encore validé est le taux de pénalité moyen — l'OMTM (
          <span className="text-gold-bright">1 500 logs certifiés/mois à M+6</span>) nous donnera la mesure réelle.
        </p>
      </motion.div>
    </SlideShell>
  );
}
