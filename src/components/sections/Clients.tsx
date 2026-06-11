import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function Clients() {
  return (
    <Section id="clients" className="bg-surface">
      <SectionHeader eyebrow="Trusted by" title="Teams I've worked with." />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
        {portfolioData.clientLogos.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            className="grid h-16 place-items-center rounded-lg border border-border bg-card text-sm font-semibold tracking-wide text-muted-foreground transition-colors hover:text-foreground"
          >
            {c.name}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
