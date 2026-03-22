"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { contact } from "@/content/site";

const inputClass =
  "w-full border-b border-border bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-0";

const labelClass = "mb-2 block text-sm font-medium text-foreground";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-primary/30 bg-primary/10 p-8 text-center"
        role="status"
      >
        <p className="text-lg font-semibold text-foreground">Thanks!</p>
        <p className="mt-2 text-sm text-muted-foreground">
          We&apos;ll reply when we&apos;ve read it properly. Connect this form to
          your stack when you&apos;re ready.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-transparent" noValidate>
      <div className="grid gap-6 border-b border-border/40 pb-8 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="projectType" className={labelClass}>
            Project type
          </label>
          <div className="relative">
            <select
              id="projectType"
              name="projectType"
              required
              defaultValue=""
              className={`${inputClass} w-full cursor-pointer appearance-none pr-8`}
            >
              <option value="" disabled>
                Select an option
              </option>
              {contact.projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute bottom-3 right-0 text-muted-foreground">
              ▾
            </span>
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Goals, timeline, links—anything that helps us understand the project."
            className={`${inputClass} min-h-[8rem] resize-y`}
          />
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          We respect your inbox. No spam—just a thoughtful reply.
        </p>
        <Button type="submit" variant="primary" className="sm:min-w-[11rem]">
          {contact.submitLabel}
        </Button>
      </div>
    </form>
  );
}
