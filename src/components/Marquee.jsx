import React from "react";

import { marquee } from "../constants";

// Infinite scrolling band of the stack, two copies for a seamless loop.
const Marquee = () => (
  <div className="relative z-10 border-y border-white/10 bg-ink/70 backdrop-blur-sm overflow-hidden py-5" aria-hidden>
    <div className="marquee-track flex w-max">
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex shrink-0 items-center">
          {marquee.map((item) => (
            <li key={`${copy}-${item}`} className="flex items-center font-display text-[26px] sm:text-[34px] tracking-tight text-bone/90">
              <span className="px-6 sm:px-8">{item}</span>
              <span className="text-signal text-[18px]">✦</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export default Marquee;
