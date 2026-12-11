import React from 'react';

export const ClutterTypesDiagram: React.FC = () => {
  return (
    <figure className="w-full h-full flex flex-col justify-center">
      <svg
        viewBox="0 0 960 465"
        className="w-full h-auto max-h-full rounded-lg border border-slate-200 bg-[#F8FAFC] shadow-sm"
        role="img"
        aria-label="3 Jenis Clutter Radar Berdasarkan Geometri: Permukaan, Volume, dan Titik"
      >
        <rect x="0" y="0" width="960" height="465" fill="#F8FAFC" />

        {/* Header */}
        <text
          x="480"
          y="28"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="17.5"
          fontWeight="800"
          fill="#0F294A"
        >
          3 JENIS CLUTTER RADAR BERDASARKAN GEOMETRI
        </text>
        <text x="480" y="47" textAnchor="middle" fontSize="12" fill="#475569">
          Klasifikasi Hamburan Clutter: Permukaan, Volume, dan Titik
        </text>

        {/* CARD 1: PERMUKAAN */}
        <g transform="translate(20, 62)">
          <rect x="0" y="0" width="294" height="346" rx="8" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
          <rect x="0" y="0" width="294" height="44" rx="8" fill="#1D4ED8" />
          <rect x="0" y="34" width="294" height="10" fill="#1D4ED8" />
          <text x="147" y="20" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#FFFFFF">
            1. PERMUKAAN (Surface Clutter)
          </text>
          <text x="147" y="36" textAnchor="middle" fontSize="10.5" fill="#DBEAFE">
            Laut Datar / Permukaan Tanah
          </text>

          {/* Diorama Scene */}
          <rect x="14" y="54" width="266" height="178" rx="6" fill="#EFF6FF" stroke="#DBEAFE" strokeWidth="1" />
          {/* Radar emitter top left */}
          <g transform="translate(46, 78)">
            <rect x="-10" y="10" width="20" height="14" rx="2" fill="#1E3A8A" />
            <circle cx="0" cy="6" r="6" fill="#0284C7" />
          </g>
          {/* Beam cone */}
          <polygon points="50,86 110,175 245,175" fill="#38BDF8" opacity="0.22" />
          <line x1="50" y1="86" x2="115" y2="175" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="50" y1="86" x2="240" y2="175" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Flat Isometric Ocean / Ground Surface */}
          <polygon points="34,175 262,175 240,214 18,214" fill="#2563EB" opacity="0.88" />
          <path d="M 48 188 Q 70 183 92 188 T 136 188 T 180 188 T 224 188" fill="none" stroke="#93C5FD" strokeWidth="1.6" />
          <path d="M 38 202 Q 62 197 86 202 T 134 202 T 182 202 T 230 202" fill="none" stroke="#BFDBFE" strokeWidth="1.5" />
          {/* Surface scatter arrows */}
          <line x1="130" y1="175" x2="118" y2="148" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
          <line x1="168" y1="175" x2="178" y2="146" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
          <line x1="205" y1="175" x2="220" y2="152" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
          <text x="147" y="226" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
            Laut Datar / Bidang 2D
          </text>

          {/* Badge */}
          <rect x="64" y="242" width="166" height="24" rx="4" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1" />
          <text x="147" y="258" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E40AF">
            Hamburan 2D (Area)
          </text>

          {/* Bottom Explanation */}
          <rect x="14" y="274" width="266" height="60" rx="5" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
          <text x="24" y="291" fontSize="10" fill="#334155">
            Pantulan dari area permukaan 2 dimensi
          </text>
          <text x="24" y="305" fontSize="10" fill="#334155">
            (seperti laut tenang, pantai, atau tanah datar).
          </text>
          <text x="24" y="319" fontSize="10" fill="#334155">
            Energi tersebar merata di atas bidang permukaan.
          </text>
        </g>

        {/* CARD 2: VOLUME */}
        <g transform="translate(333, 62)">
          <rect x="0" y="0" width="294" height="346" rx="8" fill="#FFFFFF" stroke="#6EE7B7" strokeWidth="1.5" />
          <rect x="0" y="0" width="294" height="44" rx="8" fill="#0F766E" />
          <rect x="0" y="34" width="294" height="10" fill="#0F766E" />
          <text x="147" y="20" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#FFFFFF">
            2. VOLUME (Volume Clutter)
          </text>
          <text x="147" y="36" textAnchor="middle" fontSize="10.5" fill="#CCFBF1">
            Awan Hujan &amp; Kanopi Hutan
          </text>

          {/* Diorama Scene */}
          <rect x="14" y="54" width="266" height="178" rx="6" fill="#F0FDFA" stroke="#CCFBF1" strokeWidth="1" />
          {/* Radar */}
          <g transform="translate(46, 78)">
            <rect x="-10" y="10" width="20" height="14" rx="2" fill="#134E4A" />
            <circle cx="0" cy="6" r="6" fill="#0D9488" />
          </g>
          {/* Beam */}
          <polygon points="50,86 125,130 235,195 100,195" fill="#14B8A6" opacity="0.22" />
          {/* Rain Cloud */}
          <path
            d="M 132 104 C 122 104 116 95 122 86 C 126 75 144 74 152 82 C 162 72 184 76 188 88 C 198 90 198 104 186 104 Z"
            fill="#64748B"
          />
          {/* Rain streaks */}
          <g stroke="#0EA5E9" strokeWidth="1.4" strokeDasharray="3 3">
            <line x1="136" y1="108" x2="130" y2="144" />
            <line x1="154" y1="108" x2="148" y2="148" />
            <line x1="172" y1="108" x2="166" y2="144" />
          </g>
          {/* 3D Forest Canopy */}
          <rect x="86" y="188" width="166" height="24" rx="3" fill="#065F46" />
          <circle cx="118" cy="176" r="20" fill="#15803D" />
          <circle cx="148" cy="170" r="22" fill="#16A34A" />
          <circle cx="182" cy="174" r="21" fill="#15803D" />
          <circle cx="214" cy="178" r="18" fill="#16A34A" />
          {/* Volume scatter arrows */}
          <line x1="145" y1="132" x2="122" y2="118" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="3 2" />
          <line x1="174" y1="158" x2="195" y2="136" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="3 2" />
          <text x="147" y="226" textAnchor="middle" fontSize="10" fontWeight="700" fill="#115E59">
            Partikel 3D di Ruang Udara / Hutan
          </text>

          {/* Badge */}
          <rect x="64" y="242" width="166" height="24" rx="4" fill="#CCFBF1" stroke="#5EEAD4" strokeWidth="1" />
          <text x="147" y="258" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F766E">
            Hamburan 3D (Volume)
          </text>

          {/* Bottom Explanation */}
          <rect x="14" y="274" width="266" height="60" rx="5" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
          <text x="24" y="291" fontSize="10" fill="#334155">
            Pantulan dari partikel di dalam ruang 3 dimensi
          </text>
          <text x="24" y="305" fontSize="10" fill="#334155">
            (seperti awan hujan, badai, atau kanopi hutan lebat).
          </text>
          <text x="24" y="319" fontSize="10" fill="#334155">
            Hamburan berasal dari seluruh isi volume.
          </text>
        </g>

        {/* CARD 3: TITIK / DISCRETE */}
        <g transform="translate(646, 62)">
          <rect x="0" y="0" width="294" height="346" rx="8" fill="#FFFFFF" stroke="#FCD34D" strokeWidth="1.5" />
          <rect x="0" y="0" width="294" height="44" rx="8" fill="#B45309" />
          <rect x="0" y="34" width="294" height="10" fill="#B45309" />
          <text x="147" y="20" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#FFFFFF">
            3. TITIK (Point / Discrete Clutter)
          </text>
          <text x="147" y="36" textAnchor="middle" fontSize="10.5" fill="#FEF3C7">
            Menara Tunggal di Lapangan
          </text>

          {/* Diorama Scene */}
          <rect x="14" y="54" width="266" height="178" rx="6" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1" />
          {/* Radar */}
          <g transform="translate(46, 78)">
            <rect x="-10" y="10" width="20" height="14" rx="2" fill="#78350F" />
            <circle cx="0" cy="6" r="6" fill="#D97706" />
          </g>
          {/* Focused Beam onto Tower */}
          <polygon points="50,86 168,112 184,195 144,195" fill="#F59E0B" opacity="0.22" />
          {/* Open Rice Field */}
          <polygon points="34,186 262,186 244,214 18,214" fill="#65A30D" opacity="0.82" />
          {/* Lattice Transmission Tower */}
          <g stroke="#334155" strokeWidth="2" fill="none">
            <line x1="168" y1="100" x2="152" y2="192" />
            <line x1="168" y1="100" x2="184" y2="192" />
            <line x1="158" y1="158" x2="178" y2="158" />
            <line x1="162" y1="132" x2="174" y2="132" />
            <line x1="148" y1="126" x2="188" y2="126" />
            <line x1="154" y1="148" x2="182" y2="148" />
          </g>
          {/* Point Return Starburst */}
          <circle cx="168" cy="126" r="6" fill="#DC2626" opacity="0.85" />
          <line x1="164" y1="122" x2="112" y2="100" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 2" />
          <text x="147" y="226" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">
            Objek Tunggal Terisolasi
          </text>

          {/* Badge */}
          <rect x="46" y="242" width="202" height="24" rx="4" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="1" />
          <text x="147" y="258" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">
            Hamburan Titik (Discrete / Point)
          </text>

          {/* Bottom Explanation */}
          <rect x="14" y="274" width="266" height="60" rx="5" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
          <text x="24" y="291" fontSize="10" fill="#334155">
            Pantulan dari objek tunggal terisolasi di area
          </text>
          <text x="24" y="305" fontSize="10" fill="#334155">
            terbuka (seperti menara, tiang, atau bangunan).
          </text>
          <text x="24" y="319" fontSize="10" fill="#334155">
            Energi terkonsentrasi pada satu koordinat titik.
          </text>
        </g>

        {/* Bottom Unclipped Summary Strip */}
        <rect x="20" y="420" width="920" height="34" rx="6" fill="#0F294A" />
        <text x="480" y="441" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#F8FAFC">
          Jenis Clutter Radar: Permukaan (Hamburan Area)  •  Volume (Hamburan Ruang 3D)  •  Titik (Objek Tunggal / Diskrit)
        </text>
      </svg>
    </figure>
  );
};
