import { motion } from "framer-motion";

interface Skill { label: string; value: number; }

export default function RadarChart({ skills }: { skills: Skill[] }) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const R = 78;
  const n = skills.length;

  const point = (i: number, value: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = (value / 100) * R;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r] as const;
  };

  const axisPoint = (i: number, scale = 1) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [cx + Math.cos(angle) * R * scale, cy + Math.sin(angle) * R * scale] as const;
  };

  const polygonPath = skills.map((s, i) => point(i, s.value).join(",")).join(" ");

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Grid rings */}
        {[0.25, 0.5, 0.75, 1].map((s) => (
          <polygon
            key={s}
            points={skills.map((_, i) => axisPoint(i, s).join(",")).join(" ")}
            fill="none"
            stroke="hsl(var(--border))"
            strokeOpacity={0.45}
            strokeWidth={1}
          />
        ))}
        {/* Axes */}
        {skills.map((_, i) => {
          const [x, y] = axisPoint(i);
          return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="hsl(var(--border))" strokeOpacity={0.35} />;
        })}
        {/* Data polygon */}
        <motion.polygon
          initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          points={polygonPath}
          fill="hsl(var(--gold) / 0.25)"
          stroke="hsl(var(--gold))"
          strokeWidth={1.5}
          filter="drop-shadow(0 0 8px hsl(43 53% 54% / 0.5))"
        />
        {/* Points */}
        {skills.map((s, i) => {
          const [x, y] = point(i, s.value);
          return <circle key={i} cx={x} cy={y} r={2.5} fill="hsl(var(--gold-bright))" />;
        })}
        {/* Labels */}
        {skills.map((s, i) => {
          const [x, y] = axisPoint(i, 1.22);
          return (
            <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
              className="fill-slate" style={{ fontSize: 9, letterSpacing: "0.05em" }}>
              {s.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
