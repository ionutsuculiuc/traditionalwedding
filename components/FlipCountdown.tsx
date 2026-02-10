"use client";

import { useEffect, useState, useRef } from "react";
import styles from "./FlipCountdown.module.css";

interface FlipCountdownProps {
  to: Date | string | number;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function FlipDigit({ digit }: { digit: number }) {
  const currentDigitRef = useRef(digit);
  const [flip, setFlip] = useState(false);
  const [currentDigit, setCurrentDigit] = useState(digit);
  const [nextDigit, setNextDigit] = useState(digit);

  useEffect(() => {
    if (digit !== currentDigitRef.current) {
      setNextDigit(digit);
      setFlip(true);

      const timer = setTimeout(() => {
        setCurrentDigit(digit);
        setFlip(false);
        currentDigitRef.current = digit;
      }, 600);

      return () => clearTimeout(timer);
    }
  }, [digit]);

  return (
    <div className={styles.flipContainer}>
      <div className={styles.staticTop}>
        <span>{nextDigit}</span>
      </div>
      <div className={styles.staticBottom}>
        <span>{currentDigit}</span>
      </div>
      <div className={`${styles.animatedTop} ${flip ? styles.flipTop : ''}`}>
        <span>{currentDigit}</span>
      </div>
      <div className={`${styles.animatedBottom} ${flip ? styles.flipBottom : ''}`}>
        <span>{nextDigit}</span>
      </div>
    </div>
  );
}

function FlipUnit({ value, label, digits = 2 }: { value: number; label: string; digits?: number }) {
  const getDigits = () => {
    if (digits === 3) {
      return [
        Math.floor(value / 100),
        Math.floor((value % 100) / 10),
        value % 10
      ];
    }
    return [Math.floor(value / 10), value % 10];
  };

  const digitArray = getDigits();

  return (
    <div className={styles.flipUnit}>
      <div className={styles.flipUnitInner}>
        {digitArray.map((d, i) => (
          <FlipDigit key={i} digit={d} />
        ))}
      </div>
      <div className={styles.flipLabel}>{label}</div>
    </div>
  );
}

export default function FlipCountdown({ to }: FlipCountdownProps) {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const targetDate = new Date(to);

    const calculateTime = (): TimeLeft => {
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();

      if (diff <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTime());

    const interval = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [mounted, to]);

  if (!mounted) {
    return (
      <div className={styles.flipClock}>
        {[
          { label: "ZILE", digits: 3 },
          { label: "ORE", digits: 2 },
          { label: "MINUTE", digits: 2 },
          { label: "SECUNDE", digits: 2 },
        ].map(({ label, digits }) => (
          <div key={label} className={styles.flipUnit}>
            <div className={styles.flipUnitInner}>
              {Array(digits).fill(0).map((_, i) => (
                <div key={i} className={styles.flipContainer}>
                  <div className={styles.staticTop}><span>0</span></div>
                  <div className={styles.staticBottom}><span>0</span></div>
                </div>
              ))}
            </div>
            <div className={styles.flipLabel}>{label}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.flipClock}>
      <FlipUnit value={timeLeft.days} label="ZILE" digits={3} />
      <FlipUnit value={timeLeft.hours} label="ORE" />
      <FlipUnit value={timeLeft.minutes} label="MINUTE" />
      <FlipUnit value={timeLeft.seconds} label="SECUNDE" />
    </div>
  );
}
