import React from 'react';
import { BookOpen, AlertTriangle, Check, Compass, Star, FileText } from 'lucide-react';

export const CourseSummary: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 md:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Fiche Mémo TRC : La Gravitation Universelle & Le Poids
          </h2>
          <p className="text-xs md:text-sm text-slate-600">
            Résumé complet et structuré du cours de Physique-Chimie Tronc Commun Scientifique.
          </p>
        </div>
        <div className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-xl self-start sm:self-auto">
          Programme Officiel TCS
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Section 1: Loi de Newton */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
          <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
            <span className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center text-xs">
              1
            </span>
            Loi de Gravitation Universelle (Newton)
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Deux corps ponctuels ou à répartition sphérique de masse A et B s’attirent mutuellement selon la droite qui les joint :
          </p>
          <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-center font-mono text-xs md:text-sm font-bold text-blue-900">
            F_{'{A/B}'} = F_{'{B/A}'} = G · (m_A · m_B) / d²
          </div>
          <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
            <li><strong className="text-slate-800">G</strong> = 6,67 × 10⁻¹¹ N·m²·kg⁻² (constante universelle).</li>
            <li><strong className="text-slate-800">m_A, m_B</strong> en kilogrammes (kg).</li>
            <li><strong className="text-slate-800">d</strong> en mètres (m) — distance entre leurs centres !</li>
            <li>Principe d’action réciproque : <code className="font-mono text-slate-800">F⃗_{'{A/B}'} = - F⃗_{'{B/A}'}</code>.</li>
          </ul>
        </div>

        {/* Section 2: Poids et Gravitation */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <span className="w-6 h-6 rounded-md bg-emerald-600 text-white flex items-center justify-center text-xs">
              2
            </span>
            Égalité Fondamentale : P = F
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Dans le référentiel géocentrique, on identifie le poids <span className="font-mono font-semibold">P</span> à la force de gravitation <span className="font-mono font-semibold">F_{'{T/S}'}</span> :
          </p>
          <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-center font-mono text-xs md:text-sm font-bold text-emerald-900">
            m · g_h = G · (M_T · m) / (R_T + h)²
          </div>
          <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
            <li>En simplifiant par <span className="font-mono font-bold text-slate-800">m</span> : <code className="font-mono text-emerald-700 font-bold">g_h = (G · M_T) / (R_T + h)²</code></li>
            <li>À la surface (h = 0) : <code className="font-mono text-emerald-700 font-bold">g₀ = (G · M_T) / R_T² ≈ 9,81 N/kg</code></li>
            <li>Relation de liaison : <code className="font-mono text-emerald-700 font-bold">g_h = g₀ · [ R_T / (R_T + h) ]²</code></li>
          </ul>
        </div>

        {/* Section 3: Vitesse et Période des Satellites */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
          <div className="flex items-center gap-2 text-purple-800 font-bold text-sm">
            <span className="w-6 h-6 rounded-md bg-purple-600 text-white flex items-center justify-center text-xs">
              3
            </span>
            Mouvement Circulaire d’un Satellite
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Pour un satellite en orbite circulaire de rayon <span className="font-mono font-semibold">r = R_T + h</span> :
          </p>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="p-2 bg-white border border-slate-200 rounded-lg">
              <span className="text-[10px] text-slate-500 block">Vitesse orbitale</span>
              <strong className="font-mono text-xs text-purple-900">v = √(G·M_T / r)</strong>
            </div>
            <div className="p-2 bg-white border border-slate-200 rounded-lg">
              <span className="text-[10px] text-slate-500 block">Période de révolution</span>
              <strong className="font-mono text-xs text-purple-900">T = 2π√(r³ / G·M_T)</strong>
            </div>
          </div>
          <p className="text-xs text-slate-600">
            <strong>Satellite Géostationnaire :</strong> Paraît immobile pour un observateur terrestre. Conditions indispensables :
            1. Orbite circulaire dans le plan équatorial ;
            2. Même sens de rotation que la Terre ;
            3. Période égale à la rotation de la Terre (<span className="font-mono font-semibold">T ≈ 23h 56min 04s</span>, ce qui correspond à <span className="font-mono font-semibold">h ≈ 35 786 km</span>).
          </p>
        </div>

        {/* Section 4: Pièges & Erreurs à Éviter aux Contrôles */}
        <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 space-y-2.5">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Pièges Fréquents aux Contrôles TRC
          </div>
          <div className="space-y-2 text-xs text-amber-950">
            <div className="p-2 bg-white/80 border border-amber-200 rounded-lg">
              <strong className="block text-red-600 font-semibold mb-0.5">⚠️ Erreur d&apos;unités : km vers m</strong>
              Dans la formule de Newton, la distance <span className="font-mono font-bold">r = R_T + h</span> DOIT impérativement être convertie en <strong>mètres (m)</strong> ! <span className="font-mono">1 km = 1 000 m = 10³ m</span>.
            </div>
            <div className="p-2 bg-white/80 border border-amber-200 rounded-lg">
              <strong className="block text-red-600 font-semibold mb-0.5">⚠️ Ne pas confondre Rayon et Altitude</strong>
              La distance au centre de la Terre est <span className="font-mono font-bold">r = R_T + h</span>, et non pas simplement <span className="font-mono">h</span> !
            </div>
            <div className="p-2 bg-white/80 border border-amber-200 rounded-lg">
              <strong className="block text-red-600 font-semibold mb-0.5">⚠️ L&apos;impesanteur n&apos;est PAS l&apos;absence de gravité</strong>
              À 400 km (altitude de l&apos;ISS), <span className="font-mono">g_h ≈ 8,7 N/kg</span> (soit ~89% de la gravité au sol). Les astronautes flottent car ils sont en chute libre orbitale perpétuelle.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
