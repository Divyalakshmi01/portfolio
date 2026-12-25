import { useState, type FormEvent } from "react";
import { CheckCircle2, Download, ExternalLink, Loader2, Mail, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { isProfileLink, profile, socials } from "@/content/portfolio";
import { supabase } from "@/integrations/supabase/client";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

import { Reveal, Section, SectionHeading, SocialIcon } from "./shared";

export function Resume() {
  return (
    <Section id="resume">
      <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative space-y-8">
          <div>
            <SectionHeading
              index="07"
              eyebrow="Resume"
              title="My resume"
              description="A one-page summary of my skills, projects, internship and education."
            />
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl">
                <a href={profile.resumeUrl} download={profile.resumeFileName}>
                  <Download />
                  Download Resume
                </a>
              </Button>
              <Button asChild variant="glass" size="xl">
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink />
                  Open PDF
                </a>
              </Button>
            </div>
          </div>
          <Reveal>
            <iframe
              src={profile.resumeUrl}
              title={`${profile.name}'s resume`}
              className="h-[min(80vh,64rem)] min-h-[36rem] w-full rounded-xl border border-border bg-white shadow-glow"
            >
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                Open the résumé PDF
              </a>
            </iframe>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

const emptyForm: ContactInput = { name: "", email: "", subject: "", message: "" };
type FieldErrors = Partial<Record<keyof ContactInput, string>>;

function ContactForm() {
  const [values, setValues] = useState<ContactInput>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "sent_unarchived" | "failed">(
    "idle",
  );

  const update = (field: keyof ContactInput, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const { [field]: _removed, ...rest } = current;
      return rest;
    });
    if (status === "failed") setStatus("idle");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (
          (field === "name" || field === "email" || field === "subject" || field === "message") &&
          !next[field]
        ) {
          next[field] = issue.message;
        }
      }
      setErrors(next);
      return;
    }

    setStatus("sending");
    let emailResponse: Response;
    try {
      emailResponse = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
    } catch (error) {
      console.error("Contact message could not be submitted for email delivery", error);
      setStatus("failed");
      return;
    }
    if (!emailResponse.ok) {
      console.error("Contact message was not accepted for email delivery", emailResponse.status);
      setStatus("failed");
      return;
    }

    const { error } = await supabase.from("contact_messages").insert(parsed.data);
    if (error) {
      console.error("Contact message was emailed but could not be archived", error.message);
      setValues(emptyForm);
      setStatus("sent_unarchived");
      return;
    }
    setValues(emptyForm);
    setStatus("sent");
  };

  if (status === "sent" || status === "sent_unarchived") {
    return (
      <div
        role="status"
        className="glass grid h-full place-items-center rounded-2xl p-8 text-center"
      >
        <div>
          <CheckCircle2 className="mx-auto size-12 text-success" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-semibold text-foreground">Message sent</h3>
          <p className="mt-2 text-base text-muted-foreground">
            {status === "sent_unarchived"
              ? "Your message was sent, but we couldn't save an archive. I'll get back to you soon."
              : "Thank you for reaching out. I'll get back to you soon."}
          </p>
          <Button variant="glass" size="pill" className="mt-6" onClick={() => setStatus("idle")}>
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  const field = (name: keyof ContactInput) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: "h-11 border-input bg-background/40 text-base md:text-base",
  });
  const errorText = (name: keyof ContactInput) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="glass space-y-5 rounded-2xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            {...field("name")}
            autoComplete="name"
            maxLength={100}
            onChange={(event) => update("name", event.target.value)}
          />
          {errorText("name")}
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            {...field("email")}
            type="email"
            autoComplete="email"
            maxLength={255}
            onChange={(event) => update("email", event.target.value)}
          />
          {errorText("email")}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-subject">Subject</Label>
        <Input
          {...field("subject")}
          maxLength={150}
          onChange={(event) => update("subject", event.target.value)}
        />
        {errorText("subject")}
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          {...field("message")}
          rows={6}
          maxLength={2000}
          className="border-input bg-background/40 text-base md:text-base"
          onChange={(event) => update("message", event.target.value)}
        />
        {errorText("message")}
      </div>

      {status === "failed" ? (
        <p
          role="alert"
          className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          Your message could not be sent. Please try again, or email me directly.
        </p>
      ) : null}

      <Button
        type="submit"
        variant="hero"
        size="xl"
        disabled={status === "sending"}
        className="w-full sm:w-auto"
      >
        {status === "sending" ? <Loader2 className="animate-spin" /> : <Send />}
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

export function Contact() {
  const links = socials.filter(
    (social) => (social.key === "linkedin" || social.key === "github") && isProfileLink(social.url),
  );

  return (
    <Section id="contact">
      <SectionHeading index="08" eyebrow="Contact" title="Let's connect" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal>
          <ul className="space-y-4">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="glass grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5 transition-colors hover:border-primary/50"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-primary/40 bg-primary/10 text-primary-glow">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Email
                  </span>
                  <span className="block truncate text-base text-foreground">{profile.email}</span>
                </span>
              </a>
            </li>
            {links.map((social) => (
              <li key={social.key}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5 transition-colors hover:border-primary/50"
                >
                  <span className="grid size-11 place-items-center rounded-xl border border-primary/40 bg-primary/10 text-primary-glow">
                    <SocialIcon name={social.key} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {social.label}
                    </span>
                    <span className="block truncate text-base text-foreground">
                      {social.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-5 py-8 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <p>© 2026 {profile.name}</p>
        <a href="#home" className="transition-colors hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  );
}
