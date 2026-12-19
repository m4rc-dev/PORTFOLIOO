export async function initializeAbout(root: HTMLElement, signal: AbortSignal) {
  await document.fonts.ready;

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if (signal.aborted) return;
  const heading = root.querySelector<HTMLHeadingElement>("h1")!;
  const headingFlow = heading.parentElement!;
  const followHeadingHeight = () => {
    headingFlow.style.height = `${heading.getBoundingClientRect().height}px`;
  };
  followHeadingHeight();
  const headingObserver = new ResizeObserver(followHeadingHeight);
  headingObserver.observe(heading);
  const tokens = Array.from(
    heading.querySelectorAll<HTMLElement>("[data-flow-word]"),
  );
  const timing = { duration: 480, easing: "cubic-bezier(.22,1,.36,1)" };
  const segmenter = new Intl.Segmenter(document.documentElement.lang, {
    granularity: "grapheme",
  });
  function changeWord(button: HTMLButtonElement, value: string) {
    const text = button.querySelector<HTMLElement>("[data-morph-text]")!;
    const surface = button.querySelector<HTMLElement>(".morph-surface")!;
    const oldWidth = surface.getBoundingClientRect().width;
    const previous = tokens.map((token) => token.getBoundingClientRect());
    for (const node of [...tokens, surface]) {
      node.getAnimations().forEach((animation) => animation.cancel());
    }
    if (reducedMotion.matches) {
      text.textContent = value;
      return;
    }
    const letters = Array.from(segmenter.segment(value), ({ segment }) => {
      const letter = document.createElement("span");
      letter.style.display = "inline-block";
      letter.textContent = segment === " " ? "\u00a0" : segment;
      return letter;
    });
    text.replaceChildren(...letters);
    // Read the final line breaks together before starting any transforms.
    const current = tokens.map((token) => token.getBoundingClientRect());
    const width = surface.getBoundingClientRect().width;
    tokens.forEach((token, i) => {
      const x = previous[i]!.left - current[i]!.left;
      const y = previous[i]!.top - current[i]!.top;
      if (x || y)
        token.animate(
          [
            { transform: "translate(" + x + "px," + y + "px)" },
            { transform: "none" },
          ],
          timing,
        );
    });
    if (width)
      surface.animate(
        [
          { transform: "scaleX(" + oldWidth / width + ")" },
          { transform: "none" },
        ],
        timing,
      );
    letters.forEach((letter, i) => {
      letter.animate(
        [
          { opacity: 0, transform: "translateY(.65em) rotate(6deg)" },
          { opacity: 1, transform: "translateY(-.09em)", offset: 0.68 },
          { opacity: 1, transform: "none" },
        ],
        { duration: 330, delay: i * 19, easing: "ease-out", fill: "backwards" },
      );
    });
  }
  let visible = false;
  let timer: ReturnType<typeof setInterval> | undefined;
  let turn = 0;
  const words = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-morph-words]"),
  ).map((button) => {
    const values: string[] = JSON.parse(button.dataset.morphWords!);
    const icons = Array.from(
      button.querySelectorAll<HTMLElement>("[data-morph-icon]"),
    );
    let index = 0;
    const next = () => {
      index = (index + 1) % values.length;
      button.classList.toggle("long-phrase", values[index]!.length > 18);
      changeWord(button, values[index]!);
      icons.forEach((icon, i) => {
        icon.hidden = i !== index;
      });
      button.setAttribute(
        "aria-label",
        `${button.dataset.label}: ${values[index]}`,
      );
    };
    button.addEventListener(
      "click",
      () => {
        next();
        syncPlayback();
      },
      { signal },
    );
    return next;
  });

  function syncPlayback() {
    clearInterval(timer);
    if (
      reducedMotion.matches ||
      !visible ||
      document.hidden ||
      root!.querySelector("[data-morph-words]:focus-visible")
    )
      return;
    timer = setInterval(() => {
      // Give each change its own moment, rather than moving the whole page at once.
      words[turn % words.length]!();
      turn++;
    }, 10_000);
  }

  root.addEventListener("focusin", syncPlayback, { signal });
  root.addEventListener("focusout", () => queueMicrotask(syncPlayback), {
    signal,
  });
  document.addEventListener("visibilitychange", syncPlayback, { signal });
  reducedMotion.addEventListener("change", syncPlayback, { signal });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry!.isIntersecting;
    syncPlayback();
  });
  observer.observe(root.querySelector("h1")!);
  syncPlayback();

  signal.addEventListener(
    "abort",
    () => {
      clearInterval(timer);
      observer.disconnect();
      headingObserver.disconnect();
      heading
        .getAnimations({ subtree: true })
        .forEach((animation) => animation.cancel());
    },
    { once: true },
  );
}
