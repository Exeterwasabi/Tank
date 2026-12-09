import React, { useMemo, useState } from 'react';
import { Crosshair } from 'lucide-react';
import {
  calculatePenetrationAtRange,
  generatePenetrationCurve,
  TankUnit,
} from '../data/tanks';

interface BallisticSimulatorViewProps {
  tanks: TankUnit[];
  initialShooterId?: string;
  initialTargetId?: string;
}

export const BallisticSimulatorView: React.FC<BallisticSimulatorViewProps> = ({
  tanks,
  initialShooterId,
  initialTargetId,
}) => {
  const [shooterId, setShooterId] = useState<string>(initialShooterId ?? tanks[1].id); // Leopard 2A7V default
  const [targetId, setTargetId] = useState<string>(initialTargetId ?? tanks[2].id); // T-90M default
  const [distanceM, setDistanceM] = useState<number>(2000);
  const [impactAngleDeg, setImpactAngleDeg] = useState<number>(15);

  const shooter = tanks.find((t) => t.id === shooterId) ?? tanks[0];
  const target = tanks.find((t) => t.id === targetId) ?? tanks[1];

  const curve = useMemo(
    () => generatePenetrationCurve(shooter.specs.penetration2000mMm, impactAngleDeg),
    [shooter.specs.penetration2000mMm, impactAngleDeg]
  );

  const currentPenetration = useMemo(
    () =>
      calculatePenetrationAtRange(
        shooter.specs.penetration2000mMm,
        distanceM,
        impactAngleDeg
      ),
    [shooter.specs.penetration2000mMm, distanceM, impactAngleDeg]
  );

  const turretMargin = currentPenetration - target.specs.frontalTurretArmorRhae;
  const hullMargin = currentPenetration - target.specs.frontalHullArmorRhae;

  let outcomeLabel = '無法貫穿目標正面主裝甲';
  let outcomeTone = 'text-rose-400 border-rose-500/40 bg-rose-950/20';
  let outcomeGlyph = '✖';

  if (turretMargin >= 0) {
    outcomeLabel = '可有效貫穿目標砲塔與車體正面裝甲';
    outcomeTone = 'text-emerald-400 border-emerald-500/40 bg-emerald-950/20';
    outcomeGlyph = '●';
  } else if (hullMargin >= 0) {
    outcomeLabel = '僅可貫穿車體首上裝甲（砲塔正面具防禦餘裕）';
    outcomeTone = 'text-amber-300 border-amber-500/40 bg-amber-950/20';
    outcomeGlyph = '▲';
  }

  // SVG chart coordinates
  const svgW = 720;
  const svgH = 300;
  const padL = 58;
  const padR = 28;
  const padT = 24;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const maxY = 1100;
  const minY = 400;

  const mapX = (d: number) => padL + ((d - 500) / (4000 - 500)) * plotW;
  const mapY = (mm: number) => {
    const clamped = Math.max(minY, Math.min(maxY, mm));
    return padT + ((maxY - clamped) / (maxY - minY)) * plotH;
  };

  const pathD = curve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.distanceM).toFixed(1)} ${mapY(pt.penetrationMm).toFixed(1)}`)
    .join(' ');

  const areaD = `${pathD} L ${mapX(4000).toFixed(1)} ${(padT + plotH).toFixed(1)} L ${mapX(500).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const probeX = mapX(distanceM);
  const probeY = mapY(currentPenetration);
  const turretY = mapY(target.specs.frontalTurretArmorRhae);
  const hullY = mapY(target.specs.frontalHullArmorRhae);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="bg-[#0D121B] border border-slate-800 p-5 hud-frame">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono-tabular text-cyan-400 mb-1">
              動能穿甲彈道衰減模型
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-100">
              火控彈道與 RHAe 穿深模擬
            </h1>
          </div>
          <div className="text-xs text-slate-400 max-w-md">
            依據戰車主砲 APFSDS 穿深基準、距離動能衰減率與著彈法線傾角，即時演算交戰距離對敵方正面等效裝甲之穿透餘裕。
          </div>
        </div>
      </div>

      {/* Main Workspace Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Control Column */}
        <div className="lg:col-span-4 bg-[#0D121B] border border-slate-800 p-5 space-y-5">
          <div>
            <label htmlFor="sim-shooter" className="block text-xs text-cyan-400 mb-1.5">
              射擊機體與主砲彈藥
            </label>
            <select
              id="sim-shooter"
              value={shooter.id}
              onChange={(e) => setShooterId(e.target.value)}
              className="w-full bg-[#070A0F] border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {tanks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.designation} — {t.specs.primaryRound}
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-400 mt-1.5 font-mono-tabular">
              砲口初速 {shooter.specs.muzzleVelocityMs.toLocaleString()} m/s · 基準穿深{' '}
              {shooter.specs.penetration2000mMm} mm
            </p>
          </div>

          <div>
            <label htmlFor="sim-target" className="block text-xs text-amber-400 mb-1.5">
              假想敵目標機體
            </label>
            <select
              id="sim-target"
              value={target.id}
              onChange={(e) => setTargetId(e.target.value)}
              className="w-full bg-[#070A0F] border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              {tanks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.designation} ({t.country})
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-400 mt-1.5 font-mono-tabular">
              砲塔正面 {target.specs.frontalTurretArmorRhae} mm · 車體首上{' '}
              {target.specs.frontalHullArmorRhae} mm
            </p>
          </div>

          {/* Distance Slider */}
          <div className="pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="sim-distance" className="text-xs text-slate-300">
                交戰距離
              </label>
              <span className="font-mono-tabular text-base font-semibold text-cyan-300">
                {distanceM.toLocaleString()} <span className="text-xs text-slate-400">m</span>
              </span>
            </div>
            <input
              id="sim-distance"
              type="range"
              min={500}
              max={4000}
              step={100}
              value={distanceM}
              onChange={(e) => setDistanceM(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono-tabular text-slate-500 mt-1">
              <span>500 m</span>
              <span>2,000 m</span>
              <span>4,000 m</span>
            </div>
          </div>

          {/* Obliquity Angle Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="sim-angle" className="text-xs text-slate-300">
                著彈等效偏角（側向交會角）
              </label>
              <span className="font-mono-tabular text-base font-semibold text-cyan-300">
                {impactAngleDeg}°
              </span>
            </div>
            <input
              id="sim-angle"
              type="range"
              min={0}
              max={45}
              step={5}
              value={impactAngleDeg}
              onChange={(e) => setImpactAngleDeg(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono-tabular text-slate-500 mt-1">
              <span>0° 正向</span>
              <span>20°</span>
              <span>45° 大傾角</span>
            </div>
          </div>

          {/* Verdict Readout */}
          <div className={`p-3.5 border text-xs leading-relaxed ${outcomeTone}`}>
            <div className="font-semibold flex items-center gap-2 mb-1">
              <span>{outcomeGlyph}</span>
              <span>交戰穿透判定</span>
            </div>
            <p>{outcomeLabel}</p>
          </div>
        </div>

        {/* Right Telemetry Stage */}
        <div className="lg:col-span-8 space-y-5">
          {/* 3-Column Numeric Telemetry Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#0D121B] border border-slate-800 p-4">
              <p className="text-xs text-slate-400">當前距離實效穿深</p>
              <p className="font-mono-tabular text-3xl font-bold text-cyan-300 mt-1">
                {currentPenetration}
                <span className="text-xs font-normal text-slate-400 ml-1.5">mm RHAe</span>
              </p>
            </div>
            <div className="bg-[#0D121B] border border-slate-800 p-4">
              <p className="text-xs text-slate-400">對砲塔正面穿透餘裕</p>
              <p
                className={`font-mono-tabular text-3xl font-bold mt-1 ${
                  turretMargin >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {turretMargin >= 0 ? `+${turretMargin}` : turretMargin}
                <span className="text-xs font-normal text-slate-400 ml-1.5">mm</span>
              </p>
            </div>
            <div className="bg-[#0D121B] border border-slate-800 p-4">
              <p className="text-xs text-slate-400">對車體首上穿透餘裕</p>
              <p
                className={`font-mono-tabular text-3xl font-bold mt-1 ${
                  hullMargin >= 0 ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {hullMargin >= 0 ? `+${hullMargin}` : hullMargin}
                <span className="text-xs font-normal text-slate-400 ml-1.5">mm</span>
              </p>
            </div>
          </div>

          {/* SVG Penetration Decay Chart */}
          <div className="bg-[#0D121B] border border-slate-800 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-cyan-400" />
                <h2 className="font-display text-lg font-semibold text-slate-100">
                  APFSDS 距離穿深衰減曲線（500m – 4,000m）
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-cyan-400 inline-block" />
                  <span>彈藥穿深曲線</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 border-t-2 border-dashed border-amber-400 inline-block" />
                  <span>砲塔等效裝甲</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 border-t border-dotted border-slate-400 inline-block" />
                  <span>車體首上裝甲</span>
                </span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-auto cursor-crosshair select-none"
              role="img"
              aria-label="APFSDS 穿深衰減曲線圖"
            >
              <defs>
                <linearGradient id="penAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {/* Y-axis gridlines */}
              {[400, 600, 800, 1000].map((val) => {
                const y = mapY(val);
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={svgW - padR}
                      y2={y}
                      stroke="#1E293B"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-400 text-[10px] font-mono-tabular"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* X-axis distance gridlines */}
              {[500, 1000, 1500, 2000, 2500, 3000, 3500, 4000].map((d) => {
                const x = mapX(d);
                return (
                  <g key={d}>
                    <line
                      x1={x}
                      y1={padT}
                      x2={x}
                      y2={padT + plotH}
                      stroke="#111827"
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y={svgH - 14}
                      textAnchor="middle"
                      className="fill-slate-400 text-[10px] font-mono-tabular"
                    >
                      {d}m
                    </text>
                  </g>
                );
              })}

              {/* Target Hull Glacis threshold */}
              <line
                x1={padL}
                y1={hullY}
                x2={svgW - padR}
                y2={hullY}
                stroke="#94A3B8"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />
              <text
                x={svgW - padR - 4}
                y={hullY - 5}
                textAnchor="end"
                className="fill-slate-300 text-[10px] font-mono-tabular"
              >
                車體首上 {target.specs.frontalHullArmorRhae} mm
              </text>

              {/* Target Turret Armor threshold */}
              <line
                x1={padL}
                y1={turretY}
                x2={svgW - padR}
                y2={turretY}
                stroke="#F59E0B"
                strokeWidth="1.6"
                strokeDasharray="6 4"
              />
              <text
                x={svgW - padR - 4}
                y={turretY - 6}
                textAnchor="end"
                className="fill-amber-300 text-[10px] font-mono-tabular"
              >
                砲塔正面 {target.specs.frontalTurretArmorRhae} mm
              </text>

              {/* Penetration curve area & line */}
              <path d={areaD} fill="url(#penAreaGrad)" />
              <path d={pathD} fill="none" stroke="#06B6D4" strokeWidth="2.5" />

              {/* Interactive Probe vertical marker */}
              <line
                x1={probeX}
                y1={padT}
                x2={probeX}
                y2={padT + plotH}
                stroke="#38BDF8"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <circle
                cx={probeX}
                cy={probeY}
                r="5.5"
                fill="#070A0F"
                stroke="#06B6D4"
                strokeWidth="2.5"
              />

              {/* Probe HUD label */}
              <rect
                x={Math.min(probeX + 10, svgW - 140)}
                y={Math.max(probeY - 30, padT + 4)}
                width="124"
                height="24"
                fill="#070A0F"
                stroke="#06B6D4"
                strokeWidth="1"
              />
              <text
                x={Math.min(probeX + 16, svgW - 134)}
                y={Math.max(probeY - 14, padT + 20)}
                className="fill-cyan-300 text-[11px] font-mono-tabular"
              >
                {distanceM}m · {currentPenetration} mm
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
