import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function AnimatedSquareBackground() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    return (
      document.documentElement.classList.contains("dark") ||
      localStorage.getItem("portfolio_theme") !== "light"
    );
  });

  useEffect(() => {
    const checkDark = () => {
      const darkActive =
        document.documentElement.classList.contains("dark") ||
        localStorage.getItem("portfolio_theme") !== "light";
      setIsDark(darkActive);
    };

    checkDark();

    const observer = new MutationObserver(() => {
      checkDark();
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("storage", checkDark);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", checkDark);
    };
  }, []);

  const floatingStars = [
    { size: 28, top: "14%", left: "6%", duration: 16, delay: 0, accent: true },
    { size: 20, top: "28%", left: "92%", duration: 20, delay: 1.5, accent: false },
    { size: 24, top: "64%", left: "5%", duration: 22, delay: 3, accent: false },
    { size: 32, top: "78%", left: "93%", duration: 18, delay: 0.8, accent: true },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0 print:hidden">
      {/* Subtle architectural dot grid matching Positivus crisp canvas */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(rgba(185, 255, 102, 0.08) 1px, transparent 1px)"
            : "radial-gradient(rgba(25, 26, 35, 0.07) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Minimalist 4-point Positivus geometric stars on outer margins */}
      {floatingStars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute hidden xl:block"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
          animate={{
            y: [0, -14, 0, 14, 0],
            rotate: [0, 20, 0, -20, 0],
            opacity: star.accent ? [0.4, 0.7, 0.4] : [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: star.delay,
          }}
        >
          <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
            <path
              d="M18 0L21.8 14.2L36 18L21.8 21.8L18 36L14.2 21.8L0 18L14.2 14.2L18 0Z"
              fill={star.accent ? "#b9ff66" : isDark ? "#ffffff" : "#191a23"}
              stroke={isDark ? "#b9ff66" : "#191a23"}
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
