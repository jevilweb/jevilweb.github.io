import { motion } from "framer-motion";
import { ArrowDown, MapPin, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Icon } from "@/components/Icon";

export function Hero() {
  const { profile, socialLinks } = portfolioData;
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      {/* Ambient hero gradient */}
      <div aria-hidden className="absolute inset-0 gradient-hero pointer-events-none" />
      {/* Floating decorative blobs */}
      <div aria-hidden className="absolute -left-20 top-40 h-72 w-72 rounded-full bg-accent/40 blur-3xl animate-float" />
      <div aria-hidden className="absolute -right-24 top-20 h-80 w-80 rounded-full bg-secondary/40 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container-tight relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted-foreground shadow-elegant">
            <Sparkles className="h-3.5 w-3.5" />
            {profile.availability}
          </div>

          <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {profile.name.split(" ")[0]}{" "}
            <span className="text-gradient">{profile.name.split(" ").slice(1).join(" ")}</span>
          </h1>

          <p className="mt-4 text-base text-muted-foreground md:text-lg">{profile.role}</p>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-sm text-muted-foreground/90 md:text-base">
            {profile.tagline}
          </p>

          <div className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" /> {profile.location}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md gradient-brand px-5 py-2.5 text-sm font-medium text-brand-foreground shadow-elegant transition-transform hover:scale-[1.03]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Hire Me
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-foreground hover:shadow-elegant"
              >
                <Icon name={s.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ y: { duration: 2, repeat: Infinity }, opacity: { duration: 0.8, delay: 0.5 } }}
          className="mx-auto mt-16 grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted-foreground"
          aria-label="Scroll down"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}
