import Link from "next/link";
import { sections } from "@/content/profile";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header id="top" tabIndex={-1} className={`site-frame ${styles.header}`}>
      <nav aria-label="Site" className={styles.navigation}>
        <Link href="/" prefetch={false}>Home</Link>
        {Object.entries(sections).map(([id, label]) => (
          <a key={id} href={`/#${id}`}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
