import { Opening } from "@/components/sections/Opening";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import styles from "@/components/sections/Portfolio.module.css";
import { ContactControls } from "@/components/ui/ContactControls";
import { beyondCode, noteTopics, practice } from "@/content/interests";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <>
      <Opening />
      <div className={`site-frame ${styles.opening}`}>
        <h1 id="hero" tabIndex={-1} className={styles.headline}>
          <span>{profile.headline[0]}</span>{" "}
          <span>{profile.headline[1]}</span>
        </h1>
      </div>

      <figure className={`site-frame ${styles.philosophy}`}>
        <blockquote>“{profile.quote}”</blockquote>
        <figcaption>— {profile.attribution}</figcaption>
      </figure>

      <PortfolioSection id="about">
        <p className={styles.name}>{profile.name}</p>
        <ul className={styles.identity} role="list">
          <li>{profile.role}</li>
          <li>{profile.location}</li>
          <li>{profile.education}</li>
        </ul>
        <p className={styles.reading}>{profile.about}</p>
      </PortfolioSection>

      <PortfolioSection id="work">
        <ul className={styles.rows} role="list">
          {projects.map(({ title, description, status }) => (
            <li key={title}>
              <h3>{title}</h3>
              {description ? <p>{description}</p> : null}
              {status ? <p className={styles.status}>{status}</p> : null}
            </li>
          ))}
        </ul>
      </PortfolioSection>

      <PortfolioSection id="practice">
        <ul className={styles.rows} role="list">
          {practice.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </PortfolioSection>

      <PortfolioSection id="beyond-code">
        <ul className={styles.rows} role="list">
          {beyondCode.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </PortfolioSection>

      <PortfolioSection id="notes">
        <p className={styles.reading}>{noteTopics}</p>
      </PortfolioSection>

      <PortfolioSection id="contact">
        <address className={styles.contact}>
          <ul className={styles.links} role="list">
            {profile.socials.map(({ href, label }) => (
              <li key={label}><a href={href}>{label}</a></li>
            ))}
          </ul>
          <ContactControls email={profile.email} />
        </address>
        <a className={styles.back} href="#top">Back to top</a>
      </PortfolioSection>
    </>
  );
}
