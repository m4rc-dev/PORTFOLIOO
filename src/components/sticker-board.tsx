"use client";

import { useRef, useState, type PointerEvent, type KeyboardEvent } from "react";
import "../styles/stickers.css";

const pieces = [
  [
    "typescript",
    <span key="ts" className="flip-card">
      <span>
        <img
          src="/icons/tech/typescript.svg"
          alt=""
          width={36}
          height={36}
          draggable={false}
        />
        TypeScript
      </span>
      <span className="flip-back">type Dev = "Marcelo"</span>
    </span>,
  ],
  [
    "role",
    <span key="role">
      <b aria-hidden="true">
        &gt;.<span className="wink-eye">&lt;</span>
      </b>
      Full-stack
      <br />
      Developer
    </span>,
  ],
  [
    "heart",
    <svg key="heart" aria-hidden="true" viewBox="0 0 100 90">
      <path
        fill="currentColor"
        stroke="#fff2eb"
        strokeWidth="5"
        strokeLinejoin="round"
        d="M50 85 C39 78 4 59 4 31 C4 5 33 -5 50 15 C67 -5 96 5 96 31 C96 59 61 78 50 85Z"
      />
    </svg>,
  ],
  ["sun", "✦"],
  [
    "name",
    <svg
      key="name"
      role="img"
      aria-label="Marcelo."
      viewBox="0 0 640 160"
      strokeLinejoin="round"
    >
      <text
        x="9"
        y="130"
        textLength="620"
        lengthAdjust="spacingAndGlyphs"
        fill="red"
        stroke="red"
        strokeWidth="20"
      >
        Marcelo.
      </text>
      <text
        x="9"
        y="119"
        textLength="620"
        lengthAdjust="spacingAndGlyphs"
        fill="red"
        stroke="red"
        strokeWidth="20"
      >
        Marcelo.
      </text>
      <text
        x="9"
        y="119"
        textLength="620"
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="5"
      >
        Marcelo.
      </text>
    </svg>,
  ],
  [
    "ticket",
    <span key="ticket">
      <small>DEV PASS</small>
      <strong>BUILD</strong>
      <strong>TEST</strong>
      <strong>SHIP</strong>
      <i />
    </span>,
  ],
  [
    "seal",
    <span key="seal">
      3+<small>YEARS CODING</small>
    </span>,
  ],
  ["tech", "React + Node.js"],
  [
    "terminal",
    <span key="terminal">
      <b aria-hidden="true">● ● ●</b>
      <em>$ git add .</em>
      <em>$ git commit -m "ship it"</em>
      <em>$ git push</em>
      <em>✓ Deployed!</em>
    </span>,
  ],
  [
    "city",
    <span key="city">
      CEB<small>CEBU • PH</small>
    </span>,
  ],
  [
    "github",
    <span key="github">
      <img src="/icons/tech/github.svg" alt="" draggable={false} />
      GitHub ↗
    </span>,
  ],
  ["spark", "✦"],
] as const;

type Drag = {
  id: number;
  x: number;
  y: number;
  left: number;
  top: number;
  moved: boolean;
};
function place(el: HTMLButtonElement, x: number, y: number) {
  const board = el.parentElement!;
  const left = Math.max(0, Math.min(board.clientWidth - el.offsetWidth, x));
  const top = Math.max(0, Math.min(board.clientHeight - el.offsetHeight, y));
  el.style.left = (100 * left) / board.clientWidth + "%";
  el.style.top = (100 * top) / board.clientHeight + "%";
}
function bounce(el: HTMLButtonElement, drop: boolean) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const frames = drop
    ? [
        "scale(1.08) rotate(4deg)",
        "scale(.96) rotate(-3deg)",
        "scale(1.02)",
        "none",
      ]
    : [
        "none",
        "scale(.87) rotate(-7deg)",
        "scale(1.14) rotate(6deg)",
        "scale(.98) rotate(-3deg)",
        "none",
      ];
  el.animate(
    frames.map((transform) => ({ transform })),
    { duration: drop ? 380 : 500, easing: "ease-out" },
  );
  if (drop || !el.classList.contains("heart")) return;
  for (let i = 0; i < 6; i++) {
    const bit = document.createElement("span");
    bit.className = "heart-bit";
    bit.textContent = "♥";
    el.append(bit);
    const angle = (i / 5 - 0.5) * 2.3;
    const flight = bit.animate(
      [
        { opacity: 1, transform: "scale(.5)" },
        {
          opacity: 0,
          transform:
            "translate(" +
            Math.sin(angle) * 18 +
            "cqw," +
            -Math.cos(angle) * 19 +
            "cqw) scale(1.4) rotate(" +
            angle * 40 +
            "deg)",
        },
      ],
      { duration: 720, easing: "ease-out" },
    );
    flight.onfinish = () => bit.remove();
  }
}
export default function StickerBoard() {
  const drag = useRef<Drag | null>(null);
  const level = useRef(1);
  const moved = useRef(false);
  const [flipped, setFlipped] = useState(false);
  const [version, reset] = useState(0);
  function start(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    const el = e.currentTarget;
    moved.current = false;
    el.setPointerCapture(e.pointerId);
    el.style.zIndex = String(++level.current);
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      left: el.offsetLeft,
      top: el.offsetTop,
      moved: false,
    };
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const el = e.currentTarget;
    const d = drag.current;
    if (!d || d.id !== e.pointerId || !el.hasPointerCapture(e.pointerId))
      return;
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 4) return;
    d.moved = true;
    moved.current = true;
    place(el, d.left + dx, d.top + dy);
  }
  function finish(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (e.type === "pointerup") bounce(e.currentTarget, d.moved);
  }
  function nudge(e: KeyboardEvent<HTMLButtonElement>) {
    if (!e.key.startsWith("Arrow")) return;
    e.preventDefault();
    const el = e.currentTarget;
    el.style.zIndex = String(++level.current);
    place(
      el,
      el.offsetLeft +
        (e.key === "ArrowRight" ? 8 : e.key === "ArrowLeft" ? -8 : 0),
      el.offsetTop + (e.key === "ArrowDown" ? 8 : e.key === "ArrowUp" ? -8 : 0),
    );
  }
  return (
    <>
      <div key={version} className="board">
        {pieces.map(([id, content], index) => (
          <button
            key={id}
            type="button"
            className={"piece " + id}
            style={{
              animationDelay: index * 45 + "ms, " + index * -730 + "ms",
            }}
            aria-pressed={id === "typescript" ? flipped : undefined}
            aria-label={
              id === "typescript"
                ? "Flip TypeScript sticker"
                : id === "github"
                  ? "Open Marcelo’s GitHub profile in a new tab"
                  : ["heart", "sun", "spark"].includes(id)
                    ? id + " sticker"
                    : undefined
            }
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={finish}
            onLostPointerCapture={finish}
            onKeyDown={nudge}
            onClick={(e) => {
              if (e.detail !== 0 && moved.current) return;
              if (id === "typescript") setFlipped((value) => !value);
              if (id === "github")
                window.open(
                  "https://github.com/m4rc-dev",
                  "_blank",
                  "noopener,noreferrer",
                );
              if (e.detail === 0) bounce(e.currentTarget, false);
            }}
          >
            <span className="decal">{content}</span>
          </button>
        ))}
      </div>
      <div className="sticker-caption flex justify-between text-faint">
        Drag or tap the stickers
        <button
          className="cursor-pointer hover:text-foreground"
          onClick={() => {
            drag.current = null;
            setFlipped(false);
            reset((v) => v + 1);
          }}
        >
          Reset ↺
        </button>
      </div>
    </>
  );
}
