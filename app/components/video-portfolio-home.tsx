"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Cpu,
  FileText,
  FolderGit2,
  Globe,
  House,
  Mail,
  Moon,
  Pause,
  Play,
  Send,
  Settings,
  Sun,
  Terminal,
} from "lucide-react";
import type { Project } from "../lib/projects-data";
import EventSnapDemo from "./event-snap-demo";
import { applyThemePreference } from "./portfolio-controls";

interface HighlightMeta {
  project: Project;
  number: string;
  role: string;
  year: string;
  previewImage: string;
}

const navSections = [
  { id: "intro", label: "Intro", Icon: House },
  { id: "about", label: "About", Icon: BookOpen },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "work", label: "Work", Icon: FolderGit2 },
  { id: "skills", label: "Skills", Icon: Cpu },
  { id: "contact", label: "Contact", Icon: Mail },
] as const;

const heroRoles = ["Abhishek", "Developer", "DevOps"];

function LandingLinkCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    let activeLink: Element | null = null;
    const findLink = (target: EventTarget | null) =>
      target instanceof Element ? target.closest("a[data-project-cursor]") : null;
    function hide() {
      activeLink?.removeAttribute("data-ring-cursor");
      activeLink = null;
      cursorRef.current?.removeAttribute("data-visible");
    }
    const track = (event: PointerEvent) => {
      const link = event.pointerType === "mouse" ? findLink(event.target) : null;
      if (link !== activeLink) hide();
      if (!link) return;
      cursor.style.translate = `calc(${event.clientX}px - 50%) calc(${event.clientY}px - 50%)`;
      if (link === activeLink) return;
      activeLink = link;
      link.setAttribute("data-ring-cursor", "");
      cursor.setAttribute("data-visible", "");
    };
    const leave = (event: PointerEvent) => {
      if (activeLink && findLink(event.relatedTarget) !== activeLink) hide();
    };
    document.addEventListener("pointerover", track, true);
    document.addEventListener("pointermove", track, true);
    document.addEventListener("pointerout", leave, true);
    window.addEventListener("blur", hide);
    return () => {
      document.removeEventListener("pointerover", track, true);
      document.removeEventListener("pointermove", track, true);
      document.removeEventListener("pointerout", leave, true);
      window.removeEventListener("blur", hide);
      hide();
    };
  }, []);

  return (
    <span ref={cursorRef} className="landing-link-cursor" aria-hidden="true">
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}

/**
 * Width-clipping word rotator matching Isak's `.animationtext.clip .cd-words-wrapper`:
 * smoothly reveals width 0 -> full text width, pauses, collapses back to 0, then swaps word.
 */
function ClipWordRotator({
  words,
  reducedMotion,
}: {
  words: string[];
  reducedMotion: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [widthPx, setWidthPx] = useState<number | "auto">("auto");
  const measureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setIndex(0);
      setWidthPx("auto");
      return;
    }

    let cancelled = false;
    let t1: number;
    let t2: number;

    const runCycle = (idx: number) => {
      if (cancelled) return;
      const targetW = measureRef.current?.offsetWidth ?? 140;
      setWidthPx(targetW);

      t1 = window.setTimeout(() => {
        if (cancelled) return;
        setWidthPx(0);
        t2 = window.setTimeout(() => {
          if (cancelled) return;
          const next = (idx + 1) % words.length;
          setIndex(next);
        }, 560);
      }, 1900);
    };

    const raf = window.requestAnimationFrame(() => runCycle(index));

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [index, words, reducedMotion]);

  return (
    <span className="inline-flex items-baseline align-bottom">
      <span
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed -left-[9999px] whitespace-nowrap text-[28px] font-medium tracking-[-0.02em] sm:text-[32px]"
      >
        {words[index]}
      </span>
      <span
        className="isak-clip-wrap text-white"
        style={{ width: widthPx === "auto" ? "auto" : `${widthPx}px` }}
      >
        <span>{words[index]}</span>
      </span>
    </span>
  );
}

const stackMarquee = [
  "React",
  "Next.js",
  "TypeScript",
  "FastAPI",
  "Node.js",
  "MongoDB",
  "SQL",
  "DeepFace",
  "FAISS",
  "OpenAI",
  "Ollama",
  "Docker",
  "Kubernetes",
  "Jenkins",
];

const milestones = [
  {
    title: "IBM Applied DevOps Engineering",
    org: "CI/CD · Docker · Kubernetes · Jenkins",
    period: "2025",
  },
  {
    title: "Organizing Team — Coding Blocks CUIET",
    org: "+25% workshop engagement · +30% outreach",
    period: "2024",
  },
  {
    title: "B.E. Computer Science",
    org: "Chitkara University · CGPA 8.06",
    period: "2022–26",
  },
];

