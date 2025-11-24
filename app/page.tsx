"use client";

import { useEffect, useRef } from "react";
import "reveal.js/dist/reveal.css";
import "reveal.js/dist/theme/black.css";

export default function Home() {
  const revealRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    if (
      revealRef.current &&
      !deckRef.current &&
      typeof window !== "undefined"
    ) {
      // Dynamically import reveal.js only on the client side
      Promise.all([
        import("reveal.js"),
        import("reveal.js/plugin/markdown/markdown.esm.js"),
      ]).then(([RevealModule, MarkdownModule]) => {
        const Reveal = RevealModule.default;
        const Markdown = MarkdownModule.default;

        const deck = new Reveal({
          plugins: [Markdown],
          embedded: false,
        });

        deck.initialize().then(() => {
          deckRef.current = deck;
        });
      });

      return () => {
        if (deckRef.current) {
          deckRef.current.destroy();
          deckRef.current = null;
        }
      };
    }
  }, []);

  return (
    <div className="reveal" ref={revealRef}>
      <div className="slides">
        <section>
          <h1>Hello World</h1>
        </section>
        <section>
          <h2>Slide 2</h2>
          <p>Add your content here</p>
        </section>
      </div>
    </div>
  );
}
