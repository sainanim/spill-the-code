// Content for the home page Services section: the three services, each with
// a short summary, a row of key figures, and its own progression graphic.

import { GROUP_CLASS, PRIVATE_CLASS, hourlyRate } from "./pricing";

export interface Step {
  label: string;
  title: string;
  points: string[];
}

export interface TrackTab {
  id: string;
  label: string;
  steps: [Step, Step, Step];
}

export interface Track {
  id: string;
  eyebrow: string;
  heading: string;
  intro: string;
  tabs: TrackTab[];
}

// Course titles and bullets follow the home page design, a shortened version
// of src/app/courses/page.tsx. The courses page still has the longer copy.
export const COURSES_TRACK: Track = {
  id: "courses",
  eyebrow: "Courses",
  heading: "Pick a subject, then find the right step.",
  intro:
    "Every subject has three levels, so students can start where they are and keep climbing. Each one is built around projects they make themselves.",
  tabs: [
    {
      id: "coding",
      label: "Coding",
      steps: [
        {
          label: "Beginner",
          title: "Coding Fundamentals",
          points: [
            "How computers and programs work",
            "Visual coding with Scratch",
            "Python basics",
            "Build a mini game or animation",
          ],
        },
        {
          label: "Intermediate",
          title: "Python Syntax and DSA",
          points: [
            "Moving Scratch skills into Python",
            "Data types and conditionals",
            "Loops, functions, classes and OOP",
            "Data structures and algorithms",
          ],
        },
        {
          label: "Advanced",
          title: "Full Projects & Logic Building",
          points: [
            "Python modules and libraries",
            "Make a simple game or web app",
            "Git, GitHub and debugging",
            "Capstone game or mini web app",
          ],
        },
      ],
    },
    {
      id: "ai",
      label: "AI",
      steps: [
        {
          label: "Beginner",
          title: "Foundations of AI",
          points: [
            "What AI is, with everyday examples",
            "Data and pattern recognition",
            "Python basics",
            "Build a simple chatbot",
          ],
        },
        {
          label: "Intermediate",
          title: "Machine Learning Basics",
          points: [
            "Supervised vs. unsupervised learning",
            "Image recognition and sentiment projects",
            "Data cleaning and visualization",
            "Train a model with scikit-learn",
          ],
        },
        {
          label: "Advanced",
          title: "Real-World AI Projects",
          points: [
            "Neural networks, simplified",
            "Natural language processing",
            "Ethics in AI development",
            "Capstone AI application",
          ],
        },
      ],
    },
    {
      id: "robotics",
      label: "Robotics",
      steps: [
        {
          label: "Beginner",
          title: "Intro to Robotics",
          points: [
            "Hardware vs. software",
            "Build robots with Blix kits",
            "Motion, force and logical thinking",
            "Basic electricity and circuits",
          ],
        },
        {
          label: "Intermediate",
          title: "Mechanisms, Circuits & Automation",
          points: [
            "Gears, screws, force vs. speed",
            "Motors, LEDs and real circuit models",
            "Line followers and sorting machines",
            "Block coding with sensors and servos",
          ],
        },
        {
          label: "Advanced",
          title: "Code, AI & Digital Electronics",
          points: [
            "Python, plus C++ for high school",
            "Vision, gesture and voice-controlled robots",
            "Logic gates, ICs and 555 timers",
            "Competitions: Blix-A-Thon and WRO",
          ],
        },
      ],
    },
    {
      id: "math",
      label: "Math",
      steps: [
        {
          label: "Beginner",
          title: "Building Confidence in Math",
          points: [
            "Number operations, factors, multiples",
            "Math games and coding-based math",
            "Word problems and logic puzzles",
            "Coordinates and basic geometry",
          ],
        },
        {
          label: "Intermediate",
          title: "Algebra and Problem Solving",
          points: [
            "Expressions and equations",
            "Ratios, percentages and fractions",
            "Graphing with Python or Excel",
            "Geometry linked to robotics",
          ],
        },
        {
          label: "Advanced",
          title: "Math for Coders & Engineers",
          points: [
            "Linear algebra and matrices",
            "Probability and statistics in Python",
            "Applied math for machine learning",
            "Capstone real-world tech challenge",
          ],
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Services overview: one entry per service, in rail order. `progression.kind`
// is the discriminant: TypeScript only allows the data each graphic needs,
// and the panel's switch on `kind` is checked for exhaustiveness.
// ---------------------------------------------------------------------------

export interface TutoringSubject {
  name: string;
  /** A short decorative mark shown large on the tile, e.g. "x²". */
  glyph: string;
  /** What tutoring covers in this subject, elementary to high school. */
  coverage: string;
}

export interface Program {
  name: string;
  /** One line on what the program is and where it leads. */
  pitch: string;
  /** Its three stages, shown on the ticket's stub. */
  stages: [string, string, string];
}

/** A key figure: a short value shown large, with a caption under it. */
export interface Stat {
  value: string;
  label: string;
}

export type Progression =
  | { kind: "ladder"; track: Track }
  | { kind: "tiles"; subjects: TutoringSubject[] }
  | { kind: "tickets"; programs: Program[] };

/** A link styled as a button. */
export interface Action {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  name: string;
  /** Short facts shown in a pill next to the name: format, size, price. */
  badge: string;
  summary: string;
  stats: Stat[];
  progression: Progression;
  cta: Action;
}

// TODO(booking): point every service's button at /login once parent accounts
// exist. Until then, every booking goes through the contact form.
const BOOKING_HREF = "/#contact";

// TODO(content): draft subjects, coverage lines and grade range.
const TUTORING_SUBJECTS: TutoringSubject[] = [
  { name: "English", glyph: "Aa", coverage: "Phonics and reading to essays and literary analysis" },
  { name: "French", glyph: "é", coverage: "First words to fluent writing, core and immersion" },
  { name: "Math", glyph: "x²", coverage: "Number sense to functions and calculus" },
  { name: "Sciences", glyph: "pH", coverage: "Curious experiments to biology, chemistry and physics" },
];

// TODO(content): draft pitches and stages; confirm events and ages.
const PROGRAMS: Program[] = [
  {
    name: "Public Speaking",
    pitch: "Find your voice, build a speech, then deliver it at a live showcase.",
    stages: ["Explore", "Practice", "Perform"],
  },
  {
    name: "Robotics",
    pitch: "Build and code competition robots, then take them to Blix-A-Thon and WRO.",
    stages: ["Explore", "Practice", "Compete"],
  },
  {
    name: "Hackathons",
    pitch: "Team up, build something real against the clock, and pitch it to judges.",
    stages: ["Learn", "Team up", "Build & pitch"],
  },
];

// TODO(content): confirm every stat with the team.
export const SERVICES: Service[] = [
  {
    id: "courses",
    name: "Courses",
    badge: `Group classes · up to 4 kids · ${hourlyRate(GROUP_CLASS)}`,
    summary: COURSES_TRACK.intro,
    stats: [
      { value: "6+", label: "ages" },
      { value: "3", label: "levels per subject" },
      { value: String(COURSES_TRACK.tabs.length), label: "subjects" },
    ],
    progression: { kind: "ladder", track: COURSES_TRACK },
    cta: { label: "Book a class", href: BOOKING_HREF },
  },
  {
    id: "tutoring",
    name: "Tutoring",
    badge: `Private · one-on-one · ${hourlyRate(PRIVATE_CLASS)}`,
    summary:
      "One-on-one help that follows the school curriculum. Every session is shaped around what the student is working on right now.",
    stats: [
      { value: "1:1", label: "sessions" },
      { value: "1–12", label: "grades" },
      { value: String(TUTORING_SUBJECTS.length), label: "subjects" },
    ],
    progression: { kind: "tiles", subjects: TUTORING_SUBJECTS },
    cta: { label: "Book a tutoring session", href: BOOKING_HREF },
  },
  {
    id: "programs",
    name: "Programs",
    badge: "Every program ends at a live event",
    summary:
      "Our programs give students a stage. They build confidence step by step, then put what they've learned to the test in front of a real audience.",
    stats: [
      { value: String(PROGRAMS.length), label: "programs" },
      { value: "3", label: "stages each" },
      { value: "Live", label: "events to finish" },
    ],
    progression: { kind: "tickets", programs: PROGRAMS },
    cta: { label: "Book a program", href: BOOKING_HREF },
  },
];
