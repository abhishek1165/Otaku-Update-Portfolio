"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, Monitor, Moon, Palette, Sun, Terminal, X } from "lucide-react";
import { getAllProjects, getProjectUrl } from "../lib/projects-data";

type Theme = "dark" | "light" | "system";
type Accent = "emerald" | "sage" | "cyan" | "plum";

const THEME_KEY = "portfolio-redesign-theme";
const ACCENT_KEY = "portfolio-redesign-accent";

const accentOptions: { id: Accent; label: string; swatch: string }[] = [
  { id: "emerald", label: "Default Green", swatch: "#00de51" },
  { id: "sage", label: "Forest Sage", swatch: "#91ec97" },
  { id: "cyan", label: "Ocean Cyan", swatch: "#38bdf8" },
  { id: "plum", label: "Lavender Plum", swatch: "#d98ff7" },
];

const commands: Record<string, { text: string; href?: string; label?: string }> = {
  help: {
    text: "Available commands: about, experience, projects, inspect event-snap, open event-snap, open taskflow, open multimovies, skills, contact, theme dark, theme light, clear.",
  },
  about: {
    text: "Abhishek Kachhap — Final-year B.E. CSE student (CGPA 8.06) building full-stack MERN & FastAPI apps, AI integrations, and Docker/Kubernetes/CI/CD workflows.",
    href: "/about",
    label: "Read full About page",
  },
  experience: {
    text: "Software Engineering Intern at Jungle Works (Jan–Jun 2026): built SaaS CRM REST APIs & React UI, MongoDB/SQL schemas & indexing, unit tests, and OpenAI/Ollama meeting analysis.",
    href: "/experience",
    label: "Open Experience timeline",
  },
  projects: {
    text: "Featured projects: Event Snap (DeepFace + FAISS), TaskFlow (MERN Kanban), MultiMovies (React + Three.js + GSAP), Connect IT.",
    href: "/projects",
    label: "Browse all projects",
  },
  "inspect event-snap": {
    text: "Event Snap converts faces in event photos into embeddings via DeepFace, indexes them in FAISS for fast vector similarity search, and serves matches over FastAPI + MongoDB.",
    href: "/projects/event-snap",
    label: "Open Event Snap case study",
  },
  skills: {
    text: "Stack: JavaScript, TypeScript, Python, React, Next.js, Node.js, FastAPI, MongoDB, SQL, FAISS, OpenAI/Ollama, Docker, Kubernetes, Jenkins.",
    href: "/tools",
    label: "View full toolkit",
  },
  contact: {
    text: "Email: abhishekkachhap9471@gmail.com · GitHub: abhishek1165 · X: @Kachhap307",
    href: "/contact",
    label: "Open Contact page",
  },
  clear: { text: "" },
};

export function applyThemePreference(nextTheme: Theme) {
  const resolved =
    nextTheme === "system"
      ? window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark"
      : nextTheme;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themeMode = nextTheme;
  try {
    localStorage.setItem(THEME_KEY, nextTheme);
  } catch {}
}

export function applyAccentPreference(nextAccent: Accent) {
  if (nextAccent === "emerald") {
    delete document.documentElement.dataset.accent;
  } else {
    document.documentElement.dataset.accent = nextAccent;
  }
  try {
    localStorage.setItem(ACCENT_KEY, nextAccent);
  } catch {}
}

