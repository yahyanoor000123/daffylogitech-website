"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      phone: formData.get("phone"),
      interest: formData.get("interest"),
      budget: formData.get("budget"),
      message: formData.get("message"),
      website: formData.get("website")
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit the request.");
      }

      setStatus("success");
      setMessage(data.message || "Your request has been received.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email us directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[520px] flex-col items-center justify-center rounded-4xl border border-ocean-500/20 bg-ocean-500/[0.06] p-8 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ocean-500/12 text-ocean-600">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h2 className="mt-6 text-3xl font-bold tracking-[-0.04em] text-navy-950">
          Thank you.
        </h2>
        <p className="mt-3 max-w-md leading-7 text-slatebrand-500">{message}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="focus-ring mt-7 rounded-full border border-navy-950/15 bg-white px-5 py-3 text-sm font-bold text-navy-950"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-4xl border border-navy-950/10 bg-white p-6 shadow-premium md:p-9"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Your name" name="name" placeholder="Full name" required />
        <Field label="Work email" name="email" type="email" placeholder="name@company.com" required />
        <Field label="Company" name="company" placeholder="Company name" required />
        <Field label="Phone" name="phone" type="tel" placeholder="+1 000 000 0000" />
        <Select
          label="Area of interest"
          name="interest"
          options={[
            "Custom software or SaaS",
            "ERP, CRM or HR software",
            "Logistics and TMS",
            "Carrier or trucker apps",
            "E-commerce and integrations",
            "Event technology",
            "Dash cams or ELD devices",
            "Other"
          ]}
        />
        <Select
          label="Indicative project range"
          name="budget"
          options={[
            "Exploring options",
            "USD 10k–25k",
            "USD 25k–75k",
            "USD 75k–150k",
            "USD 150k+"
          ]}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="text-sm font-bold text-navy-950">
          Tell us about the project
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="What are you building, improving or trying to solve?"
          className="focus-ring mt-2 w-full resize-y rounded-2xl border border-navy-950/12 bg-cream-50/55 px-4 py-3.5 text-navy-950 placeholder:text-slatebrand-500/65"
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" ? (
        <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="focus-ring mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-800 disabled:cursor-wait disabled:opacity-70 md:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending request
          </>
        ) : (
          <>
            Send project brief
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-bold text-navy-950">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="focus-ring mt-2 w-full rounded-2xl border border-navy-950/12 bg-cream-50/55 px-4 py-3.5 text-navy-950 placeholder:text-slatebrand-500/65"
      />
    </div>
  );
}

function Select({
  label,
  name,
  options
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-bold text-navy-950">
        {label}
      </label>
      <select
        id={name}
        name={name}
        defaultValue=""
        className="focus-ring mt-2 w-full rounded-2xl border border-navy-950/12 bg-cream-50/55 px-4 py-3.5 text-navy-950"
      >
        <option value="" disabled>Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
