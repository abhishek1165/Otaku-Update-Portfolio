"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "../lib/projects-data";
import EventSnapDemo from "./event-snap-demo";

export default function WorkHighlights({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const project = projects[index];

  return (
    <div className="work-highlight">
      <div className="work-switcher">
        <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)} aria-label="Previous project">←</button>
        <span aria-live="polite">{index + 1} / {projects.length} · {project.title}</span>
        <button type="button" disabled={index === projects.length - 1} onClick={() => setIndex(index + 1)} aria-label="Next project">→</button>
      </div>
      <article className="portfolio-project">
        <Link href={"/projects/" + project.slug}>
          <Image src={project.image} alt={project.title + " application preview"} width={1200} height={675} sizes="(max-width: 700px) 95vw, 55vw" />
          <h3>{project.title} ↗</h3>
        </Link>
        <p>{project.description}</p>
        <div className="portfolio-actions">
          {project.links.visit && <a href={project.links.visit}>Live demo ↗</a>}
          {project.links.github && <a href={project.links.github}>GitHub ↗</a>}
        </div>
      </article>
      {project.slug === "event-snap" && (
        <details className="alternate-details">
          <summary>Try the sample album</summary>
          <div className="editorial-demo"><EventSnapDemo image={project.image} /></div>
        </details>
      )}
    </div>
  );
}
