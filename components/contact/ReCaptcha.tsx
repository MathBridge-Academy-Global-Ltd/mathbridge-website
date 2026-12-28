"use client";

import { useEffect, useRef, useState } from "react";

/* ─────────────────────────── Google reCAPTCHA v2 ("I'm not a robot") ───────────────────────────
 * Loads Google's script once and renders the checkbox explicitly, so it works with client-side
 * navigation and React Strict Mode. EmailJS verifies the token on its servers when reCAPTCHA is
 * enabled on the email template, so bots that call the EmailJS API directly are rejected too.
 */

interface GrecaptchaRenderOptions {
  sitekey: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
  size?: "normal" | "compact";
}

interface Grecaptcha {
  render: (container: HTMLElement, options: GrecaptchaRenderOptions) => number;
  reset: (widgetId?: number) => void;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __mathbridgeRecaptchaOnLoad?: () => void;
  }
}

const SCRIPT_SRC =
  "https://www.google.com/recaptcha/api.js?onload=__mathbridgeRecaptchaOnLoad&render=explicit";

let loadPromise: Promise<Grecaptcha> | null = null;

function loadRecaptcha(): Promise<Grecaptcha> {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  if (loadPromise) return loadPromise;

  loadPromise = new Promise<Grecaptcha>((resolve, reject) => {
    window.__mathbridgeRecaptchaOnLoad = () => resolve(window.grecaptcha as Grecaptcha);

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      loadPromise = null;
      script.remove();
      reject(new Error("Failed to load reCAPTCHA"));
    };
    document.head.appendChild(script);
  });

  return loadPromise;
}

export interface ReCaptchaProps {
  /** Called with the token when ticked, and with null when it expires or errors. */
  onChange: (token: string | null) => void;
  /** Change this number to clear the checkbox (tokens can only be used once). */
  resetSignal: number;
  /** Shows the widget with a red outline. */
  hasError?: boolean;
}

export default function ReCaptcha({ onChange, resetSignal, hasError }: ReCaptchaProps) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const onChangeRef = useRef(onChange);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  // Render the widget once into a fresh child element (safe under Strict Mode double effects).
  useEffect(() => {
    if (!siteKey || !containerRef.current) return;

    const container = containerRef.current;
    const target = document.createElement("div");
    container.appendChild(target);
    let cancelled = false;

    loadRecaptcha()
      .then((grecaptcha) => {
        if (cancelled) return;
        widgetIdRef.current = grecaptcha.render(target, {
          sitekey: siteKey,
          size: window.innerWidth < 380 ? "compact" : "normal",
          callback: (token) => onChangeRef.current(token),
          "expired-callback": () => onChangeRef.current(null),
          "error-callback": () => onChangeRef.current(null),
        });
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });

    return () => {
      cancelled = true;
      widgetIdRef.current = null;
      target.remove();
    };
  }, [siteKey]);

  // Clear the checkbox when the parent asks (after each send attempt).
  useEffect(() => {
    if (resetSignal === 0 || widgetIdRef.current === null) return;
    window.grecaptcha?.reset(widgetIdRef.current);
  }, [resetSignal]);

  if (!siteKey) {
    return (
      <p className="text-xs text-red-500">
        reCAPTCHA is not configured. Set NEXT_PUBLIC_RECAPTCHA_SITE_KEY.
      </p>
    );
  }

  if (loadFailed) {
    return (
      <p className="text-xs text-red-500">
        The &quot;I&apos;m not a robot&quot; check could not load. Check your connection and refresh
        the page, or contact us directly on WhatsApp.
      </p>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`inline-block min-h-[78px] rounded-[4px] ${hasError ? "ring-2 ring-red-400" : ""}`}
    />
  );
}
