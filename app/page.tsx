/* eslint-disable @next/next/no-img-element */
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
          // Activate the scroll view
          view: "scroll",
          // Force the scrollbar to remain visible
          scrollProgress: true,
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
      <span className="text-sm pt-6 pl-3">
        Idea to discuss: Beside our newsletter, we could create a whatsapp
        community.
      </span>
      <div className="slides">
        <section>
          <section>
            <h2>Main benefit</h2>
            <p>
              Un environnement qui garde les gens proches les uns des autres, un
              environnement de partage
            </p>
          </section>
          <section>
            <h2>Other benefits</h2>
            <ul>
              <li>Contact post event pour feedback, surveys ..</li>
              <li>Networking</li>
              <li>Collaboration</li>
              <li>Support</li>
              <li>Quick Q&As with actual users</li>
            </ul>
          </section>
        </section>

        <section>
          <h2>Quel serait le format de la communauté ?</h2>
          <span className="text-md fragment text-green-500">
            Plusieurs groupes avec des règles differentes
          </span>

          <p className="fragment text-[24px]">Q&A = public group</p>
          <p className="fragment text-[24px]">Promotion = public group</p>
          <p className="fragment text-[24px]">
            A Private groups for certain people = only admins can add members
          </p>
          <p className="fragment text-[24px]">
            Edition South Africa private attendees chat = private group
          </p>

          <span className="text-xs fragment">
            Crazy future work idea : have some VIP People program?
          </span>
        </section>

        <section className="flex justify-center items-center">
          <div>
            SCAN THE QR CODE
            <img
              src="/slide1/qr.png"
              alt="QR Code Community"
              style={{
                width: "300px",
                height: "auto",
                borderRadius: "10px",
                margin: "0 auto",
              }}
            />
            <a
              href="https://chat.whatsapp.com/IoRy8juB03zBOGAze0iMZP"
              className="text-xs"
            >
              Or click me to join
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
