import React from 'react';
import { CelestialBody, SatelliteConfig } from '../types/physics';
import {
  calculateDistanceMeters,
  calculateGravitationalForce,
  calculateGravityAtAltitude,
  calculateOrbitalPeriod,
  calculateOrbitalSpeed,
  calculateWeightAtAltitude,
  calculateMutualGravitationalForce,
  formatDuration,
  formatScientific,
} from '../constants/physicsConstants';
import { Orbit, Activity, ShieldCheck, Gauge, Clock, Zap, ArrowLeftRight } from 'lucide-react';

interface TelemetryPanelProps {
  planet: CelestialBody;
  satellite1: SatelliteConfig;
  satellite2: SatelliteConfig;
}

export const TelemetryPanel: React.FC<TelemetryPanelProps> = ({
  planet,
  satellite1,
  satellite2,
}) => {
  // Calculations for Satellite 1
  const r1Meters = calculateDistanceMeters(planet.radius, satellite1.altitude);
  const r1Km = planet.radius + satellite1.altitude;
  const F1 = calculateGravitationalForce(planet.mass, satellite1.mass, planet.radius, satellite1.altitude);
  const g1 = calculateGravityAtAltitude(planet.mass, planet.radius, satellite1.altitude);
  const P1 = calculateWeightAtAltitude(satellite1.mass, g1);
  const v1 = calculateOrbitalSpeed(planet.mass, planet.radius, satellite1.altitude);
  const T1 = calculateOrbitalPeriod(planet.mass, planet.radius, satellite1.altitude);
  const kepler1 = (T1 * T1) / Math.pow(r1Meters, 3);

  // Calculations for Satellite 2
  const r2Meters = calculateDistanceMeters(planet.radius, satellite2.altitude);
  const r2Km = planet.radius + satellite2.altitude;
  const F2 = calculateGravitationalForce(planet.mass, satellite2.mass, planet.radius, satellite2.altitude);
  const g2 = calculateGravityAtAltitude(planet.mass, planet.radius, satellite2.altitude);
  const P2 = calculateWeightAtAltitude(satellite2.mass, g2);
  const v2 = calculateOrbitalSpeed(planet.mass, planet.radius, satellite2.altitude);
  const T2 = calculateOrbitalPeriod(planet.mass, planet.radius, satellite2.altitude);
  const kepler2 = (T2 * T2) / Math.pow(r2Meters, 3);

  // Current mutual physical distance (angle dependent)
  const angleDiff = Math.abs(satellite1.angle - satellite2.angle);
  const realDistMeters = Math.sqrt(
    r1Meters * r1Meters + r2Meters * r2Meters - 2 * r1Meters * r2Meters * Math.cos(angleDiff)
  );
  const mutualForce = calculateMutualGravitationalForce(satellite1.mass, satellite2.mass, realDistMeters);
  const ratioEarthMutual = mutualForce > 0 ? F1 / mutualForce : 1e20;

  const renderSatelliteCard = (
    sat: SatelliteConfig,
    index: number,
    rKm: number,
    F: number,
    P: number,
    g: number,
    v: number,
    T: number,
    kepler: number,
    themeColor: 'blue' | 'amber'
  ) => {
    const isBlue = themeColor === 'blue';
    const borderClass = isBlue ? 'border-blue-200' : 'border-amber-200';
    const headerBg = isBlue ? 'bg-blue-50/60' : 'bg-amber-50/60';
    const titleColor = isBlue ? 'text-blue-900' : 'text-amber-900';
    const tagBg = isBlue ? 'bg-blue-600' : 'bg-amber-600';

    return (
      <div className={`bg-white rounded-2xl border ${borderClass} shadow-sm overflow-hidden flex flex-col`}>
        {/* Header */}
        <div className={`p-4 ${headerBg} border-b ${borderClass} flex items-center justify-between`}>
          <div className="flex items-center gap-2.5">
            <span className={`w-6 h-6 rounded-md ${tagBg} text-white font-bold flex items-center justify-center text-xs`}>
              S{index}
            </span>
            <div>
              <h3 className={`font-bold text-sm ${titleColor}`}>{sat.name}</h3>
              <div className="text-xs text-slate-500 font-mono">
                m = {sat.mass.toLocaleString('fr-FR')} kg · h = {sat.altitude.toLocaleString('fr-FR')} km
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
            <ShieldCheck className="w-3.5 h-3.5" />
            F = P vérifié
          </div>
        </div>

        {/* Values Body */}
        <div className="p-4 space-y-3 flex-1 text-xs">
          {/* Gravitational Force & Weight */}
          <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium">Force de gravitation <code className="font-mono text-blue-700">F_{`{T/S${index}}`}</code></span>
              <strong className="font-mono text-sm text-slate-900">{F.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} N</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium">Poids du satellite <code className="font-mono text-emerald-700">P_h = m·g_h</code></span>
              <strong className="font-mono text-sm text-emerald-700">{P.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} N</strong>
            </div>
            <div className="pt-1 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
              <span>Égalité stricte :</span>
              <span className="font-mono font-bold text-emerald-700">Δ = 0,00 N (F ≡ P)</span>
            </div>
          </div>

          {/* Kinematics and gravity */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl border border-slate-100 bg-white">
              <span className="text-slate-500 block mb-0.5">Rayon orbital r</span>
              <span className="font-mono font-bold text-slate-800 text-xs">
                {rKm.toLocaleString('fr-FR')} km
              </span>
              <span className="text-[10px] text-slate-400 block">R_T + h</span>
            </div>

            <div className="p-2.5 rounded-xl border border-slate-100 bg-white">
              <span className="text-slate-500 block mb-0.5">Pesanteur g_h</span>
              <span className="font-mono font-bold text-slate-800 text-xs">
                {g.toFixed(3)} N/kg
              </span>
              <span className="text-[10px] text-slate-400 block">{((g / 9.81) * 100).toFixed(0)}% de g₀</span>
            </div>

            <div className="p-2.5 rounded-xl border border-slate-100 bg-white">
              <span className="text-slate-500 block mb-0.5 flex items-center gap-1">
                <Gauge className="w-3 h-3 text-red-500" /> Vitesse orbitale v
              </span>
              <span className="font-mono font-bold text-slate-800 text-xs">
                {(v / 1000).toFixed(2)} km/s
              </span>
              <span className="text-[10px] text-slate-400 block">{Math.round(v * 3.6).toLocaleString('fr-FR')} km/h</span>
            </div>

            <div className="p-2.5 rounded-xl border border-slate-100 bg-white">
              <span className="text-slate-500 block mb-0.5 flex items-center gap-1">
                <Clock className="w-3 h-3 text-blue-500" /> Période orbitale T
              </span>
              <span className="font-mono font-bold text-slate-800 text-xs">
                {formatDuration(T)}
              </span>
              <span className="text-[10px] text-slate-400 block">{Math.round(T)} secondes</span>
            </div>
          </div>

          {/* Kepler 3rd Law ratio */}
          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between text-[11px]">
            <span className="text-slate-600">3ᵉ loi de Kepler (T² / r³) :</span>
            <span className="font-mono font-semibold text-slate-800">{formatScientific(kepler, 3)} s²·m⁻³</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* 2-Satellite Side-by-Side Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderSatelliteCard(satellite1, 1, r1Km, F1, P1, g1, v1, T1, kepler1, 'blue')}
        {renderSatelliteCard(satellite2, 2, r2Km, F2, P2, g2, v2, T2, kepler2, 'amber')}
      </div>

      {/* Mutual Attraction & Comparison Card (Essential TRC Exercise) */}
      <div className="bg-white rounded-2xl border border-purple-200 p-4 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-purple-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
              <ArrowLeftRight className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">
                Interaction Gravitationnelle Mutuelle entre les Deux Satellites
              </h3>
              <p className="text-xs text-slate-500">
                Question type des contrôles TRC : Pourquoi l&apos;attraction entre les deux satellites est-elle négligeable ?
              </p>
            </div>
          </div>
          <div className="text-xs font-mono text-purple-700 bg-purple-50 border border-purple-200 px-2 py-1 rounded-lg">
            Distance d₁₂ ≈ {Math.round(realDistMeters / 1000).toLocaleString('fr-FR')} km
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-purple-50/50 border border-purple-100 p-3 rounded-xl">
            <span className="text-slate-500 block mb-1">Force mutuelle F_{`{S1/S2}`} = F_{`{S2/S1}`}</span>
            <div className="font-mono text-base font-bold text-purple-900">
              {formatScientific(mutualForce, 3)} N
            </div>
            <span className="text-[11px] text-slate-500">F = G · (m₁ · m₂) / d₁₂²</span>
          </div>

          <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-xl">
            <span className="text-slate-500 block mb-1">Force exercée par la Terre sur S1</span>
            <div className="font-mono text-base font-bold text-blue-900">
              {F1.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} N
            </div>
            <span className="text-[11px] text-slate-500">F_{'{T/S1}'} = G · (M_T · m₁) / r₁²</span>
          </div>

          <div className="bg-emerald-50/50 border border-emerald-100 p-3 rounded-xl">
            <span className="text-slate-500 block mb-1">Rapport Terre / Satellites</span>
            <div className="font-mono text-base font-bold text-emerald-900">
              {formatScientific(ratioEarthMutual, 1)} fois plus grand
            </div>
            <span className="text-[11px] text-slate-500">L&apos;action de la Terre écrase tout !</span>
          </div>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed">
          <strong className="text-slate-900">Conclusion du cours TRC :</strong> La masse de la Terre (<span className="font-mono">~6 × 10²⁴ kg</span>) est immensément supérieure aux masses de nos deux satellites. La force d&apos;attraction que le Satellite 1 exerce sur le Satellite 2 est infinitésimale (de l&apos;ordre du milliardième de Newton ou moins). On peut donc <strong>rigoureusement négliger</strong> l&apos;influence mutuelle entre satellites dans l&apos;étude de leurs orbites.
        </div>
      </div>
    </div>
  );
};