const skillGroups = [
  {
    id: "frontend",
    title: "Full-Stack UI & Motion",
    summary:
      "I build modern, responsive React and Next.js interfaces that balance clarity, speed, and purposeful motion across desktop and mobile.",
    tags: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Three.js"],
    thumbs: ["/MultiMovies.png", "/Taskmanger.png"],
  },
  {
    id: "backend",
    title: "APIs, Schemas & Databases",
    summary:
      "RESTful services built with FastAPI, Node.js, and Express backed by indexed MongoDB and SQL schemas for high-throughput CRM workloads.",
    tags: ["FastAPI", "Node.js", "Express.js", "REST APIs", "MongoDB", "SQL"],
    thumbs: ["/ConnectIt.png", "/EventSnap.png"],
  },
  {
    id: "ai",
    title: "AI, LLMs & Computer Vision",
    summary:
      "Applied AI pipelines integrating DeepFace + FAISS vector search for Event Snap and OpenAI/Ollama LLMs for automated CRM meeting analysis.",
    tags: ["OpenAI APIs", "Ollama LLMs", "DeepFace", "FAISS", "RAG", "OpenCV"],
    thumbs: ["/EventSnapFront.png", "/event-snap/dashboard-event.png"],
  },
  {
    id: "devops",
    title: "DevOps & Production Reliability",
    summary:
      "Containerized workflows, unit test suites with secure coding standards, and CI/CD pipelines built with Docker, Kubernetes, and Jenkins.",
    tags: ["Docker", "Kubernetes", "Jenkins", "CI/CD", "Unit Testing", "Git"],
    thumbs: ["/Hexagon.png", "/Taskmanger.png"],
  },
];

const socials = [
  {
    label: "X (Twitter)",
    href: "https://x.com/Kachhap307",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abhishek-kachhap-",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "GitHub",
    href: "https://github.com/abhishek1165",
    path: "M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z",
  },
];

