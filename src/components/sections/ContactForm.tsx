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
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const { lang } = useLanguage();
  const t = translations[lang];
  const contact = t.contact;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setValidationErrors([]);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const emailOrPhone = formData.get("email") as string;
    const projectType = formData.get("projectType") as string;
    const message = formData.get("message") as string;

    const errors: string[] = [];

    if (!name?.trim()) {
      errors.push(t.contact.nameRequired || "Name is required");
    }

    if (!emailOrPhone?.trim()) {
      errors.push(t.contact.emailOrPhoneRequired || "Email or phone is required");
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^\+?[\d\s\-\(\)]{7,}$/; // simple phone regex, at least 7 digits
      if (!emailRegex.test(emailOrPhone.trim()) && !phoneRegex.test(emailOrPhone.trim())) {
        errors.push(t.contact.invalidEmailOrPhone || "Please enter a valid email or phone number");
      }
    }

    if (!projectType) {
      errors.push(t.contact.projectTypeRequired || "Project type is required");
    }

    if (errors.length > 0) {
      setValidationErrors(errors);
      setLoading(false);
      return;
    }

    const data = {
      name: name.trim(),
      email: emailOrPhone.trim(),
      projectType,
      message: message?.trim() || "",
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
      const errorMessage = err instanceof Error ? err.message : "";
      setError(
        errorMessage.toLowerCase().includes("configuration missing")
          ? "configuration missing"
          : contact.sendError,
      );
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
        <p className="text-lg font-semibold text-foreground">
          {contact.successTitle}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {contact.successMessage}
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
          {error.includes("configuration missing")
            ? contact.configurationErrorTitle
            : contact.errorTitle}
        </p>
        <p className="mt-2 text-sm text-red-500/80">
          {error.includes("configuration missing")
            ? contact.configurationErrorMessage
            : error}
        </p>
        {error.includes("configuration missing") && (
          <div className="mt-4 text-left text-xs text-red-600/80 bg-red-500/5 p-3 rounded border border-red-500/20">
            <p className="font-semibold mb-2">
              {contact.setupInstructionsTitle}
            </p>
            <ol className="list-decimal list-inside space-y-1">
              {contact.setupInstructions.map((instruction) => (
                <li key={instruction}>{instruction}</li>
              ))}
            </ol>
          </div>
        )}
        <button
          onClick={() => setError(null)}
          className="mt-4 text-sm font-medium text-red-600 underline hover:no-underline"
        >
          {contact.retryLabel}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-transparent" noValidate>
      {validationErrors.length > 0 && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 mb-6">
          <p className="text-sm font-semibold text-red-600 mb-2">
            {contact.validationIntro}
          </p>
          <ul className="text-sm text-red-500/80 list-disc list-inside">
            {validationErrors.map((error, i) => (
              <li key={i}>{error}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid gap-6 border-b border-border/40 pb-8 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className={labelClass}>
            {contact.nameLabel}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder={contact.namePlaceholder}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="email" className={labelClass}>
            {contact.emailOrPhoneLabel}
          </label>
          <input
            id="email"
            name="email"
            type="text"
            autoComplete="email"
            required
            placeholder={contact.emailOrPhonePlaceholder}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="projectType" className={labelClass}>
            {contact.projectTypeLabel}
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
                {contact.projectTypePlaceholder}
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
            {contact.messageLabel}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder={contact.messagePlaceholder}
            className={`${inputClass} min-h-[8rem] resize-y`}
          />
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
        </p>
        <Button 
          type="submit" 
          variant="primary" 
          className="sm:min-w-[11rem]"
          disabled={loading}
        >
          {loading ? contact.sendingLabel : contact.submitButtonLabel}
        </Button>
      </div>
    </form>
  );
}
