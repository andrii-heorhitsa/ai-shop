"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { ButtonLink } from "@/components/button";
import styles from "./error.module.css";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

// Shown when a page fails to render, for example when the products API is down.
// It renders inside the root layout, so the header and footer stay visible.
export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Something went wrong</h1>
      <p className={styles.text}>
        We could not load this page. Please try again in a moment.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.retry} onClick={() => retry()}>
          Try again
        </button>
        <ButtonLink href="/" variant="outline">
          Go to homepage
        </ButtonLink>
      </div>
    </main>
  );
}
