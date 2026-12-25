"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type FormEvent } from "react";
import { allServices, company } from "@/lib/content";

// Where the form posts its JSON: the mail endpoint on our own server (see
// server/contact.php). Building with NEXT_PUBLIC_CONTACT_ENDPOINT="" turns
// the endpoint off, and the form then opens the visitor's email app with the
// message already written.
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "/api/contact";

// `website` is a honeypot: hidden from people, so only bots fill it in.
type Values = { name: string; email: string; phone: string; subject: string; message: string; website: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "error"; text: string } | { kind: "handoff" };

const empty: Values = { name: "", email: "", phone: "", subject: "", message: "", website: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.email.trim()) e.email = "Enter your email address.";
  else if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = "Enter an email address like name@company.com.";
  if (v.phone.trim() && !/^[0-9+()\s-]{7,20}$/.test(v.phone.trim())) e.phone = "Use digits only, with an optional country code.";
  if (!v.message.trim()) e.message = "Tell us a little about the project.";
  return e;
}

function asText(v: Values) {
  return [`Name: ${v.name}`, `Email: ${v.email}`, `Phone: ${v.phone || "not given"}`, `Subject: ${v.subject || "Project inquiry"}`, "", "Message:", v.message].join("\n");
}

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // Arriving from a service row pre-fills the subject.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const service = allServices.find((s) => s.slug === slug);
    if (service) setValues((v) => ({ ...v, subject: v.subject || `${service.title} project` }));
  }, []);

  const set = (key: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(found) as (keyof Values)[])[0];
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    if (!ENDPOINT) {
      const subject = encodeURIComponent(values.subject || "Project inquiry");
      window.location.href = `mailto:${company.email}?subject=${subject}&body=${encodeURIComponent(asText(values))}`;
      setStatus({ kind: "handoff" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      router.push("/thank-you/");
    } catch {
      setStatus({
        kind: "error",
        text: `Message not sent. Check your connection and send it again, or email ${company.email} directly.`,
      });
    }
  }

  const sending = status.kind === "sending";

  const field = (key: keyof Values, label: string, props: { type?: string; autoComplete?: string; optional?: boolean; placeholder?: string }) => (
    <div>
      <label htmlFor={`contact-${key}`} className="mb-2 block text-sm font-medium text-ink">
        {label}
        {props.optional ? <span className="font-normal text-slate"> (optional)</span> : null}
      </label>
      <input
        id={`contact-${key}`}
        name={key}
        type={props.type ?? "text"}
        autoComplete={props.autoComplete}
        placeholder={props.placeholder}
        value={values[key]}
        onChange={set(key)}
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
        className="field"
      />
      <FieldError id={`contact-${key}-error`} text={errors[key]} />
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
      </div>
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        {field("name", "Name", { autoComplete: "name" })}
        {field("email", "Email", { type: "email", autoComplete: "email" })}
      </div>
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        {field("phone", "Phone", { type: "tel", autoComplete: "tel", optional: true })}
        {field("subject", "Subject", { optional: true, placeholder: "Mobile app, web platform, AI..." })}
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-ink">
          About the project
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={compact ? 4 : 6}
          value={values.message}
          onChange={set("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="What are you building, and when do you need it?"
          className="field resize-y"
        />
        <FieldError id="contact-message-error" text={errors.message} />
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={sending}
          className="group/btn relative inline-flex items-center justify-center overflow-hidden rounded-full bg-ink px-7 py-4 text-[0.9375rem] font-medium leading-none text-white disabled:opacity-60"
        >
          <span aria-hidden className="absolute inset-0 translate-y-full bg-gradient-to-r from-deep to-cyan transition-transform duration-500 ease-expo group-hover/btn:translate-y-0" />
          <span className="relative">{sending ? "Sending message..." : "Send message"}</span>
        </button>
        <p className="text-sm text-slate">We reply to every message.</p>
      </div>

      <div aria-live="polite">
        {status.kind === "error" ? (
          <p className="rounded-xl border border-[#c2334d]/30 bg-[#c2334d]/5 px-4 py-3 text-sm text-[#9b2238]">{status.text}</p>
        ) : null}
        {status.kind === "handoff" ? (
          <p className="rounded-xl border border-brand/25 bg-brand/5 px-4 py-3 text-sm text-ink">
            Your email app has opened with the message written out. Send it from there to finish. If nothing
            opened, write to{" "}
            <a href={`mailto:${company.email}`} className="font-medium text-brand underline underline-offset-4">
              {company.email}
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  return (
    <AnimatePresence initial={false}>
      {text ? (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden text-sm text-[#9b2238]"
        >
          <span className="block pt-1.5">{text}</span>
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}
