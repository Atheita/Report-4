import React from 'react';

export const NoiseVsClutterDiagram: React.FC = () => {
  return (
    <figure className="w-full h-full flex flex-col justify-center">
      <svg
        viewBox="0 0 960 470"
        className="w-full h-auto max-h-full rounded-lg border border-slate-200 bg-white shadow-sm"
        role="img"
        aria-label="Analogi visual Noise versus Clutter"
      >
        {/* Top Title */}
        <rect x="0" y="0" width="960" height="470" fill="#F8FAFC" />
        <text
          x="480"
          y="29"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="18"
          fontWeight="800"
          fill="#0F294A"
        >
          ANALOGI VISUAL: NOISE vs CLUTTER
        </text>
        <text x="480" y="48" textAnchor="middle" fontSize="12.5" fill="#475569">
          Memahami Perbedaan Gangguan pada Sinyal &amp; Sensor
        </text>

        {/* LEFT PANEL: NOISE */}
        <g transform="translate(22, 62)">
          <rect x="0" y="0" width="446" height="352" rx="8" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
          <rect x="0" y="0" width="446" height="46" rx="8" fill="#1D4ED8" />
          <rect x="0" y="34" width="446" height="12" fill="#1D4ED8" />
          <text x="223" y="21" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#FFFFFF">
            NOISE (Kebisingan Latar Belakang)
          </text>
          <text x="223" y="38" textAnchor="middle" fontSize="11" fill="#DBEAFE">
            Mendengar teman di ruangan dengan dengung kipas angin
          </text>

          {/* Room illustration */}
          <rect x="16" y="58" width="414" height="214" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          {/* Window */}
          <rect x="34" y="72" width="76" height="84" rx="3" fill="#E0F2FE" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="72" y1="72" x2="72" y2="156" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="34" y1="114" x2="110" y2="114" stroke="#94A3B8" strokeWidth="1.2" />
          {/* Floor */}
          <line x1="16" y1="234" x2="430" y2="234" stroke="#CBD5E1" strokeWidth="2" />

          {/* Uniform Horizontal Sine Waves (Noise) */}
          <g fill="none" stroke="#60A5FA" strokeWidth="1.4" opacity="0.65">
            <path d="M 30 170 Q 50 164 70 170 T 110 170 T 150 170 T 190 170 T 230 170 T 270 170 T 310 170 T 350 170 T 390 170" />
            <path d="M 30 190 Q 50 184 70 190 T 110 190 T 150 190 T 190 190 T 230 190 T 270 190 T 310 190 T 350 190 T 390 190" />
            <path d="M 30 212 Q 50 206 70 212 T 110 212 T 150 212 T 190 212 T 230 212 T 270 212 T 310 212 T 350 212 T 390 212" />
          </g>

          {/* Table & Two People */}
          <rect x="122" y="200" width="118" height="8" rx="2" fill="#92400E" />
          <line x1="136" y1="208" x2="136" y2="234" stroke="#78350F" strokeWidth="4" />
          <line x1="226" y1="208" x2="226" y2="234" stroke="#78350F" strokeWidth="4" />

          {/* Speaker left */}
          <circle cx="144" cy="158" r="13" fill="#FDBA74" />
          <path d="M 131 152 Q 144 139 157 152 Z" fill="#1E293B" />
          <path d="M 128 198 C 128 176 160 176 160 198 Z" fill="#0284C7" />
          {/* Listener right */}
          <circle cx="220" cy="158" r="13" fill="#FED7AA" />
          <path d="M 207 153 Q 220 140 233 153 Z" fill="#334155" />
          <path d="M 204 198 C 204 176 236 176 236 198 Z" fill="#475569" />

          {/* Speech Bubble */}
          <rect x="114" y="76" width="150" height="44" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <text x="189" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">
            Suara Teman (Sinyal Utama)
          </text>
          {/* Vertical waveform bars */}
          <g fill="#0284C7">
            <rect x="148" y="101" width="4" height="10" rx="1" />
            <rect x="156" y="97" width="4" height="16" rx="1" />
            <rect x="164" y="100" width="4" height="12" rx="1" />
            <rect x="172" y="95" width="4" height="19" rx="1" />
            <rect x="180" y="99" width="4" height="13" rx="1" />
            <rect x="188" y="96" width="4" height="18" rx="1" />
            <rect x="196" y="101" width="4" height="10" rx="1" />
            <rect x="204" y="98" width="4" height="14" rx="1" />
            <rect x="212" y="102" width="4" height="8" rx="1" />
          </g>

          {/* Standing Fan on Right */}
          <g transform="translate(362, 132)">
            <circle cx="0" cy="12" r="24" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
            <ellipse cx="0" cy="2" rx="5" ry="13" fill="#64748B" />
            <ellipse cx="-10" cy="18" rx="12" ry="5" transform="rotate(-25 -10 18)" fill="#64748B" />
            <ellipse cx="10" cy="18" rx="12" ry="5" transform="rotate(25 10 18)" fill="#64748B" />
            <circle cx="0" cy="12" r="5" fill="#1E293B" />
            <rect x="-3" y="36" width="6" height="62" fill="#475569" />
            <rect x="-18" y="96" width="36" height="6" rx="2" fill="#334155" />
          </g>
          <text x="348" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1D4ED8">
            Dengung Kipas Angin
          </text>
          <text x="348" y="100" textAnchor="middle" fontSize="9.5" fill="#2563EB">
            (Noise Latar Belakang)
          </text>
          <text x="312" y="122" fontSize="9.5" fontStyle="italic" fill="#3B82F6">
            Hummmm Zzzzzz
          </text>

          {/* Bottom Explanation Box */}
          <rect x="16" y="282" width="414" height="58" rx="6" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.2" />
          <path d="M 30 309 L 36 315 L 46 303" fill="none" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="56" y="304" fontSize="11" fill="#1E293B">
            Gangguan acak yang tidak berbentuk (statis/homogen),
          </text>
          <text x="56" y="321" fontSize="11" fill="#1E293B">
            menyelimuti seluruh ruangan tanpa pola objek tertentu.
          </text>
        </g>

        {/* RIGHT PANEL: CLUTTER */}
        <g transform="translate(492, 62)">
          <rect x="0" y="0" width="446" height="352" rx="8" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="1.5" />
          <rect x="0" y="0" width="446" height="46" rx="8" fill="#C2410C" />
          <rect x="0" y="34" width="446" height="12" fill="#C2410C" />
          <text x="223" y="21" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#FFFFFF">
            CLUTTER (Gangguan Objek Serupa)
          </text>
          <text x="223" y="38" textAnchor="middle" fontSize="11" fill="#FFEDD5">
            Mendengar teman di kafe ramai orang mengobrol
          </text>

          {/* Cafe Scene */}
          <rect x="16" y="58" width="414" height="214" rx="6" fill="#FFFBF5" stroke="#FDBA74" strokeWidth="1" />
          {/* Hanging Cafe Lamps */}
          <line x1="90" y1="58" x2="90" y2="74" stroke="#78350F" strokeWidth="1.8" />
          <path d="M 76 74 L 104 74 L 110 86 L 70 86 Z" fill="#F59E0B" />
          <line x1="340" y1="58" x2="340" y2="74" stroke="#78350F" strokeWidth="1.8" />
          <path d="M 326 74 L 354 74 L 360 86 L 320 86 Z" fill="#F59E0B" />

          {/* Background Diners */}
          <g opacity="0.65">
            <circle cx="80" cy="180" r="10" fill="#94A3B8" />
            <path d="M 68 206 C 68 190 92 190 92 206 Z" fill="#64748B" />
            <circle cx="112" cy="182" r="10" fill="#94A3B8" />
            <path d="M 100 206 C 100 192 124 192 124 206 Z" fill="#475569" />

            <circle cx="330" cy="176" r="10" fill="#94A3B8" />
            <path d="M 318 206 C 318 190 342 190 342 206 Z" fill="#64748B" />
            <circle cx="366" cy="180" r="10" fill="#94A3B8" />
            <path d="M 354 206 C 354 192 378 192 378 206 Z" fill="#475569" />
          </g>

          {/* Chatter Bubbles */}
          <rect x="28" y="120" width="90" height="26" rx="5" fill="#FFEDD5" stroke="#FB923C" strokeWidth="1.2" />
          <text x="73" y="137" textAnchor="middle" fontSize="10" fontWeight="600" fill="#9A3412">
            Blah blah...
          </text>

          <rect x="314" y="114" width="96" height="30" rx="5" fill="#FFEDD5" stroke="#FB923C" strokeWidth="1.2" />
          <text x="362" y="128" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#9A3412">
            Chatter...
          </text>
          <text x="362" y="139" textAnchor="middle" fontSize="9" fill="#C2410C">
            Obrolan orang lain
          </text>

          {/* Center Clutter Tangled Speech Bubble */}
          <rect x="134" y="72" width="166" height="58" rx="6" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.6" />
          <text x="217" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#C2410C">
            Banyak Obrolan Serupa (Clutter)
          </text>
          {/* Overlapping Waveform Bars */}
          <g fill="#F97316" opacity="0.8">
            <rect x="154" y="96" width="4" height="22" rx="1" />
            <rect x="162" y="102" width="4" height="14" rx="1" />
            <rect x="170" y="94" width="4" height="24" rx="1" />
            <rect x="178" y="98" width="4" height="18" rx="1" />
            <rect x="186" y="103" width="4" height="12" rx="1" />
            <rect x="194" y="95" width="4" height="23" rx="1" />
            <rect x="202" y="100" width="4" height="16" rx="1" />
            <rect x="210" y="94" width="4" height="24" rx="1" />
            <rect x="218" y="99" width="4" height="18" rx="1" />
            <rect x="226" y="96" width="4" height="22" rx="1" />
            <rect x="234" y="101" width="4" height="15" rx="1" />
            <rect x="242" y="95" width="4" height="23" rx="1" />
            <rect x="250" y="99" width="4" height="16" rx="1" />
            <rect x="258" y="97" width="4" height="20" rx="1" />
            <rect x="266" y="102" width="4" height="13" rx="1" />
          </g>

          {/* Foreground Couple at Cafe Table */}
          <line x1="16" y1="242" x2="430" y2="242" stroke="#E2E8F0" strokeWidth="2" />
          <rect x="158" y="210" width="128" height="8" rx="2" fill="#9A3412" />
          <line x1="176" y1="218" x2="176" y2="242" stroke="#7C2D12" strokeWidth="4" />
          <line x1="268" y1="218" x2="268" y2="242" stroke="#7C2D12" strokeWidth="4" />
          {/* Coffee mugs */}
          <rect x="192" y="201" width="12" height="9" rx="1" fill="#FFFFFF" stroke="#9A3412" strokeWidth="1.2" />
          <rect x="238" y="201" width="12" height="9" rx="1" fill="#FFFFFF" stroke="#9A3412" strokeWidth="1.2" />

          {/* Friend speaking */}
          <circle cx="176" cy="168" r="13" fill="#FDBA74" />
          <path d="M 163 163 Q 176 150 189 163 Z" fill="#1E293B" />
          <path d="M 160 208 C 160 186 192 186 192 208 Z" fill="#EA580C" />

          {/* Listener */}
          <circle cx="268" cy="168" r="13" fill="#FED7AA" />
          <path d="M 255 163 Q 268 150 281 163 Z" fill="#334155" />
          <path d="M 252 208 C 252 186 284 186 284 208 Z" fill="#475569" />

          {/* Bottom Explanation Box */}
          <rect x="16" y="282" width="414" height="58" rx="6" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1.2" />
          <polygon points="36,302 44,316 28,316" fill="none" stroke="#EA580C" strokeWidth="2" />
          <line x1="36" y1="307" x2="36" y2="311" stroke="#EA580C" strokeWidth="2" />
          <text x="56" y="304" fontSize="11" fill="#1E293B">
            Gangguan dari objek-objek sejenis yang mirip dengan target
          </text>
          <text x="56" y="321" fontSize="11" fill="#1E293B">
            (banyak suara obrolan lain yang mengaburkan suara teman).
          </text>
        </g>

        {/* Bottom Unclipped Summary Strip */}
        <rect x="22" y="424" width="916" height="36" rx="6" fill="#0F294A" />
        <text x="480" y="446" textAnchor="middle" fontSize="11.5" fill="#F8FAFC">
          <tspan fontWeight="700" fill="#93C5FD">NOISE:</tspan> Gangguan acak tanpa pola (seperti dengung kipas statis)  •  <tspan fontWeight="700" fill="#FDBA74">CLUTTER:</tspan> Gangguan dari banyak objek serupa yang menyerupai target (seperti obrolan orang lain di kafe).
        </text>
      </svg>
    </figure>
  );
};
