import React from "react";

export function LogoCloud({ logos = [], className = "" }) {
  return (
    <div className={`w-full overflow-hidden py-10 ${className}`}>

      
      {/* Section label (optional credibility header style) */}
      <p className="mb-6 text-center font-mono text-xs tracking-widest text-steel uppercase">
        Trusted by teams building the future of surgery
      </p>

      {/* Logo row */}
      <div className="flex flex-wrap items-center justify-center gap-12 opacity-80">
        {logos.map((logo) => (
          <img
            key={logo.alt}
            src={logo.src}
            alt={logo.alt}
            width={logo.width || 120}
            height={logo.height || "auto"}
            loading="lazy"
            className="
              h-6 w-auto
              select-none
              grayscale
              opacity-70
              transition-all duration-300
              hover:grayscale-0
              hover:opacity-100
            "
          />
        ))}
      </div>
    </div>
  );
}