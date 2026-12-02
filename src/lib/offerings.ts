// Display-only price list for the courses and summer camps pages. Nothing is
// sold through the site any more, so keep these in step with what families are
// actually charged: this file is the one place a price change needs to happen.

export type CourseSession = "group" | "private";

// Every course level costs the same per session; only the session type changes it.
export const COURSE_SESSION_PRICES_CENTS: Record<CourseSession, number> = {
  group: 2500,
  private: 3500,
};

export type CampPlan =
  | "hourly"
  | "daily"
  | "weekly-halfday"
  | "weekly-fullday"
  | "monthly-halfday"
  | "monthly-fullday";

export const CAMP_PRICES_CENTS: Record<CampPlan, number> = {
  hourly: 2000,
  daily: 7500,
  "weekly-halfday": 20000,
  "weekly-fullday": 30000,
  "monthly-halfday": 80000,
  "monthly-fullday": 120000,
};
