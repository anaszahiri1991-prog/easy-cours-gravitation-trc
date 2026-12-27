/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  CelestialBody,
  SatelliteConfig,
  SimulationParams,
} from './types/physics';
import {
  CELESTIAL_BODIES,
  DUAL_SATELLITE_PAIRS,
  DualPresetPair,
} from './constants/physicsConstants';
import { OrbitalCanvas } from './components/OrbitalCanvas';
import { EquivalenceDemonstration } from './components/EquivalenceDemonstration';
import { TelemetryPanel } from './components/TelemetryPanel';
import { GraphAnalysis } from './components/GraphAnalysis';
import { TroncCommunQuiz } from './components/TroncCommunQuiz';
import { CourseSummary } from './components/CourseSummary';
import { SimulationControls } from './components/SimulationControls';
import {
  Orbit,
  Scale,
  LineChart,
  Award,
  BookOpen,
  Printer,
  Sparkles,
  Info,
} from 'lucide-react';

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<
    'simulation' | 'demonstration' | 'graph' | 'quiz' | 'memo'
  >('simulation');

  // Planet state (Default: Earth)
  const [planet, setPlanet] = useState<CelestialBody>(CELESTIAL_BODIES[0]);

  // Satellite 1 state (Default: ISS - Low Earth Orbit)
  const [satellite1, setSatellite1] = useState<SatelliteConfig>({
    id: 'sat1',
    name: 'Satellite 1 (ISS - LEO)',
    mass: 420000, // 420 tonnes
    altitude: 408, // 408 km
    color: '#2563eb',
    accentColor: '#60a5fa',
    angle: 0,
    angularVelocity: 0,
    trail: [],
  });

  // Satellite 2 state (Default: Meteosat / GEO)
  const [satellite2, setSatellite2] = useState<SatelliteConfig>({
    id: 'sat2',
    name: 'Satellite 2 (Météosat - GEO)',
    mass: 2000, // 2 tonnes
    altitude: 35786, // 35 786 km
    color: '#d97706',
    accentColor: '#fbbf24',
    angle: Math.PI / 3,
    angularVelocity: 0,
    trail: [],
  });

  // Simulation parameters
  const [params, setParams] = useState<SimulationParams>({
    timeMultiplier: 50,
    isPlaying: true,
    showGravitationalForce: true,
    showWeightVector: true,
    showVelocityVector: true,
    showMutualForce: true,
    showAltitudeRuler: true,
    showOrbits: true,
    scaleMode: 'enhanced',
    zoomLevel: 1,
  });

  // Handlers for satellite updates
  const handleUpdateSatellite1 = (updates: Partial<SatelliteConfig>) => {
    setSatellite1((prev) => ({ ...prev, ...updates }));
  };

  const handleUpdateSatellite2 = (updates: Partial<SatelliteConfig>) => {
    setSatellite2((prev) => ({ ...prev, ...updates }));
  };

  const handleUpdateParams = (updates: Partial<SimulationParams>) => {
    setParams((prev) => ({ ...prev, ...updates }));
  };

  const handleApplyDualPreset = (preset: DualPresetPair) => {
    setSatellite1((prev) => ({
      ...prev,
      name: preset.sat1.name,
      mass: preset.sat1.mass,
      altitude: preset.sat1.altitude,
    }));
    setSatellite2((prev) => ({
      ...prev,
      name: preset.sat2.name,
      mass: preset.sat2.mass,
      altitude: preset.sat2.altitude,
    }));
  };

  const handleTogglePlay = () => {
    setParams((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const handleResetAngles = () => {
    setSatellite1((prev) => ({ ...prev, angle: 0 }));
    setSatellite2((prev) => ({ ...prev, angle: Math.PI / 3 }));
  };

  const handleChangeTimeMultiplier = (multiplier: number) => {
    setParams((prev) => ({ ...prev, timeMultiplier: multiplier }));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Top Banner & Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <Orbit className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                  Gravitation Universelle & Deux Satellites
                </h1>
                <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                  Tronc Commun TRC
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Simulation orbitale & démonstration rigoureuse de l&apos;égalité :{' '}
                <strong className="text-slate-800 font-mono">Force Gravitationnelle F ≡ Poids P</strong>
              </p>
            </div>
          </div>

          {/* Quick telemetry badge */}
          <div className="flex items-center gap-3 text-xs bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl self-start md:self-auto">
            <div className="flex items-center gap-1.5 text-slate-600">
              <span>Astre :</span>
              <strong className="text-slate-900 font-semibold">{planet.name}</strong>
              <span className="text-slate-400 font-mono">(g₀ = {planet.surfaceG} N/kg)</span>
            </div>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <Scale className="w-3.5 h-3.5" />
              <span>F_{'{T/S}'} = P_h (100% vérifié)</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation Navigation bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1 border-t border-slate-100">
          <button
            onClick={() => setActiveTab('simulation')}
            className={`flex items-center gap-2 py-3 px-3.5 border-b-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'simulation'
                ? 'border-blue-600 text-blue-700 bg-blue-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Orbit className="w-4 h-4" />
            1. Simulation Orbitale & Télémétrie
          </button>

          <button
            onClick={() => setActiveTab('demonstration')}
            className={`flex items-center gap-2 py-3 px-3.5 border-b-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'demonstration'
                ? 'border-blue-600 text-blue-700 bg-blue-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Scale className="w-4 h-4 text-emerald-600" />
            2. Démonstration : F = P (TRC)
          </button>

          <button
            onClick={() => setActiveTab('graph')}
            className={`flex items-center gap-2 py-3 px-3.5 border-b-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'graph'
                ? 'border-blue-600 text-blue-700 bg-blue-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <LineChart className="w-4 h-4" />
            3. Analyse Graphique g(h) & v(h)
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 py-3 px-3.5 border-b-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'quiz'
                ? 'border-blue-600 text-blue-700 bg-blue-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Award className="w-4 h-4 text-amber-500" />
            4. Exercices & Contrôle TRC
          </button>

          <button
            onClick={() => setActiveTab('memo')}
            className={`flex items-center gap-2 py-3 px-3.5 border-b-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'memo'
                ? 'border-blue-600 text-blue-700 bg-blue-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            5. Fiche Synthèse du Cours
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* TAB 1: SIMULATION ORBITALE & TÉLÉMÉTRIE */}
        {activeTab === 'simulation' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left / Main Column: Canvas Simulation */}
              <div className="lg:col-span-8 space-y-4">
                <OrbitalCanvas
                  planet={planet}
                  satellite1={satellite1}
                  satellite2={satellite2}
                  onUpdateSatellite1Angle={(angle) =>
                    setSatellite1((prev) => ({ ...prev, angle }))
                  }
                  onUpdateSatellite2Angle={(angle) =>
                    setSatellite2((prev) => ({ ...prev, angle }))
                  }
                  params={params}
                  onTogglePlay={handleTogglePlay}
                  onResetAngles={handleResetAngles}
                  onChangeTimeMultiplier={handleChangeTimeMultiplier}
                />

                {/* Direct quick pedagogical callout */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs text-slate-700">
                  <div className="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Info className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-1">
                    <strong className="text-slate-900 font-bold block">
                      Observation clé pour les élèves de Tronc Commun :
                    </strong>
                    <p>
                      Notez que le vecteur <strong className="text-blue-700">F⃗_{'{T/S}'}</strong> (force de gravitation exercée par la Terre) et le vecteur <strong className="text-emerald-700">P⃗_h</strong> (poids du satellite) pointent tous deux exactement vers le centre de la Terre : c&apos;est la preuve physique que le poids est la manifestation locale de la force gravitationnelle !
                    </p>
                  </div>
                </div>

                {/* Telemetry Details */}
                <TelemetryPanel
                  planet={planet}
                  satellite1={satellite1}
                  satellite2={satellite2}
                />
              </div>

              {/* Right Column: Controls & Presets */}
              <div className="lg:col-span-4 space-y-6">
                <SimulationControls
                  planet={planet}
                  onSelectPlanet={setPlanet}
                  satellite1={satellite1}
                  satellite2={satellite2}
                  onUpdateSatellite1={handleUpdateSatellite1}
                  onUpdateSatellite2={handleUpdateSatellite2}
                  onApplyDualPreset={handleApplyDualPreset}
                  params={params}
                  onUpdateParams={handleUpdateParams}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DÉMONSTRATION COMPLÈTE F = P */}
        {activeTab === 'demonstration' && (
          <div className="space-y-6">
            <EquivalenceDemonstration
              planet={planet}
              satellite1={satellite1}
              satellite2={satellite2}
            />
          </div>
        )}

        {/* TAB 3: ANALYSE GRAPHIQUE */}
        {activeTab === 'graph' && (
          <div className="space-y-6">
            <GraphAnalysis
              planet={planet}
              satellite1={satellite1}
              satellite2={satellite2}
            />
          </div>
        )}

        {/* TAB 4: QUIZ & ÉVALUATION TRC */}
        {activeTab === 'quiz' && (
          <div className="space-y-6">
            <TroncCommunQuiz />
          </div>
        )}

        {/* TAB 5: FICHE SYNTHÈSE DE COURS */}
        {activeTab === 'memo' && (
          <div className="space-y-6">
            <CourseSummary />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-6 text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <span className="font-semibold text-slate-700">
              Simulation Pédagogique de Physique-Chimie — Tronc Commun Scientifique (TRC)
            </span>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Unité 1 : La Gravitation Universelle · Conforme aux programmes officiels
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-600">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Imprimer la fiche
            </button>
            <span>·</span>
            <span>Arrière-plan clair pour projection en classe</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
