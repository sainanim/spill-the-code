"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { syncUserInvalidAria } from "@/lib/userInvalidAria";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "failed"; message: string };

const FALLBACK_ERROR = "Your message couldn't be sent. Please try again, or email us instead.";

/**
 * The "Ask us anything" form. Validation is the browser's own (required,
 * type="email"): errors appear through :user-invalid only once a field has
 * been changed and left, or on a submit attempt, which also focuses the
 * first invalid field. Script only bridges that state to ARIA and sends
 * the message to the existing /api/send-enquiry route.
 */
const ContactForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const baseId = useId();

  useEffect(() => {
    if (!formRef.current || !announcerRef.current) return;
    return syncUserInvalidAria(formRef.current, announcerRef.current);
  }, []);

  // Only reached once every field is valid: an invalid form never fires submit.
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.kind === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/send-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setStatus({ kind: "failed", message: body?.message ?? FALLBACK_ERROR });
        return;
      }
      form.reset();
      setStatus({ kind: "sent" });
    } catch {
      setStatus({ kind: "failed", message: FALLBACK_ERROR });
    }
  };

  const sending = status.kind === "sending";
  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const messageId = `${baseId}-message`;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      aria-label="Ask a question"
      className="surface-cream mr-[5px] flex flex-col gap-4 rounded-2xl border-[3px] border-[var(--stc-navy)] p-5.5 shadow-[5px_5px_0_var(--stc-navy)] sm:gap-4.5 sm:p-9 lg:mr-0"
    >
      <Field id={nameId} label="Name" error="Enter your name.">
        <input {...controlProps(nameId)} type="text" name="name" autoComplete="name" required />
      </Field>
      <Field id={emailId} label="Email" error="Enter an email address in the format you@example.com.">
        <input {...controlProps(emailId)} type="email" name="email" autoComplete="email" required />
      </Field>
      <Field id={messageId} label="Your question" error="Enter your question.">
        <textarea {...controlProps(messageId, "textarea")} name="message" rows={4} required />
      </Field>

      <div className="mt-1 flex flex-col gap-3">
        {/* Stays enabled while sending (aria-disabled, not disabled): a
            disabled button drops keyboard focus and hides why it can't be used. */}
        <button
          type="submit"
          aria-disabled={sending || undefined}
          className={`${buttonVariants()} cursor-pointer aria-disabled:cursor-progress sm:self-start`}
        >
          {sending ? "Sending…" : "Send message"}
        </button>

        {/* Always rendered and never display:none, so screen readers notice
            when its text changes. Empty, it takes no space (the negative
            margin cancels the gap above it). */}
        <p role="status" className="font-semibold empty:-mt-3">
          {status.kind === "sent" && "Thanks! Your message is on its way, and we'll reply by email."}
          {status.kind === "failed" && (
            <span className="flex items-start gap-1.5 text-error">
              <CircleAlert aria-hidden="true" className="mt-0.5 size-4.5 flex-none" />
              {status.message}
            </span>
          )}
        </p>
      </div>

      {/* Announces field errors as they appear; see syncUserInvalidAria. */}
      <div ref={announcerRef} aria-live="polite" className="sr-only" />
    </form>
  );
};

const controlStyles =
  "peer w-full rounded-[10px] border-2 border-[var(--stc-navy)] bg-white px-3 text-base font-normal text-[var(--stc-navy)] sm:px-3.5 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring " +
  // Error state: border, tint and the message below, never colour alone.
  "user-invalid:border-error user-invalid:bg-(--stc-error-tint)";

/** id, styles and the data-error link that syncUserInvalidAria reads. */
const controlProps = (id: string, kind: "input" | "textarea" = "input") => ({
  id,
  "data-error": `${id}-error`,
  className: `${controlStyles} ${kind === "textarea" ? "resize-y py-2.5 leading-normal sm:py-3" : "min-h-12"}`,
});

interface FieldProps {
  id: string;
  label: string;
  /** Worded as an error that says how to fix it. */
  error: string;
  /** The control, spread with controlProps(id). */
  children: ReactNode;
}

/**
 * Label, control and error message. The message comes right after the
 * control so `peer-user-invalid:` can reveal it.
 */
function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[0.9375rem] font-bold">
        {label}
      </label>
      {children}
      <p id={`${id}-error`} className="hidden items-start gap-1.5 text-sm font-semibold text-error peer-user-invalid:flex">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-4 flex-none" />
        {error}
      </p>
    </div>
  );
}

export default ContactForm;
