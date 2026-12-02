import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = hash.slice(1);
    let settledTimeout: number | null = null;
    let attempts = 0;
    const maxAttempts = 15; // ~3 seconds at 200ms intervals

    const scrollToTarget = () => {
      const el = document.getElementById(id);
      if (!el) return false;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    };

    let intervalId: number | null = null;

    if (scrollToTarget()) {
      settledTimeout = window.setTimeout(scrollToTarget, 1000);
    } else {
      intervalId = window.setInterval(() => {
        attempts += 1;
        if (scrollToTarget()) {
          if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
          }
          settledTimeout = window.setTimeout(scrollToTarget, 1000);
        } else if (attempts >= maxAttempts && intervalId !== null) {
          clearInterval(intervalId);
          intervalId = null;
        }
      }, 200);
    }

    return () => {
      if (intervalId !== null) clearInterval(intervalId);
      if (settledTimeout !== null) clearTimeout(settledTimeout);
    };
  }, [pathname, hash, key]);

  useEffect(() => {
    const handleHashChange = () => {
      const currentHash = window.location.hash;
      if (!currentHash) return;
      const el = document.getElementById(currentHash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return null;
}