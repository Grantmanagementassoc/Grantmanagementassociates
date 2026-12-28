"use client";
import { useState, useEffect } from "react";

// Logos are kept on our own site. Names without a verified logo show as text.
const LOGOS: { name: string; image?: string }[] = [
  { name: "Rio Tinto", image: "/logos/rio-tinto.svg" },
  { name: "Enel", image: "/logos/enel.svg" },
  { name: "Siemens" },
  { name: "San Jose Water" },
  { name: "American Honda", image: "/logos/clients/american-honda-motor-company-inc.webp" },
  { name: "ASHRAE", image: "/logos/clients/ashrae.webp" },
  { name: "Kubota" },
  { name: "BARCO" },
  { name: "Berkshire Hathaway Energy" },
  { name: "Bosch", image: "/logos/clients/bosch.webp" },
  { name: "Butte County Association of Governments", image: "/logos/clients/butte-county-association-of-governments.webp" },
  { name: "CALSTART", image: "/logos/clients/calstart.webp" },
  { name: "ChargePoint", image: "/logos/clients/chargepoint.webp" },
  { name: "Chevron", image: "/logos/clients/chevron.webp" },
  { name: "City of Bakersfield" },
  { name: "City of Chico" },
  { name: "City of Lake Worth Beach" },
  { name: "EJ Water" },
  { name: "El Dorado County" },
  { name: "Exodigo" },
  { name: "Great River Energy", image: "/logos/clients/great-river-energy.webp" },
  { name: "Honeywell", image: "/logos/clients/honeywell.webp" },
  { name: "Iowa DOT" },
  { name: "Irwin Industries" },
  { name: "JMA Wireless" },
  { name: "LA DOT" },
  { name: "Microporous", image: "/logos/clients/microporous-llc.webp" },
  { name: "MidAmerican Energy", image: "/logos/clients/midamerican-energy-company.webp" },
  { name: "GET Bus", image: "/logos/clients/golden-empire-transit-get-bus.webp" },
  { name: "Banner Public Affairs" },
  { name: "Volvo" },
  { name: "Wrightspeed", image: "/logos/clients/wrightspeed-inc.webp" },
  { name: "Xcimer Energy" },
  { name: "UC Riverside" },
  { name: "Tesla" },
  { name: "Shasta RTA" },
  { name: "Shell" },
  { name: "Engie" },
  { name: "PepsiCo", image: "/logos/clients/pepsi-corporation.webp" },
  { name: "Lassen MUD", image: "/logos/clients/lassen-municipal-utilities-district.webp" },
];

function LogoItem({ logo, colorMode = "grayscale" }: { logo: (typeof LOGOS)[number]; colorMode?: "grayscale" | "color" }) {
  const [error, setError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (error || !logo.image) {
    return (
      <div className={`transition-colors text-lg md:text-xl font-display tracking-tight flex items-center h-12 ${colorMode === "grayscale" ? "text-muted opacity-50" : "text-foreground opacity-100"}`}>
        {logo.name}
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center h-12 transition-all dark:bg-white/90 dark:p-1.5 dark:rounded-lg ${colorMode === "grayscale" ? "opacity-50 grayscale hover:opacity-100 hover:grayscale-0" : "opacity-100 grayscale-0"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.image}
        alt={logo.name}
        width={140}
        height={32}
        loading="lazy"
        className="max-h-8 max-w-[140px] w-auto h-auto object-contain"
        onError={() => setError(true)}
      />
    </div>
  );
}

export function LogoTicker() {
  const items = [...LOGOS, ...LOGOS];
  return (
    <div className="relative overflow-hidden py-8 border-y border-black/5 dark:border-white/5 mask-fade bg-white/50 dark:bg-black/50 backdrop-blur-sm">
      <div className="flex w-max gap-16 items-center animate-marquee-logos whitespace-nowrap">
        {items.map((logo, i) => (
          <LogoItem key={i} logo={logo} colorMode="grayscale" />
        ))}
      </div>
      
      <div className="absolute inset-0 py-8 pointer-events-none mask-center-highlight">
        <div className="flex w-max gap-16 items-center animate-marquee-logos whitespace-nowrap">
          {items.map((logo, i) => (
            <LogoItem key={`color-${i}`} logo={logo} colorMode="color" />
          ))}
        </div>
      </div>

      <style>{`
        .mask-fade { mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent); }
        .mask-center-highlight { mask-image: linear-gradient(90deg, transparent 40%, black 48%, black 52%, transparent 60%); -webkit-mask-image: linear-gradient(90deg, transparent 40%, black 48%, black 52%, transparent 60%); }
      `}</style>
    </div>
  );
}
