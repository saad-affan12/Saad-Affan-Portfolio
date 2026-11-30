"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

interface TextScrambleProps {
  text: string;
  className?: string;
  scrambleOnMount?: boolean;
  scrambleOnHover?: boolean;
  speed?: number;
  chars?: string;
  as?: React.ElementType;
}

const DEFAULT_CHARS = "!<>-_\\/[]{}—=+*^?#01_";

export default function TextScramble({
  text,
  className = "",
  scrambleOnMount = false,
  scrambleOnHover = true,
  speed = 25,
  chars = DEFAULT_CHARS,
  as: Component = "span",
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const isScrambling = useRef(false);
  const frameRef = useRef<number | null>(null);

  const scramble = useCallback(() => {
    if (isScrambling.current) return;
    isScrambling.current = true;

    let iteration = 0;
    const maxIterations = text.length;

    const update = () => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration < maxIterations) {
        iteration += 1 / 3;
        frameRef.current = window.setTimeout(update, speed);
      } else {
        setDisplayText(text);
        isScrambling.current = false;
      }
    };

    update();
  }, [text, speed, chars]);

  useEffect(() => {
    setDisplayText(text);
    if (scrambleOnMount) {
      scramble();
    }
    return () => {
      if (frameRef.current) clearTimeout(frameRef.current);
    };
  }, [text, scrambleOnMount, scramble]);

  return (
    <Component
      className={className}
      onMouseEnter={scrambleOnHover ? scramble : undefined}
    >
      {displayText}
    </Component>
  );
}
