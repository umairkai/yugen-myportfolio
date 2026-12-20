import { preload } from "react-dom";
import { profile } from "@/content/profile";
import styles from "./Opening.module.css";

export function Opening() {
  preload("/fonts/barlow-condensed-800.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/newsreader-italic-400.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  const [lead, name, study, science, bridge, art] = profile.entrance.split(
    /(UMAIR SHAIKH,|SCIENCE|ART\.)/,
  );

  return (
    <div className={styles.scene}>
      <div className={`site-frame ${styles.frame}`}>
        <p className={styles.screenReader}>{profile.entrance}</p>
        <p className={styles.sentence} aria-hidden="true">
          <span className={styles.lead}>{lead}</span>
          <span className={styles.nameLine}>
            <span className={styles.name}>{name}</span>
          </span>
          <span className={styles.statement}>
            <span className={styles.study}>{study}</span>
            <span className={styles.subject}>
              <span className={`${styles.term} ${styles.science}`}>{science}</span>
              <span className={styles.bridge}>{bridge}</span>
              <span className={`${styles.term} ${styles.art}`}>{art}</span>
            </span>
          </span>
        </p>

        <a className={styles.skip} href="#hero">Skip to portfolio</a>
      </div>
    </div>
  );
}
