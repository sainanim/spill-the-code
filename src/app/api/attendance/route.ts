import { appendRows, ATTENDANCE_RANGE, ID_LOOKUP_RANGE, readRange } from "@/lib/googleSheets";
import {
  firstNameOf,
  sheetDate,
  sheetTime,
  STUDENT_ID_PATTERN,
  type ErrorResponse,
  type SignInResponse,
} from "@/lib/attendance";

// Stops the same student from signing in twice within this window. A student
// with two classes in a day can still sign in for each one.
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000;

const reply = (body: SignInResponse | ErrorResponse, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let id: string;
  try {
    const body = await request.json();
    id = String(body.id ?? "").trim();
  } catch {
    return reply({ error: "Something went wrong. Please try again." }, 400);
  }

  // The page checks this too, but the API is public, so it checks again.
  if (!STUDENT_ID_PATTERN.test(id)) {
    return reply({ error: "Enter the 4 digits of your Student ID." }, 400);
  }

  try {
    const directory = await readRange(ID_LOOKUP_RANGE);
    const match = directory.find(([lookupId]) => lookupId === id);
    if (!match) return reply({ result: "not-found" });

    const firstName = firstNameOf(match[1] ?? "");

    const attendance = await readRange(ATTENDANCE_RANGE);
    const now = Date.now();
    const recent = attendance.findLast(
      (row) => row[1] === id && now - Number(row[4]) < DUPLICATE_WINDOW_MS
    );
    if (recent) {
      return reply({ result: "already-signed-in", firstName, at: Number(recent[4]) });
    }

    // The full "Last, First" name stays in the sheet for staff.
    await appendRows(ATTENDANCE_RANGE, [[match[1], id, sheetDate(now), sheetTime(now), now]]);
    return reply({ result: "signed-in", firstName, at: now });
  } catch (error) {
    console.error("Attendance sign-in failed:", error);
    return reply({ error: "We couldn't sign you in just now. Please try again, or tell a teacher." }, 502);
  }
}
