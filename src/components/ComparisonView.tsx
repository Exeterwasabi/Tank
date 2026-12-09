import React from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { TankUnit } from '../data/tanks';
import { RadarChartSvg } from './RadarChartSvg';

interface ComparisonViewProps {
  tanks: TankUnit[];
  leftId: string;
  rightId: string;
  onChangeLeft: (id: string) => void;
  onChangeRight: (id: string) => void;
}

interface SpecCompareRow {
  label: string;
  unit?: string;
  getValue: (t: TankUnit) => string | number;
  getNumeric?: (t: TankUnit) => number;
  higherIsBetter?: boolean;
}

const COMPARE_ROWS: SpecCompareRow[] = [
  {
    label: '戰鬥全重',
    unit: 't',
    getValue: (t) => t.specs.combatWeightTons.toFixed(1),
    getNumeric: (t) => t.specs.combatWeightTons,
    higherIsBetter: false,
  },
  {
    label: '引擎輸出',
    unit: 'hp',
    getValue: (t) => t.specs.powerHp.toLocaleString(),
    getNumeric: (t) => t.specs.powerHp,
    higherIsBetter: true,
  },
  {
    label: '單位推重比',
    unit: 'hp/t',
    getValue: (t) => t.specs.powerToWeight.toFixed(1),
    getNumeric: (t) => t.specs.powerToWeight,
    higherIsBetter: true,
  },
  {
    label: '公路極速',
    unit: 'km/h',
    getValue: (t) => t.specs.maxRoadSpeedKmh,
    getNumeric: (t) => t.specs.maxRoadSpeedKmh,
    higherIsBetter: true,
  },
  {
    label: '作戰航程',
    unit: 'km',
    getValue: (t) => t.specs.operationalRangeKm,
    getNumeric: (t) => t.specs.operationalRangeKm,
    higherIsBetter: true,
  },
  {
    label: '主砲與倍徑',
    getValue: (t) => `${t.specs.caliberMm}mm L/${t.specs.barrelLengthCalibers}`,
  },
  {
    label: '裝填週期',
    unit: 'sec',
    getValue: (t) => `${t.specs.reloadSeconds.toFixed(1)} (${t.specs.autoloader ? '自動' : '人工'})`,
    getNumeric: (t) => t.specs.reloadSeconds,
    higherIsBetter: false,
  },
  {
    label: '砲口初速',
    unit: 'm/s',
    getValue: (t) => t.specs.muzzleVelocityMs.toLocaleString(),
    getNumeric: (t) => t.specs.muzzleVelocityMs,
    higherIsBetter: true,
  },
  {
    label: '2,000m APFSDS 穿深',
    unit: 'mm RHAe',
    getValue: (t) => t.specs.penetration2000mMm,
    getNumeric: (t) => t.specs.penetration2000mMm,
    higherIsBetter: true,
  },
  {
    label: '砲塔正面等效防護',
    unit: 'mm RHAe',
    getValue: (t) => t.specs.frontalTurretArmorRhae,
    getNumeric: (t) => t.specs.frontalTurretArmorRhae,
    higherIsBetter: true,
  },
  {
    label: '車體正面等效防護',
    unit: 'mm RHAe',
    getValue: (t) => t.specs.frontalHullArmorRhae,
    getNumeric: (t) => t.specs.frontalHullArmorRhae,
    higherIsBetter: true,
  },
  {
    label: '乘員編制',
    unit: '名',
    getValue: (t) => t.crew,
  },
  {
    label: '主動防禦系統',
    getValue: (t) => (t.specs.hasAps ? '標配硬殺傷' : '選配 / 軟殺傷'),
  },
];

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  tanks,
  leftId,
  rightId,
  onChangeLeft,
  onChangeRight,
}) => {
  const leftTank = tanks.find((t) => t.id === leftId) ?? tanks[0];
  const rightTank = tanks.find((t) => t.id === rightId) ?? tanks[1];

  const handleSwap = () => {
    onChangeLeft(rightTank.id);
    onChangeRight(leftTank.id);
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header & Dual Selector Strip */}
      <div className="bg-[#0D121B] border border-slate-800 p-5 hud-frame">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-mono-tabular text-cyan-400 mb-1">戰術規格平行對比矩陣</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-100 tracking-wide">
              雙車性能與裝甲對比分析
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex-1 sm:w-60">
              <label htmlFor="compare-left" className="block text-[11px] text-cyan-400 mb-1">
                機體 A（青色標線）
              </label>
              <select
                id="compare-left"
                value={leftTank.id}
                onChange={(e) => onChangeLeft(e.target.value)}
                className="w-full bg-[#070A0F] border border-cyan-500/40 px-3 py-2 text-sm text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {tanks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.designation} ({t.country})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleSwap}
              className="mt-0 sm:mt-5 px-3 py-2 border border-slate-700 bg-[#070A0F] hover:border-cyan-400 text-slate-300 hover:text-cyan-300 transition-colors flex items-center justify-center gap-1.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
              title="互換左右對比機體"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>互換</span>
            </button>

            <div className="flex-1 sm:w-60">
              <label htmlFor="compare-right" className="block text-[11px] text-amber-400 mb-1">
                機體 B（琥珀標線）
              </label>
              <select
                id="compare-right"
                value={rightTank.id}
                onChange={(e) => onChangeRight(e.target.value)}
                className="w-full bg-[#070A0F] border border-amber-500/40 px-3 py-2 text-sm text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                {tanks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.designation} ({t.country})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Radar Overlay + Delta Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Overlaid Radar Chart + Quick Profiles */}
        <div className="lg:col-span-5 bg-[#0D121B] border border-slate-800 p-5 space-y-5">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-100">
              六維戰術性能疊加雷達
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              數值為各世代現役主力戰車基準量化指標（0–100）
            </p>
          </div>

          <div className="py-2">
            <RadarChartSvg primaryTank={leftTank} secondaryTank={rightTank} size={320} />
          </div>

          {/* Two concise summary blocks separated by hairline */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
            <div>
              <p className="text-xs font-mono-tabular text-cyan-400">{leftTank.countryCode}</p>
              <p className="font-display text-base font-semibold text-slate-100 mt-0.5">
                {leftTank.designation}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {leftTank.nameZh} · {leftTank.serviceYear}
              </p>
            </div>
            <div>
              <p className="text-xs font-mono-tabular text-amber-400">{rightTank.countryCode}</p>
              <p className="font-display text-base font-semibold text-slate-100 mt-0.5">
                {rightTank.designation}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {rightTank.nameZh} · {rightTank.serviceYear}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Synchronized Numeric Delta Table */}
        <div className="lg:col-span-7 bg-[#0D121B] border border-slate-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-slate-100">
              工程數據與差值比對表
            </h2>
            <span className="text-xs font-mono-tabular text-slate-400">
              差值以機體 A 相對機體 B 計算
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-400 bg-[#0A0E16]">
                  <th className="py-3 px-4 font-medium">性能項目</th>
                  <th className="py-3 px-4 font-medium text-cyan-300 font-mono-tabular">
                    {leftTank.designation}
                  </th>
                  <th className="py-3 px-4 font-medium text-amber-300 font-mono-tabular">
                    {rightTank.designation}
                  </th>
                  <th className="py-3 px-4 font-medium text-right font-mono-tabular">差值</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-sm">
                {COMPARE_ROWS.map((row) => {
                  const leftVal = row.getValue(leftTank);
                  const rightVal = row.getValue(rightTank);
                  let deltaText = '—';
                  let deltaTone = 'text-slate-500';

                  if (row.getNumeric) {
                    const nL = row.getNumeric(leftTank);
                    const nR = row.getNumeric(rightTank);
                    const diff = Number((nL - nR).toFixed(1));
                    if (diff === 0) {
                      deltaText = '0';
                      deltaTone = 'text-slate-400';
                    } else {
                      deltaText = `${diff > 0 ? '+' : ''}${diff}`;
                      const leftAdvantage = row.higherIsBetter ? diff > 0 : diff < 0;
                      deltaTone = leftAdvantage ? 'text-cyan-400' : 'text-amber-400';
                    }
                  }

                  return (
                    <tr key={row.label} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-3 px-4 text-slate-300">
                        <span>{row.label}</span>
                        {row.unit && (
                          <span className="ml-1.5 text-[11px] font-mono-tabular text-slate-500">
                            ({row.unit})
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-slate-100">{leftVal}</td>
                      <td className="py-3 px-4 font-mono-tabular text-slate-100">{rightVal}</td>
                      <td className={`py-3 px-4 font-mono-tabular text-right ${deltaTone}`}>
                        {deltaText}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
