import { randomInt } from "crypto";
import { appendRows, ID_LOOKUP_RANGE, readRange } from "@/lib/googleSheets";
import type { ErrorResponse, RegisterResponse } from "@/lib/attendance";

const MAX_NAME_LENGTH = 100;

const reply = (body: RegisterResponse | ErrorResponse, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  let firstName: string;
  let lastName: string;
  try {
    const body = await request.json();
    firstName = String(body.firstName ?? "").trim();
    lastName = String(body.lastName ?? "").trim();
  } catch {
    return reply({ error: "Something went wrong. Please try again." }, 400);
  }

  if (!firstName || !lastName || firstName.length > MAX_NAME_LENGTH || lastName.length > MAX_NAME_LENGTH) {
    return reply({ error: "Enter the student's first and last name." }, 400);
  }

  try {
    // Pick a 4-digit ID that isn't already taken
    const directory = await readRange(ID_LOOKUP_RANGE);
    const takenIds = new Set(directory.map(([id]) => id));

    let studentId: string | null = null;
    for (let attempt = 0; attempt < 50; attempt++) {
      const candidate = String(randomInt(1000, 10000));
      if (!takenIds.has(candidate)) {
        studentId = candidate;
        break;
      }
    }

    if (studentId === null) {
      return reply({ error: "We couldn't create an ID just now. Please try again." }, 503);
    }

    await appendRows(ID_LOOKUP_RANGE, [[studentId, `${lastName}, ${firstName}`]]);
    return reply({ studentId });
  } catch (error) {
    console.error("Attendance registration failed:", error);
    return reply({ error: "We couldn't create an ID just now. Please try again, or tell a teacher." }, 502);
  }
}
