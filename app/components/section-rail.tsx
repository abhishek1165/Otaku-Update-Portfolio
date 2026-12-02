"use client";

import { useEffect, useState } from "react";
import { BookOpen, Briefcase, Code2, House, Mail } from "lucide-react";

const sections = [
  { id: "intro", name: "Intro", Icon: House },
  { id: "about", name: "About", Icon: BookOpen },
  { id: "experience", name: "Experience", Icon: Briefcase },
  { id: "selected-work", name: "Work", Icon: Code2 },
  { id: "contact", name: "Contact", Icon: Mail },
];

export default function SectionRail() {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const update = () => {
      const threshold = window.innerHeight * 0.4;
      const current = sections.findLast(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= threshold;
      });
      setActive(current?.id ?? "intro");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav className="editorial-rail" aria-label="Homepage sections">
      {sections.map(({ id, name, Icon }) => (
        <a href={"#" + id} key={id} aria-label={name} title={name} aria-current={active === id ? "location" : undefined}>
          <Icon size={19} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
