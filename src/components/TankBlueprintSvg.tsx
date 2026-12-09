import React from 'react';
import { SilhouetteType, SubsystemNode, TankUnit } from '../data/tanks';

interface TankBlueprintSvgProps {
  tank: TankUnit;
  activeSubsystemId: SubsystemNode['id'] | null;
  onSelectSubsystem: (id: SubsystemNode['id']) => void;
}

const renderHullAndTurret = (type: SilhouetteType) => {
  switch (type) {
    case 'abrams-angular':
      return (
        <g>
          {/* Main gun M256 L/44 */}
          <path d="M 80 120 L 295 117 L 295 127 L 80 124 Z" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.5" />
          <rect x="175" y="114" width="38" height="16" rx="2" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.2" />
          {/* Angular Abrams Turret */}
          <path
            d="M 285 112 L 350 96 L 470 96 L 545 104 L 545 138 L 315 140 L 285 128 Z"
            fill="rgba(6, 182, 212, 0.08)"
            stroke="#06B6D4"
            strokeWidth="1.6"
          />
          {/* Turret bustle rack */}
          <path d="M 545 104 L 585 104 L 580 135 L 545 135" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 2" />
          {/* CROWS + CITV optics */}
          <rect x="415" y="76" width="24" height="20" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.2" />
          <line x1="395" y1="82" x2="415" y2="82" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="355" y="83" width="18" height="13" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.2" />
          {/* Trophy APS side ear */}
          <rect x="480" y="108" width="26" height="18" fill="rgba(245, 158, 11, 0.14)" stroke="#F59E0B" strokeWidth="1.1" />
          {/* Hull */}
          <path
            d="M 195 156 L 265 140 L 580 140 L 605 154 L 605 184 L 195 184 Z"
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          {/* Heavy side skirts */}
          <path d="M 212 162 L 585 162 L 585 186 L 212 186 Z" fill="rgba(6, 182, 212, 0.05)" stroke="#1E293B" strokeWidth="1" />
        </g>
      );

    case 'eastern-low':
      return (
        <g>
          {/* 125mm 2A46M-5 gun */}
          <path d="M 75 123 L 305 120 L 305 129 L 75 126 Z" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.5" />
          <rect x="185" y="117" width="34" height="15" rx="1" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.2" />
          {/* Low-profile welded turret + Relikt ERA blocks */}
          <path
            d="M 300 118 L 352 103 L 455 103 L 520 112 L 535 138 L 312 140 Z"
            fill="rgba(6, 182, 212, 0.08)"
            stroke="#06B6D4"
            strokeWidth="1.6"
          />
          {/* ERA wedge blocks */}
          <polygon points="300,122 332,107 340,125 308,136" fill="rgba(245, 158, 11, 0.15)" stroke="#F59E0B" strokeWidth="1.1" />
          <polygon points="338,106 370,104 374,124 344,126" fill="rgba(245, 158, 11, 0.15)" stroke="#F59E0B" strokeWidth="1.1" />
          {/* Bustle ammo box & RWS */}
          <rect x="525" y="109" width="44" height="24" fill="none" stroke="#38BDF8" strokeWidth="1.1" />
          <rect x="415" y="79" width="22" height="24" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.2" />
          {/* Low compact hull */}
          <path
            d="M 205 157 L 270 141 L 575 141 L 602 155 L 602 182 L 205 182 Z"
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          {/* External fuel drums */}
          <rect x="582" y="132" width="24" height="12" rx="4" fill="none" stroke="#475569" strokeWidth="1.2" />
        </g>
      );

    case 'leclerc-compact':
      return (
        <g>
          {/* CN120-26 L/52 gun */}
          <path d="M 62 120 L 295 117 L 295 127 L 62 124 Z" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.5" />
          <rect x="170" y="115" width="32" height="14" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.2" />
          {/* Compact modular Leclerc turret */}
          <path
            d="M 290 112 L 348 97 L 555 97 L 568 136 L 306 139 Z"
            fill="rgba(6, 182, 212, 0.08)"
            stroke="#06B6D4"
            strokeWidth="1.6"
          />
          {/* Autoloader bustle separation line */}
          <line x1="468" y1="97" x2="468" y2="136" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 2" />
          {/* Commander sight + RWS */}
          <rect x="415" y="77" width="20" height="20" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.2" />
          <rect x="355" y="84" width="22" height="13" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.2" />
          {/* Hull */}
          <path
            d="M 198 156 L 265 140 L 584 140 L 604 156 L 604 184 L 198 184 Z"
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
        </g>
      );

    case 'merkava-rear':
      return (
        <g>
          {/* MG253 120mm gun */}
          <path d="M 88 119 L 315 116 L 315 126 L 88 123 Z" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.5" />
          <rect x="195" y="114" width="34" height="14" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.2" />
          {/* Rear-set Merkava sloped wedge turret */}
          <path
            d="M 308 115 L 380 95 L 498 96 L 560 114 L 552 138 L 325 138 Z"
            fill="rgba(6, 182, 212, 0.08)"
            stroke="#06B6D4"
            strokeWidth="1.6"
          />
          {/* Trophy radar panels */}
          <rect x="478" y="106" width="28" height="20" fill="rgba(245, 158, 11, 0.16)" stroke="#F59E0B" strokeWidth="1.2" />
          <rect x="410" y="78" width="22" height="17" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.2" />
          {/* Merkava front-engine hull with steep glacis & rear hatch */}
          <path
            d="M 188 158 L 240 137 L 585 139 L 598 160 L 598 185 L 188 185 Z"
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          {/* Front engine bay highlight */}
          <rect x="235" y="146" width="88" height="30" fill="rgba(245, 158, 11, 0.09)" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 2" />
          {/* Rear infantry exit door */}
          <line x1="590" y1="145" x2="590" y2="180" stroke="#06B6D4" strokeWidth="2" />
        </g>
      );

    case 'western-wedge':
    default:
      return (
        <g>
          {/* Long L/55 smoothbore gun */}
          <path d="M 54 120 L 298 117 L 298 127 L 54 124 Z" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.5" />
          <rect x="165" y="114" width="38" height="16" rx="2" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.2" />
          {/* Arrowhead wedge turret */}
          <path
            d="M 272 121 L 348 97 L 548 97 L 555 138 L 325 140 Z"
            fill="rgba(6, 182, 212, 0.08)"
            stroke="#06B6D4"
            strokeWidth="1.6"
          />
          {/* Wedge armor internal line */}
          <path d="M 272 121 L 348 97 L 348 139 Z" fill="rgba(245, 158, 11, 0.1)" stroke="#F59E0B" strokeWidth="1" />
          {/* PERI panoramic sight */}
          <rect x="422" y="76" width="20" height="21" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.2" />
          <rect x="358" y="85" width="22" height="12" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.2" />
          {/* Hull */}
          <path
            d="M 192 156 L 260 140 L 585 140 L 606 156 L 606 184 L 192 184 Z"
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
        </g>
      );
  }
};

