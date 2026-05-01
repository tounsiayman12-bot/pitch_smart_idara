import { motion } from "framer-motion";
import { ReactNode } from "react";
import logo from "@/assets/logo.png";

interface Props {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
}

export default function SlideShell({ eyebrow, title, subtitle, children }: Props) {
  return (
    <div className="relative h-full w-full overflow-y-auto px-6 py-12 md:px-12 md:py-16">
      {/* Logo watermark on every slide */}
      <motion.img
        src={logo}
        alt="Smart Idara"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute right-4 top-4 z-10 h-20 w-auto object-contain opacity-95 drop-shadow-[0_6px_24px_hsl(43_53%_54%/0.4)] md:right-10 md:top-8 md:h-28 lg:h-32"
      />
      <div className="mx-auto flex max-w-7xl flex-col">
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="chip mb-5">{eyebrow}</span>
          <h2 className="display max-w-4xl text-balance text-4xl font-light leading-[1.1] md:text-6xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-5 max-w-3xl text-balance text-base text-slate md:text-lg">{subtitle}</p>
          )}
          <div className="gold-line mt-8 w-32" />
        </motion.div>
        <div>{children}</div>
      </div>
    </div>
  );
}
