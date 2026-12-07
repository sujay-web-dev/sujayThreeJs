import React from "react";

import { aiWorkflow, idCard, profile } from "../constants";
import { Reveal, SectionHeader, SectionWrapper } from "../hoc";

const IdCard = () => (
  <Reveal delay={0.15} className="panel rounded-2xl p-6 w-full max-w-[400px] lg:ml-auto">
    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
      <span className="text-bone">ID / SW-2018</span>
      <span>sujaywebdev®</span>
    </div>
    <div className="mt-5 h-px bg-white/10" />
    <div className="mt-6 flex items-center gap-4">
      <div className="grid place-items-center h-16 w-16 rounded-xl bg-signal text-ink font-display font-bold text-[24px] tracking-tight">
        SW
      </div>
      <div>
        <p className="font-display text-bone text-[22px] leading-tight">{profile.name}</p>
        <p className="text-muted text-[14px]">{profile.role}</p>
      </div>
    </div>
    <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
      {idCard.map((row) => (
        <div key={row.k} className="flex justify-between gap-4 py-2.5 text-[14px]">
          <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted pt-0.5">{row.k}</dt>
          <dd className={`text-right ${row.live ? "text-signal" : "text-bone"}`}>
            {row.live && <span className="mr-1.5">●</span>}
            {row.v}
          </dd>
        </div>
      ))}
    </dl>
    <div className="mt-5 flex items-end justify-between">
      <div className="barcode" aria-hidden />
      <a href="#contact" className="link-underline font-mono text-[11px] uppercase tracking-[0.16em] text-bone">
        Contact ↗
      </a>
    </div>
  </Reveal>
);

const About = () => (
  <>
    <SectionHeader id="about" kicker="Who's building this" />

    <div className="mt-14 grid gap-14 lg:grid-cols-[1.4fr_1fr] items-start">
      <div>
        <Reveal as="h2" className="font-display text-bone text-[34px] sm:text-[52px] leading-[1.05] tracking-tight">
          I turn complex enterprise requirements into <span className="text-signal">fast, secure</span> software,
          and I put <span className="italic font-normal">AI agents</span> to work with a human in the loop.
        </Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-2xl text-[17px] leading-[1.75] text-muted">
          <p>
            Senior full-stack engineer and Technical Lead with 8 years of enterprise software experience. I deliver
            React, Remix.js, TypeScript and Node.js applications across financial services, aerospace and healthcare,
            including authentication for ~100,000 users, multi-tenant workflows and Azure delivery.
          </p>
        </Reveal>
      </div>
      <IdCard />
    </div>

    <div className="mt-24">
      <Reveal className="flex items-baseline justify-between gap-6 flex-wrap">
        <h3 className="font-display text-bone text-[26px] sm:text-[32px] tracking-tight">
          Agentic AI development<span className="text-signal">.</span>
        </h3>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">1 year with Devin · human-in-the-loop</p>
      </Reveal>
      <ol className="mt-8 grid gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden md:grid-cols-3">
        {aiWorkflow.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.1} className="bg-ink/90 p-6 sm:p-8">
            <p className="font-mono text-[12px] text-signal">0{i + 1}</p>
            <p className="mt-6 font-display text-bone text-[24px] tracking-tight">{step.title}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </>
);

export default SectionWrapper(About, "about");
