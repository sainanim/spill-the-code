"use client";

import { useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BotIcon as Robot, Brain, Code, Calculator } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { COURSE_SESSION_PRICES_CENTS } from "@/lib/offerings"
import { formatCents } from "@/lib/money"
import HashLink from "@/components/HashLink"

interface AnimatedCardProps {
  children: React.ReactNode;
}
// Define the AnimatedCard component that wraps the Card with motion and viewport detection
const AnimatedCard: React.FC<AnimatedCardProps> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={cardVariants}
    >
      {children}
    </motion.div>
  )
}

// Define animation for section headers
interface AnimatedSectionHeaderProps {
  icon: React.ReactNode;
  title: string;
}

const AnimatedSectionHeader: React.FC<AnimatedSectionHeaderProps> = ({ icon, title }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const headerVariants = {
    hidden: {
      opacity: 0,
      x: -30
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={headerVariants}
      className="flex items-center gap-3 mb-6"
    >
      {icon}
      <h3 className="text-2xl font-bold">{title}</h3>
    </motion.div>
  )
}

export default function CoursesPage() {
  return (
    <>
    <div className="min-h-screen bg-[#EOF2F7] px-5">
      <main className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)] text-center mb-12 mt-10"
        >
          Our Awesome Courses
        </motion.h2>
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-m sm:text-m text-[var(--color-primary)] text-left mb-4 mt-4"
        >
          Taxes not included in displayed pricing
        </motion.h3>

        {/* AI Section */}
        <section className="mb-12">
          <AnimatedSectionHeader
            icon={<Brain className="h-8 w-8 text-[#FF9800]" />}
            title="Artificial Intelligence (AI)"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatedCard>
              <CourseLevel
                title="Beginner Level: Foundations of AI"
                description="Start your AI adventure here!"
                topics={[
                  "Introduction to AI: What is AI?",
                  "Everyday examples of AI (Siri, ChatGPT, Google Search, etc.)",
                  "Introduction to data and pattern recognition",
                  "Basics of Python (variables, loops, conditions)",
                  "Build a simple chatbot using logic blocks or Python",
                ]}
                level="beginner"
              />
            </AnimatedCard>

            <AnimatedCard>
              <CourseLevel
                title="Intermediate Level: Machine Learning Basics"
                description="Level up your AI skills!"
                topics={[
                  "Types of Machine Learning: Supervised vs. Unsupervised",
                  "Hands-on projects with image recognition or sentiment analysis",
                  "Introduction to tools like Teachable Machine or ScratchML",
                  "Data cleaning and visualization (bar charts, line graphs)",
                  "Train a simple ML model using scikit-learn",
                ]}
                level="intermediate"
              />
            </AnimatedCard>

            <AnimatedCard>
              <CourseLevel
                title="Advanced Level: Real-World AI Projects"
                description="Become an AI expert!"
                topics={[
                  "Neural Networks simplified",
                  "Intro to Natural Language Processing (NLP)",
                  "Create your own smart assistant or AI art generator",
                  "Ethical considerations in AI development",
                  "Capstone Project: Build and present your own AI application",
                ]}
                level="advanced"
              />
            </AnimatedCard>
          </div>
        </section>

        {/* Coding Section */}
        <section className="mb-12">
          <AnimatedSectionHeader
            icon={<Code className="h-8 w-8 text-[#FF9800]" />}
            title="Coding"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatedCard>
              <CourseLevel
                title="Beginner Level: Coding Fundamentals"
                description="Start your coding journey here!"
                topics={[
                  "Introduction to Computers and Programming",
                  "Visual Coding using Scratch",
                  "Basics of Python: Variables, Loops, If/Else, Functions",
                  "Build a mini game or animation",
                ]}
                level="beginner"
              />
            </AnimatedCard>

            <AnimatedCard>
              <CourseLevel
                title="Intermediate Level: Learning Python Syntax and DSA"
                description="Build a strong coding foundation to build upon"
                topics={[
                  "Python: Transfer fundamentals learned in Scratch",
                  "Learn about data types, strings, condition statements",
                  "Explore loops, functions, classes, and OOP",
                  "Dive into common data structures and algorithms (DSA)",
                  "Intro to File Handling (working with data)",
                ]}
                level="intermediate"
              />
            </AnimatedCard>

            <AnimatedCard>
              <CourseLevel
                title="Advanced Level: Full Projects & Logic Building"
                description="Become a coding wizard!"
                topics={[
                  "Introduction to Python Modules & Libraries",
                  "Connect concepts learned so far to build a simple game, web app, etc.",
                  "Version control (Git & GitHub basics) and Debugging techniques",
                  "Capstone Project: Build a complete game or mini web app",
                ]}
                level="advanced"
              />
            </AnimatedCard>
          </div>
        </section>

        {/* Robotics Section */}
        <section className="mb-12">
          <AnimatedSectionHeader
            icon={<Robot className="h-8 w-8 text-[#FF9800]" />}
            title="Robotics"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatedCard>
              <CourseLevel
                title="Beginner Level: Intro to Robotics"
                description="Start your robotics adventure here!"
                topics={[
                  "What is a robot? Hardware vs. Software",
                  "Build basic robots using Blix Kits",
                  "Discovering motion, force, and logical thinking",
                  "Introduction to basic electricity: conductors vs. insulators, circuits, etc.",
                  "Hand-eye coordination, problem-solving and persistence through project-based construction",
                ]}
                level="beginner"
              />
            </AnimatedCard>

            <AnimatedCard>
              <CourseLevel
                title="Intermediate Level: Mechanisms, Circuits & Automation"
                description="Make your robots smarter!"
                topics={[
                  "Learn various Mechanisms: gears, power screws, and the trade-off between force and speed",
                  "Circuits: resistors, capacitors, motors, buzzers and LEDs on a base board, building real models",
                  "Robotics without a computer: Logic Blocks to build autonomous cars, line followers and sorting machines",
                  "Block-based coding with IR and ultrasonic sensors, servos and DC motors",
                  "Systems thinking: sensing → decision → actuation, plus debugging and iterative design",
                ]}
                level="intermediate"
              />
            </AnimatedCard>

            <AnimatedCard>
              <CourseLevel
                title="Advanced Level: Code, AI & Digital Electronics"
                description="Learn complex concepts to then build amazing smart robots!"
                topics={[
                  "Text-based programming: Python, plus C++ at the high-school tier",
                  "AI and machine learning: image recognition, gesture and speech control, facial recognition and voice-controlled robots",
                  "Digital electronics: logic gates, multiplexers and demultiplexers, ICs, 555 timers, Ohm’s law and voltage dividers",
                  "IoT and connected systems: networked sensors and devices in the higher lab tiers",
                  "AR/VR and 3D design, plus competition work through Blix-A-Thon and WRO",
                ]}
                level="advanced"
              />
            </AnimatedCard>
          </div>
        </section>

        {/* Math Section */}
        <section className="mb-12">
          <AnimatedSectionHeader
            icon={<Calculator className="h-8 w-8 text-[#FF9800]" />}
            title="Mathematics"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatedCard>
              <CourseLevel
                title="Beginner Level: Building Confidence in Math"
                description="Math can be fun!"
                topics={[
                  "Number operations, factors, multiples",
                  "Visual learning tools (math games, coding-based math)",
                  "Word problems and logic puzzles",
                  "Introduction to coordinates and basic geometry",
                ]}
                level="beginner"
              />
            </AnimatedCard>

            <AnimatedCard>
              <CourseLevel
                title="Intermediate Level: Algebra and Problem Solving"
                description="Level up your math skills!"
                topics={[
                  "Pre-algebra and algebra: expressions, equations",
                  "Ratios, percentages, and fractions through coding",
                  "Data analysis and graphing with Python or Excel",
                  "Geometry in motion: linking math to robotics",
                ]}
                level="intermediate"
              />
            </AnimatedCard>

            <AnimatedCard>
              <CourseLevel
                title="Advanced Level: Math for Coders & Engineers"
                description="Become a math wizard!"
                topics={[
                  "Linear algebra, logic gates, and matrices",
                  "Probability and statistics through Python",
                  "Applied math for machine learning",
                  "Real-world applications: finance, engineering, computer graphics",
                  "Capstone Project: Use math to solve a real-world tech challenge",
                ]}
                level="advanced"
              />
            </AnimatedCard>
          </div>
        </section>
      </main>

      <p className="text-center text-sm text-[var(--text-secondary)] pb-10">
        Questions about a course?{" "}
        <HashLink href="/#contact-us" className="text-[var(--color-primary)] font-medium hover:underline">
          Contact us
        </HashLink>
      </p>
    </div>
    </>
  )
}

