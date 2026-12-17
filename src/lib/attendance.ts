// Shared by the /attendance page and the /api/attendance and /api/register
// routes, so both sides agree on the shape of every response.

export const STUDENT_ID_PATTERN = /^[0-9]{4}$/;

// Times in the sheet and on screen are the store's local time, whatever time
// zone the student's phone or the server is set to.
const STORE_TIME_ZONE = "America/Toronto";

export type SignInResponse =
  | { result: "signed-in"; firstName: string; at: number }
  | { result: "already-signed-in"; firstName: string; at: number }
  | { result: "not-found" };

export type RegisterResponse = { studentId: string };

// Any non-2xx response carries a message for the student instead.
export type ErrorResponse = { error: string };

// The student directory stores names as "Last, First". Only the first name
// leaves the server.
export function firstNameOf(sheetName: string): string {
  const comma = sheetName.indexOf(",");
  return (comma === -1 ? sheetName : sheetName.slice(comma + 1)).trim();
}

// "Wednesday, January 13"
export function formatDay(ms: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: STORE_TIME_ZONE,
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(ms);
}

// "4:02 PM"
export function formatTime(ms: number): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: STORE_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
  }).format(ms);
}

// The sheet's own date and time columns, kept in the format main wrote them in.
export function sheetDate(ms: number): string {
  return new Date(ms).toLocaleDateString("en-CA", { timeZone: STORE_TIME_ZONE });
}

export function sheetTime(ms: number): string {
  return new Date(ms).toLocaleTimeString("en-GB", { timeZone: STORE_TIME_ZONE });
}
