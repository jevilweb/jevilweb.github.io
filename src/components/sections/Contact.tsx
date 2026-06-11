import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Section, SectionHeader } from "@/components/SectionHeader";

export function Contact() {
  const [sent, setSent] = useState(false);
  const { profile } = portfolioData;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Replace with real submission (API route / email service) when ready.
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <Section id="contact" className="bg-surface">
      <SectionHeader eyebrow="Contact" title="Let's build something great." subtitle="Available for freelance, contract and full-time opportunities." />
      <div className="grid gap-8 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="md:col-span-2 space-y-3"
        >
          <InfoRow icon={<Mail className="h-4 w-4" />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
          <InfoRow icon={<Phone className="h-4 w-4" />} label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, "")}`} />
          <InfoRow icon={<MapPin className="h-4 w-4" />} label="Location" value={profile.location} />

          <div className="rounded-xl border border-border bg-card p-5 shadow-elegant">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Availability</div>
            <div className="mt-1 flex items-center gap-2 text-sm text-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="md:col-span-3 space-y-4 rounded-xl border border-border bg-card p-6 shadow-elegant"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <Field label="Subject" name="subject" />
          <Field label="Message" name="message" as="textarea" rows={5} required />
          <button
            type="submit"
            disabled={sent}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md gradient-brand px-5 py-3 text-sm font-medium text-brand-foreground shadow-elegant transition-transform hover:scale-[1.01] disabled:opacity-80"
          >
            {sent ? (<><Check className="h-4 w-4" /> Message Sent</>) : (<><Send className="h-4 w-4" /> Send Message</>)}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function InfoRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-elegant transition-colors hover:bg-accent">
      <span className="grid h-10 w-10 place-items-center rounded-lg gradient-brand text-brand-foreground">{icon}</span>
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-sm text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}

function Field({
  label, name, as = "input", type = "text", rows, required,
}: {
  label: string; name: string; as?: "input" | "textarea"; type?: string; rows?: number; required?: boolean;
}) {
  const cls =
    "w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring";
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}{required && " *"}</span>
      {as === "textarea" ? (
        <textarea name={name} rows={rows} required={required} className={cls} />
      ) : (
        <input name={name} type={type} required={required} className={cls} />
      )}
    </label>
  );
}
