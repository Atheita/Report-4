import React from 'react';

export const PaperLogicFlowchartDiagram: React.FC = () => {
  return (
    <figure className="w-full h-full flex flex-col justify-center">
      <svg
        viewBox="0 0 960 440"
        className="w-full h-auto max-h-full rounded-lg border border-slate-200 bg-[#F8FAFC] shadow-sm"
        role="img"
        aria-label="Flowchart adaptasi modulasi radar SAR: Input Tingkat Clutter, Keputusan Pilih LFM atau NLFM, Output Kontras Citra SAR Meningkat"
      >
        <defs>
          <linearGradient id="flowGrad1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1D84B5" />
            <stop offset="100%" stopColor="#D99B26" />
          </linearGradient>
          <linearGradient id="flowGrad2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D99B26" />
            <stop offset="100%" stopColor="#2E9E6B" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="960" height="440" fill="#F8FAFC" />

        {/* Subtle geometric blueprint grid */}
        <g stroke="#E2E8F0" strokeWidth="1" opacity="0.55">
          <line x1="0" y1="110" x2="960" y2="110" />
          <line x1="0" y1="220" x2="960" y2="220" />
          <line x1="0" y1="330" x2="960" y2="330" />
          <line x1="160" y1="0" x2="160" y2="440" />
          <line x1="480" y1="0" x2="480" y2="440" />
          <line x1="800" y1="0" x2="800" y2="440" />
        </g>

        {/* Title */}
        <text
          x="480"
          y="36"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="19"
          fontWeight="800"
          fill="#0F172A"
        >
          FLOWCHART ADAPTASI MODULASI RADAR SAR
        </text>
        <text x="480" y="58" textAnchor="middle" fontSize="13" fill="#475569">
          Peningkatan Kontras Citra Berdasarkan Tingkat Clutter
        </text>

        {/* BOX 1: INPUT */}
        <g transform="translate(32, 108)">
          <rect x="0" y="0" width="230" height="232" rx="10" fill="#EAF5FB" stroke="#1D84B5" strokeWidth="2.4" />
          <rect x="8" y="8" width="214" height="216" rx="7" fill="none" stroke="#38A3D1" strokeWidth="1.2" />
          <rect x="52" y="-14" width="126" height="28" rx="6" fill="#2388B8" />
          <text x="115" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">
            INPUT
          </text>

          <text x="115" y="46" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0F172A">
            Tingkat Clutter
          </text>

          {/* Radar Dish + Level Bars Icon */}
          <g transform="translate(76, 72)">
            <path d="M 10 24 C 24 12 40 24 28 38 Z" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
            <line x1="20" y1="30" x2="14" y2="46" stroke="#334155" strokeWidth="2" />
            <line x1="20" y1="30" x2="28" y2="46" stroke="#334155" strokeWidth="2" />
            <path d="M 30 12 A 14 14 0 0 1 42 26" fill="none" stroke="#0284C7" strokeWidth="1.8" />
            <path d="M 34 6 A 20 20 0 0 1 50 24" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
            {/* Signal bars */}
            <rect x="48" y="38" width="5" height="8" rx="1" fill="#334155" />
            <rect x="56" y="32" width="5" height="14" rx="1" fill="#334155" />
            <rect x="64" y="25" width="5" height="21" rx="1" fill="#334155" />
            <rect x="72" y="18" width="5" height="28" rx="1" fill="#334155" />
          </g>

          <text x="115" y="162" textAnchor="middle" fontSize="11.5" fill="#1E293B">
            Evaluasi tingkat gangguan
          </text>
          <text x="115" y="179" textAnchor="middle" fontSize="11.5" fill="#1E293B">
            clutter pada area target
          </text>
          <text x="115" y="196" textAnchor="middle" fontSize="11.5" fill="#1E293B">
            (Rendah s.d. Tinggi)
          </text>
        </g>

        {/* Arrow 1 -> 2 */}
        <path d="M 266 218 L 320 218 L 320 205 L 344 224 L 320 243 L 320 230 L 266 230 Z" fill="url(#flowGrad1)" />
        <rect x="278" y="246" width="58" height="34" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <text x="307" y="261" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">
          Proses
        </text>
        <text x="307" y="273" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">
          Analisis
        </text>

        {/* BOX 2: KEPUTUSAN (Diamond-accented frame) */}
        <g transform="translate(348, 92)">
          {/* Outer rotated diamond accent */}
          <polygon points="132,-16 276,132 132,280 -12,132" fill="#FEF3C7" stroke="#D99B26" strokeWidth="2" />
          <rect x="14" y="16" width="236" height="232" rx="10" fill="#FFF7DF" stroke="#D99B26" strokeWidth="2.4" />
          <rect x="22" y="24" width="220" height="216" rx="7" fill="none" stroke="#EAB308" strokeWidth="1.2" />

          <rect x="54" y="2" width="156" height="28" rx="6" fill="#D49B2B" />
          <text x="132" y="21" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">
            KEPUTUSAN
          </text>

          <text x="132" y="62" textAnchor="middle" fontSize="15.5" fontWeight="800" fill="#0F172A">
            Pilih LFM atau NLFM
          </text>

          {/* Waveform Split Icon */}
          <g transform="translate(76, 82)" stroke="#334155" strokeWidth="1.6" fill="none">
            <path d="M 4 22 Q 10 8 16 22 T 28 22 T 40 22" />
            <path d="M 44 22 C 54 22 52 8 64 8" />
            <path d="M 44 22 C 54 22 52 36 64 36" />
            <polyline points="60,4 65,8 60,12" />
            <polyline points="60,32 65,36 60,40" />
            {/* LFM top curve */}
            <path d="M 70 8 Q 76 0 82 8 T 94 8 T 106 8" stroke="#1D4ED8" strokeWidth="1.8" />
            {/* NLFM bottom curve */}
            <path d="M 70 36 Q 74 27 78 36 T 86 36 T 94 36 T 102 36" stroke="#B45309" strokeWidth="1.8" />
          </g>

          <text x="32" y="156" fontSize="10.8" fill="#1E293B">
            • LFM (Linear Frequency
          </text>
          <text x="41" y="171" fontSize="10.8" fill="#1E293B">
            Modulation) jika clutter rendah
          </text>
          <text x="32" y="192" fontSize="10.8" fill="#1E293B">
            • NLFM (Non-Linear Frequency
          </text>
          <text x="41" y="207" fontSize="10.8" fill="#1E293B">
            Modulation) jika clutter tinggi
          </text>
        </g>

        {/* Arrow 2 -> 3 */}
        <path d="M 616 218 L 670 218 L 670 205 L 694 224 L 670 243 L 670 230 L 616 230 Z" fill="url(#flowGrad2)" />
        <rect x="624" y="246" width="64" height="34" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <text x="656" y="261" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">
          Hasil
        </text>
        <text x="656" y="273" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">
          Modulasi
        </text>

        {/* BOX 3: OUTPUT */}
        <g transform="translate(698, 108)">
          <rect x="0" y="0" width="230" height="232" rx="10" fill="#E8F8EF" stroke="#2E9E6B" strokeWidth="2.4" />
          <rect x="8" y="8" width="214" height="216" rx="7" fill="none" stroke="#34D399" strokeWidth="1.2" />
          <rect x="52" y="-14" width="126" height="28" rx="6" fill="#2E9E6B" />
          <text x="115" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">
            OUTPUT
          </text>

          <text x="115" y="42" textAnchor="middle" fontSize="15.5" fontWeight="800" fill="#0F172A">
            Kontras Citra SAR
          </text>
          <text x="115" y="61" textAnchor="middle" fontSize="15.5" fontWeight="800" fill="#0F172A">
            Meningkat
          </text>

          {/* SAR Target Reticle Icon */}
          <g transform="translate(90, 82)">
            <rect x="0" y="0" width="50" height="50" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <circle cx="25" cy="25" r="18" fill="none" stroke="#334155" strokeWidth="1.5" />
            <circle cx="25" cy="25" r="11" fill="none" stroke="#334155" strokeWidth="1.4" />
            <circle cx="25" cy="25" r="4" fill="#059669" />
            <line x1="25" y1="4" x2="25" y2="46" stroke="#475569" strokeWidth="1.2" />
            <line x1="4" y1="25" x2="46" y2="25" stroke="#475569" strokeWidth="1.2" />
          </g>

          <text x="115" y="162" textAnchor="middle" fontSize="11.2" fill="#1E293B">
            Peningkatan kualitas visual dan
          </text>
          <text x="115" y="179" textAnchor="middle" fontSize="11.2" fill="#1E293B">
            deteksi target pada citra SAR
          </text>
          <text x="115" y="196" textAnchor="middle" fontSize="11.2" fill="#1E293B">
            (Enhanced SAR Contrast)
          </text>
        </g>

        {/* Bottom Principle Bar */}
        <rect x="52" y="384" width="856" height="40" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        <text x="480" y="409" textAnchor="middle" fontSize="11.8" fill="#1E293B">
          <tspan fontWeight="800" fill="#0F172A">Prinsip:</tspan> Pemilihan bentuk gelombang (LFM vs NLFM) yang adaptif terhadap clutter meminimalkan sidelobe dan memaksimalkan kontras citra SAR.
        </text>
      </svg>
    </figure>
  );
};