export default function PortfolioControls({ headless = false }: { headless?: boolean }) {
  const router = useRouter();
  const commandHistory = useRef<string[]>([]);
  const cursor = useRef(0);
  const draft = useRef("");
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLDivElement>(null);

  const [theme, setThemeState] = useState<Theme>("dark");
  const [accent, setAccentState] = useState<Accent>("emerald");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [history, setHistory] = useState<
    { command: string; text: string; href?: string; label?: string }[]
  >([
    {
      command: "whoami",
      text: "Abhishek Kachhap — Full-Stack Developer, DevOps & AI Enthusiast. Type 'help' or pick a shortcut above.",
    },
  ]);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY) as Theme | null;
      const savedAccent = localStorage.getItem(ACCENT_KEY) as Accent | null;
      if (savedTheme === "dark" || savedTheme === "light" || savedTheme === "system") {
        setThemeState(savedTheme);
      }
      if (
        savedAccent === "emerald" ||
        savedAccent === "sage" ||
        savedAccent === "cyan" ||
        savedAccent === "plum"
      ) {
        setAccentState(savedAccent);
      }
    } catch {}

    const onOpenTerminal = () => {
      dialog.current?.showModal();
      window.setTimeout(() => input.current?.focus(), 40);
    };
    const onOpenTheme = () => setDrawerOpen(true);

    window.addEventListener("open-portfolio-terminal", onOpenTerminal);
    window.addEventListener("open-portfolio-theme", onOpenTheme);
    return () => {
      window.removeEventListener("open-portfolio-terminal", onOpenTerminal);
      window.removeEventListener("open-portfolio-theme", onOpenTheme);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [drawerOpen]);

  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [history]);

  function selectTheme(next: Theme) {
    setThemeState(next);
    applyThemePreference(next);
  }

  function selectAccent(next: Accent) {
    setAccentState(next);
    applyAccentPreference(next);
  }

  function run(value: string) {
    const command = value.trim().toLowerCase().replace(/\s+/g, " ");
    if (!command) return;

    commandHistory.current.push(command);
    cursor.current = commandHistory.current.length;
    draft.current = "";
    if (input.current) input.current.value = "";

    if (command.startsWith("open ")) {
      const slug = command.slice(5).replaceAll(" ", "-");
      const project = getAllProjects().find((item) => item.slug === slug);
      if (project) {
        dialog.current?.close();
        router.push(getProjectUrl(project));
        return;
      }
    }

    if (command === "clear") {
      setHistory([]);
    } else if (command === "theme dark" || command === "theme light") {
      const mode = command === "theme dark" ? "dark" : "light";
      selectTheme(mode);
      setHistory((prev) => [...prev, { command, text: `Switched surface theme to ${mode}.` }]);
    } else {
      const result = Object.hasOwn(commands, command)
        ? commands[command]
        : { text: 'Unknown command. Try "help", "projects", or "inspect event-snap".' };
      setHistory((prev) => [...prev, { command, ...result }]);
    }
  }

  return (
    <>
      {!headless && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--stage-line)] px-3.5 text-xs font-medium hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"
            onClick={() => {
              dialog.current?.showModal();
              window.setTimeout(() => input.current?.focus(), 40);
            }}
            aria-haspopup="dialog"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Terminal</span>
          </button>

          <button
            type="button"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--stage-line)] px-3.5 text-xs font-medium hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="theme-config-drawer"
          >
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Theme</span>
          </button>
        </div>
      )}

      {/* Configuration Drawer (Isak #settingColorMenu style) */}
      {drawerOpen && (
        <>
          <div
            className="theme-drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="theme-config-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="theme-drawer-title"
            className="theme-drawer"
          >
            <div className="flex items-center justify-between border-b border-[var(--stage-line)] pb-4">
              <h2 id="theme-drawer-title" className="text-xl font-medium tracking-tight">
                Configuration
              </h2>
              <button
                type="button"
                aria-label="Close configuration"
                onClick={() => setDrawerOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--stage-line)] hover:text-[var(--portfolio-accent)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--stage-text-56)]">
                  Mode
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "dark", label: "Dark", Icon: Moon },
                      { id: "light", label: "Light", Icon: Sun },
                      { id: "system", label: "System", Icon: Monitor },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const active = theme === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => selectTheme(id)}
                        className="flex flex-col items-center gap-1.5 rounded-xl border border-[var(--stage-line)] px-3 py-3 text-xs font-medium"
                        style={
                          active
                            ? {
                                borderColor: "var(--portfolio-accent)",
                                background: "var(--portfolio-accent-soft)",
                                color: "var(--portfolio-accent)",
                              }
                            : undefined
                        }
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--stage-text-56)]">
                  Color
                </p>
                <div className="space-y-2">
                  {accentOptions.map((item) => {
                    const active = accent === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => selectAccent(item.id)}
                        className="flex w-full items-center justify-between rounded-xl border border-[var(--stage-line)] px-3.5 py-2.5 text-sm"
                        style={
                          active
                            ? {
                                borderColor: "var(--portfolio-accent)",
                                background: "var(--portfolio-accent-soft)",
                              }
                            : undefined
                        }
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="h-4 w-4 rounded-full"
                            style={{ backgroundColor: item.swatch }}
                          />
                          {item.label}
                        </span>
                        {active && (
                          <Check
                            className="h-4 w-4"
                            style={{ color: "var(--portfolio-accent)" }}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[var(--stage-line)] pt-5">
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-[var(--stage-text-56)]">
                  Quick Tools
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    dialog.current?.showModal();
                    window.setTimeout(() => input.current?.focus(), 40);
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--stage-line)] px-3.5 py-2.5 text-sm hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                    <span>Open Portfolio Terminal</span>
                  </span>
                  <span className="font-mono text-xs text-[var(--stage-text-56)]">&gt;_</span>
                </button>
              </div>
            </div>
          </aside>
        </>
      )}

      {/* Interactive Portfolio Terminal Modal */}
      <dialog ref={dialog} className="portfolio-terminal" aria-labelledby="terminal-title">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
          <div>
            <h2 id="terminal-title" className="text-base font-semibold text-white">
              abhishek@portfolio:~$
            </h2>
            <p className="text-xs text-zinc-400">Quick navigation &amp; architecture inspector</p>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-300 hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"
          >
            Close
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {["help", "about", "experience", "projects", "inspect event-snap", "open taskflow", "clear"].map(
            (cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => run(cmd)}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-200 hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"
              >
                {cmd}
              </button>
            )
          )}
        </div>

        <div ref={output} role="log" className="portfolio-terminal-output space-y-3">
          {history.map(({ command, text, href, label }, index) => (
            <div key={index} className="border-b border-white/5 pb-2.5 last:border-none">
              <strong style={{ color: "var(--portfolio-accent)" }}>&gt; {command}</strong>
              {text && <p className="mt-1 text-zinc-300">{text}</p>}
              {command === "projects" && (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {getAllProjects().map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={getProjectUrl(project)}
                        onClick={() => dialog.current?.close()}
                        className="inline-flex rounded-full border border-white/15 px-2.5 py-0.5 text-xs hover:border-[var(--portfolio-accent)]"
                        style={{ color: "var(--portfolio-accent)" }}
                      >
                        {project.title} ↗
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {href && (
                <Link
                  href={href}
                  onClick={() => dialog.current?.close()}
                  className="mt-1.5 inline-block text-xs underline"
                  style={{ color: "var(--portfolio-accent)" }}
                >
                  {label} →
                </Link>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            run(input.current?.value ?? "");
          }}
          className="mt-2 border-t border-white/10 pt-3"
        >
          <label
            htmlFor="terminal-command"
            className="block text-xs"
            style={{ color: "var(--portfolio-accent)" }}
          >
            Enter command
          </label>
          <div className="mt-2 flex items-center gap-2">
            <input
              id="terminal-command"
              ref={input}
              autoComplete="off"
              spellCheck={false}
              placeholder="help"
              onKeyDown={(event) => {
                if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
                event.preventDefault();
                const field = event.currentTarget;
                const count = commandHistory.current.length;
                if (cursor.current === count) draft.current = field.value;
                const step = event.key === "ArrowUp" ? -1 : 1;
                cursor.current = Math.min(count, Math.max(0, cursor.current + step));
                field.value = commandHistory.current[cursor.current] ?? draft.current;
              }}
            />
            <button
              type="submit"
              className="rounded-lg px-4 py-2 text-xs font-semibold"
              style={{
                background: "var(--portfolio-accent)",
                color: "#000000",
              }}
            >
              Run
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
