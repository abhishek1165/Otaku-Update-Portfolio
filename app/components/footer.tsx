"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TextHoverEffect } from "@/app/components/ui/text-hover-effect";

const formatTime = () =>
  new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

const Footer = (): React.ReactElement => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [timeNow, setTimeNow] = useState<string>("");

  useEffect(() => {
    const initialId = window.setTimeout(() => setTimeNow(formatTime()), 0);
    const intervalId = window.setInterval(() => setTimeNow(formatTime()), 1000);
    return () => {
      window.clearTimeout(initialId);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <footer
      className={
        isHome
          ? "relative z-10 w-full max-w-[1360px] mx-auto pb-20 lg:pb-10 lg:pl-[448px] lg:pr-[76px] xl:pl-[584px] xl:pr-[16px] 2xl:pl-[616px]"
          : "relative z-10 mx-auto max-w-[1440px] border-t border-[var(--stage-line)] bg-[color-mix(in_srgb,var(--stage-bg)_88%,transparent)] pb-12 backdrop-blur-md lg:pb-0"
      }
    >
      <div
        className={
          isHome
            ? "flex flex-col items-start justify-between gap-4 border-t border-[var(--stage-line)] px-4 pt-8 sm:flex-row sm:items-center sm:px-0"
            : "flex flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row sm:px-12"
        }
      >
        <div className="h-20 w-full max-w-[280px] flex-shrink-0 sm:w-[44%]">
          <TextHoverEffect text="ABHISHEK" />
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--stage-text-56)]">
          <Link href="/projects" className="hover:text-[var(--portfolio-accent)]">
            Projects
          </Link>
          <Link href="/experience" className="hover:text-[var(--portfolio-accent)]">
            Experience
          </Link>
          <Link href="/about" className="hover:text-[var(--portfolio-accent)]">
            About
          </Link>
          <Link href="/tools" className="hover:text-[var(--portfolio-accent)]">
            Tools
          </Link>
          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--portfolio-accent)]"
          >
            Résumé ↗
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="text-sm font-medium text-[var(--stage-text)] transition-colors hover:text-[var(--portfolio-accent)]"
          >
            Reach out →
          </Link>
          <div
            className="font-mono text-xs text-[var(--stage-text-56)]"
            suppressHydrationWarning
          >
            {timeNow}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
