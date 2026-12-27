import React, { useState } from 'react';
import { CelestialBody, SatelliteConfig } from '../types/physics';
import {
  G_CONSTANT,
  calculateDistanceMeters,
  calculateGravitationalForce,
  calculateGravityAtAltitude,
  calculateWeightAtAltitude,
  formatScientific,
} from '../constants/physicsConstants';
import { CheckCircle2, ArrowRight, BookOpen, Calculator, Sparkles, Scale, Info } from 'lucide-react';

interface EquivalenceDemonstrationProps {
  planet: CelestialBody;
  satellite1: SatelliteConfig;
  satellite2: SatelliteConfig;
}

export const EquivalenceDemonstration: React.FC<EquivalenceDemonstrationProps> = ({
  planet,
  satellite1,
  satellite2,
}) => {
  const [selectedSatelliteId, setSelectedSatelliteId] = useState<'sat1' | 'sat2'>('sat1');
  const [activeStep, setActiveStep] = useState<number>(3); // Default step 3 (Equivalence)

  const currentSat = selectedSatelliteId === 'sat1' ? satellite1 : satellite2;
  const satIndex = selectedSatelliteId === 'sat1' ? 1 : 2;

  // Real-time calculations
  const rMeters = calculateDistanceMeters(planet.radius, currentSat.altitude);
  const rKm = planet.radius + currentSat.altitude;
  const F_grav = calculateGravitationalForce(
    planet.mass,
    currentSat.mass,
    planet.radius,
    currentSat.altitude
  );
  const g_h = calculateGravityAtAltitude(planet.mass, planet.radius, currentSat.altitude);
  const g_0 = calculateGravityAtAltitude(planet.mass, planet.radius, 0);
  const P_h = calculateWeightAtAltitude(currentSat.mass, g_h);
  const P_0 = calculateWeightAtAltitude(currentSat.mass, g_0);

  // Exact difference
  const diff = Math.abs(F_grav - P_h);
  const ratio = P_h > 0 ? F_grav / P_h : 1;

  const steps = [
    {
      num: 1,
      title: 'Force de Gravitation Universelle (Loi de Newton)',
      short: 'Loi de Newton',
      badge: 'Action à distance',
      content: (
        <div className="space-y-3">
          <p className="text-slate-700 text-sm leading-relaxed">
            D&apos;après la loi de gravitation universelle énoncée par Isaac Newton, deux corps à symétrie sphérique
            (la Terre de masse <span className="font-mono font-semibold text-blue-700">M_T</span> et le satellite de masse{' '}
            <span className="font-mono font-semibold text-blue-700">m</span>) s&apos;attirent mutuellement avec une force proportionnelle
            au produit de leurs masses et inversement proportionnelle au carré de la distance <span className="font-mono font-semibold text-blue-700">r = R_T + h</span> les séparant :
          </p>
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 text-center">
            <div className="font-mono text-base md:text-lg font-bold text-blue-900 tracking-wide">
              F_{'{T/S}'} = G · (M_T · m) / (R_T + h)²
            </div>
            <div className="text-xs text-blue-700 mt-1.5">
              Direction : droite joignant les centres · Sens : vers le centre de la Terre · Norme en Newtons (N)
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="bg-slate-50 border border-slate-200 p-2 rounded-lg">
              <span className="text-slate-500 block">Constante G</span>
              <strong className="text-slate-800 font-mono">6,674 × 10⁻¹¹ SI</strong>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-2 rounded-lg">
              <span className="text-slate-500 block">Masse Terre M_T</span>
              <strong className="text-slate-800 font-mono">5,972 × 10²⁴ kg</strong>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-2 rounded-lg">
              <span className="text-slate-500 block">Rayon Terre R_T</span>
              <strong className="text-slate-800 font-mono">6 371 km</strong>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-2 rounded-lg">
              <span className="text-slate-500 block">Altitude h</span>
              <strong className="text-slate-800 font-mono">{currentSat.altitude.toLocaleString('fr-FR')} km</strong>
            </div>
          </div>
        </div>
      ),
    },
    {
      num: 2,
      title: 'Définition Générale du Poids d’un Corps',
      short: 'Définition du Poids',
      badge: 'Champ de pesanteur',
      content: (
        <div className="space-y-3">
          <p className="text-slate-700 text-sm leading-relaxed">
            Par définition, dans le champ de pesanteur terrestre, le poids <span className="font-mono font-semibold text-emerald-700">P⃗</span> d’un corps
            de masse <span className="font-mono font-semibold text-emerald-700">m</span> situé à l’altitude <span className="font-mono font-semibold text-emerald-700">h</span> est donné par la relation fondamentale de la dynamique :
          </p>
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 text-center">
            <div className="font-mono text-base md:text-lg font-bold text-emerald-900 tracking-wide">
              P_h = m · g_h
            </div>
            <div className="text-xs text-emerald-700 mt-1.5">
              où <span className="font-mono font-semibold">g_h</span> est l’intensité de la pesanteur à l’altitude h (en N/kg ou m/s²)
            </div>
          </div>
          <p className="text-xs text-slate-600 italic bg-slate-50 border border-slate-200 p-2.5 rounded-lg">
            Remarque : Le poids est une force qui dépend du lieu (de l’altitude), alors que la masse <span className="font-mono font-semibold">m</span> est une propriété intrinsèque constante du satellite (invariable dans tout l’Univers).
          </p>
        </div>
      ),
    },
    {
      num: 3,
      title: 'Identification Fondamentale : Force Gravitationnelle = Poids',
      short: 'Égalité F = P',
      badge: 'Cœur du programme TRC',
      content: (
        <div className="space-y-4">
          <div className="bg-amber-50 border-l-4 border-amber-500 p-3 rounded-r-xl text-xs text-amber-900 leading-relaxed">
            <strong>Postulat du Tronc Commun Scientifique :</strong> Dans le référentiel géocentrique, en négligeant la rotation propre de la Terre (effet centrifuge négligeable, &lt; 0,3%), le poids d&apos;un corps à une altitude h est <u>strictement assimilé</u> à la force de gravitation universelle exercée par la Terre sur ce corps :
          </div>

          <div className="bg-white border-2 border-indigo-200 rounded-xl p-4 shadow-xs text-center space-y-2">
            <div className="text-xs uppercase tracking-wider text-indigo-700 font-bold">
              Égalité Physique et Vectorielle
            </div>
            <div className="font-mono text-lg md:text-xl font-extrabold text-indigo-950">
              F⃗_{'{T/S}'} = P⃗_h &nbsp; ⟺ &nbsp; F_{'{T/S}'} = P_h
            </div>
            <div className="font-mono text-base text-slate-800 py-1 bg-slate-50 rounded-lg inline-block px-4">
              <span className="text-emerald-700 font-bold">m</span> · g_h = G · (M_T · <span className="text-blue-700 font-bold">m</span>) / (R_T + h)²
            </div>
          </div>

          <p className="text-sm text-slate-700">
            Les deux forces ont exactement :
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-100">
              <strong className="text-indigo-900 block">1. Point d’application</strong>
              <span className="text-indigo-700">Centre d’inertie G</span>
            </div>
            <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-100">
              <strong className="text-indigo-900 block">2. Direction</strong>
              <span className="text-indigo-700">Droite passant par le centre Terre</span>
            </div>
            <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-100">
              <strong className="text-indigo-900 block">3. Sens</strong>
              <span className="text-indigo-700">Centripète (vers la Terre)</span>
            </div>
            <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-100">
              <strong className="text-indigo-900 block">4. Intensité</strong>
              <span className="text-indigo-700">F_{'{T/S}'} = P_h</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      num: 4,
      title: 'Expression de l’Intensité de Pesanteur en Altitude g_h',
      short: 'Expression de g_h',
      badge: 'Simplification par m',
      content: (
        <div className="space-y-3">
          <p className="text-slate-700 text-sm leading-relaxed">
            En divisant les deux membres de l’égalité précédente par la masse du satellite <span className="font-mono font-semibold text-slate-900">m ≠ 0</span> :
          </p>
          <div className="bg-slate-100 border border-slate-300 rounded-xl p-4 text-center font-mono text-base md:text-lg font-bold text-slate-900">
            g_h = (G · M_T) / (R_T + h)²
          </div>
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900">
            <span className="font-bold flex items-center gap-1.5 mb-1 text-blue-950">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Conséquence fondamentale du programme :
            </span>
            L’intensité de la pesanteur <span className="font-mono font-semibold">g_h</span> ne dépend <strong>absolument pas</strong> de la masse de l’objet ! Tous les corps en orbite à la même altitude (qu&apos;il s&apos;agisse d&apos;une station de 400 tonnes ou d&apos;une plume) subissent exactement la même accélération de pesanteur <span className="font-mono font-semibold">g_h</span>.
          </div>
        </div>
      ),
    },
    {
      num: 5,
      title: 'Valeur à la Surface (g_0) et Relation de Liaison TRC',
      short: 'Lien g_h et g_0',
      badge: 'Formule d’examen',
      content: (
        <div className="space-y-3">
          <p className="text-slate-700 text-sm leading-relaxed">
            À la surface de la Terre, pour <span className="font-mono font-semibold">h = 0</span> :
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-center">
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
              <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Pesanteur à la surface (h = 0)</span>
              <div className="font-mono font-bold text-slate-900 text-base">g_0 = (G · M_T) / R_T²</div>
              <div className="text-xs text-slate-600 mt-1">≈ 9,81 N/kg sur Terre</div>
            </div>
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl">
              <span className="text-xs text-blue-700 uppercase tracking-wider block mb-1">Relation classique exigée au contrôle</span>
              <div className="font-mono font-bold text-blue-900 text-base">g_h = g_0 · [ R_T / (R_T + h) ]²</div>
              <div className="text-xs text-blue-800 mt-1">et donc P_h = P_0 · [ R_T / (R_T + h) ]²</div>
            </div>
          </div>
          <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
            Démonstration du rapport : <code className="font-mono">g_h / g_0 = [ (G·M_T) / (R_T + h)² ] / [ (G·M_T) / R_T² ] = R_T² / (R_T + h)² = [ R_T / (R_T + h) ]²</code>.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-6 space-y-6">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
              <Scale className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-bold text-slate-900">
                Démonstration TRC : Égalité entre Force Gravitationnelle et Poids
              </h2>
              <p className="text-xs md:text-sm text-slate-600">
                Prouver de manière rigoureuse l’équivalence physique <span className="font-mono font-bold text-slate-900">F_{'{T/S}'} = P</span> et déduire <span className="font-mono font-bold text-slate-900">g_h = f(g_0, R_T, h)</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Satellite switcher for calculations */}
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl self-start md:self-auto">
          <button
            onClick={() => setSelectedSatelliteId('sat1')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedSatelliteId === 'sat1'
                ? 'bg-white text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Satellite 1 ({satellite1.name})
          </button>
          <button
            onClick={() => setSelectedSatelliteId('sat2')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedSatelliteId === 'sat2'
                ? 'bg-white text-amber-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Satellite 2 ({satellite2.name})
          </button>
        </div>
      </div>

      {/* Interactive Step Navigator */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1">
          <span>Étapes de la démonstration du cours :</span>
          <span>Étape {activeStep} sur 5</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {steps.map((st) => (
            <button
              key={st.num}
              onClick={() => setActiveStep(st.num)}
              className={`p-2.5 rounded-xl border text-left transition-all text-xs ${
                activeStep === st.num
                  ? 'border-blue-600 bg-blue-50/50 text-blue-900 font-bold shadow-xs ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    activeStep === st.num
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {st.num}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">TRC</span>
              </div>
              <div className="truncate text-slate-900 font-medium">{st.short}</div>
            </button>
          ))}
        </div>

        {/* Step Content Box */}
        <div className="border border-slate-200 bg-slate-50/50 rounded-2xl p-4 md:p-5">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200/80">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center text-xs">
                {steps[activeStep - 1].num}
              </span>
              {steps[activeStep - 1].title}
            </h3>
            <span className="text-xs px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700 font-medium">
              {steps[activeStep - 1].badge}
            </span>
          </div>

          {steps[activeStep - 1].content}

          {/* Step navigation buttons */}
          <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-200">
            <button
              onClick={() => setActiveStep((s) => Math.max(s - 1, 1))}
              disabled={activeStep === 1}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              ← Étape précédente
            </button>
            <button
              onClick={() => setActiveStep((s) => Math.min(s + 1, 5))}
              disabled={activeStep === 5}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 disabled:pointer-events-none transition-colors flex items-center gap-1"
            >
              Étape suivante <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Live Numerical Verification Matrix (Proving Equality Numerically) */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-base text-slate-100">
              Vérification Numérique en Temps Réel pour {currentSat.name}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium bg-emerald-950/60 border border-emerald-800 px-2.5 py-1 rounded-lg">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Égalité stricte : F_{'{T/S}'} = P_h
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Box 1: Newton Law */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-blue-400 font-semibold uppercase tracking-wider">
              <span>1. Calcul par Gravitation Universelle</span>
              <span className="font-mono">F_{'{T/S}'}</span>
            </div>
            <div className="font-mono text-xs text-slate-300">
              F = (6,674×10⁻¹¹ × {formatScientific(planet.mass, 2)} × {currentSat.mass}) / ({rKm.toLocaleString('fr-FR')} × 10³)²
            </div>
            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-2xl font-bold font-mono text-blue-300">
                {F_grav.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}
              </span>
              <span className="text-sm font-semibold text-slate-400">Newtons (N)</span>
            </div>
          </div>

          {/* Box 2: Weight Definition */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold uppercase tracking-wider">
              <span>2. Calcul par le Poids en Altitude</span>
              <span className="font-mono">P_h = m · g_h</span>
            </div>
            <div className="font-mono text-xs text-slate-300">
              P = {currentSat.mass.toLocaleString('fr-FR')} kg × {g_h.toFixed(4)} N/kg
            </div>
            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-2xl font-bold font-mono text-emerald-300">
                {P_h.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}
              </span>
              <span className="text-sm font-semibold text-slate-400">Newtons (N)</span>
            </div>
          </div>
        </div>

        {/* Comparison verification strip */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="text-slate-400">Écart numérique :</span>
            <span className="font-mono text-emerald-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              |F - P| = {diff.toFixed(6)} N (Différence nulle)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-slate-400">Rapport :</span>
            <span className="font-mono text-emerald-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              F / P = {ratio.toFixed(6)} (= 1,0000)
            </span>
          </div>
          <div className="text-slate-300">
            Intensité de pesanteur : <strong className="text-white font-mono">{g_h.toFixed(3)} N/kg</strong> (soit {((g_h / g_0) * 100).toFixed(1)}% de g₀)
          </div>
        </div>
      </div>
    </div>
  );
};
