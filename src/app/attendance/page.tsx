import type { Metadata } from "next";
import AttendanceKiosk from "@/components/attendance/AttendanceKiosk";

// Reached only from the QR code in the store. Keep it out of search results,
// and don't link it from the header, footer or a sitemap.
export const metadata: Metadata = {
  title: "Attendance sign-in | Spill the Code",
  robots: { index: false, follow: false },
};

export default function AttendancePage() {
  return <AttendanceKiosk />;
}
