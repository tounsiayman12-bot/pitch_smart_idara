import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SlideShell from "./SlideShell";
import aymen from "@/assets/aymen.jpg";
import mourad from "@/assets/mourad.jpg";
import oussema from "@/assets/oussema.jpg";

const team = [
  {
    img: aymen,
    initials: "AT",
    name: "Aymen Tounsi",
    role: "CEO · Product Owner",
    tag: "VISIONNAIRE",
    tasks: [
      "Vision produit & stratégie globale",
      "Acquisition clients B2B Sfax",
      "Levée de fonds & relations investisseurs",
      "Pilotage roadmap produit & OKRs",
    ],
  },
  {
    img: mourad,
    initials: "MZ",
    name: "Mourad Znidi",
    role: "CTO · COO",
    tag: "ARCHITECTE",
    tasks: [
      "Architecture MERN Stack & API TunTrust CEV",
      "Geofencing GPS + fallback réseau",
      "Base de données Supabase & backend sécurisé",
      "Dashboards BI & analytics temps réel",
    ],
  },
  {
    img: oussema,
    initials: "OF",
    name: "Oussema Frikha",
    role: "CMO · Growth",
    tag: "STRATÈGE",
    tasks: [
      "Stratégie marketing B2B & contenu LinkedIn",
      "Storytelling & pitch deck investisseurs",
      "Programme pilote 20 cabinets Sfax",
      "Analyse data & mesure ROI campagnes",
    ],
  },
];

export default function SlideTeam() {
  return (
    <SlideShell
      eyebrow="L'Équipe"
      title={<>Trois profils, <span className="gold-text italic">zéro angle mort</span> technique</>}
      subtitle="Équipe 100% data-driven, ancrée à Sfax. Culture BI partagée — unique en early-stage tunisien."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {team.map((m, i) => (
          <motion.article
            key={m.name}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.12, duration: 0.7 }}
            className="glass group relative overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-glow"
          >
            {/* Avatar */}
            <div className="relative mx-auto mb-5 h-32 w-32">
              <div className="absolute inset-0 rounded-full bg-gradient-gold blur-md opacity-50 transition-opacity group-hover:opacity-90" />
              <div className="relative h-32 w-32 overflow-hidden rounded-full ring-2 ring-gold/40 ring-offset-4 ring-offset-card transition-transform duration-500 group-hover:scale-105">
                <img src={m.img} alt={m.name} width={512} height={512} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-background px-3 py-0.5 text-[10px] font-bold tracking-wider text-gold-bright ring-1 ring-gold/40">
                {m.initials}
              </div>
            </div>

            {/* Tag + Name + Role */}
            <header className="text-center">
              <span className="inline-block rounded-full bg-gradient-gold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-foreground shadow-glow">
                {m.tag}
              </span>
              <h3 className="display mt-3 text-2xl font-semibold">{m.name}</h3>
              <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-slate-dim">{m.role}</div>
            </header>

            {/* Tasks */}
            <ul className="mt-5 space-y-2.5">
              {m.tasks.map((task) => (
                <li key={task} className="flex items-start gap-2.5 text-sm text-slate">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-bright" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mt-10 text-center text-sm text-slate-dim"
      >
        Advisor expert-comptable / avocat numérique — recrutement{" "}
        <span className="text-gold-bright">J0–J30</span> (equity ou honoraires réduits)
      </motion.div>
    </SlideShell>
  );
}
