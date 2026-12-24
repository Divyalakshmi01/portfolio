import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/portfolio/hero";
import { Projects } from "@/components/portfolio/projects";
import { Contact, Resume, SiteFooter } from "@/components/portfolio/resume-contact";
import { About, Certifications, Education, Experience, Skills } from "@/components/portfolio/sections";
import { SiteNav } from "@/components/portfolio/site-nav";

const title = "Divya Lakshmi Penuboyina — AI Engineer";
const description =
  "Portfolio of Divya Lakshmi Penuboyina, an aspiring AI Engineer working with Python, Machine Learning and Deep Learning.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Resume />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
