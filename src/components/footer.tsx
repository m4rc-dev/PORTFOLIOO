import type { ComponentProps } from "../lib/ui";
import { Icon } from "../lib/ui";
import ClientEnhancement from "./client-enhancement";
export default function Footer(_props: ComponentProps) {
  return (
    <footer className="mb-14 flex items-center justify-between text-faint">
      <span>Marcelo Cagara</span>
      <div className="flex items-center gap-4">
        <a href="https://github.com/m4rc-dev" aria-label="GitHub">
          <Icon name="ri:github-fill" />
        </a>
        <a
          href="https://www.linkedin.com/in/marcelo-cagara-7813a2430/"
          aria-label="LinkedIn"
        >
          <Icon name="ri:linkedin-box-fill" />
        </a>
        <button
          type="button"
          id="theme-toggle"
          className="cursor-pointer"
          aria-label="Toggle theme"
        >
          <Icon name="ri:moon-line" className="dark:hidden" />
          <Icon name="ri:sun-line" className="not-dark:hidden" />
        </button>
      </div>
      <ClientEnhancement kind="footer" />
    </footer>
  );
}
