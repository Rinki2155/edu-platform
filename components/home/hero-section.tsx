
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Code2,
  GraduationCap,
  Play,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const learningPath = [
  {
    number: "01",
    title: "HTML & CSS",
    subtitle: "Build your foundation",
    icon: Code2,
  },
  {
    number: "02",
    title: "JavaScript",
    subtitle: "Master programming",
    icon: Zap,
  },
  {
    number: "03",
    title: "React & Next.js",
    subtitle: "Create modern applications",
    icon: BookOpen,
  },
  {
    number: "04",
    title: "Real World Projects",
    subtitle: "Build your portfolio",
    icon: GraduationCap,
  },
];

const highlights = [
  "Industry-focused curriculum",
  "Expert-led learning",
  "Practical projects",
];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#050D1B] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-yellow-500/10 blur-[130px]" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:55px_55px]" />

      {/* Main Container */}
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:py-24">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* Eyebrow */}
          <Badge className="mb-7 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-xs font-medium tracking-wide text-yellow-300 hover:bg-yellow-400/10">
            <Sparkles className="mr-2 h-4 w-4" />
            YOUR FUTURE STARTS WITH LEARNING
          </Badge>

          {/* Main Heading */}
          <h1 className="max-w-2xl font-[family-name:var(--font-poppins)] text-4xl font-extrabold leading-[1.2] tracking-tight sm:text-5xl lg:text-[62px]">
            Transform Your Skills.

            <span className="mt-2 block bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Shape Your Future.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl font-[family-name:var(--font-inter)] text-base leading-8 text-slate-300 sm:text-lg">
            Unlock your potential with professional online courses,
            expert mentors, practical projects and live masterclasses.
            Learn modern technology skills and move confidently
            towards your career goals.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

           <Link
  href="/courses"
  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#EABF4B] px-6 text-sm font-semibold text-[#050D1B] shadow transition-colors hover:bg-[#f3cd68]"
>
  Explore Courses
  <ArrowRight className="h-4 w-4" />
</Link>



           <Link
  href="/about"
  className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
>
  Learn More
  <ArrowUpRight className="h-4 w-4" />
</Link>

          </div>

          {/* Highlights */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-yellow-400" />
                {item}
              </div>
            ))}
          </div>

          {/* Bottom Trust Indicators */}
          <div className="mt-12 flex flex-wrap items-center gap-7 border-t border-white/10 pt-7">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Learn</p>
                <p className="text-xs text-slate-400">New skills</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-400">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Connect</p>
                <p className="text-xs text-slate-400">Expert mentors</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-400">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Grow</p>
                <p className="text-xs text-slate-400">Career skills</p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT LEARNING CARD */}
        <div className="relative mx-auto w-full max-w-[540px]">

          {/* Decorative Ring */}
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-yellow-400/20" />

          <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full border border-blue-400/20" />

          {/* Main Card */}
          <div className="relative rounded-[30px] border border-white/10 bg-gradient-to-br from-[#142844] via-[#0D1D34] to-[#071426] p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7">

            {/* Card Header */}
            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
                  Your Learning Journey
                </p>

                <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  Become a Developer
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-yellow-400/20 bg-yellow-400/10 text-yellow-400">
                <Code2 className="h-6 w-6" />
              </div>

            </div>

            {/* Learning Path */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#071426]/80 p-5">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Full Stack Development
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    A structured learning roadmap
                  </p>
                </div>

                <Badge className="border border-yellow-400/20 bg-yellow-400/10 text-yellow-300 hover:bg-yellow-400/10">
                  Career Path
                </Badge>
              </div>

              <div className="relative space-y-5">

                {/* Timeline Line */}
                <div className="absolute bottom-7 left-[17px] top-7 w-px bg-gradient-to-b from-yellow-400/70 to-blue-400/20" />

                {learningPath.map((step) => {
                  const Icon = step.icon;

                  return (
                    <div key={step.number} className="relative flex items-center gap-4">

                      <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-yellow-400/30 bg-[#142844] text-yellow-400">
                        <Icon className="h-4 w-4" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-white">
                            {step.title}
                          </p>
                          <span className="text-xs text-yellow-400">
                            {step.number}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-slate-400">
                          {step.subtitle}
                        </p>
                      </div>

                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />

                    </div>
                  );
                })}

              </div>
            </div>

            {/* Bottom Card */}
            <div className="mt-5 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-yellow-400">
                  <BookOpen className="h-4 w-4" />
                  <span className="text-xs font-semibold">Learning</span>
                </div>

                <p className="mt-3 text-sm font-bold text-white">
                  Structured Lessons
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Learn step by step
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 text-yellow-400">
                  <Zap className="h-4 w-4" />
                  <span className="text-xs font-semibold">Practice</span>
                </div>

                <p className="mt-3 text-sm font-bold text-white">
                  Practical Projects
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Build real skills
                </p>
              </div>

            </div>

          </div>

          {/* Floating Label */}
          <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-2xl border border-yellow-400/20 bg-[#142844] px-5 py-4 shadow-xl sm:flex">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-[#071426]">
              <Sparkles className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Learn. Practice. Grow.
              </p>
              <p className="text-xs text-slate-400">
                Your journey, your pace.
              </p>
            </div>

          </div>

          {/* Floating Arrow */}
          <div className="absolute -right-3 top-1/3 hidden h-12 w-12 items-center justify-center rounded-full border border-yellow-400/30 bg-[#142844] text-yellow-400 shadow-xl sm:flex">
            <ArrowUpRight className="h-6 w-6" />
          </div>

        </div>

      </div>
    </section>
  );
}
