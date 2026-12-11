import React from 'react';

export const BriefFlowchartDiagram: React.FC = () => {
  return (
    <figure className="w-full h-full flex flex-col justify-center">
      <svg
        viewBox="0 0 960 360"
        className="w-full h-auto max-h-full rounded-lg border border-slate-200 bg-[#F8FAFC] shadow-sm"
        role="img"
        aria-label="Alur pengambilan keputusan waveform dalam brief penelitian berdasarkan tingkat clutter"
      >
        <defs>
          <linearGradient id="briefArrow1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="briefArrow2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="960" height="360" fill="#F8FAFC" />

        {/* Subtle grid */}
        <g stroke="#E2E8F0" strokeWidth="1" opacity="0.6">
          <line x1="0" y1="90" x2="960" y2="90" />
          <line x1="0" y1="180" x2="960" y2="180" />
          <line x1="0" y1="270" x2="960" y2="270" />
          <line x1="240" y1="0" x2="240" y2="360" />
          <line x1="480" y1="0" x2="480" y2="360" />
          <line x1="720" y1="0" x2="720" y2="360" />
        </g>

        <text
          x="480"
          y="36"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="16.5"
          fontWeight="800"
          fill="#0F294A"
        >
          ALUR KEPUTUSAN WAVEFORM DALAM BRIEF PENELITIAN
        </text>
        <text x="480" y="56" textAnchor="middle" fontSize="12" fill="#475569">
          Tingkat Clutter sebagai Variabel Dasar Pemilihan LFM dan NLFM
        </text>

        {/* STEP 1: Lihat Tingkat Clutter */}
        <g transform="translate(36, 86)">
          <rect x="0" y="0" width="246" height="202" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
          <rect x="52" y="-12" width="142" height="24" rx="5" fill="#1D4ED8" />
          <text x="123" y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
            TAHAP 1 • VARIABEL
          </text>
          <text x="123" y="42" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0F294A">
            Lihat Tingkat Clutter
          </text>
          {/* Gauge / level bars */}
          <g transform="translate(65, 62)">
            <rect x="0" y="34" width="20" height="20" rx="2" fill="#38BDF8" />
            <rect x="30" y="22" width="20" height="32" rx="2" fill="#0284C7" />
            <rect x="60" y="10" width="20" height="44" rx="2" fill="#F59E0B" />
            <rect x="90" y="0" width="20" height="54" rx="2" fill="#DC2626" />
          </g>
          <text x="123" y="148" textAnchor="middle" fontSize="11" fill="#334155">
            Evaluasi kondisi clutter
          </text>
          <text x="123" y="165" textAnchor="middle" fontSize="11" fill="#334155">
            lingkungan (Rendah vs Tinggi)
          </text>
        </g>

        {/* Arrow 1 -> 2 */}
        <path d="M 288 187 L 336 187 L 336 177 L 354 192 L 336 207 L 336 197 L 288 197 Z" fill="url(#briefArrow1)" />

        {/* STEP 2: Pilih LFM atau NLFM */}
        <g transform="translate(358, 76)">
          <rect x="0" y="0" width="244" height="222" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
          <rect x="46" y="-12" width="152" height="24" rx="5" fill="#B45309" />
          <text x="122" y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
            TAHAP 2 • KEPUTUSAN
          </text>
          <text x="122" y="38" textAnchor="middle" fontSize="15" fontWeight="800" fill="#78350F">
            Pilih LFM atau NLFM
          </text>

          {/* Branch A: Clutter Rendah -> LFM */}
          <rect x="14" y="54" width="216" height="68" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
          <text x="26" y="74" fontSize="11" fontWeight="800" fill="#1D4ED8">
            Clutter Rendah → LFM
          </text>
          <text x="26" y="91" fontSize="10.2" fill="#475569">
            Lebih simpel dan efisien
          </text>
          <path d="M 162 108 L 176 92 L 190 108 L 204 92 L 218 108" fill="none" stroke="#2563EB" strokeWidth="2" />

          {/* Branch B: Clutter Tinggi -> NLFM */}
          <rect x="14" y="134" width="216" height="72" rx="6" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="26" y="154" fontSize="11" fontWeight="800" fill="#B45309">
            Clutter Tinggi → NLFM
          </text>
          <text x="26" y="171" fontSize="10.2" fill="#475569">
            Lebih canggih menekan sidelobe
          </text>
          <path d="M 162 192 Q 176 172 190 192 T 218 192" fill="none" stroke="#D97706" strokeWidth="2" />
        </g>

        {/* Arrow 2 -> 3 */}
        <path d="M 608 187 L 656 187 L 656 177 L 674 192 L 656 207 L 656 197 L 608 197 Z" fill="url(#briefArrow2)" />

        {/* STEP 3: Citra Lebih Baik */}
        <g transform="translate(678, 86)">
          <rect x="0" y="0" width="246" height="202" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
          <rect x="52" y="-12" width="142" height="24" rx="5" fill="#047857" />
          <text x="123" y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
            TAHAP 3 • HASIL
          </text>
          <text x="123" y="42" textAnchor="middle" fontSize="15" fontWeight="800" fill="#064E3B">
            Citra Lebih Baik
          </text>
          {/* Crisp SAR Target Reticle */}
          <g transform="translate(123, 98)">
            <rect x="-34" y="-34" width="68" height="68" rx="6" fill="#064E3B" />
            <circle cx="0" cy="0" r="22" fill="none" stroke="#34D399" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="11" fill="none" stroke="#6EE7B7" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="4" fill="#FDE047" />
            <line x1="-28" y1="0" x2="28" y2="0" stroke="#34D399" strokeWidth="1" opacity="0.7" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke="#34D399" strokeWidth="1" opacity="0.7" />
          </g>
          <text x="123" y="156" textAnchor="middle" fontSize="11" fill="#065F46">
            Sidelobe tertekan, target jelas
          </text>
          <text x="123" y="172" textAnchor="middle" fontSize="11" fill="#065F46">
            dan kontras citra SAR optimal
          </text>
        </g>

        {/* Footer */}
        <rect x="36" y="314" width="888" height="32" rx="6" fill="#0F294A" />
        <text x="480" y="334" textAnchor="middle" fontSize="11" fontWeight="600" fill="#F8FAFC">
          [Lihat Tingkat Clutter]  →  [Pilih LFM atau NLFM]  →  [Citra Lebih Baik]
        </text>
      </svg>
    </figure>
  );
};
