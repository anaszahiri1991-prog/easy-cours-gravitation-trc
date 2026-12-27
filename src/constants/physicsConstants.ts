import { CelestialBody, SatellitePreset } from '../types/physics';

// Constante de gravitation universelle
export const G_CONSTANT = 6.6743e-11; // N·m²·kg⁻²

export const CELESTIAL_BODIES: CelestialBody[] = [
  {
    id: 'earth',
    name: 'Terre',
    symbol: '⊕',
    mass: 5.972e24, // kg
    radius: 6371, // km (R_T)
    color: '#2563eb',
    atmosphereColor: '#38bdf8',
    surfaceG: 9.81, // N/kg
    description: 'La Terre, notre planète de référence pour le programme de Tronc Commun Scientifique.',
  },
  {
    id: 'moon',
    name: 'Lune',
    symbol: '☾',
    mass: 7.342e22, // kg
    radius: 1737, // km
    color: '#94a3b8',
    atmosphereColor: '#cbd5e1',
    surfaceG: 1.62, // N/kg
    description: 'La Lune : sa gravité à la surface est environ 6 fois plus faible que celle de la Terre.',
  },
  {
    id: 'mars',
    name: 'Mars',
    symbol: '♂',
    mass: 6.417e23, // kg
    radius: 3390, // km
    color: '#ea580c',
    atmosphereColor: '#fdba74',
    surfaceG: 3.72, // N/kg
    description: 'La planète rouge : sa masse est ~10 fois plus faible que celle de la Terre.',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    symbol: '♃',
    mass: 1.898e27, // kg
    radius: 69911, // km
    color: '#d97706',
    atmosphereColor: '#fef08a',
    surfaceG: 24.79, // N/kg
    description: 'La géante gazeuse du système solaire : masse 318 fois celle de la Terre.',
  },
];

export const SATELLITE_PRESETS: SatellitePreset[] = [
  {
    id: 'iss',
    name: 'ISS (Station Spatiale)',
    mass: 420000,
    altitude: 408,
    type: 'Orbite Basse (LEO)',
    description: 'Station Spatiale Internationale habitée, orbite circulaire basse à 408 km d\'altitude.',
  },
  {
    id: 'spot',
    name: 'Satellite SPOT (Observation)',
    mass: 800,
    altitude: 822,
    type: 'Orbite Héliosynchrone',
    description: 'Satellite d\'observation de la Terre en orbite polaire basse.',
  },
  {
    id: 'hubble',
    name: 'Télescope Hubble',
    mass: 11110,
    altitude: 540,
    type: 'Orbite Basse (LEO)',
    description: 'Célèbre télescope spatial observant l\'Univers hors des perturbations atmosphériques.',
  },
  {
    id: 'gps',
    name: 'Satellite GPS (Navstar)',
    mass: 1630,
    altitude: 20200,
    type: 'Orbite Moyenne (MEO)',
    description: 'Constellation de positionnement par satellites, période d\'environ 12 heures.',
  },
  {
    id: 'geostationary',
    name: 'Météosat / Alcomsat (GEO)',
    mass: 2000,
    altitude: 35786,
    type: 'Orbite Géostationnaire',
    description: 'Satellite paraissant immobile par rapport à un point de la Terre (période T = 23h 56min 04s).',
  },
  {
    id: 'cubesat',
    name: 'Nano-satellite CubeSat',
    mass: 12,
    altitude: 500,
    type: 'Micro-satellite',
    description: 'Petit satellite pédagogique et scientifique de quelques kilogrammes.',
  },
];

export interface DualPresetPair {
  id: string;
  name: string;
  tagline: string;
  sat1: { name: string; mass: number; altitude: number };
  sat2: { name: string; mass: number; altitude: number };
  pedagogicalFocus: string;
}

