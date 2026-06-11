import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ExternalLink, Github, Search } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function Projects() {
  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    portfolioData.projects.forEach((p) => p.category && set.add(p.category));
    return Array.from(set);
  }, []);

  const [filter, setFilter] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = portfolioData.projects.filter((p) => {
    const matchCat = filter === "All" || p.category === filter;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  return (
    <Section id="projects">
      <SectionHeader eyebrow="Work" title="Featured projects." subtitle="A selection of recent client and product work." />

      <div className="mb-8 flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                filter === c
                  ? "gradient-brand border-transparent text-brand-foreground"
                  : "border-border bg-surface text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-md border border-border bg-surface py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.article
              layout
              key={p.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-elegant transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="relative aspect-[16/10] overflow-hidden gradient-brand">
                <div className="absolute inset-0 grid place-items-center text-brand-foreground/80 text-lg font-medium tracking-tight">
                  {p.title}
                </div>
                {p.placeholder && (
                  <span className="absolute right-3 top-3 rounded-full bg-background/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-foreground backdrop-blur">
                    Placeholder
                  </span>
                )}
              </div>
              <div className="p-5">
                {p.category && (
                  <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {p.category}
                  </div>
                )}
                <h3 className="text-base font-semibold text-foreground">{p.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.technologies.map((t) => (
                    <span key={t} className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <a href={p.liveUrl} className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:underline">
                    <ExternalLink className="h-3.5 w-3.5" /> Live
                  </a>
                  <a href={p.githubUrl} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
                    <Github className="h-3.5 w-3.5" /> Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted-foreground">No projects match your filters.</p>
      )}
    </Section>
  );
}
