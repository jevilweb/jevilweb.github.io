import { createFileRoute } from "@tanstack/react-router";
import { portfolioData } from "@/data/portfolioData";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Clients } from "@/components/sections/Clients";
import { Testimonials } from "@/components/sections/Testimonials";
import { Credentials } from "@/components/sections/Credentials";
import { Gallery } from "@/components/sections/Gallery";
import { OpenSource } from "@/components/sections/OpenSource";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { LoadingScreen } from "@/components/LoadingScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: portfolioData.seo.title },
      { name: "description", content: portfolioData.seo.description },
      { property: "og:title", content: portfolioData.seo.title },
      { property: "og:description", content: portfolioData.seo.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: portfolioData.seo.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: portfolioData.seo.title },
      { name: "twitter:description", content: portfolioData.seo.description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: portfolioData.profile.name,
          jobTitle: portfolioData.profile.role,
          email: `mailto:${portfolioData.profile.email}`,
          telephone: portfolioData.profile.phone,
          address: {
            "@type": "PostalAddress",
            addressLocality: portfolioData.profile.location,
          },
          sameAs: portfolioData.socialLinks.map((s) => s.url),
          description: portfolioData.profile.bio,
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Experience />
        <Services />
        <Projects />
        <Clients />
        <Testimonials />
        <Credentials />
        <Gallery />
        <OpenSource />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