export const DUAL_SATELLITE_PAIRS: DualPresetPair[] = [
  {
    id: 'classic_trc',
    name: 'Classique TRC : Basse Altitude vs Géostationnaire',
    tagline: 'ISS (408 km) vs Météosat (35 786 km)',
    sat1: { name: 'Satellite 1 (ISS - LEO)', mass: 420000, altitude: 408 },
    sat2: { name: 'Satellite 2 (Météosat - GEO)', mass: 2000, altitude: 35786 },
    pedagogicalFocus: 'Montre la chute drastique de g(h) et F(g) avec l\'éloignement de la Terre, et la différence spectaculaire de vitesse orbitale (v ≈ 7,7 km/s contre 3,1 km/s).',
  },
  {
    id: 'mass_effect',
    name: 'Même Altitude, Masses Différentes',
    tagline: 'CubeSat (12 kg) vs Station Lourde (100 000 kg) à 600 km',
    sat1: { name: 'CubeSat léger', mass: 12, altitude: 600 },
    sat2: { name: 'Station lourde', mass: 100000, altitude: 600 },
    pedagogicalFocus: 'Même champ de gravité g(h) et même vitesse v, mais forces gravitationnelles P et Fg proportionnelles à la masse du satellite !',
  },
  {
    id: 'low_orbit_duo',
    name: 'Deux Satellites d\'Observation Rapprochés',
    tagline: 'ISS (408 km) vs Télescope Hubble (540 km)',
    sat1: { name: 'ISS (Station Spatiale)', mass: 420000, altitude: 408 },
    sat2: { name: 'Télescope Hubble', mass: 11110, altitude: 540 },
    pedagogicalFocus: 'Permet de calculer l\'attraction gravitationnelle mutuelle entre les deux satellites et de vérifier qu\'elle est négligeable devant l\'action de la Terre.',
  },
  {
    id: 'gps_vs_geo',
    name: 'Orbite Moyenne vs Géostationnaire',
    tagline: 'GPS (20 200 km) vs Météosat (35 786 km)',
    sat1: { name: 'Constellation GPS', mass: 1630, altitude: 20200 },
    sat2: { name: 'Satellite Télécom GEO', mass: 2500, altitude: 35786 },
    pedagogicalFocus: 'Période de révolution de 12h (GPS) contre 24h (Géostationnaire), illustration de la 3e loi de Kepler.',
  },
];

// Helper calculations
export function calculateDistanceMeters(planetRadiusKm: number, altitudeKm: number): number {
  return (planetRadiusKm + altitudeKm) * 1000;
}

export function calculateGravitationalForce(
  planetMassKg: number,
  satelliteMassKg: number,
  planetRadiusKm: number,
  altitudeKm: number
): number {
  const r = calculateDistanceMeters(planetRadiusKm, altitudeKm);
  return (G_CONSTANT * planetMassKg * satelliteMassKg) / (r * r);
}

export function calculateGravityAtAltitude(
  planetMassKg: number,
  planetRadiusKm: number,
  altitudeKm: number
): number {
  const r = calculateDistanceMeters(planetRadiusKm, altitudeKm);
  return (G_CONSTANT * planetMassKg) / (r * r);
}

export function calculateWeightAtAltitude(
  satelliteMassKg: number,
  gravityAtAltitude: number
): number {
  return satelliteMassKg * gravityAtAltitude;
}

export function calculateOrbitalSpeed(
  planetMassKg: number,
  planetRadiusKm: number,
  altitudeKm: number
): number {
  const r = calculateDistanceMeters(planetRadiusKm, altitudeKm);
  return Math.sqrt((G_CONSTANT * planetMassKg) / r);
}

export function calculateOrbitalPeriod(
  planetMassKg: number,
  planetRadiusKm: number,
  altitudeKm: number
): number {
  const r = calculateDistanceMeters(planetRadiusKm, altitudeKm);
  return 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / (G_CONSTANT * planetMassKg));
}

export function calculateMutualGravitationalForce(
  mass1Kg: number,
  mass2Kg: number,
  distanceMeters: number
): number {
  if (distanceMeters <= 0) return 0;
  return (G_CONSTANT * mass1Kg * mass2Kg) / (distanceMeters * distanceMeters);
}

export function formatScientific(value: number, decimals = 3): string {
  if (value === 0) return '0';
  if (Math.abs(value) >= 0.01 && Math.abs(value) < 100000) {
    return value.toLocaleString('fr-FR', {
      maximumFractionDigits: decimals,
      minimumFractionDigits: decimals > 2 ? 2 : decimals,
    });
  }
  const exp = value.toExponential(decimals);
  const [mantissa, power] = exp.split('e');
  const powerNum = parseInt(power, 10);
  return `${mantissa.replace('.', ',')} × 10${toSuperscript(powerNum)}`;
}

export function toSuperscript(num: number): string {
  const map: { [key: string]: string } = {
    '-': '⁻',
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
    '+': '⁺',
  };
  return num
    .toString()
    .split('')
    .map((c) => map[c] || c)
    .join('');
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${Math.round(seconds)} s`;
  const minutes = Math.floor(seconds / 60);
  const remSec = Math.round(seconds % 60);
  if (minutes < 60) return `${minutes} min ${remSec} s`;
  const hours = Math.floor(minutes / 60);
  const remMin = minutes % 60;
  if (hours < 24) return `${hours} h ${remMin} min`;
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return `${days} j ${remHours} h ${remMin} min`;
}
