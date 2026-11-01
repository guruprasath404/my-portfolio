import React, { useState, useCallback, useRef, useEffect } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!?<>{}[]';

/**
 * TextScramble component
 * Displays text that scrambles/decrypts on hover — creating a hacker/cybersecurity aesthetic.
 * 
 * Props:
 * - text: The final resolved text
 * - className: CSS classes for styling
 * - as: HTML element to render as (default: 'span')
 * - speed: ms between each scramble iteration (default: 30)
 * - revealDelay: ms delay before starting reveal per character (default: 40)
 */
export default function TextScramble({ text, className = '', as: Tag = 'span', speed = 30, revealDelay = 40 }) {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef(null);
  const isAnimating = useRef(false);

  const scramble = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const original = text;
    const length = original.length;
    let revealed = 0;
    let iteration = 0;

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      iteration++;

      // Gradually reveal characters from left to right
      if (iteration % Math.max(1, Math.round(revealDelay / speed)) === 0 && revealed < length) {
        revealed++;
      }

      let result = '';
      for (let i = 0; i < length; i++) {
        if (i < revealed) {
          result += original[i];
        } else if (original[i] === ' ') {
          result += ' ';
        } else {
          result += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplayText(result);

      if (revealed >= length) {
        clearInterval(intervalRef.current);
        setDisplayText(original);
        isAnimating.current = false;
      }
    }, speed);
  }, [text, speed, revealDelay]);

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    isAnimating.current = false;
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <Tag
      className={className}
      onMouseEnter={scramble}
      onMouseLeave={reset}
      style={{ display: 'inline-block' }}
      data-cursor-hover
    >
      {displayText}
    </Tag>
  );
}
