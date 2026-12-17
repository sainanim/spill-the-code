"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CircleAlert } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { syncUserInvalidAria } from "@/lib/userInvalidAria";
import type { ErrorResponse, RegisterResponse } from "@/lib/attendance";
import { fieldErrorStyles, fieldStyles, stepHeadingStyles, textButtonStyles } from "./styles";

const FALLBACK_ERROR = "We couldn't create an ID just now. Please try again, or tell a teacher.";

interface RegisterFormProps {
  onRegistered: (studentId: string) => void;
  onBack: () => void;
}

/** Creates a Student ID. Errors are the browser's own required check, bridged to ARIA. */
export default function RegisterForm({ onRegistered, onBack }: RegisterFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const baseId = useId();

  useEffect(() => {
    if (!formRef.current || !announcerRef.current) return;
    return syncUserInvalidAria(formRef.current, announcerRef.current);
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);

    setSending(true);
    setFailure(null);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName: data.get("firstName"), lastName: data.get("lastName") }),
      });
      const body: RegisterResponse | ErrorResponse | null = await res.json().catch(() => null);
      if (res.ok && body && "studentId" in body) {
        onRegistered(body.studentId);
        return;
      }
      setFailure(body && "error" in body ? body.error : FALLBACK_ERROR);
    } catch {
      setFailure(FALLBACK_ERROR);
    }
    setSending(false);
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      aria-labelledby={`${baseId}-title`}
      aria-describedby={`${baseId}-intro`}
      className="flex flex-col gap-4.5"
    >
      <h2 id={`${baseId}-title`} className={stepHeadingStyles}>
        Get your Student ID
      </h2>
      <p id={`${baseId}-intro`} className="-mt-1.5 leading-normal">
        Type the student&apos;s name, not a parent&apos;s.
      </p>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3.5">
        <NameField id={`${baseId}-first`} name="firstName" label="First name" autoFocus />
        <NameField id={`${baseId}-last`} name="lastName" label="Last name" />
      </div>

      <button
        type="submit"
        aria-disabled={sending || undefined}
        className={cn(buttonVariants(), "mr-[5px] cursor-pointer aria-disabled:cursor-progress")}
      >
        {sending ? "Creating your ID…" : "Get my Student ID"}
      </button>

      {/* Always rendered and never display:none, so screen readers notice
          when its text changes. Empty, the negative margin cancels the gap. */}
      <p role="status" className="font-semibold empty:-mt-4.5">
        {failure && (
          <span className="flex items-start gap-1.5 text-error">
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4.5 flex-none" />
            {failure}
          </span>
        )}
      </p>

      <button type="button" onClick={onBack} className={cn(textButtonStyles, "self-start")}>
        <span aria-hidden="true">←</span> Back
      </button>

      <div ref={announcerRef} aria-live="polite" className="sr-only" />
    </form>
  );
}

interface NameFieldProps {
  id: string;
  name: string;
  label: string;
  /** Marks the field the page focuses when this step opens. */
  autoFocus?: boolean;
}

function NameField({ id, name, label, autoFocus }: NameFieldProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="font-bold">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type="text"
        required
        maxLength={100}
        // The phone may be a parent's, so don't offer their saved name.
        autoComplete="off"
        data-error={`${id}-error`}
        data-autofocus={autoFocus || undefined}
        className={fieldStyles}
      />
      <p id={`${id}-error`} className={fieldErrorStyles}>
        <CircleAlert aria-hidden="true" className="mt-0.5 size-4.5 flex-none" />
        Enter the student&apos;s {label.toLowerCase()}.
      </p>
    </div>
  );
}
