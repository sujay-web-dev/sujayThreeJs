import React from "react";

import { experiences } from "../constants";
import { Reveal, SectionHeader, SectionWrapper } from "../hoc";

const TAG_STYLES = {
  LEAD: "text-ink bg-bone",
  PERF: "text-ink bg-signal",
  FIX: "text-signal border border-signal/50",
  SEC: "text-bone border border-white/30",
  FEAT: "text-bone bg-white/10",
  UX: "text-bone bg-white/10",
  UI: "text-bone bg-white/10",
  CI: "text-muted border border-white/15",
  OPS: "text-muted border border-white/15",
  TEAM: "text-muted border border-white/15",
};

const Release = ({ release }) => (
  <Reveal>
    <article data-stage={release.version} className="panel rounded-2xl overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-b border-white/10 font-mono text-[12px] uppercase tracking-[0.14em]">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-signal px-2 py-0.5 text-ink font-medium">{release.version}</span>
          {release.status === "current" && <span className="text-signal">● current release</span>}
        </div>
        <span className="text-muted">{release.date}</span>
      </header>

      <div className="px-6 sm:px-8 py-7">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <h3 className="font-display text-bone text-[26px] sm:text-[34px] leading-tight tracking-tight">{release.company}</h3>
            <p className="mt-1 text-muted text-[15px]">
              {release.title}
              {release.client && (
                <>
                  {" "}
                  · Client <span className="text-bone">{release.client}</span>
                </>
              )}
              {" "}· {release.location}
            </p>
          </div>
          <span className="hidden sm:block font-display text-[72px] leading-none text-white/[0.07] select-none" aria-hidden>
            {release.year}
          </span>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {release.highlights.map((h) => (
            <li key={h} className="rounded-full border border-signal/40 px-3 py-1 text-[13px] text-signal-soft">
              {h}
            </li>
          ))}
        </ul>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Release notes</p>
        <ul className="mt-3 divide-y divide-white/[0.07]">
          {release.notes.map((note, i) => (
            <li key={i} className="grid grid-cols-[56px_1fr] gap-4 py-3.5">
              <span
                className={`h-fit text-center rounded px-1.5 py-0.5 font-mono text-[10px] tracking-[0.1em] ${
                  TAG_STYLES[note.tag] || TAG_STYLES.FEAT
                }`}
              >
                {note.tag}
              </span>
              <p className="text-[15px] leading-relaxed text-bone/85">{note.text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 font-mono text-[12px] text-muted">
          <span className="text-signal">deps:</span> {release.stack.join(" · ")}
        </p>
      </div>
    </article>
  </Reveal>
);

const Experience = () => (
  <>
    <SectionHeader id="work" kicker="Changelog · 2018 → today" />
    <Reveal as="h2" className="mt-14 font-display text-bone text-[40px] sm:text-[64px] leading-[1] tracking-tight max-w-3xl">
      Eight years, <span className="text-muted">four releases.</span>
    </Reveal>
    <Reveal delay={0.1} className="mt-5 max-w-xl text-muted text-[16px] leading-relaxed">
      My career shipped as versions. Every role is a release: what I led, what I fixed and what got faster.
    </Reveal>

    <div className="mt-16 space-y-[24vh] lg:space-y-[40vh] lg:max-w-[780px] pb-[10vh]">
      {experiences.map((release) => (
        <Release key={release.version} release={release} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Experience, "work");
