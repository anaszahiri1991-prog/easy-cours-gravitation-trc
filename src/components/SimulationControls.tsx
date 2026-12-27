import React from 'react';
import {
  CelestialBody,
  SatelliteConfig,
  SimulationParams,
} from '../types/physics';
import {
  CELESTIAL_BODIES,
  DUAL_SATELLITE_PAIRS,
  SATELLITE_PRESETS,
  DualPresetPair,
} from '../constants/physicsConstants';
import { Sliders, Eye, Globe2, Sparkles, Satellite } from 'lucide-react';

interface SimulationControlsProps {
  planet: CelestialBody;
  onSelectPlanet: (planet: CelestialBody) => void;
  satellite1: SatelliteConfig;
  satellite2: SatelliteConfig;
  onUpdateSatellite1: (updates: Partial<SatelliteConfig>) => void;
  onUpdateSatellite2: (updates: Partial<SatelliteConfig>) => void;
  onApplyDualPreset: (preset: DualPresetPair) => void;
  params: SimulationParams;
  onUpdateParams: (updates: Partial<SimulationParams>) => void;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  planet,
  onSelectPlanet,
  satellite1,
  satellite2,
  onUpdateSatellite1,
  onUpdateSatellite2,
  onApplyDualPreset,
  params,
  onUpdateParams,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-blue-600" />
          Paramètres & Configurations TRC
        </h2>
        <span className="text-xs text-slate-500 font-medium">Contrôles interactifs</span>
      </div>

