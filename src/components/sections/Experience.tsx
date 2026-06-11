import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader eyebrow="Experience" title="7+ years across enterprise & SaaS." />
      <div className="relative mx-auto max-w-3xl">
        <div aria-hidden className="absolute left-4 top-2 bottom-2 w-px bg-border md:left-1/2" />
        {portfolioData.experience.map((e, i) => (
          <motion.div
            key={`${e.company}-${e.role}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className={`relative mb-8 grid md:grid-cols-2 md:gap-10 ${i % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"}`}
          >
            <div className="md:text-right">
              <div className="ml-10 md:ml-0">
                <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <Briefcase className="h-3.5 w-3.5" /> {e.period}
                </div>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">{e.role}</h3>
                <div className="text-sm text-muted-foreground">{e.company}</div>
                <p className="mt-2 text-sm text-muted-foreground">{e.description}</p>
              </div>
            </div>
            <span aria-hidden className="absolute left-4 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full gradient-brand ring-4 ring-background md:left-1/2" />
            <div className="hidden md:block" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
