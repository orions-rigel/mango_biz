"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { Field } from "@/components/ui/Field";
import { LinkButton } from "@/components/ui/LinkButton";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

type FormState = { name: string; contact: string; topic: string; message: string };
type Errors = Partial<Record<"name" | "contact" | "message", string>>;

const empty: FormState = { name: "", contact: "", topic: "", message: "" };

function validate(f: FormState): Errors {
  const errors: Errors = {};
  if (f.name.trim().length < 2) errors.name = "Please enter your name.";
  const value = f.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const digits = value.replace(/\D/g, "");
  if (!value) errors.contact = "Please add a phone number or email so we can reply.";
  else if (!isEmail && (digits.length < 10 || digits.length > 13))
    errors.contact = "Please enter a valid phone number or email address.";
  if (f.message.trim().length < 10) errors.message = "Please write a short message (at least 10 characters).";
  return errors;
}

export function ContactForm() {
  const uid = useId();
  const ids = { name: `${uid}-name`, contact: `${uid}-contact`, topic: `${uid}-topic`, message: `${uid}-message` };
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = (["name", "contact", "message"] as const).find((k) => found[k]);
    if (first) {
      document.getElementById(ids[first])?.focus();
      return;
    }
    setSentTo(form.name.trim());
    setForm(empty);
  };

  const waMessage = [
    `Hello ${site.name}!`,
    form.topic && `Topic: ${form.topic}`,
    form.message,
    form.name && `— ${form.name}${form.contact ? ` (${form.contact})` : ""}`,
  ]
    .filter(Boolean)
    .join("\n");

  const err = (k: keyof Errors) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${ids[k]}-error` : undefined,
  });

  return (
    <div className="card-surface p-6 sm:p-9">
      <p className="eyebrow">{site.hours}</p>
      <h2 className="mt-2.5 text-[clamp(1.6rem,2.6vw,2.1rem)]">Send Us a Message</h2>
      <p className="mt-3 text-[0.95rem] text-ink-2">
        Leave your query below for an immediate demo confirmation or launch it straight in WhatsApp.
      </p>

      <AnimatePresence>
        {sentTo && (
          <motion.p
            role="status"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <span className="mt-6 flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-leaf/30 bg-leaf-soft p-4 text-[0.92rem] font-medium text-forest">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-leaf" />
              Thanks, {sentTo} — your demo message has been received. In a live site the orchard desk would reply
              during {site.hours}.
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      <form noValidate onSubmit={onSubmit} className="mt-7 grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id={ids.name} label="Your Name" required error={errors.name}>
            <input
              id={ids.name}
              type="text"
              autoComplete="name"
              className="field-control"
              placeholder="Enter your full name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              aria-required="true"
              {...err("name")}
            />
          </Field>
          <Field id={ids.contact} label="Phone or Email" required error={errors.contact}>
            <input
              id={ids.contact}
              type="text"
              autoComplete="email"
              className="field-control"
              placeholder="+91 90000 00000 or name@example.com"
              value={form.contact}
              onChange={(e) => set("contact", e.target.value)}
              aria-required="true"
              {...err("contact")}
            />
          </Field>
        </div>
        <Field id={ids.topic} label="Topic">
          <input
            id={ids.topic}
            type="text"
            className="field-control"
            placeholder="e.g., Retail 5 kg Box Enquiry, Orchard Visit, Wholesale Supply"
            value={form.topic}
            onChange={(e) => set("topic", e.target.value)}
          />
        </Field>
        <Field id={ids.message} label="Message" required error={errors.message}>
          <textarea
            id={ids.message}
            className="field-control"
            placeholder="Tell us which mango varieties or quantities you are looking for..."
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            aria-required="true"
            {...err("message")}
          />
        </Field>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="submit" className="btn btn-primary">
            <Send aria-hidden="true" className="size-4" />
            Send Message (Demo)
          </button>
          <LinkButton
            href={whatsappLink(waMessage)}
            variant="gold"
            icon={<MessageCircle aria-hidden="true" className="size-4" />}
          >
            Send via WhatsApp
          </LinkButton>
        </div>
      </form>
    </div>
  );
}
