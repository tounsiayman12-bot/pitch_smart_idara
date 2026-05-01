import { motion } from "framer-motion";
import { AlertTriangle, FileX, EyeOff } from "lucide-react";
import SlideShell from "./SlideShell";
import PainChart from "../charts/PainChart";

const problems = [
  { icon: AlertTriangle, n: "01", title: "Insécurité juridique",
    body: "Pénalités automatiques (Dariba, CNSS) sans preuve de bonne foi. La parole du comptable contre celle de l'État —",
    em: "le comptable perd toujours." },
  { icon: FileX, n: "02", title: "Preuves non opposables",
    body: "Photos WhatsApp, registres papier : aucune valeur juridique.",
    em: "Zéro défense possible devant un juge ou un contrôleur." },
  { icon: EyeOff, n: "03", title: "Black-box opérationnelle",
    body: "« Réseau taya7 », « arja3 ghodwa », « naqsek warqa » — aucun suivi terrain.",
    em: "Aucune visibilité sur l'activité coursiers." },
];

export default function SlideProblem() {
  return (
    <SlideShell eyebrow="Le Problème" title={<>Un arbitraire administratif <span className="gold-text italic">qui coûte des millions</span></>}
      subtitle={<><span className="gold-text font-semibold">+45M DT</span> perdus chaque année par les cabinets tunisiens en pénalités injustifiées</>}>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <PainChart />
        </div>
        <div className="grid gap-4 lg:col-span-3">
          {problems.map((p, i) => (
            <motion.div key={p.n}
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }} transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass group flex gap-4 rounded-2xl p-5 transition-all hover:border-gold/40 hover:shadow-glow"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold-bright ring-1 ring-gold/30">
                <p.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="mb-1 flex items-center gap-3">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-slate-dim">Problème {p.n}</span>
                </div>
                <h3 className="display text-2xl font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {p.body} <span className="font-semibold text-foreground">{p.em}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.blockquote
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mt-10 border-l-2 border-gold pl-5 italic text-slate"
      >
        « Smart Idara ne vend pas de l'information. Elle vend <span className="gold-text font-semibold not-italic">l'Impunité Logistique</span>. »
      </motion.blockquote>
    </SlideShell>
  );
}
