"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, CheckCircle2, MessageCircle, Send } from "lucide-react";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { Field } from "@/components/ui/Field";
import { LinkButton } from "@/components/ui/LinkButton";
import { orderCategories, quantityPresets, type Enquiry, type EnquirySegment } from "@/content/enquiries";
import { site } from "@/content/site";
import { MIXED_VARIETIES, findVariety, varieties } from "@/content/varieties";
import { formatKg, formatRupees } from "@/lib/format";
import { estimateTotal, rateFor, sanitiseKg } from "@/lib/pricing";
import { whatsappLink } from "@/lib/whatsapp";

const WHOLESALE_FROM_KG = 50;
const presetOptions = quantityPresets.bulk.map((kg) => ({ value: kg, label: formatKg(kg) }));
const varietyOptions = [...varieties.map((v) => v.shortName), MIXED_VARIETIES];

type FormState = {
  customer: string;
  phone: string;
  city: string;
  segment: EnquirySegment;
  variety: string;
  quantityKg: number;
  notes: string;
};

type Errors = Partial<Record<"customer" | "phone" | "quantityKg", string>>;

function validate(f: FormState): Errors {
  const errors: Errors = {};
  if (f.customer.trim().length < 2) errors.customer = "Please enter your name or business name.";
  const digits = f.phone.replace(/\D/g, "");
  if (f.phone.trim() && (digits.length < 10 || digits.length > 13))
    errors.phone = "Please enter a valid phone number, e.g. +91 90000 00000.";
  if (!f.quantityKg || f.quantityKg < 1) errors.quantityKg = "Please enter a quantity of at least 1 kg.";
  return errors;
}

type EnquiryFormProps = {
  initialVariety?: string | null;
  initialQty?: number | null;
  onSubmit: (enquiry: Omit<Enquiry, "id" | "status" | "source">) => void;
};

