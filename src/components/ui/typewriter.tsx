"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

export interface TypewriterProps {
  texts: string[];
  delay?: number;
  duration?: number;
  className?: string;
  onIndexChange?: (index: number) => void;
}

export default function Typewriter({
  texts,
  delay = 2,
  duration = 0.05,
  className,
  onIndexChange,
}: TypewriterProps) {
  const [textIndex, setTextIndex] = useState(0);
  const baseText = useMotionValue("");
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(rounded, (latest) =>
    texts[textIndex].slice(0, latest)
  );
  const [updatedThisRound, setUpdatedThisRound] = useState(false);

  useEffect(() => {
    const controls = animate(count, texts[textIndex].length, {
      type: "tween",
      duration: texts[textIndex].length * duration,
      ease: "linear",
      onUpdate: (latest) => {
        if (updatedThisRound && latest > 0 && latest < texts[textIndex].length) {
          setUpdatedThisRound(false);
        }
      },
      onComplete: () => {
        setTimeout(() => {
          animate(count, 0, {
            type: "tween",
            duration: texts[textIndex].length * duration,
            ease: "linear",
            onComplete: () => {
              const nextIndex = (textIndex + 1) % texts.length;
              setTextIndex(nextIndex);
              onIndexChange?.(nextIndex);
              setUpdatedThisRound(true);
            },
          });
        }, delay * 1000);
      },
    });
    return controls.stop;
  }, [textIndex, texts, delay, duration, onIndexChange, count, updatedThisRound]);

  return (
    <span className={className}>
      <motion.span>{displayText}</motion.span>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
        className="inline-block w-[2px] h-[1em] bg-primary ml-1 align-middle"
      />
    </span>
  );
}
