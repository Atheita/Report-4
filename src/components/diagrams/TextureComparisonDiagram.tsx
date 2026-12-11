import React, { useEffect, useRef } from 'react';

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const TextureComparisonDiagram: React.FC = () => {
  const homoCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heteroCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const homo = homoCanvasRef.current;
    if (homo) {
      const ctx = homo.getContext('2d');
      if (ctx) {
        const { width, height } = homo;
        const img = ctx.createImageData(width, height);
        const rand = mulberry32(4041);
        for (let i = 0; i < img.data.length; i += 4) {
          // Fine, low-variance speckle around neutral mid-gray
          const v = Math.max(75, Math.min(165, Math.round(122 + (rand() + rand() - 1) * 26)));
          img.data[i] = v;
          img.data[i + 1] = v + 3;
          img.data[i + 2] = v + 8;
          img.data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
      }
    }

    const hetero = heteroCanvasRef.current;
    if (hetero) {
      const ctx = hetero.getContext('2d');
      if (ctx) {
        const { width, height } = hetero;
        const img = ctx.createImageData(width, height);
        const rand = mulberry32(9092);
        for (let i = 0; i < img.data.length; i += 4) {
          const base = Math.max(12, Math.min(115, Math.round(36 + rand() * 52)));
          img.data[i] = base;
          img.data[i + 1] = base + 4;
          img.data[i + 2] = base + 12;
          img.data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);

        // Add sharp bright spiky backscatter bursts
        for (let s = 0; s < 58; s++) {
          const x = rand() * width;
          const y = rand() * height;
          const radius = 1.6 + rand() * 4.2;
          const grad = ctx.createRadialGradient(x, y, 0.3, x, y, radius * 2.2);
          grad.addColorStop(0, 'rgba(255,255,255,0.98)');
          grad.addColorStop(0.45, 'rgba(226,242,255,0.75)');
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, radius * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }, []);

  return (
    <figure className="w-full rounded-lg bg-[#0D1E31] text-slate-100 border border-slate-700/70 p-3 shadow-sm">
      <figcaption className="text-center mb-2">
        <div className="font-display text-sm sm:text-base font-extrabold tracking-wide text-white">
          TEKSTUR CITRA CLUTTER PADA RADAR SAR
        </div>
        <div className="text-[11px] sm:text-xs text-slate-300">
          Perbandingan Pola Tekstur Konseptual: Homogen vs Heterogen (Spiky)
        </div>
      </figcaption>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Left: Homogen */}
        <div className="rounded-md bg-[#132942] border border-cyan-500/30 p-2.5 flex flex-col gap-2">
          <div className="rounded bg-[#1E3A5F] px-2.5 py-1.5 text-center border border-cyan-400/30">
            <div className="text-xs font-bold text-cyan-200">TEKSTUR HOMOGEN (Homogeneous)</div>
            <div className="text-[10.5px] text-slate-300">Pola Abu-Abu Rata dan Halus</div>
          </div>

          <div className="grid grid-cols-[1fr_118px] gap-2 items-center">
            <canvas
              ref={homoCanvasRef}
              width={220}
              height={108}
              className="w-full h-[96px] rounded border border-slate-600 object-cover"
              aria-label="Simulasi tekstur citra SAR homogen abu-abu rata"
            />
            <div className="rounded bg-[#0A1829] border border-slate-700 p-1.5 h-[96px] flex flex-col justify-between">
              <div className="text-[9.5px] font-semibold text-cyan-300 text-center">Profil Intensitas</div>
              <svg viewBox="0 0 110 56" className="w-full h-14">
                <line x1="6" y1="48" x2="104" y2="48" stroke="#475569" strokeWidth="1" />
                <polyline
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2"
                  points="8,30 16,28 24,31 32,29 40,30 48,27 56,30 64,29 72,31 80,28 88,30 96,29 102,30"
                />
              </svg>
            </div>
          </div>

          <ul className="text-[10.5px] leading-snug text-slate-200 space-y-0.5 pl-3.5 list-disc">
            <li>Variansi intensitas rendah (halus &amp; merata)</li>
            <li>Tidak ada bintik atau lonjakan tajam</li>
            <li>Contoh: Laut tenang, tanah lapang, aspal rata</li>
            <li>Deteksi Target: Lebih mudah karena latar belakang stabil</li>
          </ul>
        </div>

        {/* Right: Heterogen */}
        <div className="rounded-md bg-[#132942] border border-amber-500/40 p-2.5 flex flex-col gap-2">
          <div className="rounded bg-[#452719] px-2.5 py-1.5 text-center border border-amber-400/40">
            <div className="text-xs font-bold text-amber-200">TEKSTUR HETEROGEN (Spiky / Heterogeneous)</div>
            <div className="text-[10.5px] text-amber-100/80">Pola Bintik-Bintik Putih Terang Acak dan Tajam</div>
          </div>

          <div className="grid grid-cols-[1fr_118px] gap-2 items-center">
            <canvas
              ref={heteroCanvasRef}
              width={220}
              height={108}
              className="w-full h-[96px] rounded border border-slate-600 object-cover"
              aria-label="Simulasi tekstur citra SAR heterogen dengan bintik putih tajam"
            />
            <div className="rounded bg-[#0A1829] border border-slate-700 p-1.5 h-[96px] flex flex-col justify-between">
              <div className="text-[9.5px] font-semibold text-amber-300 text-center">Profil Intensitas (Spikes)</div>
              <svg viewBox="0 0 110 56" className="w-full h-14">
                <line x1="6" y1="48" x2="104" y2="48" stroke="#475569" strokeWidth="1" />
                <polyline
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  points="8,42 15,12 22,40 29,34 36,7 43,43 51,24 59,41 66,9 74,40 82,17 90,42 98,14 104,39"
                />
              </svg>
            </div>
          </div>

          <ul className="text-[10.5px] leading-snug text-slate-200 space-y-0.5 pl-3.5 list-disc">
            <li>Variansi intensitas sangat tinggi</li>
            <li>Banyak lonjakan tajam (spikes) &amp; bintik putih acak</li>
            <li>Contoh: Ombak bergelombang, bebatuan, area perkotaan</li>
            <li>Deteksi Target: Sulit karena bintik tajam memicu &lsquo;False Alarm&rsquo;</li>
          </ul>
        </div>
      </div>

      <div className="mt-2.5 rounded bg-[#081320] border border-slate-700 px-3 py-1.5 text-center text-[11px] text-slate-200">
        <span className="font-bold text-cyan-300">Homogen:</span> Intensitas stabil dan halus, mudah difilter &nbsp;•&nbsp;{' '}
        <span className="font-bold text-amber-300">Heterogen (Spiky):</span> Penuh bintik putih tajam acak, sering menyerupai objek target (memicu false alarm).
      </div>
    </figure>
  );
};