export function EnquiryForm({ initialVariety, initialQty, onSubmit }: EnquiryFormProps) {
  const uid = useId();
  const ids = {
    customer: `${uid}-customer`,
    phone: `${uid}-phone`,
    city: `${uid}-city`,
    segment: `${uid}-segment`,
    variety: `${uid}-variety`,
    qty: `${uid}-qty`,
    notes: `${uid}-notes`,
  };

  const startQty = initialQty && initialQty > 0 ? sanitiseKg(initialQty) : 20;
  const blank: FormState = {
    customer: "",
    phone: "",
    city: "",
    segment: startQty >= WHOLESALE_FROM_KG ? "Wholesale" : "Retail",
    variety: findVariety(initialVariety)?.shortName ?? varieties[0].shortName,
    quantityKg: startQty,
    notes: "",
  };

  const [form, setForm] = useState<FormState>(blank);
  const [errors, setErrors] = useState<Errors>({});
  const [segmentTouched, setSegmentTouched] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const setQuantity = (kg: number) => {
    set("quantityKg", kg);
    // Suggest the matching order category until the visitor chooses one.
    if (!segmentTouched) set("segment", kg >= WHOLESALE_FROM_KG ? "Wholesale" : "Retail");
  };

  const rate = rateFor(findVariety(form.variety));
  const estimate = estimateTotal(rate, form.quantityKg);

  const whatsappMessage = [
    `Hello ${site.name}! Bulk/Order Enquiry:`,
    form.customer && `Name: ${form.customer}`,
    form.city && `Delivery city: ${form.city}`,
    `Category: ${form.segment}`,
    `Variety: ${form.variety}`,
    `Quantity: ${formatKg(form.quantityKg)}`,
    form.notes && `Notes: ${form.notes}`,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstInvalid = (["customer", "phone", "quantityKg"] as const).find((k) => found[k]);
    if (firstInvalid) {
      const idFor = { customer: ids.customer, phone: ids.phone, quantityKg: ids.qty }[firstInvalid];
      document.getElementById(idFor)?.focus();
      return;
    }
    onSubmit({
      customer: form.customer.trim(),
      phone: form.phone.trim() || undefined,
      city: form.city.trim() || "City not specified",
      notes: form.notes.trim() || "No packing notes",
      variety: form.variety,
      quantityKg: form.quantityKg,
      segment: form.segment,
    });
    setSubmittedName(form.customer.trim());
    setForm({ ...blank, variety: form.variety });
    setSegmentTouched(false);
  };

  const describedBy = (key: keyof Errors) => (errors[key] ? `${ids[key === "quantityKg" ? "qty" : key]}-error` : undefined);

  return (
    <div id="enquiry-form" className="card-surface scroll-mt-28 p-6 sm:p-9">
      <p className="eyebrow">{site.name}</p>
      <h2 className="mt-2.5 text-[clamp(1.6rem,2.6vw,2.1rem)]">Submit a Mango Order or Wholesale Enquiry</h2>
      <p className="mt-3 text-[0.95rem] text-ink-2">
        Fill in your variety and quantity below. Submissions are added directly to the live demo enquiry board and can
        also be sent via WhatsApp.
      </p>

      <AnimatePresence>
        {submittedName && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              role="status"
              className="mt-6 flex flex-col gap-3 rounded-[var(--radius-sm)] border border-leaf/30 bg-leaf-soft p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="flex items-start gap-2.5 text-[0.92rem] font-medium text-forest">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-leaf" />
                Thank you, {submittedName}! Your demo enquiry has been added to the board below.
              </p>
              <a
                href="#enquiry-board"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold text-forest underline-offset-4 hover:underline"
              >
                View board <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id={ids.customer} label="Customer / Business Name" required error={errors.customer}>
            <input
              id={ids.customer}
              type="text"
              autoComplete="name"
              className="field-control"
              placeholder="e.g., FreshMart Supermarket or Ravi Kumar"
              value={form.customer}
              onChange={(e) => set("customer", e.target.value)}
              aria-invalid={!!errors.customer}
              aria-describedby={describedBy("customer")}
              aria-required="true"
            />
          </Field>
          <Field id={ids.phone} label="Phone / WhatsApp Number" error={errors.phone}>
            <input
              id={ids.phone}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              className="field-control"
              placeholder="+91 90000 00000"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy("phone")}
            />
          </Field>
          <Field id={ids.city} label="Delivery City / Market">
            <input
              id={ids.city}
              type="text"
              autoComplete="address-level2"
              className="field-control"
              placeholder="e.g., Chittoor, Tirupati, Bengaluru, Chennai"
              value={form.city}
              onChange={(e) => set("city", e.target.value)}
            />
          </Field>
          <Field id={ids.segment} label="Order Category">
            <select
              id={ids.segment}
              className="field-control"
              value={form.segment}
              onChange={(e) => {
                setSegmentTouched(true);
                set("segment", e.target.value as EnquirySegment);
              }}
            >
              {orderCategories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>
          <Field id={ids.variety} label="Mango Variety Requirement" required>
            <select
              id={ids.variety}
              className="field-control"
              value={form.variety}
              onChange={(e) => set("variety", e.target.value)}
            >
              {varietyOptions.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </Field>
          <Field id={ids.qty} label="Quantity Required (kg)" required error={errors.quantityKg}>
            <input
              id={ids.qty}
              type="number"
              inputMode="numeric"
              min={1}
              className="field-control"
              value={form.quantityKg === 0 ? "" : form.quantityKg}
              onChange={(e) => setQuantity(sanitiseKg(e.target.valueAsNumber))}
              aria-invalid={!!errors.quantityKg}
              aria-describedby={describedBy("quantityKg")}
              aria-required="true"
            />
          </Field>
          <ChipGroup
            className="sm:col-span-2"
            label="Quantity presets"
            options={presetOptions}
            value={form.quantityKg}
            onChange={setQuantity}
            tone="gold"
            size="sm"
          />
          <Field id={ids.notes} label="Packing or Delivery Notes (Optional)" className="sm:col-span-2">
            <textarea
              id={ids.notes}
              className="field-control"
              placeholder="e.g., Prefer 5 kg gift boxes, semi-ripe for weekend delivery"
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
            />
          </Field>
        </div>

        <div
          className="mt-6 flex flex-col gap-1 rounded-[var(--radius-sm)] border border-leaf/20 bg-leaf-soft px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
          aria-live="polite"
        >
          <p className="text-[0.9rem] text-ink-2">
            Indicative demo estimate based on {form.variety === MIXED_VARIETIES ? "average" : "variety"} reference rate:
          </p>
          <strong className="font-display text-[1.6rem] text-forest">{formatRupees(estimate)}</strong>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="submit" className="btn btn-primary">
            <Send aria-hidden="true" className="size-4" />
            Submit Enquiry (Demo)
          </button>
          <LinkButton
            href={whatsappLink(whatsappMessage)}
            variant="gold"
            icon={<MessageCircle aria-hidden="true" className="size-4" />}
          >
            Send Quote Request on WhatsApp
          </LinkButton>
        </div>
      </form>
    </div>
  );
}
