import React from 'react';

export const SummaryChecklistVisual: React.FC = () => {
  return (
    <figure className="w-full h-full flex flex-col justify-center">
      <svg
        viewBox="0 0 960 340"
        className="w-full h-auto max-h-full rounded-lg border border-slate-200 bg-[#F8FAFC] shadow-sm"
        role="img"
        aria-label="Ringkasan visual fondasi clutter menuju kontras citra SAR"
      >
        <rect x="0" y="0" width="960" height="340" fill="#F8FAFC" />

        <text
          x="480"
          y="34"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="16.5"
          fontWeight="800"
          fill="#0F294A"
        >
          RINGKASAN VISUAL: FONDASI TEORI CLUTTER DALAM SAR
        </text>

        {/* 4 Structured Cards */}
        {[
          {
            num: '1',
            title: 'Clutter ≠ Noise',
            line1: 'Pantulan lingkungan',
            line2: 'saat radar memancar',
            color: '#1D4ED8',
            bg: '#EFF6FF',
            border: '#93C5FD',
          },
          {
            num: '2',
            title: 'Homogen vs Heterogen',
            line1: 'Tekstur seragam vs',
            line2: 'spiky clutter bervariasi',
            color: '#0F766E',
            bg: '#F0FDFA',
            border: '#5EEAD4',
          },
          {
            num: '3',
            title: 'Metrik σ⁰, SCR, CNR',
            line1: 'Mengukur keparahan',
            line2: 'pantulan dan dominasi clutter',
            color: '#B45309',
            bg: '#FFFBEB',
            border: '#FCD34D',
          },
          {
            num: '4',
            title: 'Seleksi Waveform',
            line1: 'LFM / NLFM adaptif →',
            line2: 'Kontras citra SAR meningkat',
            color: '#047857',
            bg: '#ECFDF5',
            border: '#6EE7B7',
          },
        ].map((card, i) => {
          const x = 30 + i * 230;
          return (
            <g key={card.num} transform={`translate(${x}, 62)`}>
              <rect x="0" y="0" width="210" height="196" rx="8" fill={card.bg} stroke={card.border} strokeWidth="1.8" />
              {/* Check badge */}
              <rect x="16" y="16" width="32" height="32" rx="6" fill={card.color} />
              <path d="M 24 32 L 30 38 L 41 26" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <text x="192" y="38" textAnchor="end" fontSize="14" fontWeight="800" fill={card.color}>
                0{card.num}
              </text>

              <text x="16" y="82" fontSize="14" fontWeight="800" fill="#0F172A">
                {card.title}
              </text>
              <line x1="16" y1="96" x2="194" y2="96" stroke={card.border} strokeWidth="1.2" />
              <text x="16" y="122" fontSize="11.8" fill="#334155">
                {card.line1}
              </text>
              <text x="16" y="142" fontSize="11.8" fill="#334155">
                {card.line2}
              </text>

              {i < 3 && (
                <path
                  d="M 212 96 L 224 96 L 224 90 L 230 99 L 224 108 L 224 102 L 212 102 Z"
                  fill="#64748B"
                />
              )}
            </g>
          );
        })}

        {/* Bottom synthesis banner */}
        <rect x="30" y="280" width="900" height="42" rx="6" fill="#1B498A" />
        <text x="480" y="305" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">
          Pemahaman Metrik Clutter  →  Strategi Seleksi Adaptif Waveform  →  Kontras Citra SAR Optimal
        </text>
      </svg>
    </figure>
  );
};
