import type { ReactNode } from "react";
import { sections } from "@/content/profile";
import styles from "./Portfolio.module.css";

export function PortfolioSection({
  id,
  children,
}: Readonly<{ id: keyof typeof sections; children: ReactNode }>) {
  return (
    <section className={`site-frame ${styles.section}`} aria-labelledby={id}>
      <h2 id={id} tabIndex={-1}>{sections[id]}</h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
