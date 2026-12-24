import { ArrowDown, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile, socials } from "@/content/portfolio";

import { SocialIcon } from "./shared";

// Fixed layout of a small neural network, drawn behind the hero.
const layers = [
  [90, 210, 330, 450],
  [50, 150, 250, 350, 450, 550],
  [110, 230, 350, 470],
  [200, 380],
];
const layerX = [60, 240, 420, 600];

function NeuralBackdrop() {
  const lines: { x1: number; y1: number; x2: number; y2: number; key: string }[] = [];
  layers.forEach((layer, i) => {
    const next = layers[i + 1];
    const x1 = layerX[i];
    const x2 = layerX[i + 1];
    if (!next || x1 === undefined || x2 === undefined) return;
    layer.forEach((y1, a) => {
      next.forEach((y2, b) => {
        lines.push({ x1, y1, x2, y2, key: `${i}-${a}-${b}` });
      });
    });
  });

  return (
    <svg
      viewBox="0 0 660 600"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0.5" />
          <stop offset="1" stopColor="var(--primary-glow)" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {lines.map((line) => (
        <line
          key={line.key}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="url(#hero-line)"
          strokeWidth="0.8"
        />
      ))}
      {layers.map((layer, i) =>
        layer.map((y, j) => (
          <circle
            key={`${i}-${j}`}
            cx={layerX[i]}
            cy={y}
            r="5"
            fill={i % 2 === 0 ? "var(--primary)" : "var(--primary-glow)"}
            className="pulse-node"
            style={{ animationDelay: `${(i * 3 + j) * 0.35}s` }}
          />
        )),
      )}
    </svg>
  );
}

function Portrait() {
  return (
    <div className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-[22rem]">
      <div className="absolute -inset-6 rounded-full bg-gradient-primary opacity-25 blur-3xl" />
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <circle
          cx="100"
          cy="100"
          r="98"
          fill="none"
          stroke="var(--primary-glow)"
          strokeOpacity="0.5"
          strokeWidth="0.6"
          strokeDasharray="2 7"
        />
        <circle cx="100" cy="2" r="3" fill="var(--primary-glow)" />
        <circle cx="198" cy="100" r="2" fill="var(--primary)" />
        <circle cx="30" cy="170" r="2.5" fill="var(--primary)" />
      </svg>
      <div className="absolute inset-5 rounded-full bg-gradient-primary p-[2px] shadow-glow">
        <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-full bg-card">
          {profile.photoUrl ? (
            <img
              src={profile.photoUrl}
              alt={`Portrait of ${profile.name}`}
              width={400}
              height={400}
              className="h-full w-full scale-[1.05] object-cover"
              fetchPriority="high"
            />
          ) : (
            <>
              <div className="grid-fade absolute inset-0" />
              <span
                role="img"
                aria-label={`${profile.name} monogram`}
                className="text-gradient relative font-display text-7xl font-bold tracking-tight sm:text-8xl"
              >
                {profile.initials}
              </span>
            </>
          )}
        </div>
      </div>
      <div className="glass absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs text-foreground">
        <span className="pulse-node size-2 rounded-full bg-success" />
        AI Engineer Intern · Ticker Academy
      </div>
    </div>
  );
}

export function Hero() {
  const visibleSocials = socials.filter((social) => social.url);

  return (
    <section id="home" className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-fade absolute inset-0" />
        <div className="aurora absolute -left-40 -top-40 size-[34rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="aurora absolute -right-32 top-24 size-[30rem] rounded-full bg-primary-glow/20 blur-[120px] [animation-delay:-6s]" />
        <div className="absolute inset-y-0 right-0 hidden w-3/5 opacity-40 lg:block">
          <NeuralBackdrop />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-primary-glow">
            <span className="size-1.5 rounded-full bg-primary-glow" />
            Portfolio
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-5 font-mono text-sm text-foreground/90 sm:text-base">{profile.title}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="xl">
              <a href="#projects">
                Explore My Projects
                <ArrowDown />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href={profile.resumeUrl} download={profile.resumeFileName}>
                <Download />
                Download Resume
              </a>
            </Button>
          </div>

          {visibleSocials.length > 0 ? (
            <ul className="mt-10 flex flex-wrap items-center gap-3" aria-label="Social profiles">
              {visibleSocials.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid size-11 place-items-center rounded-full border border-border bg-foreground/5 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-foreground"
                  >
                    <SocialIcon name={social.key} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <Portrait />
      </div>
    </section>
  );
}
