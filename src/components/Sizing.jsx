import { useState } from "react";
import { Reveal, Eyebrow } from "@/components/Reveal";

const ROWS = [
  { s: "S", chest: 21.5, length: 27, sleeve: 8.5 },
  { s: "M", chest: 23, length: 28, sleeve: 9 },
  { s: "L", chest: 24.5, length: 29, sleeve: 9.5 },
  { s: "XL", chest: 26, length: 30, sleeve: 10 },
];
const COLS = [["chest", "Chest Width"], ["length", "Body Length"], ["sleeve", "Sleeve Length"]];

export const Sizing = () => {
  const [unit, setUnit] = useState("in");
  const fmt = (v) => (unit === "in" ? `${v}"` : `${Math.round(v * 2.54)} cm`);
  return (
    <section id="sizing" data-testid="sizing-section" className="mx-auto max-w-[1500px] px-5 sm:px-8 py-24 lg:py-36 grid lg:grid-cols-12 gap-12">
      <Reveal className="lg:col-span-4">
        <Eyebrow>Fit Guide</Eyebrow>
        <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl leading-tight mt-6">Sizing</h2>
        <p className="mt-6 text-sm sm:text-base text-[#8C8C8C] leading-relaxed max-w-sm">
          Boxy, drop-shoulder fit. Take your usual size for the intended oversized look, or size down for a closer fit. Measured flat.
        </p>
        <div className="mt-8 inline-flex border border-[#262626]">
          {["in", "cm"].map((u) => (
            <button key={u} data-testid={`sizing-unit-${u}`} onClick={() => setUnit(u)} className={`px-5 py-2.5 text-xs tracking-[0.25em] uppercase transition-colors duration-300 ${unit === u ? "bg-[#F2EFE9] text-[#0D0D0D]" : "text-[#F2EFE9] hover:bg-[#161616]"}`}>{u}</button>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
        <div className="overflow-x-auto border border-[#262626]">
          <table data-testid="sizing-table" className="w-full text-left">
            <thead>
              <tr className="bg-[#161616]">
                <th className="px-3 sm:px-5 py-4 font-mono-s text-xs tracking-[0.2em] text-[#8C8C8C] font-normal">SIZE</th>
                {COLS.map(([k, l]) => <th key={k} className="px-3 sm:px-5 py-4 font-mono-s text-xs sm:tracking-[0.2em] text-[#8C8C8C] font-normal uppercase">{l}</th>)}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.s} data-testid={`sizing-row-${r.s}`} className="border-t border-[#262626] transition-colors duration-300 hover:bg-[#161616]">
                  <td className="px-3 sm:px-5 py-5 font-display text-xl">{r.s}</td>
                  {COLS.map(([k]) => <td key={k} className="px-3 sm:px-5 py-5 text-sm sm:text-base tabular-nums">{fmt(r[k])}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p data-testid="sizing-placeholder-note" className="mt-4 font-mono-s text-xs text-[#8C8C8C]">[Placeholder measurements — final specs to be confirmed]</p>
      </Reveal>
    </section>
  );
};
