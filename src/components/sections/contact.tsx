"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { contactSchema, type ContactField, type ContactResponse } from "@/lib/contact-schema";
import { siteConfig } from "@/content/site";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubMark, LinkedinMark } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const initialValues = { name: "", email: "", subject: "", message: "", company: "" };

export function ContactSection() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState<{ message: string; channel?: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const openedAt = useRef(Date.now());

  const update = useCallback(
    (field: keyof typeof initialValues, value: string) => {
      setValues((previous) => ({ ...previous, [field]: value }));
      setErrors((previous) => ({ ...previous, [field]: undefined }));
      if (status === "success") setStatus("idle");
    },
    [status],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the mailto link beside it still works */
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Client-side validation with the same schema the API uses.
    const parsed = contactSchema.safeParse({
      ...values,
      formOpenedAt: openedAt.current,
    });

    if (!parsed.success) {
      const fieldErrors: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as ContactField;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      setStatus("error");
      setFeedback({ message: "Please check the highlighted fields." });

      // Reveal the first problem rather than leaving it off-screen.
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
        first?.scrollIntoView({ block: "center", behavior: "smooth" });
        first?.focus({ preventScroll: true });
      });
      return;
    }

    setStatus("submitting");
    setErrors({});
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data: ContactResponse = await response.json();

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrors(data.fieldErrors ?? {});
        setFeedback({ message: data.message ?? "Something went wrong. Please try email instead." });
        return;
      }

      setStatus("success");
      setFeedback({ message: data.message, channel: data.channel });
      setValues(initialValues);
    } catch {
      setStatus("error");
      setFeedback({
        message: `The message could not be sent. Please email ${siteConfig.email} directly.`,
      });
    }
  };

  return (
    <Section id="contact" className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        {/* Left: pitch + channels */}
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-electric-400/60" aria-hidden />
              <p className="eyebrow text-electric-300/90">Contact</p>
              <span className="font-mono text-[0.625rem] text-mist-500">08</span>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="mt-5 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] font-medium tracking-[-0.035em] text-white">
              Let&apos;s build something{" "}
              <span className="font-serif italic text-mist-200">considered</span>.
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-mist-400">
              Open to international roles in AI, data and legal technology, as well
              as research collaborations and legal advisory work. If you are hiring,
              building something at the law-and-technology boundary, or simply
              want to compare notes, I would be glad to hear from you.
            </p>
          </Reveal>

          <Reveal delay={170}>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge tone="signal" dot>
                {siteConfig.availability}
              </Badge>
              <Badge tone="muted">
                <MapPin className="size-2.5" aria-hidden />
                {siteConfig.location}
              </Badge>
            </div>
          </Reveal>

          {/* Channels */}
          <div className="mt-9 space-y-2">
            <Channel
              href={siteConfig.socials.linkedin}
              label="LinkedIn"
              value="/in/confidence-okwelle-205996180"
              icon={<LinkedinMark className="size-4" />}
              external
            />
            <Channel
              href={siteConfig.socials.github}
              label="GitHub"
              value="@Aquilas081"
              icon={<GithubMark className="size-4" />}
              external
            />
            <div className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 transition-colors duration-300 hover:border-white/12 hover:bg-white/[0.04]">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-mist-300">
                <Mail className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[0.5rem] tracking-[0.16em] text-mist-500 uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-0.5 block truncate text-[0.8125rem] text-mist-100 transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="grid size-8 shrink-0 place-items-center rounded-md border border-white/10 text-mist-400 transition-colors hover:border-white/25 hover:text-white"
              >
                {copied ? (
                  <Check className="size-3.5 text-signal-400" aria-hidden />
                ) : (
                  <Copy className="size-3.5" aria-hidden />
                )}
              </button>
            </div>
          </div>

          <Reveal delay={120}>
            <div className="mt-7 flex items-start gap-3 rounded-xl border border-white/[0.06] bg-gradient-to-br from-electric-500/[0.07] to-transparent p-4">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-electric-300" aria-hidden />
              <p className="text-[0.75rem] leading-relaxed text-mist-400">
                <span className="text-mist-200">Response time:</span> typically
                within two business days (West Africa Time, UTC+1). For urgent
                legal matters, please use email directly.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={80}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.045] to-white/[0.012] p-5 shadow-[0_50px_120px_-60px_rgba(0,0,0,0.9)] sm:p-7"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-400/50 to-transparent"
            />

            <div className="flex items-center justify-between">
              <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-400 uppercase">
                Send a message
              </p>
              <span className="font-mono text-[0.5rem] tracking-[0.1em] text-mist-600 uppercase">
                Encrypted in transit
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field
                id="name"
                label="Name"
                value={values.name}
                onChange={(value) => update("name", value)}
                error={errors.name}
                autoComplete="name"
                required
                disabled={status === "submitting"}
              />
              <Field
                id="email"
                label="Email"
                type="email"
                value={values.email}
                onChange={(value) => update("email", value)}
                error={errors.email}
                autoComplete="email"
                required
                disabled={status === "submitting"}
              />
            </div>

            <div className="mt-4">
              <Field
                id="subject"
                label="Subject"
                value={values.subject}
                onChange={(value) => update("subject", value)}
                error={errors.subject}
                placeholder="Role opportunity, collaboration, advisory…"
                required
                disabled={status === "submitting"}
              />
            </div>

            <div className="mt-4">
              <Field
                id="message"
                label="Message"
                multiline
                value={values.message}
                onChange={(value) => update("message", value)}
                error={errors.message}
                placeholder="A little context about what you have in mind…"
                required
                disabled={status === "submitting"}
              />
            </div>

            {/* Honeypot — invisible to humans, catches naive bots */}
            <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={values.company}
                onChange={(event) => update("company", event.target.value)}
              />
            </div>

            <div className="mt-5 flex flex-col gap-4">
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.6875rem] leading-relaxed text-mist-600">
                  Your details are used only to reply to this message.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  className="w-full sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                    </>
                  )}
                </Button>
              </div>

              <AnimatePresence mode="wait">
                {feedback ? (
                  <motion.div
                    key={feedback.message}
                    role={status === "error" ? "alert" : "status"}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                    className={cn(
                      "flex items-start gap-2.5 rounded-lg border p-3",
                      status === "error"
                        ? "border-red-400/25 bg-red-500/[0.07]"
                        : "border-signal-400/25 bg-signal-400/[0.07]",
                    )}
                  >
                    {status === "error" ? (
                      <AlertCircle className="mt-0.5 size-3.5 shrink-0 text-red-400" aria-hidden />
                    ) : (
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-signal-400" aria-hidden />
                    )}
                    <div>
                      <p
                        className={cn(
                          "text-[0.8125rem] leading-relaxed",
                          status === "error" ? "text-red-200" : "text-mist-100",
                        )}
                      >
                        {feedback.message}
                      </p>
                      {status === "success" && feedback.channel === "log" ? (
                        <p className="mt-1 font-mono text-[0.5625rem] tracking-[0.08em] text-mist-500 uppercase">
                          Dev mode — message written to server logs. Configure
                          RESEND_API_KEY to deliver by email.
                        </p>
                      ) : null}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */

function Channel({
  href,
  label,
  value,
  icon,
  external,
}: {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 transition-colors duration-300 hover:border-white/12 hover:bg-white/[0.04]"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-mist-300 transition-colors duration-300 group-hover:text-white">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[0.5rem] tracking-[0.16em] text-mist-500 uppercase">
          {label}
        </p>
        <p className="mt-0.5 truncate text-[0.8125rem] text-mist-100">{value}</p>
      </div>
      <ArrowUpRight
        className="size-3.5 shrink-0 text-mist-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
        aria-hidden
      />
    </a>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  multiline,
  placeholder,
  autoComplete,
  required,
  disabled,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  multiline?: boolean;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  const describedBy = error ? `${id}-error` : undefined;

  const shared = {
    id,
    name: id,
    value,
    disabled,
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy,
    required,
    placeholder,
    autoComplete,
    "aria-required": required,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(event.target.value),
    className: cn(
      "peer w-full rounded-lg border bg-ink-950/60 px-3.5 text-[0.875rem] text-white placeholder:text-mist-600 transition-colors duration-200",
      "focus:outline-none focus-visible:outline-none",
      error
        ? "border-red-400/50 focus:border-red-400/70"
        : "border-white/10 hover:border-white/20 focus:border-electric-400/60",
      multiline ? "min-h-[7.5rem] resize-y py-3 leading-relaxed" : "h-11",
    ),
  };

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center justify-between font-mono text-[0.5625rem] tracking-[0.14em] text-mist-400 uppercase"
      >
        {label}
        {required ? <span className="text-mist-600">required</span> : null}
      </label>

      {multiline ? (
        <textarea {...shared} maxLength={4000} rows={5} />
      ) : (
        <input {...shared} type={type} maxLength={type === "email" ? 254 : 140} />
      )}

      <div className="flex items-start justify-between gap-3">
        <AnimatePresence>
          {error ? (
            <motion.p
              id={`${id}-error`}
              role="alert"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-1.5 text-[0.6875rem] text-red-300"
            >
              {error}
            </motion.p>
          ) : null}
        </AnimatePresence>
        {multiline ? (
          <p className="mt-1.5 ml-auto font-mono text-[0.5625rem] text-mist-700">
            {value.length}/4000
          </p>
        ) : null}
      </div>
    </div>
  );
}
