"use client";

import { useEffect, useState } from "react";
import styles from "./StickyNav.module.css";

const sections = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
] as const;

type SectionId = (typeof sections)[number]["id"];

export default function StickyNav() {
  const [visible, setVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  useEffect(() => {
    const home = document.getElementById("home");
    if (!home) return;

    const homeObserver = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.15 },
    );

    homeObserver.observe(home);

    const sectionObservers = sections.map(({ id }) => {
      const section = document.getElementById(id);
      if (!section) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.45 },
      );

      observer.observe(section);
      return observer;
    });

    return () => {
      homeObserver.disconnect();
      sectionObservers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <div
      className={`${styles.shell} ${visible ? styles.visible : ""}`}
      aria-hidden={!visible}
    >
      <nav className={styles.backdrop}>
        <div className={styles.inner}>
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`${styles.link} ${
                activeSection === id ? styles.activeLink : ""
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
