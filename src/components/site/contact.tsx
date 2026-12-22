import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { Check, Facebook, Instagram, Mail, Phone, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Container, Kicker, Reveal, SectionTitle } from "@/components/site/reveal";
import { OFFER_PAGES, PROJECT_TYPES, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Tell us who to reply to."),
  email: z.string().email("A real email helps us send the brief back."),
  type: z.string().min(1, "Pick a project type."),
  location: z.string().min(2, "Where are we flying?"),
  message: z.string().min(12, "A few lines on the shoot is enough."),
});

type Fields = z.infer<typeof schema>;

const empty: Fields = {
  name: "",
  email: "",
  type: "Hotel & Tourism",
  location: "",
  message: "",
};

export function Contact() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [botField, setBotField] = useState("");

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(fields);
    if (!parsed.success) {
      const next: Partial<Record<keyof Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !next[key as keyof Fields]) {
          next[key as keyof Fields] = issue.message;
        }
      }
      setErrors(next);
      return;
    }

    setStatus("sending");
    try {
      const body = new URLSearchParams({
        "form-name": "brief",
        "bot-field": botField,
        name: parsed.data.name,
        email: parsed.data.email,
        type: parsed.data.type,
        location: parsed.data.location,
        message: parsed.data.message,
      });
      const res = await fetch("/netlify-form.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-24 sm:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <Kicker>The next step</Kicker>
            <SectionTitle className="mt-4">Your reel starts on the west</SectionTitle>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              West Coast Production is licensed by the Irish Aviation Authority
              and fully insured. Hotels, tourism, property, commercial, FPV,
              360° across Clare and Galway — one operation.
            </p>
            <div className="mt-10 space-y-5">
              <a
                href={`tel:${SITE.phoneTel}`}
                className="flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-steel"
              >
                <Phone className="size-4 text-steel" />
                <span className="text-lg">{SITE.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-steel"
              >
                <Mail className="size-4 text-steel" />
                <span>{SITE.email}</span>
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-steel"
              >
                <Instagram className="size-4 text-steel" />
                <span>{SITE.instagramHandle}</span>
              </a>
              <a
                href={SITE.youtube}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-steel"
              >
                <Youtube className="size-4 text-steel" />
                <span>West Coast Production on YouTube</span>
              </a>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-steel"
              >
                <Facebook className="size-4 text-steel" />
                <span>West Coast Production on Facebook</span>
              </a>
              <a
                href="https://www.tiktok.com/@west.coast.production"
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-steel"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0 text-steel">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
                <span>West Coast Production on TikTok</span>
              </a>
              <p className="font-mono text-xs uppercase tracking-cinema text-muted">
                {SITE.location}
                <br />
                {SITE.coords}
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            {status === "sent" ? (
              <div className="flex min-h-80 flex-col justify-center rounded-xl border border-border bg-bg-elevated p-8">
                <Check className="size-8 text-steel" />
                <h3 className="mt-4 text-2xl font-medium text-fg">
                  Brief received.
                </h3>
                <p className="mt-3 max-w-md text-muted">
                  West Coast Production has your shoot notes. Prefer to talk
                  now?
                </p>
                <Button asChild size="cta" className="mt-8 w-fit">
                  <a href={`tel:${SITE.phoneTel}`}>Call {SITE.phoneDisplay}</a>
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                <p className="sr-only" aria-hidden="true">
                  <label>
                    Do not fill this out
                    <input
                      name="bot-field"
                      tabIndex={-1}
                      autoComplete="off"
                      value={botField}
                      onChange={(e) => setBotField(e.target.value)}
                    />
                  </label>
                </p>
                <Field label="Name" error={errors.name}>
                  <Input
                    name="name"
                    autoComplete="name"
                    value={fields.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Your name"
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <Input
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={fields.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@studio.com"
                  />
                </Field>
                <div className="space-y-2">
                  <Label>Project type</Label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {PROJECT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => set("type", type)}
                        className={cn(
                          "min-h-11 rounded-md border px-3 text-left text-sm transition-colors duration-150",
                          fields.type === type
                            ? "border-steel bg-fg/5 text-fg"
                            : "border-border text-muted hover:text-fg",
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <Field label="Location" error={errors.location}>
                  <Input
                    name="location"
                    value={fields.location}
                    onChange={(e) => set("location", e.target.value)}
                    placeholder="Cliffs, hotel, estate, county…"
                  />
                </Field>
                <Field label="The brief" error={errors.message}>
                  <Textarea
                    name="message"
                    value={fields.message}
                    onChange={(e) => set("message", e.target.value)}
                    placeholder="What are we capturing, and when?"
                  />
                </Field>
                {status === "error" ? (
                  <p className="text-sm text-muted">
                    The brief was not sent. Call {SITE.phoneDisplay} or try again.
                  </p>
                ) : null}
                <Button
                  type="submit"
                  size="cta"
                  className="w-full sm:w-auto"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending…" : "Send brief"}
                </Button>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-sm text-muted">{error}</p> : null}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <img
            src="/wcp-badge.png"
            alt=""
            className="size-14 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-label text-fg">
              West Coast Production
            </p>
            <p className="mt-1 font-serif italic text-muted">{SITE.motto}</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Services">
          {OFFER_PAGES.map((page) => (
            <a key={page.href} href={page.href} className="text-sm text-muted hover:text-fg">
              {page.label}
            </a>
          ))}
        </nav>
        <p className="font-mono text-xs uppercase tracking-label text-subtle">
          Ireland · {SITE.coords}
        </p>
      </Container>
    </footer>
  );
}
