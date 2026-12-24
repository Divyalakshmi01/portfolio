import { ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { projects, type ProjectArt } from "@/content/portfolio";

import { Chip, Reveal, Section, SectionHeading, SocialIcon } from "./shared";

// Illustrations, not screenshots: they stand in until real project images are added.
function ProjectVisual({ art }: { art: ProjectArt }) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-card">
      <div className="grid-fade absolute inset-0" />
      <div className="absolute -left-10 -top-10 size-48 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -bottom-12 -right-8 size-48 rounded-full bg-primary-glow/25 blur-3xl" />
      <svg viewBox="0 0 320 180" className="relative h-full w-full" fill="none" aria-hidden="true">
        {art === "vision" ? (
          <>
            <path
              d="M160 44c10 18 30 28 30 54a30 30 0 0 1-60 0c0-12 6-20 12-27 2 10 8 14 12 14-4-16 0-30 6-41Z"
              stroke="var(--primary)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M160 96c5 7 10 10 10 18a10 10 0 0 1-20 0c0-7 5-11 10-18Z"
              fill="var(--primary-glow)"
              fillOpacity="0.7"
            />
            {[
              "M104 30h-14v14",
              "M216 30h14v14",
              "M104 150h-14v-14",
              "M216 150h14v-14",
            ].map((d) => (
              <path key={d} d={d} stroke="var(--primary-glow)" strokeWidth="2" strokeLinecap="round" />
            ))}
            <line
              x1="90"
              y1="90"
              x2="230"
              y2="90"
              stroke="var(--primary-glow)"
              strokeOpacity="0.35"
              strokeDasharray="3 5"
            />
          </>
        ) : art === "clustering" ? (
          <>
            {[
              [94, 66, 50, 36, -18],
              [224, 62, 46, 34, 16],
              [160, 132, 50, 30, 0],
            ].map(([cx, cy, rx, ry, rotate]) => (
              <ellipse
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                rx={rx}
                ry={ry}
                transform={`rotate(${rotate} ${cx} ${cy})`}
                stroke="var(--primary)"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />
            ))}
            {[
              [66, 72],
              [82, 48],
              [102, 62],
              [118, 82],
              [92, 88],
              [198, 52],
              [216, 76],
              [232, 44],
              [248, 68],
              [132, 128],
              [150, 112],
              [170, 126],
              [184, 144],
              [150, 148],
            ].map(([cx, cy]) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="5"
                fill="var(--primary-glow)"
                fillOpacity="0.85"
              />
            ))}
          </>
        ) : (
          <>
            {[
              [60, 128],
              [92, 112],
              [118, 118],
              [146, 92],
              [176, 96],
              [204, 70],
              [232, 62],
              [258, 44],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="var(--primary-glow)" fillOpacity="0.8" />
            ))}
            <path d="M48 138 272 40" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
            <path d="M48 30v120h224" stroke="var(--foreground)" strokeOpacity="0.25" strokeWidth="1.5" />
          </>
        )}
      </svg>
    </div>
  );
}

function ProjectLink({ url, label, icon }: { url: string; label: string; icon: "github" | "demo" }) {
  const glyph =
    icon === "github" ? <SocialIcon name="github" className="size-4" /> : <ExternalLink aria-hidden="true" />;
  if (!url) return null;
  return (
    <Button asChild variant={icon === "github" ? "glass" : "hero"} size="pill">
      <a href={url} target="_blank" rel="noopener noreferrer">
        {glyph}
        {label}
      </a>
    </Button>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        index="03"
        eyebrow="Projects"
        title="Projects"
        description="What I've built so far, with more on the way as I keep learning."
      />
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 100} className="h-full">
            <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
              <ProjectVisual art={project.art} />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary-glow">
                  {project.context}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">{project.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{project.description}</p>

                {project.features.length > 0 ? (
                  <>
                    <h4 className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Key features
                    </h4>
                    <ul className="mt-3 space-y-2 text-base text-foreground/90">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex gap-3">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gradient-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}

                <h4 className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Technologies
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.length > 0 ? (
                    project.technologies.map((tech) => (
                      <li key={tech}>
                        <Chip>{tech}</Chip>
                      </li>
                    ))
                  ) : (
                    <li>
                      <Chip className="border-dashed border-input bg-transparent text-muted-foreground">
                        To be added
                      </Chip>
                    </li>
                  )}
                </ul>

                {project.githubUrl || project.demoUrl ? (
                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    <ProjectLink url={project.githubUrl} label="GitHub" icon="github" />
                    <ProjectLink url={project.demoUrl} label="Live demo" icon="demo" />
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
