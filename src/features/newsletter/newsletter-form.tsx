"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./newsletter.module.css";

// Nothing is sent anywhere: the browser checks the email (type="email"
// + required), and a valid submit only swaps the form for a message.
export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);

  // The focused submit button is removed on submit, so move focus to the
  // message; otherwise it falls back to <body> and keyboard users lose
  // their place on the page.
  useEffect(() => {
    if (submitted) statusRef.current?.focus();
  }, [submitted]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className={styles.formArea}>
      {!submitted && (
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <div className={styles.field}>
            <svg
              className={styles.icon}
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <input
              id="newsletter-email"
              className={styles.input}
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="Enter your email address"
            />
          </div>
          <button type="submit" className={styles.button}>
            Subscribe to Newsletter
          </button>
        </form>
      )}
      {/* Always rendered, so screen readers announce the text when it appears */}
      <p ref={statusRef} role="status" tabIndex={-1} className={styles.status}>
        {submitted ? "Thanks! You're on the list." : ""}
      </p>
    </div>
  );
}
