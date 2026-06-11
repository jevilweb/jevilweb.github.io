import { portfolioData } from "@/data/portfolioData";
import { Icon } from "@/components/Icon";

export function Footer() {
  const { profile, socialLinks } = portfolioData;
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-tight py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <div className="text-base font-semibold text-foreground">{profile.name}</div>
            <div className="text-xs text-muted-foreground">{profile.role}</div>
          </div>
          <div className="flex items-center gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Icon name={s.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <div>© {new Date().getFullYear()} {profile.name}. All rights reserved.</div>
          <div>Built with React, TanStack Start, Tailwind & Framer Motion.</div>
        </div>
      </div>
    </footer>
  );
}
