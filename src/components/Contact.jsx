import React, { useState } from "react";

import { profile } from "../constants";
import { Reveal, SectionHeader, SectionWrapper } from "../hoc";

const socials = [
  { href: profile.linkedin, label: "LinkedIn" },
  { href: profile.github, label: "GitHub" },
  { href: profile.twitter, label: "Twitter / X" },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <SectionHeader id="contact" kicker="Deploy → production" />

      <Reveal as="h2" className="mt-14 font-display text-bone text-[48px] sm:text-[88px] lg:text-[120px] leading-[0.92] tracking-tightest">
        Let's ship
        <br />
        something <span className="text-signal">solid.</span>
      </Reveal>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr] items-end">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Email, the fastest way to reach me</p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="link-underline font-display text-bone text-[26px] sm:text-[44px] tracking-tight break-all"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="rounded-full border border-white/20 px-4 py-2 font-mono text-[12px] uppercase tracking-[0.14em] text-bone hover:bg-bone hover:text-ink transition-colors"
              aria-live="polite"
            >
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="grid grid-cols-2 gap-6 text-[15px]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Phone</p>
            <a href={`tel:${profile.phoneHref}`} className="mt-2 block text-bone hover:text-signal transition-colors">
              {profile.phone}
            </a>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Based in</p>
            <p className="mt-2 text-bone">{profile.location}</p>
          </div>
          <div className="col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Elsewhere</p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-underline text-bone">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15} className="mt-16 flex flex-wrap gap-3">
        <a
          href={profile.resume}
          download={profile.resumeFileName}
          className="inline-flex items-center gap-3 rounded-full bg-signal px-6 py-3.5 text-ink font-medium hover:bg-signal-soft transition-colors"
        >
          Download resume (PDF) ↓
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-bone hover:border-bone transition-colors"
        >
          Connect on LinkedIn ↗
        </a>
      </Reveal>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
