"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Globe,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Trophy,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { achievements } from "@/data/achievementsData";
import { domains } from "@/data/domainData";
import { eventFilters, eventsData } from "@/data/eventData";
import { galleryItems } from "@/data/galleryData";
import { siteConfig, facultyCoordinator } from "@/data/siteConfig";
import { teamSections } from "@/data/teamData";
import { testimonials } from "@/data/testimonialsData";

const domainIcons: Record<string, LucideIcon> = {
  code: Code2,
  smartphone: BriefcaseBusiness,
  brain: BrainCircuit,
  chart: BarChart3,
  database: Database,
  terminal: TerminalSquare,
  shield: ShieldCheck,
  cloud: Cloud,
};

const heroBadges = ["Coding", "Community", "Technology", "Innovation"];
export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isSendingContact, setIsSendingContact] = useState(false);
  const [contactFeedback, setContactFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 850);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(progress);
      setShowBackToTop(window.scrollY > 520);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cursor = document.querySelector<HTMLElement>(".custom-cursor");
    if (!cursor || !finePointer.matches || reducedMotion.matches) return;

    document.documentElement.classList.add("has-custom-cursor");
    const onPointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
      cursor.classList.add("is-visible");

      const target = event.target instanceof Element
        ? event.target.closest("a, button, input, textarea, select, [data-cursor-label]")
        : null;
      const label = target?.getAttribute("data-cursor-label")
        || (target?.matches(".gallery-tile") ? "VIEW" : target?.matches("input, textarea, select") ? "WRITE" : target?.matches("button") ? "CLICK" : target ? "OPEN" : "");
      cursor.classList.toggle("is-active", Boolean(target));
      if (cursor.dataset.label !== label) {
        cursor.dataset.label = label;
        const labelElement = cursor.querySelector(".cursor-label");
        if (labelElement) labelElement.textContent = label;
      }
    };
    const onPointerLeave = () => cursor.classList.remove("is-visible", "is-active");

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.documentElement.classList.remove("has-custom-cursor");
      document.documentElement.style.removeProperty("--cursor-x");
      document.documentElement.style.removeProperty("--cursor-y");
    };
  }, []);

  const filteredEvents =
    activeCategory === "All"
      ? eventsData
      : eventsData.filter((event) => event.category === activeCategory);

  const visibleSocialLinks = Object.entries(siteConfig.socialLinks).filter(
    ([, url]) => Boolean(url && url.trim())
  );

  const formattedAddress = siteConfig.address.join(" ");
  const joinLinks = [
    { label: "Join Codesta", href: siteConfig.joinCommunityUrl, primary: true },
    { label: "Join WhatsApp", href: siteConfig.socialLinks.whatsapp, primary: false },
    { label: "Join Discord", href: "#", primary: false },
    { label: "Join Google Community", href: "#", primary: false },
  ].filter((link) => Boolean(link.href && link.href !== "#"));

  const featuredEvent = eventsData[0];

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSendingContact(true);
    setContactFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });
      const result: { message?: string } = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Your message could not be sent. Please try again.");
      }

      form.reset();
      setContactFeedback({
        type: "success",
        message: "Thanks for reaching out. Your message is on its way to the Codesta team.",
      });
    } catch (error) {
      setContactFeedback({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSendingContact(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isLoading ? (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, ease: "linear", repeat: Infinity }}
              className="h-16 w-16 rounded-full border-2 border-sky-400/30 border-t-sky-300"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="relative overflow-x-hidden bg-slate-50 text-slate-900">
        <div className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 shadow-[0_0_20px_rgba(96,165,250,0.9)]"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <header
          className={`sticky top-0 z-40 border-b border-transparent transition-all duration-300 ${
            scrollProgress > 0 ? "border-white/10 bg-slate-950/80 shadow-lg shadow-slate-950/20 backdrop-blur-xl" : "bg-slate-950/95 backdrop-blur-xl"
          }`}
        >
          <nav className="section-shell flex items-center justify-between py-4">
            <a href="#home" className="flex items-center gap-3 text-white" aria-label="Codesta home">
              <Image
                src="/codesta-logo.jpg"
                alt="CODESTA Coding Club crest"
                width={609}
                height={560}
                className="h-12 w-12 rounded-xl bg-white object-contain"
                priority
              />
              <div className="leading-tight">
                <div className="text-lg font-black tracking-[0.18em]">CODESTA</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-slate-300">Coding Club</div>
              </div>
            </a>

            <div className="hidden items-center gap-7 text-sm font-medium text-slate-200 lg:flex">
              {siteConfig.navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-sky-300"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={siteConfig.joinCommunityUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-sky-400/50 bg-sky-500/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500/30"
              >
                Join Our Community
              </a>
            </div>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>

          {menuOpen ? (
            <div className="border-t border-white/10 bg-slate-950/95 lg:hidden">
              <div className="section-shell flex flex-col gap-3 py-4 text-sm text-slate-200">
                {siteConfig.navItems.map((item) => (
                  <a key={item.href} href={item.href} className="py-2" onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </a>
                ))}
                <a
                  href={siteConfig.joinCommunityUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-sky-500 px-4 py-2.5 font-semibold text-white"
                >
                  Join Our Community
                </a>
              </div>
            </div>
          ) : null}
        </header>

        <main id="home">
          <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 text-white">
            <div className="absolute inset-0 grid-pattern opacity-20" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(45,126,247,0.22),transparent_18%),radial-gradient(circle_at_left,_rgba(168,85,247,0.15),transparent_25%)]" />
            <div className="section-shell relative grid min-h-[720px] items-center gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr]">
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative z-10"
              >
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
                  <Sparkles className="h-4 w-4" />
                  {siteConfig.subtitle}
                </div>
                <h1 className="max-w-xl text-5xl font-black tracking-[-0.06em] text-white sm:text-6xl lg:text-[5rem]">
                  <span className="text-gradient">CODE.</span> <br />
                  CREATE. <br />
                  INNOVATE.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                  Building a Community of Coders, Creators & Innovators.
                </p>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-400">
                  Codesta is the Coding Club of UEM Jaipur, bringing together passionate students to learn technology, build real-world projects, solve challenging problems and create meaningful innovations.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href={siteConfig.joinCommunityUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(59,130,246,0.4)] transition hover:bg-sky-400"
                  >
                    Join Our Community
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Explore Codesta
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap gap-3">
                  {heroBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="relative z-10 flex justify-center"
              >
                <div className="relative w-full max-w-[520px]">
                  <div className="layered-ring absolute inset-0 rounded-[2rem] opacity-90" />
                  <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-white/10 p-4 shadow-[0_25px_60px_rgba(15,23,42,0.55)]">
                    <div className="rounded-[1.5rem] border border-slate-700/80 bg-[#071426] p-4 shadow-inner shadow-slate-950/50">
                      <div className="mb-3 flex items-center justify-between border-b border-slate-700/80 pb-3">
                        <div className="flex gap-2">
                          <span className="h-3 w-3 rounded-full bg-red-400" />
                          <span className="h-3 w-3 rounded-full bg-yellow-400" />
                          <span className="h-3 w-3 rounded-full bg-emerald-400" />
                        </div>
                        <div className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-sky-200">
                          codesta.dev
                        </div>
                      </div>

                      <div className="space-y-3 font-mono text-sm text-slate-200">
                        <div className="flex items-center gap-2 text-sky-300"><Code2 className="h-4 w-4" /> <span>{"</>"}</span></div>
                        <div className="flex gap-2"><span className="text-violet-300">const</span> <span className="text-emerald-300">community</span> <span className="text-slate-200">=</span> <span className="text-yellow-300">“codesta”</span>;</div>
                        <div className="flex gap-2"><span className="text-violet-300">const</span> <span className="text-emerald-300">mission</span> <span className="text-slate-200">=</span> <span className="text-yellow-300">“build together”</span>;</div>
                        <div className="flex gap-2"><span className="text-violet-300">git</span> <span className="text-slate-200">commit</span> <span className="text-slate-200">-m</span> <span className="text-yellow-300">“innovate”</span>;</div>
                        <div className="mt-4 flex items-center gap-2 text-sky-300"><TerminalSquare className="h-4 w-4" /> <span>console.log(“ CODESTA ”);</span></div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3 text-left">
                        <div className="rounded-2xl border border-slate-700 bg-slate-900/50 p-3">
                          <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Members</div>
                          <div className="mt-2 text-2xl font-black text-white">100+</div>
                        </div>
                        <div className="rounded-2xl border border-slate-700 bg-slate-900/50 p-3">
                          <div className="text-xs uppercase tracking-[0.18em] text-slate-400">Projects</div>
                          <div className="mt-2 text-2xl font-black text-white">10+</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -left-6 top-16 rounded-full border border-sky-400/30 bg-slate-900/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-sky-200 shadow-lg shadow-sky-500/20">
                    {"</>"}
                  </div>
                  <div className="absolute -right-8 bottom-12 rounded-full border border-violet-400/30 bg-slate-900/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-violet-200 shadow-lg shadow-violet-500/20">
                    {"{ }"}
                  </div>
                  <div className="absolute left-5 bottom-2 rounded-full border border-sky-400/25 bg-slate-900/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-200">
                    101
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="community" className="border-b border-slate-200 bg-white py-20">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="mx-auto max-w-3xl text-center"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Join the movement</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] text-slate-900">Join Our Community</h2>
                <p className="mt-4 text-lg text-slate-600">
                  Be part of a growing community of students passionate about coding, development, AI, problem solving and technology.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="mt-10 rounded-[2rem] border border-slate-200 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-6 py-8 text-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] lg:px-10"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Codesta Community</p>
                    <h3 className="mt-3 text-3xl font-black tracking-[-0.05em] text-white">Learn. Build. Lead.</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {joinLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                        className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                          link.primary
                            ? "bg-sky-500 text-white hover:bg-sky-400"
                            : "border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10"
                        }`}
                      >
                        {link.label}
                        {link.primary ? <ArrowRight className="ml-2 h-4 w-4" /> : null}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="about" className="py-20">
            <div className="section-shell">
              <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="relative"
                >
                  <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-sky-500/15 via-indigo-500/10 to-violet-500/15 blur-2xl" />
                  <Image
                    src="/codesta-logo.jpg"
                    alt="CODESTA Coding Club crest"
                    width={609}
                    height={560}
                    loading="lazy"
                    className="relative aspect-square w-full rounded-[2rem] bg-white object-contain shadow-[0_25px_60px_rgba(59,130,246,0.15)]"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">01 / About Codesta</p>
                  <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-slate-900">
                    We don&apos;t just imagine the future. We build it.
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-slate-600">
                    Codesta is a student-driven coding and technology community at the{" "}
                    <strong className="font-semibold text-slate-900">
                      University of Engineering &amp; Management, Jaipur
                    </strong>
                    , where curiosity meets creativity and ideas turn into innovation.
                  </p>
                  <p className="mt-4 text-lg leading-8 text-slate-600">
                    We bring together passionate developers, designers, problem-solvers, and tech enthusiasts to
                    learn, collaborate, experiment, and build meaningful solutions. From coding competitions and
                    hackathons to hands-on workshops and innovative projects, we create opportunities for students
                    to explore technology beyond the classroom.
                  </p>
                  <p className="mt-4 text-lg leading-8 text-slate-600">
                    At Codesta, we believe that the best way to learn is by building, the best way to grow is by
                    collaborating, and the best way to innovate is by thinking beyond boundaries.
                  </p>
                  <p className="mt-5 text-lg font-bold leading-8 text-slate-900">
                    We code. We create. We collaborate. We grow.
                  </p>
                  <p className="mt-2 text-base italic leading-7 text-slate-600">
                    One community. Endless possibilities. A future built together.
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {[
                      { title: "LEARN", text: "Strengthen programming, development, DSA and technical skills." },
                      { title: "BUILD", text: "Turn ideas into real-world projects through hands-on development." },
                      { title: "COMPETE", text: "Participate in coding contests, hackathons and technical competitions." },
                      { title: "INNOVATE", text: "Explore AI, emerging technologies and innovative solutions." },
                    ].map((item) => (
                      <div key={item.title} className="card-hover rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-sky-600">{item.title}</div>
                        <p className="text-sm leading-6 text-slate-600">{item.text}</p>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#community"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-sky-600"
                  >
                    Discover Our Community
                    <ChevronRight className="h-4 w-4" />
                  </a>
                </motion.div>
              </div>
            </div>
          </section>

          <section id="uem-jaipur" className="bg-slate-950 py-20 text-white">
            <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5"
              >
                <Image
                  src="/uem-jaipur-campus-day.jpg"
                  alt="UEM Jaipur campus"
                  width={1365}
                  height={768}
                  loading="lazy"
                  className="h-full min-h-[420px] w-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">UEM Jaipur</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-white">UEM Jaipur</h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
                  Established in 2012, UEM Jaipur is a premier state private university ranked 1st in North India by the Ministry of Education, with a 32-acre innovation-driven campus.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { title: "Top Placements", text: "Highest package ₹72 LPA and average package ₹6.5 LPA." },
                    { title: "AICTE Mentor Institute", text: "Recognized for driving innovation and quality education." },
                    { title: "Specialized Programs", text: "Programs focused on AI, Machine Learning and emerging technologies." },
                    { title: "Global Alumni", text: "UEM Jaipur alumni are working across leading companies and organizations worldwide." },
                  ].map((item, index) => (
                    <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-sm">
                      <div className="text-sm font-bold uppercase tracking-[0.18em] text-sky-300">{index + 1}</div>
                      <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={siteConfig.universityUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
                  >
                    Visit UEM Jaipur
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          <section className="py-20">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="mx-auto max-w-2xl text-center"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Why Codesta</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-slate-900">Why Codesta?</h2>
              </motion.div>

              <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {[
                  { title: "Community", text: "Learn and grow with like-minded students.", icon: Users },
                  { title: "Hands-on Learning", text: "Build projects instead of only learning theory.", icon: Rocket },
                  { title: "Industry-Relevant Skills", text: "Explore technologies used in modern software development.", icon: Zap },
                  { title: "Leadership", text: "Develop teamwork, communication and leadership skills.", icon: Trophy },
                  { title: "Innovation", text: "Turn ideas into practical solutions.", icon: Lightbulb },
                  { title: "Networking", text: "Connect with students, mentors and technical communities.", icon: Globe },
                ].map(({ title, text, icon: Icon }) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="card-hover rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section id="domains" className="bg-slate-950 py-20 text-white">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="mx-auto max-w-2xl text-center"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">Our Domains</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-white">Explore. Learn. Build.</h2>
              </motion.div>

              <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {domains.map((domain) => {
                  const Icon = domainIcons[domain.icon] ?? Code2;
                  return (
                    <motion.article
                      key={domain.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45 }}
                      className="card-hover group rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">{domain.number}</span>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 text-sky-300 transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <h3 className="mt-6 text-xl font-bold text-white">{domain.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{domain.description}</p>
                      <button type="button" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-300">
                        Explore
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="bg-slate-950 py-20 text-white">
            <div className="section-shell">
              <div className="rounded-[2rem] border border-sky-500/20 bg-[radial-gradient(circle_at_top_left,_rgba(45,126,247,0.18),transparent_28%),linear-gradient(135deg,#0b1220,#0f172a)] p-6 shadow-[0_20px_60px_rgba(2,6,23,0.5)] lg:p-10">
                <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Featured Event</p>
                    <h2 className="mt-4 text-4xl font-black tracking-[-0.06em]">CODESTA BYTE BATTLE</h2>
                    <p className="mt-4 text-xl text-slate-300">Challenge your logic. Test your skills. Beat the code.</p>
                    <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2"><CalendarDays className="h-4 w-4" /> 15 November 2026</span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2"><MapPin className="h-4 w-4" /> Campus Arena</span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2"><Users className="h-4 w-4" /> 200+ Participants</span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2"><Trophy className="h-4 w-4" /> Coding Competition</span>
                    </div>
                    <a
                      href={featuredEvent.registrationUrl}
                      className="mt-8 inline-flex items-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
                    >
                      View Event
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </div>

                  <div className="grid-pattern relative overflow-hidden rounded-[1.75rem] border border-slate-700 bg-slate-950 p-5">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.18),transparent_18%)]" />
                    <div className="relative space-y-3 font-mono text-sm text-slate-200">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-sky-300">event.js</span>
                        <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-sky-200">Live</span>
                      </div>
                      <div className="text-slate-300">{`if (skills >= challengeLevel) {`}</div>
                      <div className="pl-4 text-emerald-300">{`return "Code. Create. Win.";`}</div>
                      <div className="text-slate-300">{`}`}</div>
                      <div className="pt-3 text-sky-300">{`console.log("Byte battle begins");`}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="events" className="py-20">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left"
              >
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Events & Activities</p>
                  <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-slate-900">Events & Activities</h2>
                </div>
                <p className="text-lg text-slate-600">Learn. Compete. Collaborate.</p>
              </motion.div>

              <div className="mt-8 flex flex-wrap gap-3">
                {eventFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveCategory(filter)}
                    className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                      activeCategory === filter
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredEvents.map((event) => (
                  <motion.article
                    key={event.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm"
                  >
                    <Image
                      src={event.image}
                      alt={event.title}
                      width={900}
                      height={700}
                      loading="lazy"
                      className={
                        event.title === "𝗣𝗥𝗢𝗠𝗣𝗧𝗩𝗘𝗥𝗦𝗘"
                          ? "h-[420px] w-full bg-slate-950 object-contain"
                          : "h-56 w-full object-cover"
                      }
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-sky-600">
                        <span>{event.category}</span>
                        <span className="text-slate-500">{event.date}</span>
                      </div>
                      <h3 className="mt-4 text-2xl font-bold text-slate-900">{event.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{event.description}</p>
                      <a
                        href={event.registrationUrl}
                        target={event.registrationUrl.startsWith("http") ? "_blank" : undefined}
                        rel={event.registrationUrl.startsWith("http") ? "noreferrer" : undefined}
                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-sky-600"
                      >
                        View Details
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section id="faculty" className="bg-slate-100 py-20">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_25px_50px_rgba(15,23,42,0.06)] lg:p-8"
              >
                <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
                  <div className="overflow-hidden rounded-[1.5rem]">
                    <Image
                      src={facultyCoordinator.image}
                      alt={facultyCoordinator.name}
                      width={900}
                      height={1200}
                      loading="lazy"
                      className="h-full min-h-[420px] w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Faculty Coordinator</p>
                    <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-slate-900">Faculty Coordinator</h2>
                    <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
                      <div className="text-2xl font-bold text-slate-900">{facultyCoordinator.name}</div>
                      <div className="mt-2 text-lg text-slate-700">{facultyCoordinator.designation}</div>
                      <div className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-slate-500">{facultyCoordinator.department}</div>
                      <p className="mt-4 text-base leading-7 text-slate-600">{facultyCoordinator.intro}</p>

                      <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-700">
                        {facultyCoordinator.email ? (
                          <a href={`mailto:${facultyCoordinator.email}`} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 hover:border-sky-300">
                            <Mail className="h-4 w-4" /> {facultyCoordinator.email}
                          </a>
                        ) : null}
                        {facultyCoordinator.linkedin ? (
                          <a href={facultyCoordinator.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 hover:border-sky-300">
                            <Globe className="h-4 w-4" /> LinkedIn
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="teams" className="py-20">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="mx-auto max-w-2xl text-center"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Our Teams</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-slate-900">
                  Meet the minds behind Codesta
                </h2>
              </motion.div>

              <div className="mt-10 space-y-12">
                {teamSections.map((section) => (
                  <section key={section.name} aria-label={section.name}>
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                      <h3 className="text-2xl font-bold tracking-tight text-slate-900">{section.name}</h3>
                      {section.description ? <p className="text-sm text-slate-600">{section.description}</p> : null}
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {section.members.map((member, index) => (
                        <motion.article
                          key={`${section.name}-${member.name}-${index}`}
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.45 }}
                          className="card-hover group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm"
                        >
                          <div className="relative overflow-hidden">
                            <Image
                              src={member.image}
                              alt={`Photo of ${member.name}`}
                              width={640}
                              height={720}
                              loading="lazy"
                              style={
                                member.name === "Saurabh Kumar" || member.name === "Renu Sharma"
                                  ? { objectPosition: "center 10%" }
                                  : member.name === "Vinita Sharma"
                                  ? { objectFit: "contain" }
                                  : member.name === "Ayush Jaysingh Yadav"
                                  ? { objectPosition: "center 10%" }
                                  : member.name === "Yashasvi Chhaliya"
                                  ? { objectPosition: "center 30%" }
                                  : member.name === "Aman Kumar" || member.name === "Kritika Sharma"
                                    ? { objectPosition: "center 15%" }
                                    : undefined
                              }
                              className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-700">
                              {member.role}
                            </div>
                          </div>
                          <div className="p-5">
                            <h4 className="text-lg font-bold text-slate-900">{member.name}</h4>
                            <p className="mt-1 text-sm font-medium text-sky-600">{member.role}</p>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-slate-900 py-20 text-white">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="mx-auto max-w-2xl text-center"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">Our Achievements</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-white">Our Achievements</h2>
              </motion.div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {achievements.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.04 }}
                    className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-center"
                  >
                    <div className="text-4xl font-black tracking-[-0.06em] text-sky-300">{item.value}</div>
                    <div className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-slate-300">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section id="gallery" className="py-20">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left"
              >
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Gallery</p>
                  <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-slate-900">Moments at Codesta</h2>
                </div>
              </motion.div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {galleryItems.map((item) => (
                  <figure key={item.src} className="overflow-hidden rounded-[1.5rem] shadow-sm">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="h-72 w-full bg-slate-100 object-contain"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-slate-50 py-20">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="mx-auto max-w-2xl text-center"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Community</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-slate-900">From Our Community</h2>
              </motion.div>

              <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
                {testimonials.map((item, index) => (
                  <motion.article
                    key={item.name + index}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="mb-4 text-sky-500"><Sparkles className="h-6 w-6" /></div>
                    <p className="text-base leading-7 text-slate-700">“{item.quote}”</p>
                    <div className="mt-6 border-t border-slate-200 pt-4">
                      <div className="font-bold text-slate-900">{item.name}</div>
                      <div className="text-sm text-slate-500">{item.year} • {item.department}</div>
                      <div className="mt-1 text-sm font-medium text-sky-600">{item.role}</div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20">
            <div className="section-shell">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-[2rem] border border-slate-200 bg-gradient-to-r from-sky-500/10 via-white to-indigo-500/10 p-8 lg:p-12"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Join Codesta</p>
                    <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-slate-900">Build your next big idea with us.</h2>
                  </div>
                  <a
                    href={siteConfig.joinCommunityUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Join Codesta
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="contact" className="relative overflow-hidden bg-slate-950 py-20 text-white">
            <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
            <div className="section-shell relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-pink-300">Come say hello</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl">Let&apos;s make something meaningful.</h2>
                <p className="mt-5 max-w-lg text-lg leading-8 text-slate-300">
                  Curious about coding, have an idea, or want to build something together? Tell us a little about it. A real person from Codesta will be glad to hear from you.
                </p>

                <div className="mt-9 space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex items-center gap-3 text-pink-200"><MapPin className="h-4 w-4" /> <span className="font-semibold text-sm">Find us at UEM Jaipur</span></div>
                    <p className="mt-3 pl-7 text-sm leading-6 text-slate-300">{formattedAddress}</p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex items-center gap-3 text-pink-200"><Mail className="h-4 w-4" /> <span className="font-semibold text-sm">Prefer email?</span></div>
                    <a href={`mailto:${siteConfig.email}`} className="mt-3 inline-block pl-7 text-sm text-slate-200 transition hover:text-pink-200">{siteConfig.email}</a>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex items-center gap-3 text-pink-200"><Phone className="h-4 w-4" /> <span className="font-semibold text-sm">Give us a call</span></div>
                    <div className="mt-3 space-y-1 pl-7 text-sm text-slate-300">
                      {siteConfig.phone.map((phone) => (
                        <a key={phone} href={`tel:${phone.replace(/\s+/g, "")}`} className="block transition hover:text-pink-200">{phone}</a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-[0_25px_60px_rgba(15,23,42,0.2)] backdrop-blur-sm sm:p-8"
              >
                <form className="grid gap-5" onSubmit={handleContactSubmit}>
                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-medium text-slate-200">Your name</span>
                      <input required maxLength={100} name="name" autoComplete="name" type="text" className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-500/10" placeholder="What should we call you?" />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-sm font-medium text-slate-200">Email address</span>
                      <input required maxLength={254} name="email" autoComplete="email" type="email" className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-500/10" placeholder="you@example.com" />
                    </label>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-medium text-slate-200">Phone number</span>
                      <input required maxLength={30} name="phone" autoComplete="tel" type="tel" className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-500/10" placeholder="+91 9XXXXXXXXX" />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-sm font-medium text-slate-200">Subject</span>
                      <input required maxLength={120} name="subject" type="text" className="w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-500/10" placeholder="What would you like to talk about?" />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-200">Message</span>
                    <textarea required maxLength={5000} minLength={10} name="message" rows={5} className="w-full resize-y rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-500/10" placeholder="A few details will help us get back to you..." />
                  </label>

                  {contactFeedback ? (
                    <p
                      id="contact-feedback"
                      role={contactFeedback.type === "error" ? "alert" : "status"}
                      className={`rounded-xl border px-4 py-3 text-sm ${
                        contactFeedback.type === "success"
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
                          : "border-rose-400/30 bg-rose-400/10 text-rose-100"
                      }`}
                    >
                      {contactFeedback.message}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={isSendingContact}
                    className="inline-flex items-center justify-center self-start rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSendingContact ? "Sending your message..." : "Send message"}
                    {!isSendingContact ? <ArrowRight className="ml-2 h-4 w-4" /> : null}
                  </button>
                </form>
              </motion.div>
            </div>
          </section>
        </main>

        <footer className="relative overflow-hidden border-t border-white/10 bg-[#160d20] py-12 text-slate-300 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-fuchsia-500/[0.08] blur-3xl" />
          <div className="relative mx-auto w-full px-5 sm:px-8 lg:px-14 2xl:px-20">
            <div className="flex flex-col gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pink-300">Curious minds belong here</p>
                <h2 className="mt-3 text-3xl font-black tracking-[-0.05em] text-white sm:text-4xl">Your next idea could start with a hello.</h2>
                <p className="mt-3 max-w-xl leading-7 text-slate-400">Come learn, share what you know, and build alongside people who are figuring it out too.</p>
              </div>
              <a href="#contact" className="inline-flex w-fit items-center justify-center rounded-full border border-pink-300/30 bg-pink-300/10 px-5 py-3 text-sm font-semibold text-pink-100 transition hover:border-pink-200/60 hover:bg-pink-300/20">
                Talk to our team <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-10 py-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,1.2fr)]">
              <div>
                <div className="flex items-center gap-3 text-white">
                  <Image
                    src="/codesta-logo.jpg"
                    alt="CODESTA Coding Club crest"
                    width={609}
                    height={560}
                    className="h-12 w-12 rounded-xl bg-white object-contain"
                  />
                  <div>
                    <div className="text-lg font-black tracking-[0.18em]">CODESTA</div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Coding Club · UEM Jaipur</div>
                  </div>
                </div>
                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">A student community for learning by doing, sharing ideas, and making technology a little more human.</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Explore</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-400">
                  {siteConfig.navItems.map((item) => (
                    <li key={item.href}><a href={item.href} className="transition hover:text-pink-200">{item.label}</a></li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Get involved</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-400">
                  <li><a href={siteConfig.joinCommunityUrl} target="_blank" rel="noreferrer" className="transition hover:text-pink-200">Join the community</a></li>
                  <li><a href={siteConfig.universityUrl} target="_blank" rel="noreferrer" className="transition hover:text-pink-200">Visit UEM Jaipur</a></li>
                  {visibleSocialLinks.map(([key, url]) => (
                    <li key={key}><a href={String(url)} target="_blank" rel="noreferrer" className="capitalize transition hover:text-pink-200">{key}</a></li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">We&apos;re listening</h3>
                <p className="mt-4 text-sm leading-6 text-slate-400">Questions, collaborations, or just want to say hi?</p>
                <a href={`mailto:${siteConfig.email}`} className="mt-3 inline-block break-all text-sm font-medium text-pink-200 transition hover:text-white">{siteConfig.email}</a>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 text-sm text-slate-500">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p>© 2026 Codesta Coding Club, UEM Jaipur. All rights reserved.</p>
                <p>Made with curiosity at UEM Jaipur.</p>
              </div>
            </div>
          </div>
        </footer>

        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg shadow-slate-900/30 transition ${showBackToTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <div className="custom-cursor" aria-hidden="true"><span className="cursor-orbit" /><span className="cursor-core" /><span className="cursor-label" /></div>
      </div>
    </>
  );
}
