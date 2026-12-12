import { useEffect, useState } from "react";
import { NAV_SECTIONS } from "@/constants/sections";

export function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const visible = new Set<string>();

    const navHeight = document.querySelector("nav")?.getBoundingClientRect().height ?? 64;
    const bottomInset = Math.round(window.innerHeight * 0.45);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }

        // The band starts just under the nav. The last section still inside
        // it is the one the reader has reached. Ratios are not compared:
        // the observer only reports them when a section enters or leaves.
        const current = [...NAV_SECTIONS].reverse().find((id) => visible.has(id)) ?? "";
        setActive(current);
      },
      { rootMargin: `-${Math.ceil(navHeight + 8)}px 0px -${bottomInset}px 0px` },
    );

    for (const id of NAV_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return active;
}
