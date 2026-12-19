import DetailRow from "../components/detail-row";
import { buildPersonSchema } from "../lib/seo";
import { Icon, type ComponentProps } from "../lib/ui";
import Layout from "../layouts/layout";
import AboutHeadline from "../components/about-headline";

import StickerBoard from "../components/sticker-board";
import { PROJECTS, EXPERIENCE, CERTIFICATIONS, SKILLS } from "../data/marcelo";
export default function View({ context }: ComponentProps) {
  const person = buildPersonSchema(context.site);
  return (
    <Layout context={context} jsonLd={person}>
      <main className="grid stagger gap-12">
        <article className="grid min-w-0 gap-8" data-animated-about>
          <header className="grid gap-4">
            <AboutHeadline context={context} locale="en" />
          </header>
          <div>
            <StickerBoard />
          </div>
          <div className="grid gap-4 text-base/7 sm:text-sm/6">
            <p>
              I’m a full-stack developer in Cebu City, Philippines. At{" "}
              <strong>Leuterio Realty &amp; Brokerage</strong>, I built tools
              that let agents manage event registrations and run raffles on
              Homes.ph. For PicklePlay, I built interactive maps to help players
              find courts and dashboards to help owners track bookings and
              revenue.
            </p>
            <p>
              I also build tools for working with files. One of my favorites is{" "}
              <a className="chip" href={PROJECTS[0]!.url}>
                iDontTrustYourServer
              </a>
              , which lets you process images and PDFs without uploading them.
            </p>
            <p>
              Find me on{" "}
              <a className="chip" href="https://github.com/m4rc-dev">
                GitHub
              </a>
              ,{" "}
              <a
                className="chip"
                href="https://www.linkedin.com/in/marcelo-cagara-7813a2430/"
              >
                LinkedIn
              </a>{" "}
              or{" "}
              <a className="chip" href="https://facebook.com/marcelo.cagara">
                Facebook
              </a>
              . Read my{" "}
              <a className="chip" href="/resume.pdf">
                résumé
              </a>{" "}
              or{" "}
              <a className="chip" href="mailto:marcelo.devxyz@gmail.com">
                email me
              </a>
              .
            </p>
          </div>
        </article>
        <section>
          <h2 className="section-title">Projects</h2>
          <ul className="divide-y divide-border index-list">
            {PROJECTS.map((p) => (
              <DetailRow key={p.title} title={p.title} meta={p.category}>
                <p>{p.description}</p>
                <p className="text-xs/5 text-faint">{p.stack}</p>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit text-foreground underline-offset-4 hover:underline"
                  >
                    Open {p.title} ↗
                  </a>
                )}
              </DetailRow>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="section-title">Work &amp; education</h2>
          <ul className="divide-y divide-border index-list">
            {EXPERIENCE.map((e) => (
              <DetailRow key={e.product} title={e.product} meta={e.period}>
                <p className="font-medium text-foreground">
                  {e.role} · Leuterio Realty &amp; Brokerage
                </p>
                <p>{e.description}</p>
              </DetailRow>
            ))}
            <DetailRow title="University of Cebu" meta="2022 – 2026">
              <p>Bachelor of Science in Information Technology</p>
            </DetailRow>
          </ul>
        </section>

        <section>
          <h2 className="section-title">Certifications</h2>
          <ul className="divide-y divide-border index-list">
            {CERTIFICATIONS.map((c) => (
              <DetailRow key={c.title} title={c.shortTitle} meta={c.issuer}>
                {c.title !== c.shortTitle && <p>{c.title}</p>}
                <p className="text-xs text-faint">Issued {c.issued}</p>
                <a
                  className="w-fit text-foreground underline-offset-4 hover:underline"
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"View certificate for " + c.title}
                >
                  View certificate ↗
                </a>
              </DetailRow>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="section-title">Tech stack</h2>
          <ul className="divide-y divide-border index-list">
            {SKILLS.map((group) => (
              <DetailRow
                key={group.category}
                title={group.category}
                meta={group.skills.length + " skills"}
              >
                <ul className="grid grid-cols-2 gap-x-3 gap-y-3 py-1 sm:grid-cols-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-2 leading-5"
                    >
                      {skill.icon.startsWith("ri:") ? (
                        <Icon
                          name={skill.icon}
                          className="size-5 shrink-0 text-foreground"
                        />
                      ) : (
                        <img
                          alt=""
                          src={"/icons/" + skill.icon + ".svg"}
                          width={20}
                          height={20}
                          className={
                            [
                              "Express.js",
                              "GitHub",
                              "Next.js",
                              "LangChain",
                            ].includes(skill.name)
                              ? "size-5 shrink-0 object-contain dark:invert"
                              : "size-5 shrink-0 object-contain"
                          }
                        />
                      )}
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </DetailRow>
            ))}
          </ul>
        </section>
      </main>
    </Layout>
  );
}
