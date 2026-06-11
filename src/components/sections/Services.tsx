import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";
import { Icon } from "@/components/Icon";

export function Services() {
  return (
    <Section id="services" className="bg-surface">
      <SectionHeader eyebrow="Services" title="How I can help your team." subtitle="From product engineering to performance — end-to-end delivery." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioData.services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-elegant transition-all hover:-translate-y-1 hover:shadow-glow"
          >
            <div aria-hidden className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/60 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-lg gradient-brand text-brand-foreground shadow-elegant">
                <Icon name={s.icon} className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
              {s.description && <p className="mt-1.5 text-sm text-muted-foreground">{s.description}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
