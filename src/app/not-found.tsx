import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={`site-frame ${styles.content}`}>
      <h1>Page not found</h1>
      <p>The page may have moved or the address may be incorrect.</p>
      <Link href="/" prefetch={false}>Back to home</Link>
    </div>
  );
}
