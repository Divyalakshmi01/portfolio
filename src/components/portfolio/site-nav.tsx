import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navLinks, profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl border border-primary/50 bg-card font-display text-sm font-bold">
            {profile.photoUrl ? (
              <img src={profile.photoUrl} alt={`${profile.name} logo`} width={36} height={36} className="size-full object-cover" />
            ) : (
              <span className="text-gradient">{profile.initials}</span>
            )}
          </span>
          <span className="truncate font-display text-sm font-semibold text-foreground xl:hidden 2xl:inline">
            Divya Lakshmi
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "true" : undefined}
              className={cn(
                "rounded-full px-3 py-2 text-sm transition-colors",
                active === link.id
                  ? "bg-foreground/10 text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="hero" size="pill" className="hidden sm:inline-flex">
            <a href={profile.resumeUrl} download={profile.resumeFileName}>
              <Download />
              Download Resume
            </a>
          </Button>
          <Button
            variant="glass"
            size="icon"
            className="rounded-full xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open ? (
        <nav aria-label="Mobile" className="border-t border-border px-5 pb-6 pt-3 sm:px-8 xl:hidden">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-3 text-base transition-colors",
                    active === link.id
                      ? "bg-foreground/10 text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="hero" size="pill" className="mt-4 w-full sm:hidden">
            <a href={profile.resumeUrl} download={profile.resumeFileName}>
              <Download />
              Download Resume
            </a>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
