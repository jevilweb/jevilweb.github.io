import { motion } from "framer-motion";
import { Github, Star, BookOpen, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function OpenSource() {
  return (
    <Section id="open-source" className="bg-surface">
      <SectionHeader eyebrow="Open Source & Learning" title="Building in public." />
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Github className="h-4 w-4" /> Open Source
          </h3>
          <div className="space-y-3">
            {portfolioData.openSource.map((o, i) => (
              <motion.a
                key={o.name}
                href={o.url}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-4 shadow-elegant transition-colors hover:bg-accent"
              >
                <div>
                  <div className="text-sm font-semibold text-foreground">{o.name}</div>
                  <div className="text-xs text-muted-foreground">{o.description}</div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3.5 w-3.5" /> {o.stars}
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Sparkles className="h-4 w-4" /> AI Learning Journey
          </h3>
          <div className="space-y-3">
            {portfolioData.aiJourney.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="rounded-lg border border-border bg-card p-4 shadow-elegant"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-foreground">{a.title}</div>
                  <span className="text-[11px] text-muted-foreground">{a.date}</span>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">{a.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <BookOpen className="h-4 w-4" /> Blog · Coming Soon
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {portfolioData.blog.map((b) => (
            <div key={b.title} className="rounded-lg border border-border bg-card p-5 shadow-elegant">
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{b.date}</div>
              <div className="mt-1 text-sm font-semibold text-foreground">{b.title}</div>
              <div className="mt-1 text-xs text-muted-foreground">{b.excerpt}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
