import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { portfolioData } from "@/data/portfolioData";

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const display = useTransform(mv, (v) => `${Math.round(v)}${value.replace(/[0-9]/g, "")}`);

  useEffect(() => {
    if (!inView) return;
    const num = parseInt(value.replace(/[^0-9]/g, ""), 10) || 0;
    const controls = animate(mv, num, { duration: 1.4, ease: "easeOut" });
    return controls.stop;
  }, [inView, mv, value]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export function Stats() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-tight grid grid-cols-2 gap-6 py-12 md:grid-cols-4 md:py-16">
        {portfolioData.stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="text-center"
          >
            <div className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              <Counter value={s.value} />
            </div>
            <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
