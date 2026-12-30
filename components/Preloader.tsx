"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  /** Duration in milliseconds before fading out (default: 3000ms = 3s) */
  durationMs?: number;
  /** Optional callback fired when the preloader has finished exiting */
  onComplete?: () => void;
}

export default function Preloader({
  durationMs = 3000,
  onComplete,
}: PreloaderProps) {
  const pathname = usePathname();
  // Visits that start on a JamBridge page, such as a return from Paystack, skip the intro
  const [show, setShow] = useState(!pathname.startsWith("/jamb"));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!show) return;

    // Lock background scroll during preloader
    document.body.style.overflow = "hidden";

    // Play both videos with audio muted (browser autoplay policy)
    containerRef.current?.querySelectorAll("video").forEach((video) => {
      video.muted = true;
      video.play().catch(() => {});
    });

    const timer = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, durationMs);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [durationMs, show]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          ref={containerRef}
          key="mathbridge-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999] w-screen h-screen bg-white overflow-hidden select-none pointer-events-none"
          role="dialog"
          aria-modal="true"
          aria-label="Loading MathBridge"
        >
          {/* Mobile & Portrait Tablet Video */}
          <video
            autoPlay
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            className="w-full h-full object-cover block landscape:hidden"
          >
            <source
              src="/preloader/mathbridge-video-mobile.mp4"
              type="video/mp4"
            />
          </video>

          {/* Desktop & Landscape Tablet Video */}
          <video
            autoPlay
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            className="w-full h-full object-cover hidden landscape:block"
          >
            <source
              src="/preloader/mathbridge-video-desktop.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
