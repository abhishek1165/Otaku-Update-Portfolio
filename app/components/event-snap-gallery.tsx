"use client";

import Image from "next/image";
import { useState } from "react";

const captions = [
  "Sign in to manage your events.",
  "Create your first event from the organizer dashboard.",
  "Set the event details and add photos.",
  "Open the event or share its code with guests.",
  "Enter the event code to start finding your photos.",
];

export default function EventSnapGallery({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  const guestIndex = images.length - 1;
  const isGuest = index === guestIndex;

  return (
    <section aria-labelledby="event-snap-gallery" className="snap-gallery">
      <h2 id="event-snap-gallery">Event Snap walkthrough</h2>
      <div className="portfolio-actions">
        <button type="button" aria-pressed={!isGuest} onClick={() => setIndex(0)}>Organizer</button>
        <button type="button" aria-pressed={isGuest} onClick={() => setIndex(guestIndex)}>Guest</button>
      </div>
      <figure>
        <a href={images[index]} target="_blank" rel="noreferrer" aria-label="Open screenshot at full size">
          <Image src={images[index]} width={2560} height={1440} sizes="(max-width: 768px) 95vw, 1100px" alt={captions[index]} />
        </a>
        <figcaption aria-live="polite">{captions[index]}</figcaption>
      </figure>
      {!isGuest && (
        <div className="portfolio-actions">
          <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>← Previous</button>
          <span>{index + 1} / {guestIndex}</span>
          <button type="button" disabled={index === guestIndex - 1} onClick={() => setIndex(index + 1)}>Next →</button>
        </div>
      )}
    </section>
  );
}
