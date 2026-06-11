import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeader eyebrow="Testimonials" title="Kind words from clients." />
      <div className="grid gap-5 md:grid-cols-3">
        {portfolioData.testimonials.map((t, i) => (
          <motion.figure
            key={t.name + i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="relative rounded-xl border border-border bg-card p-6 shadow-elegant"
          >
            <Quote className="h-6 w-6 text-muted-foreground/50" />
            <blockquote className="mt-3 text-sm leading-relaxed text-foreground">"{t.review}"</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-full gradient-brand text-xs font-semibold text-brand-foreground">
                {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.company}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
