import React from "react";
import "./AnimatedHeader.css";



export default function AnimatedHeader() {
  const headline = ["Ink,", "pressed", "by hand."];

  return (
    <header className="ah-header">
      <div className="ah-dots ah-in" style={{ "--d": "0.15s" }} />

      <nav className="ah-nav">
        <span className="ah-logo ah-in" style={{ "--d": "0.1s" }}>
          Maroon&nbsp;&amp;&nbsp;Co.
        </span>
        <ul className="ah-links">
          {["Studio", "Prints", "Contact"].map((link, i) => (
            <li key={link} className="ah-in" style={{ "--d": `${0.25 + i * 0.1}s` }}>
              <a href="#">{link}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="ah-body">
        <div className="ah-copy">
          <span className="ah-eyebrow ah-in" style={{ "--d": "0.5s" }}>
            01 — letterpress &amp; ink
          </span>

          <h1 className="ah-headline">
            {headline.map((word, i) => (
              <span className="ah-word-mask" key={word}>
                <span className="ah-word" style={{ "--d": `${0.62 + i * 0.15}s` }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="ah-sub ah-in" style={{ "--d": "1.15s" }}>
            Every card is drawn, inked, and pressed by hand in a small
            studio — then shipped straight to your door.
          </p>

          <div className="ah-cta ah-in" style={{ "--d": "1.32s" }}>
            <button className="ah-btn ah-btn-primary">Browse the shop</button>
            <button className="ah-btn ah-btn-ghost">Our story</button>
          </div>
        </div>

        <div className="ah-mark ah-in" style={{ "--d": "0.8s" }}>
          <svg viewBox="0 0 260 260" fill="none">
            <circle className="ah-ring ah-ring-1" cx="130" cy="130" r="60" stroke="currentColor" />
            <circle className="ah-ring ah-ring-2" cx="130" cy="130" r="95" stroke="currentColor" />
            <circle className="ah-ring ah-ring-3" cx="130" cy="130" r="128" stroke="currentColor" />
            <path
              className="ah-mark-leaf"
              d="M130 70 C 150 90, 150 120, 130 145 C 110 120, 110 90, 130 70 Z"
              stroke="currentColor"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}