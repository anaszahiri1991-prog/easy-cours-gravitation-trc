import React, { useState } from 'react';
import { CelestialBody, SatelliteConfig } from '../types/physics';
import {
  calculateDistanceMeters,
  calculateGravityAtAltitude,
  calculateOrbitalSpeed,
  calculateWeightAtAltitude,
  formatScientific,
} from '../constants/physicsConstants';
import { LineChart, Info, HelpCircle } from 'lucide-react';

interface GraphAnalysisProps {
  planet: CelestialBody;
  satellite1: SatelliteConfig;
  satellite2: SatelliteConfig;
}

export const GraphAnalysis: React.FC<GraphAnalysisProps> = ({
  planet,
  satellite1,
  satellite2,
}) => {
  const [graphMode, setGraphMode] = useState<'gravity' | 'force_weight' | 'speed'>('gravity');
  const [cursorAltitude, setCursorAltitude] = useState<number>(400);

  // Maximum altitude for the graph display (e.g., 40,000 km covers GEO)
  const maxAltKm = 40000;
  const numPoints = 80;

  // Generate points
  const points = [];
  const g0 = calculateGravityAtAltitude(planet.mass, planet.radius, 0);

  for (let i = 0; i <= numPoints; i++) {
    const h = (i / numPoints) * maxAltKm;
    const g = calculateGravityAtAltitude(planet.mass, planet.radius, h);
    const P1 = calculateWeightAtAltitude(satellite1.mass, g);
    const v = calculateOrbitalSpeed(planet.mass, planet.radius, h);
    points.push({ h, g, P1, v });
  }

  // Current values at cursor
  const cursorG = calculateGravityAtAltitude(planet.mass, planet.radius, cursorAltitude);
  const cursorP1 = calculateWeightAtAltitude(satellite1.mass, cursorG);
  const cursorV = calculateOrbitalSpeed(planet.mass, planet.radius, cursorAltitude);

  // Graph SVG Dimensions
  const svgWidth = 720;
  const svgHeight = 260;
  const padding = { top: 25, right: 30, bottom: 40, left: 60 };
  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  // Scales
  const getX = (alt: number) => padding.left + (alt / maxAltKm) * plotWidth;

  let maxY = 10;
  if (graphMode === 'gravity') maxY = g0 * 1.05;
  else if (graphMode === 'force_weight') {
    const maxP = calculateWeightAtAltitude(satellite1.mass, g0);
    maxY = maxP * 1.05;
  } else if (graphMode === 'speed') {
    const maxV = calculateOrbitalSpeed(planet.mass, planet.radius, 0) / 1000; // in km/s
    maxY = maxV * 1.1;
  }

  const getY = (val: number) => {
    return padding.top + plotHeight - (val / maxY) * plotHeight;
  };

  // Build path
  const pathD = points
    .map((pt, i) => {
      let yVal = pt.g;
      if (graphMode === 'force_weight') yVal = pt.P1;
      else if (graphMode === 'speed') yVal = pt.v / 1000;
      const x = getX(pt.h);
      const y = getY(yVal);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  // Satellite positions on graph
  const sat1Val =
    graphMode === 'gravity'
      ? calculateGravityAtAltitude(planet.mass, planet.radius, satellite1.altitude)
      : graphMode === 'force_weight'
      ? calculateWeightAtAltitude(satellite1.mass, calculateGravityAtAltitude(planet.mass, planet.radius, satellite1.altitude))
      : calculateOrbitalSpeed(planet.mass, planet.radius, satellite1.altitude) / 1000;

  const sat2Val =
    graphMode === 'gravity'
      ? calculateGravityAtAltitude(planet.mass, planet.radius, satellite2.altitude)
      : graphMode === 'force_weight'
      ? calculateWeightAtAltitude(satellite1.mass, calculateGravityAtAltitude(planet.mass, planet.radius, satellite2.altitude))
      : calculateOrbitalSpeed(planet.mass, planet.radius, satellite2.altitude) / 1000;

  const sat1X = getX(satellite1.altitude);
  const sat1Y = getY(sat1Val);

  const sat2X = getX(satellite2.altitude);
  const sat2Y = getY(sat2Val);

  // Notable points: h = 0, h = R_T (where g = g0/4), h = 2*R_T (g = g0/9)
  const notablePoints = [
    { label: 'Surface (h = 0)', h: 0, g: g0 },
    { label: 'h = R_T', h: planet.radius, g: g0 / 4 },
    { label: 'h = 2·R_T', h: 2 * planet.radius, g: g0 / 9 },
    { label: 'GEO (35 786 km)', h: 35786, g: calculateGravityAtAltitude(planet.mass, planet.radius, 35786) },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-slate-900 flex items-center gap-2">
            <LineChart className="w-5 h-5 text-blue-600" />
            Analyse Graphique : Évolution en Fonction de l&apos;Altitude h
          </h2>
          <p className="text-xs md:text-sm text-slate-600">
            Observation de la décroissance en <span className="font-mono font-semibold">1/(R_T + h)²</span> et superposition exacte <span className="font-mono font-bold text-emerald-700">F(h) ≡ P(h)</span>.
          </p>
        </div>

        {/* Graph Mode Buttons */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setGraphMode('gravity')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              graphMode === 'gravity'
                ? 'bg-white text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pesanteur g(h)
          </button>
          <button
            onClick={() => setGraphMode('force_weight')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              graphMode === 'force_weight'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            F_{'{T/S}'}(h) & P(h)
          </button>
          <button
            onClick={() => setGraphMode('speed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              graphMode === 'speed'
                ? 'bg-white text-red-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Vitesse v(h)
          </button>
        </div>
      </div>

      {/* SVG Interactive Chart */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[680px]">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-50/60 rounded-xl border border-slate-200"
          >
            {/* Grid lines horizontal */}
            {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
              const y = padding.top + plotHeight * (1 - pct);
              const labelVal = (pct * maxY).toFixed(graphMode === 'speed' ? 1 : 2);
              return (
                <g key={idx}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={padding.left + plotWidth}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray={pct === 0 ? '' : '3 3'}
                  />
                  <text
                    x={padding.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="text-[10px] font-mono fill-slate-500"
                  >
                    {labelVal}
                  </text>
                </g>
              );
            })}

            {/* Grid lines vertical (altitudes: 0, 10000, 20000, 30000, 40000 km) */}
            {[0, 10000, 20000, 30000, 40000].map((alt, idx) => {
              const x = getX(alt);
              return (
                <g key={idx}>
                  <line
                    x1={x}
                    y1={padding.top}
                    x2={x}
                    y2={padding.top + plotHeight}
                    stroke="#e2e8f0"
                    strokeDasharray={alt === 0 ? '' : '3 3'}
                  />
                  <text
                    x={x}
                    y={padding.top + plotHeight + 16}
                    textAnchor="middle"
                    className="text-[10px] font-mono fill-slate-500"
                  >
                    {alt === 0 ? '0' : `${alt / 1000}k`} km
                  </text>
                </g>
              );
            })}

            {/* Axes Labels */}
            <text
              x={padding.left + plotWidth / 2}
              y={svgHeight - 6}
              textAnchor="middle"
              className="text-[11px] font-medium fill-slate-600"
            >
              Altitude h au-dessus de la Terre (km)
            </text>
            <text
              x={14}
              y={padding.top + plotHeight / 2}
              textAnchor="middle"
              transform={`rotate(-90 14 ${padding.top + plotHeight / 2})`}
              className="text-[11px] font-medium fill-slate-600"
            >
              {graphMode === 'gravity'
                ? 'Intensité de pesanteur g(h) en N/kg'
                : graphMode === 'force_weight'
                ? `Force & Poids en Newtons (N) [m = ${satellite1.mass} kg]`
                : 'Vitesse orbitale v(h) en km/s'}
            </text>

            {/* The Curve Path */}
            <path
              d={pathD}
              fill="none"
              stroke={
                graphMode === 'gravity'
                  ? '#2563eb'
                  : graphMode === 'force_weight'
                  ? '#059669'
                  : '#ef4444'
              }
              strokeWidth="2.5"
            />

            {/* If force_weight mode, draw a second dashed curve for P(h) right on top to prove superposition */}
            {graphMode === 'force_weight' && (
              <path
                d={pathD}
                fill="none"
                stroke="#2563eb"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            )}

            {/* Notable TRC Points on g(h) graph */}
            {graphMode === 'gravity' &&
              notablePoints.map((np, idx) => {
                if (np.h > maxAltKm) return null;
                const nx = getX(np.h);
                const ny = getY(np.g);
                return (
                  <g key={idx}>
                    <circle cx={nx} cy={ny} r="4" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
                    <text
                      x={nx}
                      y={ny - 9}
                      textAnchor="middle"
                      className="text-[9px] font-mono fill-slate-700 font-semibold"
                    >
                      {np.g.toFixed(2)} N/kg
                    </text>
                  </g>
                );
              })}

            {/* Satellite 1 Marker */}
            <g>
              <line
                x1={sat1X}
                y1={padding.top}
                x2={sat1X}
                y2={padding.top + plotHeight}
                stroke="#2563eb"
                strokeDasharray="2 2"
                strokeWidth="1"
              />
              <circle cx={sat1X} cy={sat1Y} r="6" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
              <text
                x={sat1X + (sat1X > plotWidth * 0.8 ? -10 : 10)}
                y={sat1Y - 6}
                textAnchor={sat1X > plotWidth * 0.8 ? 'end' : 'start'}
                className="text-[10px] font-bold fill-blue-700"
              >
                S1 ({satellite1.name})
              </text>
            </g>

            {/* Satellite 2 Marker */}
            <g>
              <line
                x1={sat2X}
                y1={padding.top}
                x2={sat2X}
                y2={padding.top + plotHeight}
                stroke="#d97706"
                strokeDasharray="2 2"
                strokeWidth="1"
              />
              <circle cx={sat2X} cy={sat2Y} r="6" fill="#d97706" stroke="#ffffff" strokeWidth="2" />
              <text
                x={sat2X + (sat2X > plotWidth * 0.8 ? -10 : 10)}
                y={sat2Y - 6}
                textAnchor={sat2X > plotWidth * 0.8 ? 'end' : 'start'}
                className="text-[10px] font-bold fill-amber-700"
              >
                S2 ({satellite2.name})
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Interactive Altitude Explorer Slider */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            <span className="text-xs font-semibold text-slate-800">
              Curseur d&apos;exploration libre d&apos;altitude :
            </span>
            <strong className="text-xs font-mono text-blue-700">
              h = {cursorAltitude.toLocaleString('fr-FR')} km
            </strong>
          </div>
          <div className="text-xs text-slate-500 font-mono">
            r = (R_T + h) = {(planet.radius + cursorAltitude).toLocaleString('fr-FR')} km
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="40000"
          step="100"
          value={cursorAltitude}
          onChange={(e) => setCursorAltitude(Number(e.target.value))}
          className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
        />

        {/* Calculated cards for explored altitude */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
          <div className="p-2.5 rounded-lg bg-white border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Intensité g(h)</span>
            <strong className="text-slate-900 font-mono text-sm">{cursorG.toFixed(3)} N/kg</strong>
            <span className="text-[10px] text-slate-400 block">{((cursorG / g0) * 100).toFixed(1)}% de g₀</span>
          </div>

          <div className="p-2.5 rounded-lg bg-white border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Poids P pour Sat 1</span>
            <strong className="text-emerald-700 font-mono text-sm">
              {cursorP1.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} N
            </strong>
            <span className="text-[10px] text-slate-400 block">Identique à F_{'{T/S}'}</span>
          </div>

          <div className="p-2.5 rounded-lg bg-white border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Vitesse orbitale v</span>
            <strong className="text-red-600 font-mono text-sm">{(cursorV / 1000).toFixed(2)} km/s</strong>
            <span className="text-[10px] text-slate-400 block">{Math.round(cursorV * 3.6).toLocaleString('fr-FR')} km/h</span>
          </div>

          <div className="p-2.5 rounded-lg bg-white border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Rapport g_h / g₀</span>
            <strong className="text-blue-700 font-mono text-sm">{(cursorG / g0).toFixed(4)}</strong>
            <span className="text-[10px] text-slate-400 block">[R_T / (R_T + h)]²</span>
          </div>
        </div>
      </div>

      {/* Course Note Box */}
      <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong className="text-blue-950 font-semibold block">
            Propriété remarquable du cours TRC (Question fréquente d’interrogation) :
          </strong>
          <p>
            Pour <span className="font-mono font-bold">h = R_T</span> (soit à une altitude égale au rayon de la Terre, ~6 371 km), la distance au centre vaut <span className="font-mono">r = 2 · R_T</span>. La pesanteur vaut alors exactement le quart de sa valeur à la surface : <span className="font-mono font-bold">g_h = g₀ / 4 ≈ 2,45 N/kg</span>.
          </p>
        </div>
      </div>
    </div>
  );
};
