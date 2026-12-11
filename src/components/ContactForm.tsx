"use client";

import { ChevronDown, CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ENQUIRE_EVENT } from "@/components/EnquireLink";
import { Button, buttonVariants } from "@/components/ui/button";
import { enquirySchema, requirements, type EnquiryField } from "@/lib/enquiry";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<EnquiryField, string[]>>;
type Status = { state: "idle" | "sending" } | { state: "error"; message: string } | { state: "sent"; duplicate: boolean };

const fields: EnquiryField[] = ["name", "phone", "requirement"];
const empty = { name: "", phone: "", requirement: "" };
const control =
  "min-h-13 w-full rounded-[3px] border border-white/35 bg-white/6 px-4 text-base text-white transition-colors placeholder:text-white/55 hover:border-white/60 focus:border-gold-light aria-invalid:border-[#ff9d8f]";

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const startedAt = useRef(0);
  /** Reused when retrying the same details, so a retry can never send twice. */
  const submission = useRef({ id: "", details: "" });

  useEffect(() => {
    startedAt.current = Date.now();
    const preselect = (event: Event) => {
      setValues((current) => ({ ...current, requirement: (event as CustomEvent<string>).detail }));
      setErrors((current) => ({ ...current, requirement: undefined }));
      // Never clear an enquiry that is still on its way.
      setStatus((current) => (current.state === "sent" ? { state: "idle" } : current));
    };
    window.addEventListener(ENQUIRE_EVENT, preselect);
    return () => window.removeEventListener(ENQUIRE_EVENT, preselect);
  }, []);

  useEffect(() => {
    if (status.state === "sent") result.current?.focus();
  }, [status.state]);

  const update = (field: EnquiryField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const showErrors = (next: Errors) => {
    setErrors(next);
    const first = fields.find((field) => next[field]?.length);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      setStatus({ state: "idle" });
      showErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    const details = JSON.stringify(parsed.data);
    if (submission.current.details !== details) submission.current = { id: crypto.randomUUID(), details };
    const website = new FormData(event.currentTarget).get("website");

    busy.current = true;
    setErrors({});
    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          website: website ?? "",
          elapsed: Date.now() - startedAt.current,
          submissionId: submission.current.id,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      const data = await response.json();
      if (response.ok && data.ok === true) {
        setValues(empty);
        submission.current = { id: "", details: "" };
        setStatus({ state: "sent", duplicate: data.duplicate === true });
      } else {
        setStatus({
          state: "error",
          message: data.message || `Could not send your enquiry. Please try again, or call ${site.phoneDisplay}.`,
        });
        if (data.fieldErrors) showErrors(data.fieldErrors);
      }
    } catch {
      setStatus({
        state: "error",
        message: `We could not confirm that your enquiry was sent. Check your connection and try again, or call ${site.phoneDisplay}.`,
      });
    } finally {
      busy.current = false;
    }
  }

  if (status.state === "sent") {
    return (
      <div
        ref={result}
        role="status"
        tabIndex={-1}
        className="flex min-h-[26rem] flex-col items-start justify-center rounded-[3px] bg-ink p-7 text-white outline-none sm:p-11"
      >
        <CircleCheck className="size-12 text-gold-light" strokeWidth={1.5} aria-hidden />
        <h3 className="mt-5 text-3xl">{status.duplicate ? "We already have your enquiry" : "Enquiry sent"}</h3>
        <p className="mt-3 max-w-[28rem] text-white/85">
          Thank you. Our team will contact you on the number you shared. To speak to us sooner, call {site.phoneDisplay}.
        </p>
        <button
          type="button"
          className={cn(buttonVariants({ variant: "outline" }), "mt-7")}
          onClick={() => {
            startedAt.current = Date.now() - 2000;
            setStatus({ state: "idle" });
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const sending = status.state === "sending";
  const fieldProps = (field: EnquiryField) => ({
    id: `enquiry-${field}`,
    name: field,
    required: true,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `enquiry-${field}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => update(field, event.target.value),
  });

  return (
    <form
      ref={form}
      id="enquiry-form"
      method="post"
      noValidate
      onSubmit={onSubmit}
      aria-label="Enquiry form"
      className="grid gap-6 rounded-[3px] bg-ink p-6 text-white sm:p-11 [&_:focus-visible]:outline-gold-light"
    >
      <Field field="name" label="Full Name" error={errors.name?.[0]}>
        <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={80} className={control} />
      </Field>
      <Field field="phone" label="Phone Number" error={errors.phone?.[0]}>
        <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={25} className={control} />
      </Field>
      <Field field="requirement" label="Looking For" error={errors.requirement?.[0]}>
        <div className="relative">
          <select
            {...fieldProps("requirement")}
            className={cn(control, "appearance-none pr-12 [&_option]:bg-white [&_option]:text-ink", !values.requirement && "text-white/70")}
          >
            <option value="" disabled>
              Choose an option
            </option>
            {requirements.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2" aria-hidden />
        </div>
      </Field>

      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div role="alert">
        {status.state === "error" && (
          <p className="flex items-start gap-3 rounded-[3px] border border-[#ff9d8f]/60 bg-[#ff9d8f]/10 p-4">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-[#ff9d8f]" aria-hidden />
            <span>{status.message}</span>
          </p>
        )}
      </div>

      <Button type="submit" disabled={sending} aria-busy={sending} className="w-full">
        {sending && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
        {sending ? "Sending enquiry…" : "Submit Enquiry"}
      </Button>
      <noscript>
        <p>Turn on JavaScript to use this form, or call {site.phoneDisplay}.</p>
      </noscript>
    </form>
  );
}

function Field({
  field,
  label,
  error,
  children,
}: {
  field: EnquiryField;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`enquiry-${field}`} className="mb-2 block font-medium">
        {label}{" "}
        <span className="text-gold-light" aria-hidden>
          *
        </span>
      </label>
      {children}
      {error && (
        <p id={`enquiry-${field}-error`} className="mt-2 text-[0.9375rem] text-[#ff9d8f]">
          {error}
        </p>
      )}
    </div>
  );
}