export const TankBlueprintSvg: React.FC<TankBlueprintSvgProps> = ({
  tank,
  activeSubsystemId,
  onSelectSubsystem,
}) => {
  const wheelCount = tank.silhouetteType === 'eastern-low' ? 6 : 7;
  const wheelStartX = 230;
  const wheelGap = tank.silhouetteType === 'eastern-low' ? 58 : 53;

  return (
    <div className="relative w-full h-full bg-[#06090F] hud-grid-bg flex flex-col justify-between select-none overflow-hidden">
      {/* Top calibration coordinate line */}
      <div className="flex items-center justify-between px-4 pt-3 text-[11px] font-mono-tabular text-slate-400">
        <span>側視裝甲輪廓線圖 · {tank.designation}</span>
        <span>
          尺度 {tank.specs.lengthM.toFixed(2)}m × {tank.specs.widthM.toFixed(2)}m ×{' '}
          {tank.specs.heightM.toFixed(2)}m
        </span>
      </div>

      {/* Main SVG Canvas */}
      <div className="relative flex-1 flex items-center justify-center px-4 py-2">
        <svg
          viewBox="0 0 680 270"
          className="w-full h-full max-h-[340px]"
          role="img"
          aria-label={`${tank.designation} 工程構造藍圖`}
        >
          {/* Baseline ground & reticle grid */}
          <line x1="30" y1="215" x2="650" y2="215" stroke="#1E293B" strokeWidth="1" />
          <line x1="340" y1="20" x2="340" y2="245" stroke="#0F172A" strokeWidth="1" strokeDasharray="4 4" />

          {/* Dimension caliper: Overall Length */}
          <g className="text-[10px] font-mono-tabular">
            <line x1="54" y1="238" x2="606" y2="238" stroke="#334155" strokeWidth="1" />
            <line x1="54" y1="232" x2="54" y2="244" stroke="#475569" strokeWidth="1" />
            <line x1="606" y1="232" x2="606" y2="244" stroke="#475569" strokeWidth="1" />
            <rect x="280" y="230" width="100" height="16" fill="#06090F" />
            <text x="330" y="241" textAnchor="middle" fill="#94A3B8">
              全長 {tank.specs.lengthM.toFixed(2)} m
            </text>
          </g>

          {/* Dimension caliper: Overall Height */}
          <g className="text-[10px] font-mono-tabular">
            <line x1="635" y1="78" x2="635" y2="214" stroke="#334155" strokeWidth="1" />
            <line x1="629" y1="78" x2="641" y2="78" stroke="#475569" strokeWidth="1" />
            <line x1="629" y1="214" x2="641" y2="214" stroke="#475569" strokeWidth="1" />
            <text x="644" y="150" fill="#94A3B8">
              {tank.specs.heightM.toFixed(2)}m
            </text>
          </g>

          {/* Track assembly */}
          <path
            d="M 200 184 L 598 184 L 584 214 L 214 214 Z"
            fill="rgba(15, 23, 42, 0.7)"
            stroke="#475569"
            strokeWidth="1.4"
          />
          {/* Drive sprocket & Idler */}
          <circle cx="218" cy="192" r="13" fill="#070A0F" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="580" cy="192" r="13" fill="#070A0F" stroke="#38BDF8" strokeWidth="1.2" />

          {/* Road wheels */}
          {Array.from({ length: wheelCount }).map((_, idx) => {
            const cx = wheelStartX + 28 + idx * wheelGap;
            return (
              <g key={idx}>
                <circle cx={cx} cy="199" r="14" fill="#0B1120" stroke="#64748B" strokeWidth="1.3" />
                <circle cx={cx} cy="199" r="5" fill="#070A0F" stroke="#38BDF8" strokeWidth="1" />
              </g>
            );
          })}

          {/* Tank Hull & Turret silhouette */}
          {renderHullAndTurret(tank.silhouetteType)}

          {/* Interactive Subsystem Hotspots */}
          {tank.subsystems.map((node) => {
            const cx = (node.x / 100) * 680;
            const cy = (node.y / 100) * 270;
            const isActive = activeSubsystemId === node.id;

            return (
              <g
                key={node.id}
                className="cursor-pointer group"
                onClick={() => onSelectSubsystem(node.id)}
                role="button"
                tabIndex={0}
                aria-label={`檢視 ${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSubsystem(node.id);
                  }
                }}
              >
                {/* Invisible larger click target */}
                <circle cx={cx} cy={cy} r="20" fill="transparent" />
                {/* Reticle outer bracket */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isActive ? 13 : 10}
                  fill={isActive ? 'rgba(245, 158, 11, 0.2)' : 'rgba(6, 182, 212, 0.12)'}
                  stroke={isActive ? '#F59E0B' : '#06B6D4'}
                  strokeWidth={isActive ? 1.8 : 1.2}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r="3"
                  fill={isActive ? '#F59E0B' : '#06B6D4'}
                />
                {/* Compact code label */}
                <text
                  x={cx}
                  y={cy - 16}
                  textAnchor="middle"
                  className={`font-mono-tabular text-[9px] ${
                    isActive ? 'fill-amber-300 font-semibold' : 'fill-slate-300'
                  }`}
                >
                  {node.code}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive instruction footer inside schematic */}
      <div className="flex items-center justify-between px-4 pb-2.5 text-[11px] text-slate-400 border-t border-slate-800/70 pt-2">
        <span>點擊藍圖節點檢視子系統工程細節</span>
        <span className="font-mono-tabular text-cyan-400">
          {tank.specs.caliberMm}mm L/{tank.specs.barrelLengthCalibers}
        </span>
      </div>
    </div>
  );
};
