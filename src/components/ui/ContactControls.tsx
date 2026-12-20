"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./ContactControls.module.css";

const bangaloreTime = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function subscribeToClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}

function getBangaloreTime() {
  return bangaloreTime.format(new Date());
}

function getServerTime() {
  return null;
}

export function ContactControls({ email }: Readonly<{ email: string }>) {
  const time = useSyncExternalStore(subscribeToClock, getBangaloreTime, getServerTime);
  const [message, setMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Could not copy the address. Use the email link or copy the address manually.");
    }
  }

  return (
    <div className={styles.controls}>
      <div className={styles.email}>
        <a href={`mailto:${email}`}>{email}</a>
        {time !== null ? (
          <button type="button" onClick={copyEmail}>Copy email</button>
        ) : null}
      </div>
      <p role="status">{message}</p>
      <p className={styles.clock}>
        Bangalore local time{time === null ? " · IST" : <> <time dateTime={time}>{time}</time> IST</>}
      </p>
    </div>
  );
}
