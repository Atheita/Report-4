import React from 'react';

export const RadarClutterDiagram: React.FC = () => {
  return (
    <figure className="w-full h-full flex flex-col justify-center">
      <svg
        viewBox="0 0 960 440"
        className="w-full h-auto max-h-full rounded-lg border border-slate-200 bg-[#F4F7FB] shadow-sm"
        role="img"
        aria-label="Diagram sederhana Target versus Clutter pada Radar"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFF5FC" />
            <stop offset="70%" stopColor="#E1ECF8" />
            <stop offset="100%" stopColor="#D6E5F5" />
          </linearGradient>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82C4" />
            <stop offset="55%" stopColor="#2663A0" />
            <stop offset="100%" stopColor="#1B498A" />
          </linearGradient>
          <linearGradient id="cliffGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7A8699" />
            <stop offset="100%" stopColor="#4B5565" />
          </linearGradient>
          <marker
            id="arrowAmber"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#D97706" />
          </marker>
          <marker
            id="arrowCoral"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#DC2626" />
          </marker>
        </defs>

        {/* Background Sky */}
        <rect x="0" y="0" width="960" height="440" fill="url(#skyGrad)" />

        {/* Header Banner */}
        <text
          x="480"
          y="34"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="18"
          fontWeight="800"
          fill="#0F294A"
          letterSpacing="0.4"
        >
          DIAGRAM SEDERHANA: TARGET vs CLUTTER PADA RADAR
        </text>

        {/* Sea Region */}
        <path
          d="M 190 278 Q 245 264 300 278 T 410 278 T 520 278 T 630 278 T 740 278 T 850 278 T 960 278 L 960 365 L 190 365 Z"
          fill="url(#seaGrad)"
        />
        {/* Secondary wave crest highlights */}
        <path
          d="M 225 294 Q 260 282 295 294 T 365 294 T 435 294 T 505 294 T 575 294"
          fill="none"
          stroke="#93C5FD"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 260 314 Q 295 304 330 314 T 400 314 T 470 314 T 540 314"
          fill="none"
          stroke="#BAE6FD"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Coastal Cliff */}
        <path
          d="M 0 215 L 155 215 L 195 270 L 235 365 L 0 365 Z"
          fill="url(#cliffGrad)"
        />
        <path d="M 0 215 L 155 215 L 170 228 L 0 228 Z" fill="#65A30D" opacity="0.72" />

        {/* Radar Tower & Dish */}
        <g transform="translate(88, 128)">
          <rect x="-12" y="42" width="24" height="45" rx="2" fill="#334155" />
          <line x1="-10" y1="44" x2="10" y2="84" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="10" y1="44" x2="-10" y2="84" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="-24" y="84" width="48" height="7" rx="2" fill="#1E293B" />
          {/* Parabolic dish */}
          <g transform="rotate(-14 0 22)">
            <path
              d="M -18 0 C 12 6 12 38 -18 44 Z"
              fill="#F8FAFC"
              stroke="#1E3A8A"
              strokeWidth="2.5"
            />
            <line x1="4" y1="22" x2="25" y2="22" stroke="#1E3A8A" strokeWidth="2.5" />
            <circle cx="27" cy="22" r="4" fill="#0284C7" />
          </g>
        </g>

        {/* Radar Labels */}
        <rect x="26" y="76" width="144" height="40" rx="5" fill="#1B498A" />
        <text
          x="98"
          y="94"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#FFFFFF"
        >
          RADAR
        </text>
        <text
          x="98"
          y="109"
          textAnchor="middle"
          fontSize="10.5"
          fill="#DBEAFE"
        >
          (Pemancar &amp; Penerima)
        </text>

        {/* Transmitted Signal Arcs (Cyan translucent beams) */}
        <g fill="none" stroke="#0EA5E9" strokeLinecap="round">
          <path d="M 136 128 A 70 70 0 0 1 152 195" strokeWidth="2.5" opacity="0.7" />
          <path d="M 164 114 A 110 110 0 0 1 186 214" strokeWidth="2.5" opacity="0.55" />
          <path d="M 196 98 A 152 152 0 0 1 226 234" strokeWidth="2.5" opacity="0.45" />
          <path d="M 232 82 A 196 196 0 0 1 268 252" strokeWidth="2.5" opacity="0.35" />
        </g>
        <text x="275" y="92" fontSize="13" fontWeight="700" fill="#0369A1">
          Sinyal Pancaran
        </text>
        <text x="275" y="107" fontSize="11" fill="#0284C7">
          (Radar Transmitted Signal)
        </text>

        {/* Solid Directed Arrow: Radar <-> Target Ship */}
        <line
          x1="138"
          y1="150"
          x2="725"
          y2="232"
          stroke="#D97706"
          strokeWidth="3.2"
          markerEnd="url(#arrowAmber)"
          markerStart="url(#arrowAmber)"
        />
        <rect x="442" y="144" width="194" height="38" rx="5" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="539" y="160" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#92400E">
          Pantulan Target
        </text>
        <text x="539" y="174" textAnchor="middle" fontSize="10.5" fill="#B45309">
          (Panah Lurus Terarah)
        </text>

        {/* Target Ship on Right */}
        <g transform="translate(740, 206)">
          {/* Hull */}
          <path d="M 0 58 L 155 58 L 175 40 L -14 40 Z" fill="#1E293B" />
          <path d="M -8 40 L 168 40 L 160 32 L -4 32 Z" fill="#DC2626" />
          {/* Deck & Bridge */}
          <rect x="26" y="14" width="84" height="18" rx="2" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="42" y="0" width="44" height="14" rx="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="52" y="4" width="24" height="5" fill="#38BDF8" />
          {/* Mast */}
          <line x1="64" y1="0" x2="64" y2="-16" stroke="#334155" strokeWidth="2.2" />
          <line x1="56" y1="-9" x2="72" y2="-9" stroke="#334155" strokeWidth="1.8" />
        </g>

        {/* Target Label Badge */}
        <rect x="752" y="114" width="128" height="42" rx="5" fill="#D97706" />
        <text x="816" y="132" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#FFFFFF">
          TARGET
        </text>
        <text x="816" y="147" textAnchor="middle" fontSize="11" fill="#FEF3C7">
          (Kapal)
        </text>

        {/* Scattered Coral-Red Clutter Arrows off Ocean Waves */}
        <g stroke="#DC2626" strokeWidth="2.3" strokeDasharray="6 4" fill="none">
          {/* Incident wave rays */}
          <line x1="138" y1="168" x2="310" y2="274" markerEnd="url(#arrowCoral)" />
          <line x1="142" y1="176" x2="430" y2="274" markerEnd="url(#arrowCoral)" />
          {/* Random scattered bounces */}
          <line x1="312" y1="272" x2="255" y2="210" markerEnd="url(#arrowCoral)" />
          <line x1="322" y1="272" x2="345" y2="198" markerEnd="url(#arrowCoral)" />
          <line x1="432" y1="272" x2="405" y2="195" markerEnd="url(#arrowCoral)" />
          <line x1="442" y1="272" x2="525" y2="220" markerEnd="url(#arrowCoral)" />
          <line x1="548" y1="272" x2="598" y2="212" markerEnd="url(#arrowCoral)" />
        </g>

        {/* Clutter Scatter Callout */}
        <rect x="275" y="218" width="218" height="38" rx="5" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.4" />
        <text x="384" y="234" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#991B1B">
          Pantulan Acak / Hamburan Clutter
        </text>
        <text x="384" y="248" textAnchor="middle" fontSize="10" fill="#B91C1C">
          (Beberapa Panah Acak)
        </text>

        {/* Clutter Ocean Label */}
        <rect x="335" y="324" width="212" height="32" rx="5" fill="#0F294A" opacity="0.9" />
        <text x="441" y="344" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">
          CLUTTER (Ombak / Gelombang Laut)
        </text>

        {/* Unclipped Bottom Legend Box */}
        <rect x="20" y="376" width="920" height="54" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="34" y="388" width="12" height="12" rx="2" fill="#D97706" />
        <text x="54" y="399" fontSize="12" fill="#1E293B">
          <tspan fontWeight="700" fill="#B45309">TARGET:</tspan> Objek yang ingin dideteksi (memantulkan sinyal lurus terarah kembali ke radar).
        </text>
        <rect x="34" y="408" width="12" height="12" rx="2" fill="#DC2626" />
        <text x="54" y="419" fontSize="12" fill="#1E293B">
          <tspan fontWeight="700" fill="#B91C1C">CLUTTER:</tspan> Pantulan acak/gangguan dari lingkungan (ombak laut memantulkan sinyal ke segala arah).
        </text>
      </svg>
    </figure>
  );
};
