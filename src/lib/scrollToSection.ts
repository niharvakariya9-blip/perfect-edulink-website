import type { MouseEvent } from "react";

/**
 * Smoothly scrolls to a section on the current page when present, avoiding
 * Next.js same-route Link / history.replaceState scroll interruptions.
 */
export function scrollToPageSection(
  event: MouseEvent<HTMLElement>,
  sectionId: string,
  headerOffset = 96
): boolean {
  if (typeof window === "undefined") return false;
  const target = document.getElementById(sectionId);
  if (!target) return false;

  event.preventDefault();
  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerOffset
  );
  window.scrollTo({ top, behavior: "smooth" });
  return true;
}
