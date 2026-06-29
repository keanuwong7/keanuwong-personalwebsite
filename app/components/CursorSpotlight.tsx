"use client";

import { useEffect } from "react";

export default function CursorSpotlight() {
  useEffect(() => {
    const root = document.documentElement;

    const updateSpotlight = (x: number, y: number) => {
      root.style.setProperty("--spotlight-x", `${x}px`);
      root.style.setProperty("--spotlight-y", `${y}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      updateSpotlight(event.clientX, event.clientY);
    };

    updateSpotlight(window.innerWidth / 2, window.innerHeight / 2);
    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      root.style.removeProperty("--spotlight-x");
      root.style.removeProperty("--spotlight-y");
    };
  }, []);

  return null;
}
