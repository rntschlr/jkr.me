import { useEffect, useState } from "react";
import { NAV_SECTIONS } from "@/constants/sections";

// The active item is the last section whose top has crossed the line under
// the navbar. A wide observation band skips a short section, because the
// next one is already inside the band when the short one arrives.
function sectionAtNavLine(): string {
  const navHeight = document.querySelector("nav")?.getBoundingClientRect().height ?? 64;
  const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  const line = Math.max(navHeight, Number.isFinite(scrollPadding) ? scrollPadding : 0) + 1;

  let current = "";
  for (const id of NAV_SECTIONS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= line) current = id;
  }

  // The last section can sit on screen without its heading ever reaching the
  // line, once the page has no further room to scroll.
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atEnd) {
    const last = [...NAV_SECTIONS].reverse().find((id) => document.getElementById(id));
    if (last) current = last;
  }

  return current;
}

export function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const next = sectionAtNavLine();
      setActive((prev) => (prev === next ? prev : next));
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    // A language switch reflows the copy without scrolling or resizing the
    // window. The main column's size changes when that happens.
    const main = document.getElementById("main");
    const reflow = new ResizeObserver(schedule);
    if (main) reflow.observe(main);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reflow.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}
