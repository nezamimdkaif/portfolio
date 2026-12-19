"use client";

/* Original cartoon characters for the site: an astronaut-engineer and a small quadcopter.
   Flat shapes with a navy outline; motion is CSS only and stops with reduced motion. */

const INK = "#13204A";

export function Drone({ className = "", color = "#FFB627" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 64" className={className} aria-hidden>
      <g className="anim-drone">
        {/* props */}
        <ellipse className="anim-prop" cx="20" cy="14" rx="18" ry="3.2" fill={INK} opacity="0.55" />
        <ellipse className="anim-prop" cx="100" cy="14" rx="18" ry="3.2" fill={INK} opacity="0.55" />
        {/* motors */}
        <rect x="15" y="16" width="10" height="12" rx="3" fill={INK} />
        <rect x="95" y="16" width="10" height="12" rx="3" fill={INK} />
        {/* arms */}
        <path d="M20 28 H100" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        {/* body */}
        <rect x="38" y="22" width="44" height="18" rx="7" fill={color} stroke={INK} strokeWidth="3.5" />
        <circle className="anim-blink" cx="60" cy="31" r="3.2" fill="#2CCFA8" />
        {/* LiDAR puck */}
        <rect x="52" y="15" width="16" height="7" rx="3" fill="#4EB4FF" stroke={INK} strokeWidth="3" />
        {/* legs */}
        <path d="M46 40 L40 54 M74 40 L80 54" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M34 54 H46 M74 54 H86" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Astronaut({ pose = "sit", className = "" }: { pose?: "sit" | "wave"; className?: string }) {
  const id = `visor-${pose}`;
  return (
    <svg viewBox="0 0 240 250" className={className} role="img" aria-label="Cartoon astronaut">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1846B8" />
          <stop offset="1" stopColor="#0A1D57" />
        </linearGradient>
      </defs>
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        {/* backpack */}
        <rect x="58" y="104" width="124" height="84" rx="22" fill="#D3DCF2" />
        {/* legs + boots */}
        <rect x="78" y="168" width="38" height="56" rx="16" fill="#fff" />
        <rect x="124" y="168" width="38" height="56" rx="16" fill="#fff" />
        <rect x="70" y="212" width="50" height="26" rx="12" fill="#FF6B4A" />
        <rect x="120" y="212" width="50" height="26" rx="12" fill="#FF6B4A" />
        {/* torso */}
        <rect x="72" y="100" width="96" height="92" rx="32" fill="#fff" />
        <rect x="74" y="172" width="92" height="10" rx="4" fill="#4EB4FF" />
        <rect x="96" y="126" width="48" height="30" rx="8" fill="#E8EEFB" strokeWidth="3" />
      </g>
      <circle cx="108" cy="141" r="4.5" fill="#FFB627" />
      <circle cx="120" cy="141" r="4.5" fill="#2CCFA8" />
      <circle cx="132" cy="141" r="4.5" fill="#FF6B4A" className="anim-blink" />

      {pose === "sit" ? (
        <g>
          {/* arms holding a ground-station tablet with a live map */}
          <path d="M80 116 Q58 150 88 168" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
          <path d="M80 116 Q58 150 88 168" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" />
          <path d="M160 116 Q182 150 152 168" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
          <path d="M160 116 Q182 150 152 168" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" />
          <rect x="80" y="138" width="80" height="52" rx="8" fill={INK} />
          <rect x="86" y="144" width="68" height="40" rx="4" fill="#0B3A8E" />
          <path d="M86 157 H154 M86 171 H154 M103 144 V184 M120 144 V184 M137 144 V184" stroke="#4EB4FF" strokeWidth="1" opacity="0.35" />
          <path d="M92 178 L92 162 L110 162 L110 150 L132 150 L132 168 L148 168" fill="none" stroke="#2CCFA8" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="148" cy="168" r="3.5" fill="#FF6B4A" className="anim-blink" style={{ animationDuration: "1s" }} />
          <circle cx="84" cy="168" r="10" fill="#fff" stroke={INK} strokeWidth="4" />
          <circle cx="156" cy="168" r="10" fill="#fff" stroke={INK} strokeWidth="4" />
        </g>
      ) : (
        <g>
          <path d="M80 116 Q60 150 84 174" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
          <path d="M80 116 Q60 150 84 174" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" />
          <circle cx="84" cy="176" r="10" fill="#fff" stroke={INK} strokeWidth="4" />
          <g className="anim-wave">
            <path d="M160 118 Q192 104 198 70" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
            <path d="M160 118 Q192 104 198 70" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" />
            <circle cx="199" cy="64" r="11" fill="#fff" stroke={INK} strokeWidth="4" />
          </g>
        </g>
      )}

      {/* helmet */}
      <g stroke={INK} strokeWidth="4">
        <path d="M150 24 L162 6" strokeLinecap="round" />
        <circle cx="163" cy="5" r="5" fill="#FF6B4A" className="anim-blink" />
        <circle cx="64" cy="72" r="11" fill="#FFB627" />
        <circle cx="176" cy="72" r="11" fill="#FFB627" />
        <circle cx="120" cy="70" r="56" fill="#fff" />
        <rect x="76" y="42" width="88" height="60" rx="30" fill={`url(#${id})`} />
      </g>
      <path d="M92 58 Q100 50 112 50" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <circle cx="146" cy="84" r="4" fill="#fff" opacity="0.6" />
    </svg>
  );
}

// fixed star field (no randomness, so server and client render the same)
const STARS = [
  [6, 10, 1.6], [14, 34, 1.1], [22, 8, 1.3], [31, 22, 1], [38, 6, 1.8], [47, 30, 1.1], [55, 12, 1.4],
  [63, 26, 1], [71, 5, 1.5], [80, 18, 1.1], [90, 9, 1.7], [95, 30, 1.2], [9, 52, 1.2], [18, 66, 1],
  [86, 46, 1.4], [93, 60, 1], [4, 76, 1.3], [27, 48, 0.9], [74, 38, 1],
];

/* Small ground rover with a LiDAR mast, for the planet surface. */
export function Rover({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden>
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M60 30 V12" strokeLinecap="round" />
        <rect x="50" y="4" width="20" height="9" rx="3" fill="#4EB4FF" />
        <rect x="24" y="22" width="44" height="8" rx="2" fill="#FFB627" />
        <rect x="18" y="30" width="84" height="26" rx="9" fill="#fff" />
        <rect x="74" y="36" width="20" height="12" rx="3" fill="#0B3A8E" />
        <circle cx="84" cy="42" r="3" fill="#2CCFA8" className="anim-blink" />
        <path d="M26 40 H62" stroke="#FF6B4A" strokeWidth="4" strokeLinecap="round" />
        <g className="anim-wheel"><circle cx="32" cy="62" r="11" fill={INK} /><path d="M32 54 V70 M24 62 H40" stroke="#7C849A" strokeWidth="2.5" /></g>
        <g className="anim-wheel"><circle cx="60" cy="62" r="11" fill={INK} /><path d="M60 54 V70 M52 62 H68" stroke="#7C849A" strokeWidth="2.5" /></g>
        <g className="anim-wheel"><circle cx="88" cy="62" r="11" fill={INK} /><path d="M88 54 V70 M80 62 H96" stroke="#7C849A" strokeWidth="2.5" /></g>
      </g>
    </svg>
  );
}

/* Satellite with solar panels. */
export function Satellite({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden>
      <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <rect x="4" y="18" width="36" height="24" rx="3" fill="#4EB4FF" />
        <path d="M16 18 V42 M28 18 V42 M4 30 H40" strokeWidth="1.6" />
        <rect x="80" y="18" width="36" height="24" rx="3" fill="#4EB4FF" />
        <path d="M92 18 V42 M104 18 V42 M80 30 H116" strokeWidth="1.6" />
        <path d="M40 30 H80" />
        <rect x="48" y="16" width="24" height="28" rx="5" fill="#FFB627" />
        <path d="M60 16 V6" strokeLinecap="round" />
        <circle cx="60" cy="5" r="3.5" fill="#FF6B4A" className="anim-blink" />
      </g>
    </svg>
  );
}

/* One layer that shifts with the mouse; depth sets how far. */
function Layer({ depth, className = "", children }: { depth: number; className?: string; children: React.ReactNode }) {
  return (
    <div
      className={`absolute transition-transform duration-300 ease-out ${className}`}
      style={{ transform: `translate(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth}px))` }}
    >
      {children}
    </div>
  );
}

/* The hero scene: blue space, planets, a satellite, the astronaut with a ground-station tablet,
   an autonomous drone scanning with LiDAR, and a rover on the planet. Moves with the mouse. */
export function SpaceScene({ className = "" }: { className?: string }) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const onLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--mx", "0");
    e.currentTarget.style.setProperty("--my", "0");
  };
  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative overflow-hidden ${className}`}
      style={{ background: "radial-gradient(120% 90% at 30% 10%, #2E86F0 0%, #1556C4 50%, #0B3A8E 100%)" }}
    >
      <Layer depth={-6} className="inset-0">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
          {STARS.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r * 0.35} fill="#fff" className="anim-twinkle" style={{ animationDelay: `${(i % 7) * 0.45}s` }} />
          ))}
        </svg>
      </Layer>
      {/* ringed planet */}
      <Layer depth={-14} className="right-[4%] top-[5%] w-[26%]">
        <svg viewBox="0 0 140 80" className="anim-float" style={{ animationDuration: "7s" }} aria-hidden>
          <circle cx="70" cy="40" r="28" fill="#FF6B4A" stroke={INK} strokeWidth="4" />
          <path d="M50 30 Q70 25 90 33" fill="none" stroke="#FF9A7E" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="70" cy="43" rx="58" ry="12" fill="none" stroke="#FFB627" strokeWidth="5" transform="rotate(-14 70 43)" />
        </svg>
      </Layer>
      {/* moon */}
      <Layer depth={-10} className="left-[10%] top-[8%] w-[9%]">
        <svg viewBox="0 0 40 40" className="anim-float" style={{ animationDuration: "6s", animationDelay: "-2s" }} aria-hidden>
          <circle cx="20" cy="20" r="16" fill="#2CCFA8" stroke={INK} strokeWidth="3.5" />
          <circle cx="15" cy="15" r="3.5" fill="#1FA888" />
          <circle cx="25" cy="25" r="2.5" fill="#1FA888" />
        </svg>
      </Layer>
      {/* satellite */}
      <Layer depth={-18} className="right-[6%] top-[40%] w-[20%]">
        <div className="anim-float" style={{ animationDuration: "8s", animationDelay: "-3s" }}>
          <Satellite className="rotate-[-12deg]" />
        </div>
      </Layer>
      {/* home planet */}
      <Layer depth={4} className="inset-x-[-4%] bottom-[-4%] top-auto h-[34%]">
        <svg viewBox="0 0 540 160" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
          <path d="M0 160 L0 70 Q270 -20 540 70 L540 160 Z" fill="#4EB4FF" stroke={INK} strokeWidth="5" />
          <path d="M40 120 Q90 70 170 84 Q210 92 200 118 Q120 140 40 130 Z" fill="#2CCFA8" />
          <path d="M340 60 Q400 40 460 66 Q480 84 450 98 Q400 104 360 88 Q330 74 340 60 Z" fill="#2CCFA8" />
          <path d="M240 38 Q280 32 292 48 Q270 60 240 54 Z" fill="#2CCFA8" />
        </svg>
      </Layer>
      {/* rover on the surface */}
      <Layer depth={6} className="left-[9%] top-[71%] w-[19%]">
        <div className="anim-rover">
          <Rover />
        </div>
      </Layer>
      {/* astronaut */}
      <Layer depth={8} className="left-[31%] top-[32%] w-[38%]">
        <div className="anim-float">
          <Astronaut />
        </div>
      </Layer>
      {/* autonomous drone with LiDAR scan rings */}
      <Layer depth={20} className="left-[9%] top-[30%] w-[22%]">
        <div className="relative">
          <Drone />
          <span className="anim-scan absolute left-1/2 top-[30%] aspect-square w-[70%] -translate-x-1/2 rounded-full border-2 border-mint/80" />
          <span className="anim-scan absolute left-1/2 top-[30%] aspect-square w-[70%] -translate-x-1/2 rounded-full border-2 border-mint/80" style={{ animationDelay: "1.2s" }} />
        </div>
      </Layer>
    </div>
  );
}

/* Small planet marker used in section labels. */
export function Planet({ color = "#FF6B4A", className = "" }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden>
      <circle cx="14" cy="14" r="8" fill={color} stroke={INK} strokeWidth="2.5" />
      <ellipse cx="14" cy="15" rx="13" ry="4" fill="none" stroke={INK} strokeWidth="2.5" transform="rotate(-18 14 15)" />
    </svg>
  );
}

/* Full-width hero banner: the scene spans the page; text sits on the left (children),
   characters stand on a wide planet curve on the right. Moves with the mouse. */
export function HeroBanner({ children }: { children: React.ReactNode }) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const onLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--mx", "0");
    e.currentTarget.style.setProperty("--my", "0");
  };
  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative isolate overflow-hidden border-b-[3px] border-ink"
      style={{ background: "linear-gradient(180deg, #0B4F96 0%, #1673C9 55%, #2E9BE8 100%)" }}
    >
      {/* stars, faded out behind the text so it stays readable */}
      <Layer depth={-5} className="inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent_55%,black_75%)] md:[mask-image:linear-gradient(to_right,transparent_48%,black_62%)]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
          {STARS.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y * 0.8} r={r * 0.22} fill="#fff" className="anim-twinkle" style={{ animationDelay: `${(i % 7) * 0.45}s` }} />
          ))}
          {STARS.map(([x, y, r], i) => (
            <circle key={`b${i}`} cx={(x + 47) % 100} cy={(y * 0.7 + 9) % 60} r={r * 0.16} fill="#fff" className="anim-twinkle" style={{ animationDelay: `${(i % 5) * 0.6}s` }} />
          ))}
        </svg>
      </Layer>
      {/* ringed planet + moon + satellite */}
      <Layer depth={-14} className="-z-10 right-[3%] top-[5%] hidden w-[clamp(70px,7vw,110px)] sm:block">
        <svg viewBox="0 0 140 80" className="anim-float" style={{ animationDuration: "7s" }} aria-hidden>
          <circle cx="70" cy="40" r="28" fill="#FF6B4A" stroke={INK} strokeWidth="4" />
          <path d="M50 30 Q70 25 90 33" fill="none" stroke="#FF9A7E" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="70" cy="43" rx="58" ry="12" fill="none" stroke="#FFB627" strokeWidth="5" transform="rotate(-14 70 43)" />
        </svg>
      </Layer>
      <Layer depth={-10} className="-z-10 left-[3%] bottom-[96px] hidden w-[clamp(28px,2.4vw,40px)] lg:block">
        <svg viewBox="0 0 40 40" className="anim-float" style={{ animationDuration: "6s" }} aria-hidden>
          <circle cx="20" cy="20" r="16" fill="#2CCFA8" stroke={INK} strokeWidth="3.5" />
          <circle cx="15" cy="15" r="3.5" fill="#1FA888" />
          <circle cx="25" cy="25" r="2.5" fill="#1FA888" />
        </svg>
      </Layer>
      <Layer depth={-18} className="-z-10 left-[30%] top-[8%] hidden w-[clamp(60px,6vw,96px)] lg:block">
        <div className="anim-float" style={{ animationDuration: "8s", animationDelay: "-3s" }}>
          <Satellite className="rotate-[-12deg]" />
        </div>
      </Layer>
      {/* wide planet curve */}
      <Layer depth={3} className="-z-10 inset-x-[-3%] bottom-[-2px] h-[64px] md:h-[80px]">
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
          <path d="M0 200 L0 64 Q720 16 1440 64 L1440 200 Z" fill="#7FD0FF" stroke={INK} strokeWidth="5" vectorEffect="non-scaling-stroke" />
          <path d="M80 170 Q160 110 300 122 Q360 130 345 165 Q220 190 80 182 Z" fill="#2CCFA8" />
          <path d="M980 70 Q1080 44 1190 74 Q1225 96 1180 118 Q1090 126 1020 106 Q960 90 980 70 Z" fill="#2CCFA8" />
          <path d="M620 40 Q690 30 712 54 Q676 72 622 62 Z" fill="#2CCFA8" />
        </svg>
      </Layer>
      {/* characters on the right, standing on the curve */}
      <Layer depth={6} className="-z-10 bottom-[40px] left-[8%] w-[clamp(56px,5vw,80px)] md:bottom-[50px]">
        <div className="anim-rover">
          <Rover />
        </div>
      </Layer>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,38,84,0.55)_0%,rgba(6,38,84,0)_60%)] md:bg-[linear-gradient(90deg,rgba(6,38,84,0.6)_0%,rgba(6,38,84,0.35)_35%,rgba(6,38,84,0)_58%)]" />
      {children}
    </div>
  );
}
