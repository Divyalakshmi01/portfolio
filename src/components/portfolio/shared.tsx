import { useEffect, useRef, useState, type ReactNode } from "react";
import { Linkedin } from "lucide-react";
import { siGithub, siInstagram, siMedium, siQuora, siReddit, siSubstack, siX } from "simple-icons";

import type { SocialKey } from "@/content/portfolio";
import { cn } from "@/lib/utils";

/** Fades its content in the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-shown={shown}
      className={cn("reveal", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-primary-glow">
        <span className="text-muted-foreground">{index}</span>
        <span className="h-px w-8 bg-gradient-primary" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative px-5 py-20 sm:px-8 sm:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-foreground/5 px-3 py-1 text-sm text-foreground/90",
        className,
      )}
    >
      {children}
    </span>
  );
}

const brandPaths: Record<Exclude<SocialKey, "linkedin">, string> = {
  github: siGithub.path,
  twitter: siX.path,
  instagram: siInstagram.path,
  substack: siSubstack.path,
  medium: siMedium.path,
  quora: siQuora.path,
  reddit: siReddit.path,
};

export function SocialIcon({ name, className }: { name: SocialKey; className?: string }) {
  if (name === "linkedin") return <Linkedin className={className} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={brandPaths[name]} />
    </svg>
  );
}