export default function VideoPortfolioHome({
  eventSnap,
  taskFlow,
  multiMovies,
}: {
  eventSnap: Project;
  taskFlow: Project;
  multiMovies: Project;
}) {
  const highlights: HighlightMeta[] = useMemo(
    () => [
      {
        project: eventSnap,
        number: "01 / 03",
        role: "AI & Computer Vision",
        year: "2026",
        previewImage: "/EventSnapFront.png",
      },
      {
        project: taskFlow,
        number: "02 / 03",
        role: "Full-Stack MERN",
        year: "2025",
        previewImage: taskFlow.image,
      },
      {
        project: multiMovies,
        number: "03 / 03",
        role: "React & 3D Motion",
        year: "2025",
        previewImage: multiMovies.image,
      },
    ],
    [eventSnap, taskFlow, multiMovies]
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const experienceRef = useRef<HTMLElement>(null);
  const workDeckRef = useRef<HTMLDivElement>(null);
  const ribbonPathRef = useRef<SVGPathElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("intro");
  const [activeWorkIndex, setActiveWorkIndex] = useState<number | null>(null);
  const [openSkill, setOpenSkill] = useState<string>("frontend");
  const [timelineProgress, setTimelineProgress] = useState(0.32);
  const [ribbonDrawn, setRibbonDrawn] = useState(false);
  const [projectCounter, setProjectCounter] = useState(6);
  const [monthCounter, setMonthCounter] = useState(6);
  const [dateLabel, setDateLabel] = useState<string>("");
  const [timeLabel, setTimeLabel] = useState<string>("");
  const [currentTheme, setCurrentTheme] = useState<"dark" | "light">("dark");

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 991px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setIsMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    sync();
    mobileQuery.addEventListener("change", sync);
    motionQuery.addEventListener("change", sync);
    return () => {
      mobileQuery.removeEventListener("change", sync);
      motionQuery.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const syncTheme = () => {
      setCurrentTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const updateClock = () => {
      const now = new Date();
      setDateLabel(now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }));
      setTimeLabel(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }));
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);

    return () => {
      observer.disconnect();
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (key) emailjs.init(key);
  }, []);

  // Ribbon SVG stroke draw-in + Hero counter count-up + Scroll reveal observer
  useEffect(() => {
    const path = ribbonPathRef.current;
    if (path) {
      const len = Math.ceil(path.getTotalLength());
      path.style.setProperty("--scribble-len", `${len}`);
    }

    if (reducedMotion) {
      setRibbonDrawn(true);
      setProjectCounter(6);
      setMonthCounter(6);
    } else {
      const drawTimer = window.setTimeout(() => setRibbonDrawn(true), 120);
      const start = performance.now();
      const duration = 1100;
      let raf = 0;

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setProjectCounter(Math.max(1, Math.round(eased * 6)));
        setMonthCounter(Math.max(1, Math.round(eased * 6)));
        if (progress < 1) raf = window.requestAnimationFrame(tick);
      };
      raf = window.requestAnimationFrame(tick);

      return () => {
        window.clearTimeout(drawTimer);
        window.cancelAnimationFrame(raf);
      };
    }
  }, [reducedMotion]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".reveal-blur, .reveal-up"));
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const showVideoElement = !isMobile && !reducedMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideoElement) return;
    if (isVideoPaused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [isVideoPaused, showVideoElement]);

  useEffect(() => {
    let pendingFrame: number | null = null;
    const measureScroll = () => {
      pendingFrame = null;
      const triggerY = window.innerHeight * 0.4;
      let currentId = "intro";
      for (const sec of navSections) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          currentId = sec.id;
        }
      }
      setActiveSection(currentId);

      if (experienceRef.current) {
        const rect = experienceRef.current.getBoundingClientRect();
        const total = Math.max(rect.height, 1);
        const passed = Math.min(Math.max((window.innerHeight * 0.55 - rect.top) / total, 0.14), 1);
        setTimelineProgress(passed);
      }

      if (window.innerWidth >= 992 && workDeckRef.current) {
        const deckRect = workDeckRef.current.getBoundingClientRect();
        const workCards = workDeckRef.current.querySelectorAll<HTMLElement>("[data-work-card]");
        let foundIndex: number | null = null;
        if (deckRect.top <= window.innerHeight * 0.62 && deckRect.bottom >= 260) {
          const trigger = window.innerHeight * 0.48;
          workCards.forEach((card, idx) => {
            if (card.getBoundingClientRect().top <= trigger) {
              foundIndex = idx;
            }
          });
          if (foundIndex === null) foundIndex = 0;
        }
        setActiveWorkIndex(foundIndex);
      } else {
        setActiveWorkIndex(null);
      }
    };

    const scheduleMeasurement = () => {
      if (pendingFrame === null) {
        pendingFrame = window.requestAnimationFrame(measureScroll);
      }
    };

    measureScroll();
    window.addEventListener("scroll", scheduleMeasurement, { passive: true });
    window.addEventListener("resize", scheduleMeasurement);
    return () => {
      window.removeEventListener("scroll", scheduleMeasurement);
      window.removeEventListener("resize", scheduleMeasurement);
      if (pendingFrame !== null) window.cancelAnimationFrame(pendingFrame);
    };
  }, []);

  const isWorkActive = activeWorkIndex !== null;

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (!serviceId || !templateId || !publicKey) {
        window.location.href = `mailto:abhishekkachhap9471@gmail.com?subject=${encodeURIComponent(
          "Portfolio Inquiry"
        )}&body=${encodeURIComponent(
          `From: ${formState.name} (${formState.email})\n\n${formState.message}`
        )}`;
        toast.info("Opening your email client", {
          description: "Direct email to abhishekkachhap9471@gmail.com",
        });
        return;
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formState.name.trim(),
          from_email: formState.email.trim(),
          reply_to: formState.email.trim(),
          subject: "Portfolio Inquiry",
          message: formState.message.trim(),
        },
        { publicKey }
      );

      toast.success("Message sent!", {
        description: "Thanks for reaching out — I'll reply soon.",
      });
      setFormState({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS send error:", error);
      toast.error("Could not send via form", {
        description: "Please email me directly at abhishekkachhap9471@gmail.com.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="isak-shell">
      <LandingLinkCursor />
      {/* 1. FULL-SCREEN BACKGROUND VIDEO + STILL FALLBACK FOR MOBILE / REDUCED MOTION */}
      <div className="video-stage" aria-hidden="true">
        {showVideoElement ? (
          <video
            ref={videoRef}
            className="video-stage-media"
            muted
            autoPlay={!isVideoPaused}
            loop
            playsInline
            preload="metadata"
            poster="/Hexagon.png"
          >
            <source src="/homevideo.webm" type="video/webm" />
          </video>
        ) : (
          <div className="video-stage-still" data-fallback-active="true" />
        )}
        <div className="video-stage-overlay" />
      </div>

      {/* 2. TOP-RIGHT STACKED DATE & TIME (DESKTOP) + GEAR SETTINGS BUTTON */}
      <div className="isak-clock-header" suppressHydrationWarning>
        <div>{dateLabel}</div>
        <div>{timeLabel}</div>
      </div>

      <button
        type="button"
        className="isak-gear-btn"
        aria-label="Open theme & configuration"
        onClick={() => window.dispatchEvent(new CustomEvent("open-portfolio-theme"))}
      >
        <Settings className="h-[18px] w-[18px]" aria-hidden="true" />
        <span className="isak-tool-tip">Theme &amp; Accent</span>
      </button>

      {/* 3. FIXED LEFT PROFILE CARD (DESKTOP — slides up/out when Work Deck is active) / INTRO FIRST (MOBILE) */}
      <aside
        className={`isak-sidebar-user ${isWorkActive ? "is-hidden-for-work" : ""}`}
        aria-label="Abhishek Kachhap profile"
      >
        <div className="isak-card-wrap">
          <div className="isak-card-inner">
            <img
              src="/luffy.png"
              alt="Abhishek Kachhap portrait"
              className="isak-card-img"
            />
            <div className="isak-card-scrim" />

            {/* Curved left-edge wing for "Available for Work" */}
            <div className="isak-available-wing">
              <div className="isak-available-wing-content">
                <svg
                  viewBox="0 0 32 227"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0C0 14 32 22 32 42V185C32 205 0 213 0 227V0Z"
                    fill="#141414"
                    fillOpacity="0.92"
                  />
                </svg>
                <span className="isak-available-wing-text">Available for Work</span>
                <span className="isak-dot" />
              </div>
            </div>

            {/* Card Top Bar: Monogram + Social Icons */}
            <div className="relative z-10 flex items-start justify-between p-6 sm:p-7">
              <Link
                href="#intro"
                aria-label="Abhishek Kachhap — top"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white/95 transition-opacity hover:opacity-80"
              >
                <svg viewBox="0 0 46 38" className="h-9 w-10" aria-hidden="true">
                  <path
                    d="M5 30L13 10h4.2L25.2 30h-4.4l-1.6-4.4h-8.1L9.4 30H5zm7.4-8h5.5L15.1 14.3 12.4 22zM26.5 10h4v8.8L37 10h4.8l-7.1 9.2L42 30h-4.9l-5.3-8.1-1.3 1.6V30h-4V10z"
                    fill="currentColor"
                    opacity="0.92"
                  />
                  <circle cx="35" cy="8" r="3" fill="var(--portfolio-accent)" />
                </svg>
              </Link>

              <ul className="grid gap-2.5" aria-label="Social profiles">
                {socials.map((soc) => (
                  <li key={soc.label}>
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={soc.label}
                      title={soc.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/85 backdrop-blur-md transition-colors hover:text-[var(--portfolio-accent)]"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                        <path d={soc.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card Bottom Copy: Profile */}
            <div className="relative z-10 p-6 sm:p-8">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-white/80 sm:hidden">
                <span className="isak-dot" />
                <span>Available for Work</span>
              </p>

              <h2 className="text-[28px] font-medium leading-[1.12] tracking-[-0.02em] text-white sm:text-[32px]">
                Hey, I&apos;m <ClipWordRotator words={heroRoles} reducedMotion={reducedMotion} />
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/60">
                I build full-stack web apps, AI workflows, and containerized pipelines,
                relocating to Bangalore.
              </p>

              <div className="my-6 h-px w-full bg-white/10" />

              <div className="flex flex-wrap items-center gap-5">
                <Link href="/contact" className="tf-btn-action">
                  <span className="ic-wrap ic-wrap-lead">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text">Let&apos;s talk</span>
                  <span className="ic-wrap ic-wrap-trail">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>

                <a
                  href="/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-[var(--portfolio-accent)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* 3B. INDEPENDENT FIXED WORK SHOWCASE OVERLAYS (.wg-work .wrap.active on desktop) */}
      {highlights.map((item, idx) => {
        const active = activeWorkIndex === idx;
        return (
          <aside
            key={item.project.slug}
            className={`isak-work-left-panel ${active ? "is-active" : ""}`}
            aria-hidden={!active}
            aria-label={`${item.project.title} showcase details`}
          >
            <div className="isak-card-wrap">
              <div className="isak-card-inner">
                <img
                  src={item.previewImage}
                  alt=""
                  className="isak-card-img"
                  style={{ filter: "blur(12px) brightness(0.42)", transform: "scale(1.08)" }}
                />
                <div className="isak-card-scrim" />

                <div className="relative z-10 flex items-start justify-between p-6 sm:p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl text-white/90">
                    <svg viewBox="0 0 46 38" className="h-9 w-10" aria-hidden="true">
                      <path
                        d="M5 30L13 10h4.2L25.2 30h-4.4l-1.6-4.4h-8.1L9.4 30H5zm7.4-8h5.5L15.1 14.3 12.4 22zM26.5 10h4v8.8L37 10h4.8l-7.1 9.2L42 30h-4.9l-5.3-8.1-1.3 1.6V30h-4V10z"
                        fill="currentColor"
                        opacity="0.92"
                      />
                      <circle cx="35" cy="8" r="3" fill="var(--portfolio-accent)" />
                    </svg>
                  </span>
                  <span className="font-mono text-xs text-white/55">{item.number}</span>
                </div>

                <div className="relative z-10 space-y-4 p-6 sm:p-8">
                  <h2 className="text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-white">
                    {item.project.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-white/65">
                    {item.project.description}
                  </p>

                  <div className="space-y-2.5 pt-2 text-sm">
                    <div>
                      <span className="block text-xs text-white/45">Year</span>
                      <span className="text-lg font-medium text-white">{item.year}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-white/45">Focus</span>
                      <span className="text-lg font-medium text-white">{item.role}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs text-white/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="h-px w-full bg-white/10" />

                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={`/projects/${item.project.slug}`}
                      data-project-cursor=""
                      tabIndex={active ? undefined : -1}
                      className="tf-btn-action style-white"
                    >
                      <span className="ic-wrap ic-wrap-lead">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text">View Project</span>
                      <span className="ic-wrap ic-wrap-trail">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>

                    <span className="font-mono text-sm text-white/60">{item.number}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        );
      })}

      {/* 4. RIGHT FLOATING RAIL (.sidebar-tools pst-v1) */}
      <aside className="isak-tools-rail" aria-label="Section navigation and controls">
        {/* Top capsule: Video Pause, Terminal, Light/Dark */}
        <div className="isak-rail-pill">
          <button
            type="button"
            className="isak-rail-btn isak-rail-btn--desktop"
            aria-label={
              !showVideoElement
                ? "Still background active"
                : isVideoPaused
                  ? "Play background video"
                  : "Pause background video"
            }
            aria-pressed={isVideoPaused || !showVideoElement}
            onClick={() => setIsVideoPaused((prev) => !prev)}
          >
            {isVideoPaused || !showVideoElement ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="isak-tool-tip">
              {!showVideoElement ? "Still mode" : isVideoPaused ? "Play video" : "Pause video"}
            </span>
          </button>

          <button
            type="button"
            className="isak-rail-btn isak-rail-btn--desktop"
            aria-label="Open portfolio terminal"
            onClick={() => window.dispatchEvent(new CustomEvent("open-portfolio-terminal"))}
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span className="isak-tool-tip">Terminal</span>
          </button>

          <button
            type="button"
            className="isak-rail-btn"
            aria-label={`Switch to ${currentTheme === "dark" ? "light" : "dark"} mode`}
            onClick={() => applyThemePreference(currentTheme === "dark" ? "light" : "dark")}
          >
            {currentTheme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="isak-tool-tip">
              {currentTheme === "dark" ? "Light mode" : "Dark mode"}
            </span>
          </button>
        </div>

        {/* Middle capsule: Section navigation */}
        <nav className="isak-rail-pill isak-nav-list" aria-label="Page sections">
          {navSections.map(({ id, label, Icon }, idx) => (
            <React.Fragment key={id}>
              <a
                href={`#${id}`}
                className="isak-rail-btn"
                aria-label={label}
                aria-current={activeSection === id ? "location" : undefined}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="isak-tool-tip">{label}</span>
              </a>
              {(idx === 0 || idx === 4) && <div className="isak-rail-divider" aria-hidden="true" />}
            </React.Fragment>
          ))}
        </nav>

        {/* Bottom capsule: Go top */}
        <div className="isak-rail-pill">
          <a href="#intro" className="isak-rail-btn" aria-label="Scroll to top">
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span className="isak-tool-tip">Top</span>
          </a>
        </div>
      </aside>

      {/* Mobile Compact Section Nav Bar */}
      <nav className="isak-mobile-nav" aria-label="Mobile section navigation">
        {navSections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={activeSection === id ? "location" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>

      {/* 5. MAIN SCROLLING CONTENT COLUMN */}
      <div className="isak-main-wrap">
        {/* =====================================================
            HERO INTRO
            ===================================================== */}
        <section id="intro" className="scroll-mt-8">
          {/* Identity header row */}
          <div className="flex items-center gap-3.5">
            <img
              src="/luffy.png"
              alt="Abhishek Kachhap"
              className="h-11 w-11 rounded-full bg-white/10 object-cover"
            />
            <div>
              <p className="text-[15px] font-medium text-[var(--stage-text)]">
                Abhishek Kachhap
              </p>
              <p className="text-[13px] text-[var(--stage-text-56)]">
                Full-Stack Developer &amp; DevOps Engineer
              </p>
            </div>
          </div>

          {/* 3-line Editorial Display H1 matching Isak */}
          <h1 className="isak-intro-title mt-8 sm:mt-10">
            I&apos;m building <span className="isak-pill-green">full-stack</span>
            <br />
            <span className="isak-pill-dark">AI systems</span> that scale cleanly
          </h1>

          {/* Signature Sweeping Emerald Ribbon + Centered Orbital Seal */}
          <div className="relative my-6 flex h-56 items-center justify-center sm:my-8 sm:h-64">
            <svg
              viewBox="0 0 700 220"
              className={`isak-scribble pointer-events-none h-full w-full ${ribbonDrawn ? "is-drawn" : ""}`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ribbonFade" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="var(--portfolio-accent)" stopOpacity="0" />
                  <stop offset="22%" stopColor="var(--portfolio-accent)" stopOpacity="0.95" />
                  <stop offset="52%" stopColor="var(--portfolio-accent)" stopOpacity="1" />
                  <stop offset="82%" stopColor="var(--portfolio-accent)" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="var(--portfolio-accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                ref={ribbonPathRef}
                d="M 15 118 C 125 148, 225 74, 335 72 C 445 70, 505 138, 435 184 C 370 225, 315 170, 365 112 C 425 46, 565 76, 685 116"
                fill="none"
                stroke="url(#ribbonFade)"
                strokeWidth="26"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="isak-curve-badge" aria-hidden="true">
              <svg viewBox="0 0 140 140" className="stamp-spin h-[88%] w-[88%] text-[var(--stage-text)]">
                <defs>
                  <path
                    id="isakSealRing"
                    d="M 70, 70 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
                  />
                </defs>
                <text fontSize="9.2" letterSpacing="2.1" fill="currentColor">
                  <textPath href="#isakSealRing">
                    FULL-STACK ENGINEER · SINCE 2022 ·
                  </textPath>
                </text>
              </svg>
              {/* Concentric tilted orbital rings matching Isak center */}
              <svg viewBox="0 0 64 64" className="absolute h-14 w-14 text-[var(--stage-text-72)]">
                <ellipse cx="32" cy="32" rx="14" ry="25" transform="rotate(-18 32 32)" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.65" />
                <ellipse cx="32" cy="32" rx="14" ry="25" transform="rotate(-6 32 32)" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.75" />
                <ellipse cx="32" cy="32" rx="14" ry="25" transform="rotate(6 32 32)" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.85" />
                <ellipse cx="32" cy="32" rx="14" ry="25" transform="rotate(18 32 32)" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
          </div>

          {/* 2 Big Minimal Counters */}
          <div className="flex flex-wrap items-center gap-12 sm:gap-16">
            <div>
              <div className="font-display text-5xl font-medium tracking-tight text-[var(--stage-text)]">
                {projectCounter}+
              </div>
              <p className="mt-1.5 text-xs text-[var(--stage-text-56)]">Shipped Full-Stack Apps</p>
            </div>
            <div>
              <div className="font-display text-5xl font-medium tracking-tight text-[var(--stage-text)]">
                {monthCounter} mo
              </div>
              <p className="mt-1.5 text-xs text-[var(--stage-text-56)]">Jungle Works Internship</p>
            </div>
          </div>

          {/* Stack / Tools Strip + Quick Utility Links */}
          <div className="mt-14">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[var(--stage-text-72)]">
                <Globe className="h-4 w-4 text-[var(--stage-text-56)]" aria-hidden="true" />
                <span>Core stack &amp; tools (2022–26©)</span>
              </div>

              {/* Clean, understated quick triggers for Terminal, Theme, Video Pause & Event Snap Demo */}
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--stage-text-56)]">
                <a href="#event-snap-demo" className="hover:text-[var(--portfolio-accent)]">
                  Event Snap Demo ↓
                </a>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-portfolio-terminal"))}
                  className="cursor-pointer hover:text-[var(--portfolio-accent)]"
                >
                  &gt;_ Terminal
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-portfolio-theme"))}
                  className="cursor-pointer hover:text-[var(--portfolio-accent)]"
                >
                  Theme
                </button>
                <span>·</span>
                <button
                  type="button"
                  aria-pressed={isVideoPaused || !showVideoElement}
                  onClick={() => setIsVideoPaused((prev) => !prev)}
                  className="cursor-pointer hover:text-[var(--portfolio-accent)]"
                >
                  {!showVideoElement ? "Still mode" : isVideoPaused ? "Play video" : "Pause video"}
                </button>
              </div>
            </div>

            <div className="stack-marquee-wrap mt-6 overflow-hidden py-2">
              <div className="stack-marquee-track">
                {[...stackMarquee, ...stackMarquee].map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="font-display text-lg font-semibold tracking-tight text-[var(--stage-text-72)] opacity-75"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            ABOUT SECTION
            ===================================================== */}
        <section id="about" className="isak-section-block">
          <span className="isak-sect-tag">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            About
          </span>

          <h2 className="isak-s-title reveal-blur mt-7">
            Building full-stack software with clarity, speed, and production reliability
          </h2>

          <div className="reveal-up mt-6 max-w-[54ch] space-y-5 text-[15px] leading-relaxed text-[var(--stage-text-56)]">
            <p>
              I&apos;m Abhishek Kachhap, a final-year B.E. Computer Science student relocating to
              Bangalore. I build MERN and FastAPI applications and go deep on Docker, Kubernetes,
              and CI/CD so the products I ship run reliably.
            </p>
            <p>
              Every project is approached end-to-end — from responsive interfaces and indexed
              databases to automated testing and AI workflows. Outside code, I build an anime &amp;
              manhwa recap YouTube channel.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[var(--stage-line)] border-t border-[var(--stage-line)]">
            {milestones.map((item) => (
              <div key={item.title} className="flex items-start justify-between gap-4 py-5">
                <div>
                  <h3 className="text-base font-medium text-[var(--stage-text)]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[var(--stage-text-56)]">{item.org}</p>
                </div>
                <span className="font-mono text-sm text-[var(--stage-text-72)]">{item.period}</span>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/about"
              data-project-cursor=""
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--portfolio-accent)] underline-offset-4 hover:underline focus-visible:underline"
            >
              Read my full story ↗
            </Link>
          </div>
        </section>

        {/* =====================================================
            JUNGLE WORKS EXPERIENCE SECTION (BORDERLESS TIMELINE)
            ===================================================== */}
        <section id="experience" ref={experienceRef} className="isak-section-block">
          <span className="isak-sect-tag">
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            Education &amp; Experience
          </span>

          <div className="isak-timeline mt-10">
            <div className="isak-timeline-line" aria-hidden="true">
              <div
                className="w-full origin-top transition-transform duration-150"
                style={{
                  height: "100%",
                  transform: `scaleY(${timelineProgress})`,
                  background: "var(--portfolio-accent)",
                }}
              />
            </div>

            {/* Jungle Works Internship */}
            <div className="relative flex flex-col gap-3 pb-16 sm:flex-row sm:gap-0">
              <div className="pl-6 text-sm text-[var(--stage-text-56)] sm:w-[120px] sm:flex-shrink-0 sm:pl-0">
                Jan – Jun 2026
              </div>
              <div
                className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full sm:static sm:ml-0 sm:mr-12 sm:mt-1.5 sm:flex-shrink-0"
                style={{ background: "var(--portfolio-accent)" }}
                aria-hidden="true"
              />
              <div className="pl-6 sm:pl-0">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 font-mono text-xs font-bold text-[var(--portfolio-accent)]">
                    JW
                  </span>
                  <span className="text-sm font-medium text-[var(--stage-text-72)]">
                    Jungle Works
                  </span>
                </div>
                <h3 className="text-lg font-medium text-[var(--stage-text)]">
                  Software Engineering Intern
                </h3>
                <ul className="mt-3 max-w-[52ch] space-y-2 text-sm leading-relaxed text-[var(--stage-text-56)]">
                  <li>
                    • Developed RESTful APIs for a SaaS-based CRM product, designing MongoDB and
                    SQL schemas and indexing strategies to support high-throughput internal
                    workloads.
                  </li>
                  <li>• Built CRM REST APIs and developed the React frontend.</li>
                  <li>
                    • Wrote unit test suites applying secure coding standards to validate data
                    accuracy across production pipelines.
                  </li>
                  <li>• Integrated OpenAI/Ollama LLMs to perform CRM meeting analysis.</li>
                </ul>
              </div>
            </div>

            {/* AI & Prompt Engineering */}
            <div className="relative flex flex-col gap-3 pb-16 sm:flex-row sm:gap-0">
              <div className="pl-6 text-sm text-[var(--stage-text-56)] sm:w-[120px] sm:flex-shrink-0 sm:pl-0">
                Aug – Dec 2025
              </div>
              <div
                className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full sm:static sm:mr-12 sm:mt-1.5 sm:flex-shrink-0"
                style={{ background: "var(--portfolio-accent)" }}
                aria-hidden="true"
              />
              <div className="pl-6 sm:pl-0">
                <h3 className="text-lg font-medium text-[var(--stage-text)]">
                  AI &amp; Prompt Engineering Workflows
                </h3>
                <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[var(--stage-text-56)]">
                  Built LLM automation, Retrieval-Augmented Generation workflows, and NLP feedback
                  pipelines with Python, OpenAI APIs, and MongoDB.
                </p>
              </div>
            </div>

            {/* Coding Blocks */}
            <div className="relative flex flex-col gap-3 sm:flex-row sm:gap-0">
              <div className="pl-6 text-sm text-[var(--stage-text-56)] sm:w-[120px] sm:flex-shrink-0 sm:pl-0">
                2023 – 2024
              </div>
              <div
                className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full sm:static sm:mr-12 sm:mt-1.5 sm:flex-shrink-0"
                style={{ background: "var(--portfolio-accent)" }}
                aria-hidden="true"
              />
              <div className="pl-6 sm:pl-0">
                <h3 className="text-lg font-medium text-[var(--stage-text)]">
                  Organizing Team Member · Coding Blocks CUIET
                </h3>
                <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[var(--stage-text-56)]">
                  Conducted coding workshops and led community outreach, growing participant
                  engagement by 25% and community reach by 30%.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/experience"
              data-project-cursor=""
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--portfolio-accent)] hover:underline"
            >
              View full experience timeline ↗
            </Link>
          </div>
        </section>

        {/* =====================================================
            SELECTED WORK (ISAK STICKY CARD DECK + EVENT SNAP DEMO)
            ===================================================== */}
        <section id="work" className="isak-section-block">
          <div className="isak-work-header-sticky flex flex-wrap items-center justify-between gap-3">
            <span className="isak-sect-tag">
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              Work Highlights
            </span>
            <Link
              href="/projects"
              data-project-cursor=""
              className="text-sm font-medium text-[var(--portfolio-accent)] hover:underline"
            >
              All 6 projects ↗
            </Link>
          </div>

          {/* Sticky Card Stacking Deck: Event Snap -> TaskFlow -> MultiMovies */}
          <div ref={workDeckRef} className="isak-work-deck mt-8">
            {highlights.map((item, idx) => {
              const { project } = item;
              return (
                <div
                  key={project.slug}
                  data-work-card={idx}
                  className="isak-sticky-item space-y-4"
                >
                  <div className="isak-work-shot group">
                    <div className="isak-work-shot-inner">
                      <Link href={`/projects/${project.slug}`} className="block">
                        <img
                          src={item.previewImage}
                          alt={`${project.title} showcase`}
                          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </Link>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/80 px-5 py-3.5 backdrop-blur-md">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                            {item.number} · {item.role}
                          </span>
                          <h3 className="text-base font-medium text-white">{project.title}</h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="text-[var(--portfolio-accent)] hover:underline"
                          >
                            Case study ↗
                          </Link>
                          {project.links.visit && (
                            <a
                              href={project.links.visit}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-white/75 hover:text-[var(--portfolio-accent)]"
                            >
                              Live demo ↗
                            </a>
                          )}
                          {project.links.github && (
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-white/75 hover:text-[var(--portfolio-accent)]"
                            >
                              GitHub ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile stacked project info card (mirrors ref_mobile_low.png) */}
                  <div className="rounded-[20px] border border-[var(--stage-line)] bg-[var(--stage-surface)] p-5 lg:hidden">
                    <p className="text-sm leading-relaxed text-[var(--stage-text-72)]">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--stage-line)] px-2.5 py-0.5 text-xs text-[var(--stage-text-72)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Event Snap Demo right beneath the sticky deck */}
          <div id="event-snap-demo" className="mt-10 scroll-mt-20">
            <EventSnapDemo image={eventSnap.image} />
          </div>
        </section>

        {/* =====================================================
            SKILLS SECTION (ISAK SERVICES-STYLE ACCORDION)
            ===================================================== */}
        <section id="skills" className="isak-section-block">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="isak-sect-tag">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Skills &amp; Services
            </span>
            <Link
              href="/tools"
              data-project-cursor=""
              className="text-sm font-medium text-[var(--portfolio-accent)] hover:underline"
            >
              All 14 tools ↗
            </Link>
          </div>

          <div className="mt-6 divide-y divide-[var(--stage-line)]">
            {skillGroups.map((group) => {
              const isExpanded = openSkill === group.id;
              return (
                <div key={group.id} className="py-6">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setOpenSkill(isExpanded ? "" : group.id)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-2xl font-medium tracking-tight text-[var(--stage-text)] sm:text-[32px]">
                      {group.title}
                    </span>
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[var(--stage-line)] text-[var(--stage-text-56)]">
                      <span className="isak-plus-icon" data-open={isExpanded ? "true" : "false"} aria-hidden="true" />
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="isak-service-panel mt-6 space-y-5">
                      {/* Dual layered rounded preview thumbs with hover fan-out matching Isak's Services visual */}
                      <div className="isak-service-thumbs">
                        {group.thumbs.map((src) => (
                          <div
                            key={src}
                            className="isak-service-thumb h-28 w-44 overflow-hidden rounded-2xl border border-[var(--stage-line)] bg-[var(--stage-surface)] p-1 shadow-md sm:h-36 sm:w-56"
                          >
                            <img
                              src={src}
                              alt={`${group.title} preview`}
                              className="h-full w-full rounded-xl object-cover object-top"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {group.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[var(--stage-surface-flat)] px-3.5 py-1.5 text-xs text-[var(--stage-text-72)] shadow-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="max-w-[54ch] text-sm leading-relaxed text-[var(--stage-text-56)]">
                        {group.summary}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* =====================================================
            CONTACT SECTION (EXACT UNDERLINED MINIMAL FORM)
            ===================================================== */}
        <section id="contact" className="isak-section-block pb-12">
          <span className="isak-sect-tag">
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Contact
          </span>

          <h2 className="isak-s-title reveal-blur mt-7 text-[var(--stage-text)]">
            If you have a general or project enquiry, please drop me an email or fill the form -
            available now
          </h2>

          <form onSubmit={handleContactSubmit} className="mt-10 space-y-6">
            <div>
              <label htmlFor="isak-contact-name" className="sr-only">
                Your Name *
              </label>
              <input
                id="isak-contact-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your Name *"
                className="w-full border-b border-[var(--stage-line)] bg-transparent py-3.5 text-sm text-[var(--stage-text)] placeholder:text-[var(--stage-text-56)] focus:border-[var(--portfolio-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="isak-contact-email" className="sr-only">
                Email Address *
              </label>
              <input
                id="isak-contact-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="Email Address *"
                className="w-full border-b border-[var(--stage-line)] bg-transparent py-3.5 text-sm text-[var(--stage-text)] placeholder:text-[var(--stage-text-56)] focus:border-[var(--portfolio-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="isak-contact-msg" className="sr-only">
                Project Description *
              </label>
              <textarea
                id="isak-contact-msg"
                rows={2}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Project Description"
                className="w-full resize-none border-b border-[var(--stage-line)] bg-transparent py-3.5 text-sm text-[var(--stage-text)] placeholder:text-[var(--stage-text-56)] focus:border-[var(--portfolio-accent)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <button
                type="submit"
                disabled={sending}
                className="cursor-pointer rounded-full px-6 py-3 text-sm font-medium text-[var(--stage-text)] transition-colors hover:text-[var(--portfolio-accent)]"
                style={{
                  background: "var(--stage-surface)",
                  boxShadow: "var(--glass-shadow)",
                }}
              >
                {sending ? "Sending..." : "Send Message"}
              </button>

              <a
                href="mailto:abhishekkachhap9471@gmail.com"
                className="text-lg font-medium text-[var(--stage-text-56)] transition-colors hover:text-[var(--portfolio-accent)]"
              >
                abhishekkachhap9471@gmail.com
              </a>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
