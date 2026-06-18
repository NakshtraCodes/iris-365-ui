import React, { useState, useEffect } from "react";

interface IrisLogoProps {
  className?: string;
  theme?: "dark" | "light" | string;
}

export function getLogoPath(theme: "dark" | "light" | string): string {
  return theme === "light" ? "/iris_logo.jpeg" : "/dark_logo.jpeg";
}

export function useSystemTheme() {
  const [currentTheme, setCurrentTheme] = useState<"dark" | "light">(() => {
    const stored = localStorage.getItem("iris-theme");
    if (stored === "light" || stored === "dark") return stored;
    return document.documentElement.classList.contains("theme-light") ? "light" : "dark";
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const isLight = document.documentElement.classList.contains("theme-light");
      setCurrentTheme(isLight ? "light" : "dark");
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const interval = setInterval(() => {
      const isLight = document.documentElement.classList.contains("theme-light");
      const current = isLight ? "light" : "dark";
      setCurrentTheme((prev) => (prev !== current ? current : prev));
    }, 300);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  return currentTheme;
}

export const IrisLogo: React.FC<IrisLogoProps> = ({ className = "w-8 h-8", theme: propTheme }) => {
  const systemTheme = useSystemTheme();
  const theme = propTheme || systemTheme;
  const [useFallback, setUseFallback] = useState(false);
  const logoSrc = getLogoPath(theme);

  // Reset fallback state when the source path changes
  useEffect(() => {
    setUseFallback(false);
  }, [logoSrc]);

  if (useFallback) {
    return <SvgFallbackLogo className={className} />;
  }

  return (
    <img
      src={logoSrc}
      alt="IRIS 365 Logo"
      className={`${className} object-contain`}
      onError={() => setUseFallback(true)}
    />
  );
};

// High-fidelity, vector-recreated SVG that accurately duplicates the design uploaded by the user:
// - Sharp points vertical hexagon
// - Clockwise spiraling translucent petals in deep purple / ultraviolet gradients
// - Perfect central hollow containing the stylized purple human figure (diamond head + curved wings)
const SvgFallbackLogo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Gradients used to replicate the gorgeous high-contrast purple-indigo hues of the image */}
        <linearGradient id="petalGradA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4E0EB3" />
          <stop offset="100%" stopColor="#1B0245" />
        </linearGradient>
        <linearGradient id="petalGradB" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7A1EFA" />
          <stop offset="50%" stopColor="#4D0BB0" />
          <stop offset="100%" stopColor="#2D066B" />
        </linearGradient>
        <linearGradient id="petalGradC" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6310CF" />
          <stop offset="100%" stopColor="#3C0780" />
        </linearGradient>
        <linearGradient id="innerWhiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F5F3FF" />
        </linearGradient>

        {/* Master single spiral hexagonal petal element */}
        <g id="spiral-petal">
          {/* Main petal shard with bezier curving inner edge */}
          <path
            d="M 100 15 
               L 173.6 57.5 
               L 173.6 86 
               C 150 95, 120 85, 100 100
               C 100 80, 110 50, 100 35 
               Z"
            fill="url(#petalGradB)"
          />
          {/* Subtle inside highlights/shading to mirror the exact 3D ribbon look */}
          <path
            d="M 100 15 
               L 173.6 57.5 
               L 160 65 
               C 135 60, 115 45, 100 35 
               Z"
            fill="url(#petalGradA)"
            opacity="0.6"
          />
          <path
            d="M 173.6 57.5 
               L 173.6 86 
               C 155 80, 130 90, 120 100 
               Z"
            fill="url(#petalGradC)"
            opacity="0.4"
          />
        </g>
      </defs>

      {/* 1. Base pure-white hexagon background container for the logo to shine on any dark platform */}
      <polygon
        points="100,10 177.9,55 177.9,145 100,190 22.1,145 22.1,55"
        fill="#FFFFFF"
      />

      {/* 2. Overlapping 6-fold rotating spiraling petals */}
      <use href="#spiral-petal" transform="rotate(0 100 100)" />
      <use href="#spiral-petal" transform="rotate(60 100 100)" />
      <use href="#spiral-petal" transform="rotate(120 100 100)" />
      <use href="#spiral-petal" transform="rotate(180 100 100)" />
      <use href="#spiral-petal" transform="rotate(240 100 100)" />
      <use href="#spiral-petal" transform="rotate(300 100 100)" />

      {/* 3. Central white hollow window */}
      <polygon
        points="100,60 134.6,80 134.6,120 100,140 65.4,120 65.4,80"
        fill="url(#innerWhiteGrad)"
      />
      
      {/* 4. Elegant Stylized Central Purple Human Figure */}
      <g id="figure-details">
        {/* Diamond Head */}
        <rect
          x="94"
          y="70"
          width="12"
          height="12"
          rx="1"
          transform="rotate(45 100 76)"
          fill="#4E0EB3"
        />

        {/* Curved Symmetrical Wings & Core Torso */}
        <path
          d="M 85 91 
             C 89 93, 93 91, 93 103 
             L 95 125 
             L 105 125 
             L 107 103 
             C 107 91, 111 93, 115 91 
             C 112 88, 109 90, 106 95 
             C 104 90, 96 90, 94 95 
             C 91 90, 88 88, 85 91 Z"
          fill="#4E0EB3"
        />

        {/* Central Torso Base Ground segment */}
        <path
          d="M 97.5 125 L 102.5 125 L 101.5 131 L 98.5 131 Z"
          fill="#4E0EB3"
        />
      </g>
    </svg>
  );
};
