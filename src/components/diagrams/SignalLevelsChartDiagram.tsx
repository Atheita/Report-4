import React from 'react';

export const SignalLevelsChartDiagram: React.FC = () => {
  return (
    <figure className="w-full h-full flex flex-col justify-center">
      <svg
        viewBox="0 0 960 470"
        className="w-full h-auto max-h-full rounded-lg border border-slate-700 bg-[#0D1E31] shadow-sm"
        role="img"
        aria-label="Grafik perbandingan kekuatan sinyal radar: Clutter 55 dB, Target 18 dB, dan Noise Floor 5 dB"
      >
        <rect x="0" y="0" width="960" height="470" fill="#0D1E31" />

        {/* Header */}
        <text
          x="480"
          y="28"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="16.5"
          fontWeight="800"
          fill="#FFFFFF"
        >
          PERBANDINGAN KEKUATAN SINYAL RADAR: TARGET, CLUTTER &amp; NOISE
        </text>
        <text x="480" y="46" textAnchor="middle" fontSize="11.5" fill="#94A3B8">
          Visualisasi Kondisi SCR Rendah (Low SCR) &amp; CNR Tinggi (High CNR)
        </text>

        {/* Chart Area Background */}
        <rect x="86" y="64" width="844" height="278" rx="6" fill="#091625" stroke="#1E3A5F" strokeWidth="1.2" />

        {/* Y-Axis Label */}
        <text
          x="32"
          y="204"
          textAnchor="middle"
          transform="rotate(-90 32 204)"
          fontSize="11.5"
          fontWeight="600"
          fill="#CBD5E1"
        >
          Kekuatan Sinyal / Amplitudo (dB)
        </text>

        {/* Y-Axis Gridlines (0 to 60 dB: y=322 is 0dB, y=82 is 60dB -> 4px per dB) */}
        {[0, 10, 20, 30, 40, 50, 60].map((db) => {
          const y = 322 - db * 4;
          return (
            <g key={db}>
              <line x1="86" y1={y} x2="930" y2={y} stroke="#1E3A5F" strokeWidth="1" strokeDasharray={db === 0 ? undefined : '4 4'} />
              <text x="76" y={y + 4} textAnchor="end" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fill="#94A3B8">
                {db === 0 ? '0' : `${db} dB`}
              </text>
            </g>
          );
        })}

        {/* Noise Floor Grass Waveform (~5 dB -> y=302) */}
        <path
          d="M 88 308 L 106 303 L 124 311 L 142 301 L 160 310 L 178 302 L 196 312 L 214 303 L 232 309 L 250 301 L 268 310 L 286 302 L 304 311 L 322 303 L 340 309 L 358 302 L 376 312 L 394 303 L 412 310 L 430 301 L 448 311 L 466 302 L 484 309 L 502 303 L 520 311 L 538 302 L 556 310 L 574 303 L 592 312 L 610 301 L 628 309 L 646 303 L 664 311 L 682 302 L 700 310 L 718 303 L 736 311 L 754 302 L 772 309 L 790 303 L 808 310 L 826 301 L 844 311 L 862 303 L 880 309 L 898 302 L 928 308 L 928 322 L 88 322 Z"
          fill="#EF4444"
          opacity="0.22"
        />
        <line x1="86" y1="302" x2="930" y2="302" stroke="#EF4444" strokeWidth="2.2" strokeDasharray="7 5" />
        <rect x="646" y="279" width="272" height="20" rx="4" fill="#7F1D1D" stroke="#F87171" strokeWidth="1" />
        <text x="782" y="293" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FECACA">
          GARIS BATAS NOISE (Noise Floor) ~5 dB
        </text>

        {/* CLUTTER BAR (55 dB -> height = 220px, y = 102) */}
        <defs>
          <linearGradient id="clutterBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="targetBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>

        <rect x="175" y="102" width="136" height="220" rx="4" fill="url(#clutterBarGrad)" stroke="#FCD34D" strokeWidth="1.5" />
        <rect x="179" y="74" width="128" height="22" rx="4" fill="#78350F" stroke="#FBBF24" strokeWidth="1" />
        <text x="243" y="89" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#FEF3C7">
          CLUTTER (55 dB)
        </text>
        <text x="243" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
          Sangat Tinggi /
        </text>
        <text x="243" y="143" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
          Dominan
        </text>
        {/* Wave icon inside clutter bar */}
        <path
          d="M 210 198 Q 226 184 243 198 T 276 198 M 210 214 Q 226 200 243 214 T 276 214"
          fill="none"
          stroke="#FEF3C7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* TARGET BAR (18 dB -> height = 72px, y = 250) */}
        <rect x="525" y="250" width="128" height="72" rx="4" fill="url(#targetBarGrad)" stroke="#BAE6FD" strokeWidth="1.5" />
        <rect x="529" y="220" width="120" height="22" rx="4" fill="#075985" stroke="#38BDF8" strokeWidth="1" />
        <text x="589" y="235" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#E0F2FE">
          TARGET (18 dB)
        </text>
        <text x="589" y="274" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
          Kecil / Rendah
        </text>
        {/* Ship silhouette inside target bar */}
        <path d="M 564 294 L 614 294 L 606 306 L 570 306 Z" fill="#E0F2FE" />
        <rect x="578" y="286" width="22" height="8" fill="#BAE6FD" />

        {/* Vertical Ratio Bracket 1: CNR TINGGI (Noise 302 to Clutter 102) */}
        <line x1="364" y1="102" x2="364" y2="302" stroke="#34D399" strokeWidth="2.5" />
        <polygon points="364,102 358,113 370,113" fill="#34D399" />
        <polygon points="364,302 358,291 370,291" fill="#34D399" />
        <rect x="376" y="138" width="176" height="58" rx="5" fill="#064E3B" stroke="#34D399" strokeWidth="1.2" />
        <text x="464" y="156" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6EE7B7">
          CNR TINGGI
        </text>
        <text x="464" y="170" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#A7F3D0">
          (High Clutter-to-Noise Ratio)
        </text>
        <text x="464" y="186" textAnchor="middle" fontSize="10" fill="#ECFDF5">
          Clutter &gt;&gt; Noise
        </text>

        {/* Vertical Ratio Bracket 2: SCR RENDAH (Clutter 102 to Target 250) */}
        <line x1="311" y1="102" x2="704" y2="102" stroke="#FBBF24" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1="653" y1="250" x2="704" y2="250" stroke="#38BDF8" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1="696" y1="102" x2="696" y2="250" stroke="#F87171" strokeWidth="2.5" />
        <polygon points="696,102 690,113 702,113" fill="#F87171" />
        <polygon points="696,250 690,239 702,239" fill="#F87171" />
        <rect x="710" y="144" width="206" height="62" rx="5" fill="#7F1D1D" stroke="#F87171" strokeWidth="1.2" />
        <text x="813" y="162" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FECACA">
          SCR RENDAH
        </text>
        <text x="813" y="176" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#FCA5A5">
          (Low Signal-to-Clutter Ratio)
        </text>
        <text x="813" y="193" textAnchor="middle" fontSize="10" fill="#FEF2F2">
          Target &lt;&lt; Clutter (Tenggelam)
        </text>

        {/* X-Axis Bar Labels */}
        <text x="243" y="338" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FCD34D">
          CLUTTER (Hamburan Pengganggu)
        </text>
        <text x="589" y="338" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7DD3FC">
          TARGET (Kapal / Objek)
        </text>

        {/* Bottom Two Summary Legend Cards */}
        <g transform="translate(22, 362)">
          <rect x="0" y="0" width="446" height="92" rx="6" fill="#132942" stroke="#F87171" strokeWidth="1.3" />
          <text x="16" y="22" fontSize="12" fontWeight="800" fill="#FCA5A5">
            SCR RENDAH (Low SCR)
          </text>
          <text x="16" y="42" fontSize="10.8" fill="#E2E8F0">
            Sinyal target jauh lebih lemah daripada clutter lingkungan
          </text>
          <text x="16" y="59" fontSize="10.8" fill="#E2E8F0">
            (Target &lt;&lt; Clutter), sehingga pantulan target tenggelam dan
          </text>
          <text x="16" y="76" fontSize="10.8" fill="#E2E8F0">
            sangat sulit dideteksi radar.
          </text>
        </g>

        <g transform="translate(492, 362)">
          <rect x="0" y="0" width="446" height="92" rx="6" fill="#132942" stroke="#34D399" strokeWidth="1.3" />
          <text x="16" y="22" fontSize="12" fontWeight="800" fill="#6EE7B7">
            CNR TINGGI (High CNR)
          </text>
          <text x="16" y="42" fontSize="10.8" fill="#E2E8F0">
            Level clutter jauh melampaui ambang noise internal alat
          </text>
          <text x="16" y="59" fontSize="10.8" fill="#E2E8F0">
            (Clutter &gt;&gt; Noise), sehingga sistem sedang berperang
          </text>
          <text x="16" y="76" fontSize="10.8" fill="#E2E8F0">
            melawan gangguan clutter lingkungan, bukan noise thermal.
          </text>
        </g>
      </svg>
    </figure>
  );
};
