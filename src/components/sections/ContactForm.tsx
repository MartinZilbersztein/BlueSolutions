"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useLanguage, translations } from "@/context/LanguageContext";

const inputClass =
  "w-full border-b border-border bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-0";

const selectClass =
  "w-full border-b border-border bg-card/50 px-0 py-3 text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-0 focus:bg-card";

const labelClass = "mb-2 block text-sm font-medium text-foreground";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { lang } = useLanguage();
  const t = translations[lang];
  const contact = t.contact;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      projectType: formData.get("projectType"),
      message: formData.get("message"),
      language: lang,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-primary/30 bg-primary/10 p-8 text-center"
        role="status"
      >
        <p className="text-lg font-semibold text-foreground">Thanks!</p>
        <p className="mt-2 text-sm text-muted-foreground">
          We&apos;ll read your message and get back to you shortly.
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center"
        role="alert"
      >
        <p className="text-lg font-semibold text-red-600">
          {error.includes('configuration missing') ? 'System Not Configured' : 'Error'}
        </p>
        <p className="mt-2 text-sm text-red-500/80">{error}</p>
        {error.includes('configuration missing') && (
          <div className="mt-4 text-left text-xs text-red-600/80 bg-red-500/5 p-3 rounded border border-red-500/20">
            <p className="font-semibold mb-2">Developer: Setup Instructions</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Copy <code className="bg-red-500/10 px-1">.env.example</code> to <code className="bg-red-500/10 px-1">.env.local</code></li>
              <li>Fill in SMTP_USER and SMTP_PASSWORD</li>
              <li>Restart the dev server</li>
            </ol>
          </div>
        )}
        <button
          onClick={() => setError(null)}
          className="mt-4 text-sm font-medium text-red-600 underline hover:no-underline"
        >
          Try again
        </button>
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
              className={`${selectClass} w-full cursor-pointer appearance-none pr-8`}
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
        <Button 
          type="submit" 
          variant="primary" 
          className="sm:min-w-[11rem]"
          disabled={loading}
        >
          {loading ? "Sending..." : contact.submitLabel}
        </Button>
      </div>
    </form>
  );
}
