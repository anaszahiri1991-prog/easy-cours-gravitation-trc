export interface CelestialBody {
  id: string;
  name: string;
  symbol: string;
  mass: number; // in kg
  radius: number; // in km
  color: string;
  atmosphereColor: string;
  surfaceG: number; // in N/kg
  description: string;
}

export interface SatelliteConfig {
  id: string;
  name: string;
  mass: number; // in kg
  altitude: number; // in km
  color: string;
  accentColor: string;
  angle: number; // current angle in radians
  angularVelocity: number; // in rad/s
  trail: { x: number; y: number }[];
  presetKey?: string;
  description?: string;
}

export interface SatellitePreset {
  id: string;
  name: string;
  mass: number; // kg
  altitude: number; // km
  type: string;
  description: string;
}

export interface SimulationParams {
  timeMultiplier: number;
  isPlaying: boolean;
  showGravitationalForce: boolean;
  showWeightVector: boolean;
  showVelocityVector: boolean;
  showMutualForce: boolean;
  showAltitudeRuler: boolean;
  showOrbits: boolean;
  scaleMode: 'proportional' | 'enhanced'; // enhanced compresses vast GEO distances for comfortable viewing while calculating real physics
  zoomLevel: number;
}

export interface CalculationResult {
  radiusMeters: number; // r = R_T + h in meters
  orbitalSpeed: number; // v in m/s and km/h
  periodSeconds: number; // T in seconds and hours/min
  gravityAtAltitude: number; // g_h in N/kg
  gravitationalForce: number; // F_g in N
  weightAtAltitude: number; // P_h in N
  forceDifference: number; // |F_g - P_h|
  isEqual: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  context?: string;
  formula?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  detailedSolution: string;
  category: 'cours' | 'calcul' | 'analyse';
}
