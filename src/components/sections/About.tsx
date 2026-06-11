import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function About() {
  const { profile, achievements } = portfolioData;
  return (
    <Section id="about">
      <SectionHeader eyebrow="About" title="A senior engineer who ships." subtitle="Pragmatic, product-minded and obsessed with quality." />
      <div className="grid items-start gap-10 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2"
        >
          <div className="relative mx-auto aspect-square max-w-xs overflow-hidden rounded-2xl border border-border bg-surface shadow-elegant">
            <div className="absolute inset-0 gradient-brand opacity-90" />
            <div className="absolute inset-0 grid place-items-center text-6xl font-semibold text-brand-foreground">
              {profile.name.split(" ").map((p) => p[0]).join("")}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-3"
        >
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{profile.bio}</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {achievements.map((a) => (
              <li key={a} className="flex items-start gap-2 text-sm text-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full gradient-brand" />
                {a}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
}
