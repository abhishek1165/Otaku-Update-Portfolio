"use client";

import Link from "next/link";
import { useState } from "react";

const positions = ["65% 37%", "75% 37%", "85% 37%", "65% 57%", "75% 57%", "85% 57%"];

export default function EventSnapDemo({ image }: { image: string }) {
  const [started, setStarted] = useState(false);
  const [guest, setGuest] = useState<number | null>(null);
  return (
    <section className="snap-demo" aria-label="Event Snap sample demo">
      <div className="snap-heading"><strong>Event Snap</strong><Link href="/projects/event-snap">View project ↗</Link></div>
      <div className="snap-content">
        <p>Sample album · Preset matches</p>
        <div className="snap-photos" aria-hidden="true">
          {positions.map((position, index) => (guest === null || index % 2 === guest) && (
            <div key={position + (guest ?? "all")} className="snap-photo" style={{ backgroundImage: `url("${image}")`, backgroundPosition: position }} />
          ))}
        </div>
        <p role="status">{guest === null ? "6 photos in the sample album" : `3 sample matches for Guest ${guest === 0 ? "A" : "B"}`}</p>
        {started ? (
          <div className="snap-actions">
            <button type="button" aria-pressed={guest === 0} onClick={() => setGuest(0)}>Guest A</button>
            <button type="button" aria-pressed={guest === 1} onClick={() => setGuest(1)}>Guest B</button>
            <button type="button" aria-pressed={guest === null} onClick={() => setGuest(null)}>All photos</button>
          </div>
        ) : (
          <button type="button" className="snap-start" onClick={() => setStarted(true)}>Find my photos →</button>
        )}
      </div>
    </section>
  );
}
