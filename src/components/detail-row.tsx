"use client";

import { useId, useRef, useState, type ReactNode } from "react";

type Props = {
  title: string;
  meta: string;
  children: ReactNode;
};

export default function DetailRow({ title, meta, children }: Props) {
  const id = useId();
  const [mode, setMode] = useState<"closed" | "preview" | "pinned">("closed");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const open = mode !== "closed";
  function cancelPreview() {
    clearTimeout(timer.current);
    setMode((current) => (current === "preview" ? "closed" : current));
  }
  function close() {
    clearTimeout(timer.current);
    setMode("closed");
  }
  return (
    <li
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse" || open) return;
        timer.current = setTimeout(
          () =>
            setMode((current) => (current === "closed" ? "preview" : current)),
          150,
        );
      }}
      onPointerLeave={(event) => {
        if (
          event.pointerType === "mouse" &&
          !event.currentTarget.querySelector(":focus-visible")
        )
          cancelPreview();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) cancelPreview();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.querySelector("button")?.focus();
          close();
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2"
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible"))
            setMode((current) => (current === "closed" ? "preview" : current));
        }}
        onClick={() => {
          clearTimeout(timer.current);
          setMode((current) => (current === "pinned" ? "closed" : "pinned"));
        }}
      >
        <span>{title}</span>
        <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-faint">
          {meta}
          <span aria-hidden="true" className="w-3 text-center text-sm">
            {mode === "pinned" ? "−" : "+"}
          </span>
        </span>
      </button>
      <div
        id={id}
        inert={!open}
        aria-hidden={!open}
        className="grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          opacity: open ? 1 : 0,
        }}
      >
        <div className="overflow-hidden">
          <div className="grid gap-2 pb-4 text-sm/6 text-muted-foreground">
            {children}
          </div>
        </div>
      </div>
    </li>
  );
}
