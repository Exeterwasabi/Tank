import React from 'react';
import { RADAR_AXES, TankUnit } from '../data/tanks';

interface RadarChartSvgProps {
  primaryTank: TankUnit;
  secondaryTank?: TankUnit | null;
  size?: number;
}

export const RadarChartSvg: React.FC<RadarChartSvgProps> = ({
  primaryTank,
  secondaryTank = null,
  size = 320,
}) => {
  const center = size / 2;
  const radius = size * 0.34;
  const rings = [20, 40, 60, 80, 100];
  const axisCount = RADAR_AXES.length;

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / axisCount - Math.PI / 2;
    const r = (value / 100) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const buildPolygonPoints = (tank: TankUnit) =>
    RADAR_AXES.map((axis, idx) => {
      const val = tank.radarMetrics[axis.key];
      const pt = getPoint(idx, val);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[320px] h-auto select-none"
        role="img"
        aria-label={`${primaryTank.designation} 戰術性能雷達圖`}
      >
        {/* Concentric calibration rings */}
        {rings.map((ring) => {
          const points = RADAR_AXES.map((_, idx) => {
            const pt = getPoint(idx, ring);
            return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={ring}
              points={points}
              fill="none"
              stroke={ring === 100 ? '#334155' : '#1E293B'}
              strokeWidth={ring === 100 ? 1.25 : 1}
              strokeDasharray={ring === 60 ? '3 3' : undefined}
            />
          );
        })}

        {/* Radial coordinate axes */}
        {RADAR_AXES.map((axis, idx) => {
          const outer = getPoint(idx, 100);
          const labelPt = getPoint(idx, 120);
          const primaryVal = primaryTank.radarMetrics[axis.key];
          const secondaryVal = secondaryTank ? secondaryTank.radarMetrics[axis.key] : null;

          return (
            <g key={axis.key}>
              <line
                x1={center}
                y1={center}
                x2={outer.x}
                y2={outer.y}
                stroke="#1E293B"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y - 4}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-slate-300 text-[11px] font-medium"
              >
                {axis.shortLabel}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + 10}
                textAnchor="middle"
                dominantBaseline="central"
                className="font-mono-tabular text-[10px] fill-cyan-400"
              >
                {primaryVal}
                {secondaryVal !== null ? ` / ${secondaryVal}` : ''}
              </text>
            </g>
          );
        })}

        {/* Scale reference ticks along top vertical axis */}
        {[40, 80].map((val) => {
          const pt = getPoint(0, val);
          return (
            <text
              key={val}
              x={pt.x + 5}
              y={pt.y + 2}
              className="fill-slate-500 text-[9px] font-mono-tabular"
            >
              {val}
            </text>
          );
        })}

        {/* Secondary comparison tank polygon (Amber) */}
        {secondaryTank && (
          <g>
            <polygon
              points={buildPolygonPoints(secondaryTank)}
              fill="rgba(245, 158, 11, 0.16)"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            {RADAR_AXES.map((axis, idx) => {
              const pt = getPoint(idx, secondaryTank.radarMetrics[axis.key]);
              return (
                <circle
                  key={`sec-${axis.key}`}
                  cx={pt.x}
                  cy={pt.y}
                  r="3"
                  fill="#070A0F"
                  stroke="#F59E0B"
                  strokeWidth="1.75"
                />
              );
            })}
          </g>
        )}

        {/* Primary tank polygon (Cyan) */}
        <g>
          <polygon
            points={buildPolygonPoints(primaryTank)}
            fill="rgba(6, 182, 212, 0.2)"
            stroke="#06B6D4"
            strokeWidth="2"
          />
          {RADAR_AXES.map((axis, idx) => {
            const pt = getPoint(idx, primaryTank.radarMetrics[axis.key]);
            return (
              <circle
                key={`pri-${axis.key}`}
                cx={pt.x}
                cy={pt.y}
                r="3.5"
                fill="#070A0F"
                stroke="#06B6D4"
                strokeWidth="2"
              />
            );
          })}
        </g>
      </svg>

      {/* Clean unboxed legend */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-0.5 bg-cyan-400" aria-hidden="true" />
          <span className="font-mono-tabular">{primaryTank.designation}</span>
        </div>
        {secondaryTank && (
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-3 h-0.5 border-t-2 border-dashed border-amber-400"
              aria-hidden="true"
            />
            <span className="font-mono-tabular text-amber-300">{secondaryTank.designation}</span>
          </div>
        )}
      </div>
    </div>
  );
};
