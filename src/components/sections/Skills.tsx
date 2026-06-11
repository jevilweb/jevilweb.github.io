import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function Skills() {
  return (
    <Section id="skills" className="bg-surface">
      <SectionHeader eyebrow="Skills" title="Tools I use to ship great products." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {portfolioData.skills.map((group, i) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="group relative rounded-xl border border-border bg-card p-5 shadow-elegant transition-transform hover:-translate-y-1"
          >
            <div className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">{group.category}</div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((it) => (
                <span key={it} className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground">
                  {it}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tech Stack marquee */}
      <div className="relative mt-14 overflow-hidden rounded-xl border border-border bg-card py-6">
        <div className="flex animate-[scroll_30s_linear_infinite] gap-10 whitespace-nowrap text-sm font-medium text-muted-foreground">
          {[...portfolioData.techStack, ...portfolioData.techStack].map((t, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" /> {t}
            </span>
          ))}
        </div>
        <style>{`@keyframes scroll { to { transform: translateX(-50%); } }`}</style>
      </div>
    </Section>
  );
}
