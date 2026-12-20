"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CircleAlert } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { syncUserInvalidAria } from "@/lib/userInvalidAria";
import type { ErrorResponse, SignInResponse } from "@/lib/attendance";
import { fieldErrorStyles, fieldStyles, stepHeadingStyles, textButtonStyles } from "./styles";

const FORMAT_ERROR = "Enter the 4 digits of your Student ID.";
const FALLBACK_ERROR = "We couldn't sign you in just now. Please try again, or tell a teacher.";

type SignedIn = Exclude<SignInResponse, { result: "not-found" }>;

interface StudentIdFormProps {
  /** Filled in after registering, so the student only has to press Sign in. */
  initialId?: string;
  onSignedIn: (response: SignedIn) => void;
  onBack: () => void;
  onRegister: () => void;
}

/**
 * Two kinds of error, both shown under the field:
 * - Wrong format (empty, or not 4 digits): the browser's own pattern check,
 *   shown through :user-invalid and bridged to ARIA by syncUserInvalidAria.
 * - ID not found: only the server knows. The field gets a custom validity
 *   message (so the same ID can't be resent), aria-invalid and the error in
 *   aria-describedby, and the message is announced. Typing clears it.
 */
export default function StudentIdForm({ initialId = "", onSignedIn, onBack, onRegister }: StudentIdFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const [sending, setSending] = useState(false);
  const [notFoundId, setNotFoundId] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const baseId = useId();
  const inputId = `${baseId}-id`;
  const hintId = `${baseId}-hint`;
  const errorId = `${baseId}-error`;

  useEffect(() => {
    if (!formRef.current || !announcerRef.current) return;
    return syncUserInvalidAria(formRef.current, announcerRef.current);
  }, []);

  const showNotFound = (input: HTMLInputElement, id: string) => {
    input.setCustomValidity(`We couldn't find Student ID ${id}.`);
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", `${hintId} ${errorId}`);
    setNotFoundId(id);

    // Focus moving to the field reads its error out. If the student pressed
    // Go on the keyboard, focus is already there, so announce it instead.
    if (document.activeElement !== input) {
      input.focus();
      return;
    }
    const announcer = announcerRef.current;
    if (!announcer) return;
    announcer.textContent = "";
    setTimeout(() => {
      announcer.textContent = `We couldn't find Student ID ${id}. Check the number, or ask a teacher.`;
    }, 100);
  };

  // Capture phase, so this runs before syncUserInvalidAria's input listener
  // re-checks the field.
  const onInputCapture = () => {
    const input = inputRef.current;
    if (!input) return;
    // Keep digits only: a pasted "48 21" becomes "4821".
    const digits = input.value.replace(/\D/g, "").slice(0, 4);
    if (digits !== input.value) input.value = digits;
    if (notFoundId !== null) {
      input.setCustomValidity("");
      input.setAttribute("aria-invalid", "false");
      input.setAttribute("aria-describedby", hintId);
      if (announcerRef.current) announcerRef.current.textContent = "";
      setNotFoundId(null);
    }
    setFailure(null);
  };

  // Only reached once the ID is 4 digits: an invalid form never fires submit.
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const input = inputRef.current;
    if (!input) return;
    const id = input.value;

    setSending(true);
    setFailure(null);
    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const body: SignInResponse | ErrorResponse | null = await res.json().catch(() => null);
      if (!res.ok || !body || "error" in body) {
        setFailure(body && "error" in body ? body.error : FALLBACK_ERROR);
      } else if (body.result === "not-found") {
        showNotFound(input, id);
      } else {
        onSignedIn(body);
        return;
      }
    } catch {
      setFailure(FALLBACK_ERROR);
    }
    setSending(false);
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} aria-labelledby={`${baseId}-title`} className="flex flex-col gap-4.5">
      <h2 id={`${baseId}-title`} className={stepHeadingStyles}>
        Sign in
      </h2>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="font-bold">
          Student ID
        </label>
        <span id={hintId} className="text-[0.9375rem]">
          The 4-digit number you got when you signed up.
        </span>
        <input
          ref={inputRef}
          id={inputId}
          name="id"
          type="text"
          inputMode="numeric"
          pattern="[0-9]{4}"
          required
          defaultValue={initialId}
          // A student ID isn't worth remembering in the browser, and the
          // keyboard shouldn't "correct" it.
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="go"
          aria-describedby={hintId}
          data-error={errorId}
          data-autofocus
          onInputCapture={onInputCapture}
          className={cn(fieldStyles, "min-h-19 font-mono text-4xl font-semibold tracking-[0.35em]")}
        />
        <p id={errorId} className={cn(fieldErrorStyles, "mt-1")}>
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4.5 flex-none" />
          {notFoundId === null
            ? FORMAT_ERROR
            : `We couldn't find Student ID ${notFoundId}. Check the number, or ask a teacher.`}
        </p>
      </div>

      {/* Stays focusable while sending (aria-disabled, not disabled), so a
          double tap can't sign the student in twice and focus isn't lost. */}
      <button
        type="submit"
        aria-disabled={sending || undefined}
        className={cn(buttonVariants(), "mr-[5px] cursor-pointer aria-disabled:cursor-progress")}
      >
        {sending ? "Signing in…" : "Sign in"}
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

      <div className="flex flex-wrap justify-between gap-3 pt-1">
        <button type="button" onClick={onBack} className={textButtonStyles}>
          <span aria-hidden="true">←</span> Back
        </button>
        <button type="button" onClick={onRegister} className={textButtonStyles}>
          I don&apos;t have a Student ID
        </button>
      </div>

      {/* Announces field errors; see syncUserInvalidAria and showNotFound. */}
      <div ref={announcerRef} aria-live="polite" className="sr-only" />
    </form>
  );
}