interface CourseLevelProps {
  title: string
  description: string
  topics: string[]
  level: "beginner" | "intermediate" | "advanced"
}

// Both session prices are shown side by side: with nothing to buy, a toggle
// would only hide half the information behind a click.
const SESSION_LABELS = [
  { session: "group", label: "Group" },
  { session: "private", label: "Private" },
] as const

function CourseLevel({ title, description, topics, level }: CourseLevelProps) {
  const getBadgeColor = () => {
    switch (level) {
      case "beginner":
        return "bg-green-100 text-[#197602] hover:bg-green-100"
      case "intermediate":
        return "bg-orange-100 text-[#FF9800] hover:bg-orange-100"
      case "advanced":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100"
      default:
        return ""
    }
  }

  return (
    <Card className="bg-[#FAF9F6] border-2 border-[#FF9800] shadow-lg h-full flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-center flex-wrap gap-2">
          <CardTitle className="text-lg md:text-xl">{title}</CardTitle>
          <Badge className={getBadgeColor()}>{level.charAt(0).toUpperCase() + level.slice(1)}</Badge>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <dl className="grid grid-cols-2 gap-2 mb-4">
          {SESSION_LABELS.map(({ session, label }) => (
            <div key={session} className="rounded-md border border-[#197602] bg-white px-3 py-2 text-center">
              <dt className="text-sm font-medium text-[#197602]">{label}</dt>
              <dd className="text-xl font-bold text-[var(--text-primary)]">
                {formatCents(COURSE_SESSION_PRICES_CENTS[session])}
                <span className="text-sm font-normal text-slate-500"> / session</span>
              </dd>
            </div>
          ))}
        </dl>
        <ul className="space-y-2 mb-6 flex-1">
          {topics.map((topic, index) => (
            <li key={index} className="flex items-start">
              <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-[#FF9800] text-white mr-2 flex-shrink-0 text-sm">
                {index + 1}
              </span>
              <span className="text-sm md:text-base">{topic}</span>
            </li>
          ))}
        </ul>
        <HashLink
          href="/#contact-us"
          className="block w-full py-2 px-4 bg-[#197602] text-white text-center rounded-md hover:bg-opacity-90 transition-colors mt-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#197602]"
        >
          Enquire about this course
        </HashLink>
      </CardContent>
    </Card>
  )
}
