import {
  Award,
  BarChart3,
  BrainCircuit,
  Briefcase,
  Code2,
  GraduationCap,
  Network,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import {
  about,
  certifications,
  education,
  experience,
  skillGroups,
  type SkillIcon,
} from "@/content/portfolio";

import { Chip, Reveal, Section, SectionHeading } from "./shared";

export function About() {
  return (
    <Section id="about">
      <SectionHeading index="01" eyebrow="About" title="An engineer growing into AI" />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {about.paragraphs.map((paragraph, i) => (
            <p key={paragraph} className={i === 0 ? "text-foreground" : undefined}>
              {paragraph}
            </p>
          ))}
        </Reveal>
        <Reveal delay={120}>
          <dl className="glass divide-y divide-border rounded-2xl">
            {about.highlights.map((item) => (
              <div key={item.label} className="grid gap-1 px-6 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-[0.18em] text-primary-glow sm:pt-1">
                  {item.label}
                </dt>
                <dd className="text-base text-foreground">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

const skillIcons: Record<SkillIcon, LucideIcon> = {
  code: Code2,
  ml: BrainCircuit,
  data: BarChart3,
  dl: Network,
  genai: Sparkles,
  tools: Wrench,
};

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        index="02"
        eyebrow="Skills"
        title="Technical skills"
        description="The languages, concepts and tools I work with and keep building on."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = skillIcons[group.icon];
          return (
            <Reveal key={group.title} delay={(i % 3) * 90} className="h-full">
              <article className="glass group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-primary/40 bg-primary/10 text-primary-glow transition-colors group-hover:bg-primary/20">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Chip>{skill}</Chip>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading index="04" eyebrow="Experience" title="Work experience" />
      <ol className="relative space-y-10 border-l border-border pl-8 sm:pl-10">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className="relative">
            <span className="absolute -left-[2.85rem] top-1 grid size-9 place-items-center rounded-full border border-primary/50 bg-card text-primary-glow sm:-left-[3.35rem]">
              <Briefcase className="size-4" aria-hidden="true" />
            </span>
            <Reveal>
              <article className="glass rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{job.role}</h3>
                    <p className="mt-1 text-base text-primary-glow">{job.company}</p>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {job.duration}
                  </p>
                </div>
                <h4 className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Responsibilities and contributions
                </h4>
                <ul className="mt-3 space-y-3 text-base leading-relaxed text-foreground/90">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gradient-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {job.technologies.length > 0 ? (
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                    {job.technologies.map((tech) => (
                      <li key={tech}>
                        <Chip>{tech}</Chip>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education">
      <SectionHeading index="05" eyebrow="Education" title="Education" />
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, i) => (
          <Reveal key={item.school} delay={i * 90} className={i === 0 ? "md:col-span-2" : ""}>
            <article
              className={
                i === 0
                  ? "glass relative overflow-hidden rounded-2xl p-6 sm:p-8"
                  : "h-full rounded-2xl border border-border bg-card/40 p-6"
              }
            >
              {i === 0 ? (
                <div className="absolute -right-16 -top-16 size-48 rounded-full bg-primary/20 blur-3xl" />
              ) : null}
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-primary/40 bg-primary/10 text-primary-glow">
                    <GraduationCap className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className={i === 0 ? "text-xl font-semibold sm:text-2xl" : "text-lg font-semibold"}>
                      {item.degree}
                    </h3>
                    {item.field ? <p className="mt-1 text-base text-primary-glow">{item.field}</p> : null}
                    <p className="mt-2 text-base text-muted-foreground">{item.school}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Chip className="font-mono text-xs">{item.years}</Chip>
                  <Chip className="border-primary/40 font-mono text-xs text-primary-glow">{item.result}</Chip>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading index="06" eyebrow="Certifications" title="Certifications and achievements" />
      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map((cert) => (
          <Reveal key={cert.title} className="h-full">
            <article className="glass flex h-full flex-col overflow-hidden rounded-2xl sm:flex-row">
              <div className="relative grid min-h-40 shrink-0 place-items-center overflow-hidden border-b border-border bg-card sm:w-44 sm:border-b-0 sm:border-r">
                {cert.imageUrl ? (
                  <img
                    src={cert.imageUrl}
                    alt={`${cert.title} certificate`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <div className="grid-fade absolute inset-0" />
                    <span className="relative grid size-16 place-items-center rounded-full border border-primary/50 bg-primary/10 text-primary-glow">
                      <Award className="size-7" aria-hidden="true" />
                    </span>
                  </>
                )}
              </div>
              <div className="flex-1 p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary-glow">{cert.kind}</p>
                <h3 className="mt-2 text-lg font-semibold text-foreground">{cert.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {cert.issuer} · {cert.date}
                </p>
                <p className="mt-3 text-base text-foreground/90">{cert.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
