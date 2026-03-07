import { useEffect, useMemo, useRef, useState } from "react";

export default function CircularProgress({ percentage, label, state }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  const isMobile = useMediaQuery("(max-width: 767px)");

  const radius = 45;
  const stroke = 8;
  const normalizedRadius = radius - stroke / 2;
  const circumference = useMemo(
    () => normalizedRadius * 2 * Math.PI,
    [normalizedRadius]
  );
  

  // Detect when component enters viewport
  useEffect(() => {
    if (isMobile) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.5 }
    );
    
    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [isMobile]);

  // Mobile: animate based on `state` (e.g. menu open/close)
  useEffect(() => {
    if (!isMobile) return;

    const nextVisible = Boolean(state);
    setVisible(nextVisible);

    if (!nextVisible) {
      setProgress(0);
    }
  }, [isMobile, state]);

  // Animate only when visible
  useEffect(() => {
    if (!visible) return;

    setProgress(0);
    let start = 0;
    const duration = 1200;
    const increment = percentage / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= percentage) {
        start = percentage;
        clearInterval(counter);
      }
      setProgress(Math.floor(start));
    }, 16);

    return () => clearInterval(counter);
  }, [percentage, visible]);


  const strokeDashoffset =
    circumference - (progress / 100) * circumference;

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative w-20 h-20 sm:w-20 sm:h-20 md:w-26 md:h-26">
        <svg
          height="100%"
          width="100%"
          viewBox="0 0 100 100"
          className="-rotate-80"
        >
          <defs>
            <linearGradient id={`goldGradient-${label}`}>
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          <circle
            cx="50"
            cy="50"
            r={normalizedRadius}
            stroke="#1e293b"
            strokeWidth={stroke}
            fill="transparent"
          />

          <circle
            cx="50"
            cy="50"
            r={normalizedRadius}
            stroke={`url(#goldGradient-${label})`}
            strokeWidth={stroke}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300 ease-out drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center text-white font-semibold text-sm sm:text-base md:text-lg">
          {progress + 5}%
        </div>
      </div>

      <p className="mt-3 text-gray-300 text-xs sm:text-sm md:text-base font-medium">
        {label}
      </p>
    </div>
  );
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);

    setMatches(mql.matches);

    if (mql.addEventListener) mql.addEventListener("change", onChange);
    else mql.addListener(onChange);

    return () => {
      if (mql.removeEventListener) mql.removeEventListener("change", onChange);
      else mql.removeListener(onChange);
    };
  }, [query]);

  return matches;
}