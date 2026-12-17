// Keeps screen readers in step with the CSS :user-invalid state.
//
// The browser decides when a field shows its error (:user-invalid matches
// only after the visitor has changed the field and left it, or tried to
// submit), but it doesn't update aria-invalid to match. This bridge does:
//
// - aria-invalid starts at "false" rather than unset. Firefox and Safari
//   expose an empty required field as invalid from page load otherwise.
// - A field's error message (the id in its data-error attribute) is listed
//   in aria-describedby only while it's shown. Text that aria-describedby
//   points at is announced even when hidden, so a static reference would
//   read the error out before the visitor has typed anything.
// - An error that appears on leaving a field is announced once through a
//   polite live region, half a second later so it doesn't talk over the
//   next field. After a failed submit, focus moves to the first invalid
//   field instead, which reads its error, so those aren't announced.
//
// Pattern from the Modern Web Guidance "accessible-error-announcement"
// guide, scoped to one form instead of the whole document.

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const isField = (el: EventTarget | null): el is Field =>
  el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement;

function linkError(field: Field, shown: boolean) {
  const errorId = field.dataset.error;
  if (!errorId) return;
  const ids = (field.getAttribute("aria-describedby") ?? "").split(/\s+/).filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) field.setAttribute("aria-describedby", ids.join(" "));
  else field.removeAttribute("aria-describedby");
}

// Text as a screen reader would read it: aria-hidden parts (icons) left out.
function spokenText(node: Element) {
  const copy = node.cloneNode(true) as Element;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  return (copy.textContent ?? "").replace(/\s+/g, " ").trim();
}

/** Wires up `form`; `announcer` must be an empty, visually hidden aria-live="polite" element. Returns a cleanup function. */
export function syncUserInvalidAria(form: HTMLFormElement, announcer: HTMLElement) {
  const flagged = new WeakSet<Field>();
  const announced = new WeakSet<Field>();
  let announceTimer: ReturnType<typeof setTimeout> | undefined;
  let announcedField: Field | undefined;

  const announce = (field: Field) => {
    const error = field.dataset.error && document.getElementById(field.dataset.error);
    if (!error) return;
    const label = field.labels?.[0] ? `${spokenText(field.labels[0])}: ` : "";
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announcedField = field;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const sync = (target: EventTarget | null, shouldAnnounce = false) => {
    if (!isField(target)) return;
    if (target.matches(":user-invalid")) {
      if (shouldAnnounce && !announced.has(target)) {
        announce(target);
        announced.add(target);
      }
      target.setAttribute("aria-invalid", "true");
      linkError(target, true);
      flagged.add(target);
    } else if (flagged.has(target) || target.getAttribute("aria-invalid") !== "true") {
      target.setAttribute("aria-invalid", "false");
      linkError(target, false);
      flagged.delete(target);
      announced.delete(target);
      if (announcedField === target) {
        clearTimeout(announceTimer);
        announcer.textContent = "";
      }
    }
  };

  const syncAll = () => Array.from(form.elements).forEach((el) => sync(el));

  const onBlur = (e: Event) => sync(e.target, true);
  const onChange = (e: Event) => sync(e.target, true);
  const onInput = (e: Event) => {
    if (isField(e.target) && e.target.hasAttribute("aria-invalid")) sync(e.target);
  };
  // A failed submit fires "invalid" on every failing field, touched or not.
  const onInvalid = (e: Event) => {
    if (isField(e.target)) announced.add(e.target);
    sync(e.target);
  };
  // :user-invalid clears after the reset event, so sync on the next task.
  const onReset = () => setTimeout(syncAll);

  syncAll();
  // blur and invalid don't bubble, so listen in the capture phase.
  form.addEventListener("blur", onBlur, true);
  form.addEventListener("change", onChange, true);
  form.addEventListener("input", onInput);
  form.addEventListener("invalid", onInvalid, true);
  form.addEventListener("reset", onReset);

  return () => {
    clearTimeout(announceTimer);
    form.removeEventListener("blur", onBlur, true);
    form.removeEventListener("change", onChange, true);
    form.removeEventListener("input", onInput);
    form.removeEventListener("invalid", onInvalid, true);
    form.removeEventListener("reset", onReset);
  };
}
