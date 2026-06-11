import { motion } from "framer-motion";
import { GraduationCap, Award, Star } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function Credentials() {
  return (
    <Section id="credentials" className="bg-surface">
      <SectionHeader eyebrow="Credentials" title="Education, certifications & achievements." />
      <div className="grid gap-5 md:grid-cols-3">
        <Card title="Education" icon={<GraduationCap className="h-5 w-5" />}>
          {portfolioData.education.map((e) => (
            <div key={e.degree} className="border-b border-border pb-3 last:border-0 last:pb-0">
              <div className="text-sm font-medium text-foreground">{e.degree}</div>
              <div className="text-xs text-muted-foreground">{e.university}</div>
              <div className="mt-0.5 text-xs text-muted-foreground/80">{e.year}</div>
            </div>
          ))}
        </Card>

        <Card title="Certifications" icon={<Award className="h-5 w-5" />}>
          {portfolioData.certifications.map((c) => (
            <div key={c.title} className="border-b border-border pb-3 last:border-0 last:pb-0">
              <div className="text-sm font-medium text-foreground">{c.title}</div>
              <div className="text-xs text-muted-foreground">{c.issuer} · {c.year}</div>
            </div>
          ))}
        </Card>

        <Card title="Achievements" icon={<Star className="h-5 w-5" />}>
          {portfolioData.achievements.map((a) => (
            <div key={a} className="flex items-start gap-2 text-sm text-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full gradient-brand" />
              {a}
            </div>
          ))}
        </Card>
      </div>
    </Section>
  );
}

function Card({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-border bg-card p-6 shadow-elegant"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-lg gradient-brand text-brand-foreground">{icon}</span>
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
      </div>
      <div className="space-y-3">{children}</div>
    </motion.div>
  );
}
