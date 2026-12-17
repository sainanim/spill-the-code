"use client";

import { useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AttendanceIntro from "./AttendanceIntro";
import AttendanceResult, { type Result } from "./AttendanceResult";
import RegisterForm from "./RegisterForm";
import StudentIdForm from "./StudentIdForm";
import { stepHeadingStyles } from "./styles";

// One value describes the whole screen. Each step carries only the data it
// needs, so, for example, a result can't be shown without a name or an ID.
type Step = { kind: "start" } | { kind: "signin"; initialId?: string } | { kind: "register" } | Result;

const HEADLINES = {
  welcome: ["Welcome to class.", "Sign in when you arrive, so your teacher knows you are here."],
  signedIn: ["Have a great class!", "You are on the list for today."],
  register: ["Nice to meet you.", "Get a Student ID once, then use it every time you come in."],
} as const;

function headlineFor(step: Step) {
  switch (step.kind) {
    case "start":
    case "signin":
      return HEADLINES.welcome;
    case "signed-in":
    case "already-signed-in":
      return HEADLINES.signedIn;
    case "register":
    case "registered":
      return HEADLINES.register;
  }
}

const isResult = (step: Step): step is Result =>
  step.kind === "signed-in" || step.kind === "already-signed-in" || step.kind === "registered";

/** The /attendance page: start → sign in or register → result → Done back to start. */
export default function AttendanceKiosk() {
  const [step, setStep] = useState<Step>({ kind: "start" });
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  // When the step changes, move focus into it: the steps replace each other,
  // so without this focus would fall back to the top of the page. Not on
  // first load, where the browser should decide.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    mainRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
  }, [step]);

  const [headline, intro] = headlineFor(step);
  const goHome = () => setStep({ kind: "start" });
  const goSignIn = (initialId?: string) => setStep({ kind: "signin", initialId });
  const goRegister = () => setStep({ kind: "register" });

  return (
    // When the panel and the form wrap onto two rows, flexbox shares the
    // screen height between them. On phones that pushes the form down, so
    // the rows keep their natural height there (content-start).
    <div className="surface-cream flex min-h-dvh flex-wrap content-start min-[700px]:content-stretch">
      <AttendanceIntro headline={headline} intro={intro} />

      <main
        ref={mainRef}
        className="flex min-w-0 flex-[1_1_480px] items-start justify-center px-5 pt-7 pb-12 min-[700px]:items-center min-[700px]:px-6 min-[700px]:py-16"
      >
        <div className="w-full max-w-[460px]">
          {step.kind === "start" && (
            <div className="flex flex-col gap-4.5">
              <h2 tabIndex={-1} data-autofocus className={cn(stepHeadingStyles, "mb-1.5")}>
                Sign in for class
              </h2>
              <button
                type="button"
                onClick={() => goSignIn()}
                className={cn(buttonVariants(), "mr-[5px] min-h-16 cursor-pointer")}
              >
                Sign in with my Student ID
              </button>
              <button
                type="button"
                onClick={goRegister}
                className={cn(buttonVariants({ variant: "outline", shadow: "none" }), "mr-[5px] min-h-15 cursor-pointer bg-white")}
              >
                I don&apos;t have a Student ID yet
              </button>
              <p className="mt-1.5 leading-normal">Forgot your ID? Ask a teacher at the front desk.</p>
            </div>
          )}

          {step.kind === "signin" && (
            <StudentIdForm
              initialId={step.initialId}
              onSignedIn={(res) => setStep({ kind: res.result, firstName: res.firstName, at: res.at })}
              onBack={goHome}
              onRegister={goRegister}
            />
          )}

          {step.kind === "register" && (
            <RegisterForm onRegistered={(studentId) => setStep({ kind: "registered", studentId })} onBack={goHome} />
          )}

          {/* Always in the page, so its content changing is announced; a
              status region that only appears isn't announced reliably. */}
          <div role="status">
            {isResult(step) && <AttendanceResult result={step} onDone={goHome} onSignInWithId={goSignIn} />}
          </div>
        </div>
      </main>
    </div>
  );
}
