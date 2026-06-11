import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function Gallery() {
  return (
    <Section id="gallery">
      <SectionHeader eyebrow="Gallery" title="Behind the screens." subtitle="Snapshots from talks, teams and travel." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {portfolioData.gallery.map((g, i) => (
          <motion.div
            key={g + i}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className={`relative overflow-hidden rounded-xl border border-border bg-card ${
              i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"
            }`}
          >
            <div className="absolute inset-0 gradient-brand opacity-80" />
            <div className="absolute inset-0 grid place-items-center text-xs font-medium uppercase tracking-wider text-brand-foreground/90">
              Image {i + 1}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
