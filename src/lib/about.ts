// Content for the home page About section: the new location, our values and
// the teachers.

export const ABOUT_INTRO =
  "We've moved into a larger, upgraded space in the same mall, designed from the ground up for hands-on learning: robot builds, coding projects, tutoring and stage practice under one roof.";

export interface Value {
  name: string;
  description: string;
}

export const VALUES: readonly Value[] = [
  { name: "Innovation", description: "Our teaching and curriculum keep pace with technology." },
  { name: "Inclusivity", description: "For every child, whatever their background or experience." },
  { name: "Creativity", description: "Imagination and technical skill, combined in real projects." },
];

export interface Teacher {
  name: string;
  /** What they teach, shown under the name. */
  subject: string;
  /** One line on their background. */
  bio: string;
  photo: string;
}

// TODO(content): add the tutoring teacher once their details are confirmed.
export const TEACHERS: readonly Teacher[] = [
  {
    name: "Mukesh S",
    subject: "Robotics",
    bio: "15+ years building robots for industry and education.",
    photo: "/team/Mukesh.jpeg",
  },
  {
    name: "Santiago Fernandez",
    subject: "Coding and Math",
    bio: "Computer Science, Wilfrid Laurier University.",
    photo: "/team/Santiago.jpeg",
  },
  {
    name: "Katrina Roach",
    subject: "English, French, and Math",
    bio: "8+ years of teaching experience",
    photo: "/team/Katrina.jpeg",
  }
];