      {/* Recommended Scenarios / Dual Presets */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-700 block">
          Scénarios recommandés pour le Tronc Commun :
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {DUAL_SATELLITE_PAIRS.map((pair) => (
            <button
              key={pair.id}
              onClick={() => onApplyDualPreset(pair)}
              className="p-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/40 text-left transition-all group"
            >
              <div className="font-bold text-xs text-slate-900 group-hover:text-blue-700">
                {pair.name}
              </div>
              <div className="text-[11px] text-slate-500 font-mono mt-0.5">{pair.tagline}</div>
              <div className="text-[10px] text-slate-600 mt-1 line-clamp-1 italic">
                {pair.pedagogicalFocus}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Satellite 1 Controls */}
      <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/20 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-blue-600 text-white font-bold text-[11px] flex items-center justify-center">
              S1
            </span>
            <span className="font-bold text-xs text-blue-900">Satellite 1 (Bleu)</span>
          </div>
          {/* Quick preset selector for Sat 1 */}
          <select
            className="text-xs border border-slate-200 rounded-lg px-2 py-1 bg-white text-slate-700"
            onChange={(e) => {
              const preset = SATELLITE_PRESETS.find((p) => p.id === e.target.value);
              if (preset) {
                onUpdateSatellite1({
                  name: preset.name,
                  mass: preset.mass,
                  altitude: preset.altitude,
                });
              }
            }}
            value=""
          >
            <option value="" disabled>Modèle prédéfini...</option>
            {SATELLITE_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.altitude} km)
              </option>
            ))}
          </select>
        </div>

        {/* Altitude slider S1 */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600">Altitude <code className="font-mono text-blue-700 font-bold">h₁</code> :</span>
            <strong className="font-mono text-slate-900">{satellite1.altitude.toLocaleString('fr-FR')} km</strong>
          </div>
          <input
            type="range"
            min="200"
            max="36000"
            step="100"
            value={satellite1.altitude}
            onChange={(e) => onUpdateSatellite1({ altitude: Number(e.target.value) })}
            className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>200 km (LEO)</span>
            <span>20 200 km (GPS)</span>
            <span>36 000 km (GEO)</span>
          </div>
        </div>

        {/* Mass slider S1 */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600">Masse <code className="font-mono text-blue-700 font-bold">m₁</code> :</span>
            <strong className="font-mono text-slate-900">{satellite1.mass.toLocaleString('fr-FR')} kg</strong>
          </div>
          <input
            type="range"
            min="10"
            max="450000"
            step="50"
            value={satellite1.mass}
            onChange={(e) => onUpdateSatellite1({ mass: Number(e.target.value) })}
            className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
          />
        </div>
      </div>

      {/* Satellite 2 Controls */}
      <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/20 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-amber-600 text-white font-bold text-[11px] flex items-center justify-center">
              S2
            </span>
            <span className="font-bold text-xs text-amber-900">Satellite 2 (Ambre)</span>
          </div>
          {/* Quick preset selector for Sat 2 */}
          <select
            className="text-xs border border-slate-200 rounded-lg px-2 py-1 bg-white text-slate-700"
            onChange={(e) => {
              const preset = SATELLITE_PRESETS.find((p) => p.id === e.target.value);
              if (preset) {
                onUpdateSatellite2({
                  name: preset.name,
                  mass: preset.mass,
                  altitude: preset.altitude,
                });
              }
            }}
            value=""
          >
            <option value="" disabled>Modèle prédéfini...</option>
            {SATELLITE_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.altitude} km)
              </option>
            ))}
          </select>
        </div>

        {/* Altitude slider S2 */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600">Altitude <code className="font-mono text-amber-700 font-bold">h₂</code> :</span>
            <strong className="font-mono text-slate-900">{satellite2.altitude.toLocaleString('fr-FR')} km</strong>
          </div>
          <input
            type="range"
            min="200"
            max="36000"
            step="100"
            value={satellite2.altitude}
            onChange={(e) => onUpdateSatellite2({ altitude: Number(e.target.value) })}
            className="w-full accent-amber-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>200 km (LEO)</span>
            <span>20 200 km (GPS)</span>
            <span>36 000 km (GEO)</span>
          </div>
        </div>

        {/* Mass slider S2 */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600">Masse <code className="font-mono text-amber-700 font-bold">m₂</code> :</span>
            <strong className="font-mono text-slate-900">{satellite2.mass.toLocaleString('fr-FR')} kg</strong>
          </div>
          <input
            type="range"
            min="10"
            max="450000"
            step="50"
            value={satellite2.mass}
            onChange={(e) => onUpdateSatellite2({ mass: Number(e.target.value) })}
            className="w-full accent-amber-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
          />
        </div>
      </div>

      {/* Astre Central (Planet) Selector */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <Globe2 className="w-3.5 h-3.5 text-blue-600" /> Astre attracteur central :
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CELESTIAL_BODIES.map((body) => (
            <button
              key={body.id}
              onClick={() => onSelectPlanet(body)}
              className={`p-2.5 rounded-xl border text-center transition-all text-xs ${
                planet.id === body.id
                  ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="text-base mb-0.5">{body.symbol}</div>
              <div className="font-semibold">{body.name}</div>
              <div className="text-[10px] text-slate-500 font-mono">g₀ ≈ {body.surfaceG} N/kg</div>
            </button>
          ))}
        </div>
      </div>

      {/* Visual Display Toggles */}
      <div className="space-y-2 pt-2 border-t border-slate-200">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5 text-slate-600" /> Éléments graphiques affichés :
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
          <label className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={params.showGravitationalForce}
              onChange={(e) => onUpdateParams({ showGravitationalForce: e.target.checked })}
              className="accent-blue-600 rounded"
            />
            <span className="text-slate-800">Force <code className="text-blue-700 font-mono">F⃗_{'{T/S}'}</code></span>
          </label>

          <label className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={params.showWeightVector}
              onChange={(e) => onUpdateParams({ showWeightVector: e.target.checked })}
              className="accent-emerald-600 rounded"
            />
            <span className="text-slate-800">Poids <code className="text-emerald-700 font-mono">P⃗_h</code></span>
          </label>

          <label className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={params.showVelocityVector}
              onChange={(e) => onUpdateParams({ showVelocityVector: e.target.checked })}
              className="accent-red-600 rounded"
            />
            <span className="text-slate-800">Vitesse <code className="text-red-600 font-mono">v⃗</code></span>
          </label>

          <label className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={params.showMutualForce}
              onChange={(e) => onUpdateParams({ showMutualForce: e.target.checked })}
              className="accent-purple-600 rounded"
            />
            <span className="text-slate-800">Attraction mutuelle <code className="text-purple-700 font-mono">F⃗₁₂</code></span>
          </label>

          <label className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={params.showAltitudeRuler}
              onChange={(e) => onUpdateParams({ showAltitudeRuler: e.target.checked })}
              className="accent-slate-700 rounded"
            />
            <span className="text-slate-800">Rayon & Altitude</span>
          </label>

          <label className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
            <input
              type="checkbox"
              checked={params.showOrbits}
              onChange={(e) => onUpdateParams({ showOrbits: e.target.checked })}
              className="accent-slate-700 rounded"
            />
            <span className="text-slate-800">Trajectoires (orbites)</span>
          </label>
        </div>
      </div>
    </div>
  );
};
