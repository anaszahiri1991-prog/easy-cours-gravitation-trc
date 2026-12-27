import React, { useRef, useEffect, useState, useCallback } from 'react';
import { CelestialBody, SatelliteConfig, SimulationParams } from '../types/physics';
import {
  G_CONSTANT,
  calculateOrbitalSpeed,
  formatScientific,
  calculateMutualGravitationalForce,
} from '../constants/physicsConstants';
import { Play, Pause, RotateCcw, ZoomIn, ZoomOut, Maximize2, Compass } from 'lucide-react';

interface OrbitalCanvasProps {
  planet: CelestialBody;
  satellite1: SatelliteConfig;
  satellite2: SatelliteConfig;
  onUpdateSatellite1Angle: (angle: number) => void;
  onUpdateSatellite2Angle: (angle: number) => void;
  params: SimulationParams;
  onTogglePlay: () => void;
  onResetAngles: () => void;
  onChangeTimeMultiplier: (multiplier: number) => void;
}

export const OrbitalCanvas: React.FC<OrbitalCanvasProps> = ({
  planet,
  satellite1,
  satellite2,
  onUpdateSatellite1Angle,
  onUpdateSatellite2Angle,
  params,
  onTogglePlay,
  onResetAngles,
  onChangeTimeMultiplier,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Viewport transforms: pan and zoom
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Angle tracking in refs for 60fps smooth loop
  const sat1AngleRef = useRef(satellite1.angle);
  const sat2AngleRef = useRef(satellite2.angle);
  sat1AngleRef.current = satellite1.angle;
  sat2AngleRef.current = satellite2.angle;

  // Calculate real orbital physics
  const r1Meters = (planet.radius + satellite1.altitude) * 1000;
  const r2Meters = (planet.radius + satellite2.altitude) * 1000;
  const v1 = calculateOrbitalSpeed(planet.mass, planet.radius, satellite1.altitude);
  const v2 = calculateOrbitalSpeed(planet.mass, planet.radius, satellite2.altitude);
  const omega1 = v1 / r1Meters; // rad/s
  const omega2 = v2 / r2Meters; // rad/s

  // Reset view
  const handleResetView = useCallback(() => {
    setOffset({ x: 0, y: 0 });
    setZoom(1);
  }, []);

  // Mouse wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    setZoom((prev) => Math.min(Math.max(prev * factor, 0.2), 6));
  };

  // Drag pan
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Main animation and rendering loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let lastTime = performance.now();

    const render = (currentTime: number) => {
      const dt = (currentTime - lastTime) / 1000; // in seconds
      lastTime = currentTime;

      // Update angles if playing
      if (params.isPlaying && dt > 0 && dt < 1) {
        const dAngle1 = omega1 * dt * params.timeMultiplier;
        const dAngle2 = omega2 * dt * params.timeMultiplier;

        const newAngle1 = (sat1AngleRef.current + dAngle1) % (2 * Math.PI);
        const newAngle2 = (sat2AngleRef.current + dAngle2) % (2 * Math.PI);

        sat1AngleRef.current = newAngle1;
        sat2AngleRef.current = newAngle2;

        onUpdateSatellite1Angle(newAngle1);
        onUpdateSatellite2Angle(newAngle2);
      }

      // Handle resize
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      // Clean White Background with crisp scientific grid
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Draw subtle grid lines
      const gridSize = 40 * zoom;
      const cx = width / 2 + offset.x;
      const cy = height / 2 + offset.y;

      ctx.save();
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1;

      // Grid vertical
      const startX = cx % gridSize;
      for (let x = startX; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      // Grid horizontal
      const startY = cy % gridSize;
      for (let y = startY; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Coordinate axes centered on Planet
      ctx.strokeStyle = '#e2e8f0';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, height);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Coordinate transformation
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(zoom, zoom);

      // Coordinate scaling logic:
      // In realistic scale, if Geo is 35786 km and Earth radius is 6371 km, ratio is ~6.6x.
      // We provide an intuitive dynamic scale so that satellites remain visible and crisp.
      const baseEarthRadiusPx = 54;
      const maxAlt = Math.max(satellite1.altitude, satellite2.altitude, 1000);
      const orbitScale = 220 / (planet.radius + maxAlt);

      const rEarthPx = baseEarthRadiusPx;
      const rSat1Px = baseEarthRadiusPx + satellite1.altitude * orbitScale;
      const rSat2Px = baseEarthRadiusPx + satellite2.altitude * orbitScale;

      // Draw Orbit Trajectories
      if (params.showOrbits) {
        // Orbit 1
        ctx.strokeStyle = '#2563eb40';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(0, 0, rSat1Px, 0, Math.PI * 2);
        ctx.stroke();

        // Orbit 2
        ctx.strokeStyle = '#d9770650';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, rSat2Px, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Mutual distance line between S1 and S2
      const s1X = rSat1Px * Math.cos(sat1AngleRef.current);
      const s1Y = rSat1Px * Math.sin(sat1AngleRef.current);
      const s2X = rSat2Px * Math.cos(sat2AngleRef.current);
      const s2Y = rSat2Px * Math.sin(sat2AngleRef.current);

      if (params.showMutualForce) {
        ctx.strokeStyle = '#8b5cf666';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(s1X, s1Y);
        ctx.lineTo(s2X, s2Y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Calculate real physical distance between S1 and S2
        const angleDiff = Math.abs(sat1AngleRef.current - sat2AngleRef.current);
        const r1Real = (planet.radius + satellite1.altitude) * 1000;
        const r2Real = (planet.radius + satellite2.altitude) * 1000;
        // Law of cosines
        const realDistMeters = Math.sqrt(
          r1Real * r1Real + r2Real * r2Real - 2 * r1Real * r2Real * Math.cos(angleDiff)
        );
        const mutualForce = calculateMutualGravitationalForce(
          satellite1.mass,
          satellite2.mass,
          realDistMeters
        );

        // Distance text badge
        const midX = (s1X + s2X) / 2;
        const midY = (s1Y + s2Y) / 2;
        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#8b5cf6';
        ctx.lineWidth = 1;
        const distKm = Math.round(realDistMeters / 1000);
        const label = `d₁₂ = ${distKm.toLocaleString('fr-FR')} km | F₁₂ ≈ ${formatScientific(mutualForce, 2)} N`;
        ctx.font = '10px "JetBrains Mono", monospace';
        const textMetrics = ctx.measureText(label);
        const padding = 5;
        ctx.fillRect(
          midX - textMetrics.width / 2 - padding,
          midY - 9 - padding,
          textMetrics.width + padding * 2,
          18 + padding
        );
        ctx.strokeRect(
          midX - textMetrics.width / 2 - padding,
          midY - 9 - padding,
          textMetrics.width + padding * 2,
          18 + padding
        );
        ctx.fillStyle = '#6b21a8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, midX, midY);
        ctx.restore();
      }

      // Draw Central Body (Earth / Planet)
      // Atmosphere Glow
      const glowGrad = ctx.createRadialGradient(0, 0, rEarthPx * 0.9, 0, 0, rEarthPx * 1.3);
      glowGrad.addColorStop(0, '#38bdf840');
      glowGrad.addColorStop(1, '#ffffff00');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(0, 0, rEarthPx * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Planet sphere body with realistic shading
      const planetGrad = ctx.createRadialGradient(
        -rEarthPx * 0.35,
        -rEarthPx * 0.35,
        rEarthPx * 0.15,
        0,
        0,
        rEarthPx
      );
      if (planet.id === 'earth') {
        planetGrad.addColorStop(0, '#60a5fa');
        planetGrad.addColorStop(0.4, '#2563eb');
        planetGrad.addColorStop(0.85, '#1d4ed8');
        planetGrad.addColorStop(1, '#0f172a');
      } else {
        planetGrad.addColorStop(0, planet.atmosphereColor);
        planetGrad.addColorStop(0.7, planet.color);
        planetGrad.addColorStop(1, '#1e293b');
      }

      ctx.fillStyle = planetGrad;
      ctx.beginPath();
      ctx.arc(0, 0, rEarthPx, 0, Math.PI * 2);
      ctx.fill();

      // Continents representation on Earth
      if (planet.id === 'earth') {
        ctx.save();
        ctx.clip(); // clip within earth circle
        ctx.fillStyle = '#22c55e99';
        // Africa / Europe stylized shape
        ctx.beginPath();
        ctx.ellipse(-rEarthPx * 0.05, -rEarthPx * 0.1, rEarthPx * 0.35, rEarthPx * 0.5, 0.2, 0, Math.PI * 2);
        ctx.fill();
        // Americas
        ctx.beginPath();
        ctx.ellipse(-rEarthPx * 0.5, -rEarthPx * 0.05, rEarthPx * 0.22, rEarthPx * 0.45, -0.3, 0, Math.PI * 2);
        ctx.fill();
        // Asia
        ctx.beginPath();
        ctx.ellipse(rEarthPx * 0.35, -rEarthPx * 0.2, rEarthPx * 0.3, rEarthPx * 0.35, 0.4, 0, Math.PI * 2);
        ctx.fill();
        // Atmosphere clouds swirls
        ctx.fillStyle = '#ffffff30';
        ctx.beginPath();
        ctx.arc(-rEarthPx * 0.2, -rEarthPx * 0.4, rEarthPx * 0.25, 0, Math.PI * 2);
        ctx.arc(rEarthPx * 0.2, rEarthPx * 0.3, rEarthPx * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Planet border outline
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, rEarthPx, 0, Math.PI * 2);
      ctx.stroke();

      // Planet Center marker
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Planet label & radius line
      if (params.showAltitudeRuler) {
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(rEarthPx, 0);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`R_T = ${planet.radius.toLocaleString('fr-FR')} km`, rEarthPx / 2 - 25, -6);
      }

      // Function to draw a satellite and its vectors
      const drawSatellite = (
        sat: SatelliteConfig,
        rPx: number,
        angle: number,
        primaryColor: string,
        secondaryColor: string,
        index: number
      ) => {
        const x = rPx * Math.cos(angle);
        const y = rPx * Math.sin(angle);

        // Unit vector towards center (gravitational direction)
        const uxToCenter = -Math.cos(angle);
        const uyToCenter = -Math.sin(angle);

        // Unit vector tangential (velocity direction, CCW)
        const uxTangent = -Math.sin(angle);
        const uyTangent = Math.cos(angle);

        // Helper to draw clean arrow
        const drawArrow = (
          fromX: number,
          fromY: number,
          toX: number,
          toY: number,
          color: string,
          lineWidth: number,
          label: string,
          labelOffset: { x: number; y: number },
          isDashed = false
        ) => {
          ctx.save();
          ctx.strokeStyle = color;
          ctx.fillStyle = color;
          ctx.lineWidth = lineWidth;
          if (isDashed) ctx.setLineDash([3, 2]);

          // Line
          ctx.beginPath();
          ctx.moveTo(fromX, fromY);
          ctx.lineTo(toX, toY);
          ctx.stroke();

          // Arrowhead
          const headLength = 9;
          const arrowAngle = Math.atan2(toY - fromY, toX - fromX);
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(toX, toY);
          ctx.lineTo(
            toX - headLength * Math.cos(arrowAngle - Math.PI / 6),
            toY - headLength * Math.sin(arrowAngle - Math.PI / 6)
          );
          ctx.lineTo(
            toX - headLength * Math.cos(arrowAngle + Math.PI / 6),
            toY - headLength * Math.sin(arrowAngle + Math.PI / 6)
          );
          ctx.closePath();
          ctx.fill();

          // Label badge with clear background
          ctx.font = 'bold 11px "JetBrains Mono", monospace';
          const lx = toX + labelOffset.x;
          const ly = toY + labelOffset.y;
          const textW = ctx.measureText(label).width;

          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.fillRect(lx - 3, ly - 9, textW + 6, 14);
          ctx.strokeRect(lx - 3, ly - 9, textW + 6, 14);

          ctx.fillStyle = color;
          ctx.fillText(label, lx, ly + 2);
          ctx.restore();
        };

        // 1. Vector: Force Gravitationnelle F_T/S (directed towards center)
        const forceArrowLength = 48;
        if (params.showGravitationalForce) {
          drawArrow(
            x,
            y,
            x + uxToCenter * forceArrowLength,
            y + uyToCenter * forceArrowLength,
            primaryColor,
            2.5,
            `F_{T/S${index}}`,
            { x: uxToCenter * 8 - 14, y: uyToCenter * 8 - 4 }
          );
        }

        // 2. Vector: Poids P (directed towards center)
        // Pedagogy: Can be rendered slightly offset or overlaid to demonstrate P == F
        if (params.showWeightVector) {
          const shift = params.showGravitationalForce ? 4 : 0;
          // Perpendicular shift to let both vectors be visible simultaneously!
          const pShiftX = uyToCenter * shift;
          const pShiftY = -uxToCenter * shift;

          drawArrow(
            x + pShiftX,
            y + pShiftY,
            x + pShiftX + uxToCenter * forceArrowLength,
            y + pShiftY + uyToCenter * forceArrowLength,
            '#059669', // Emerald green for weight P
            2,
            `P⃗_{h${index}}`,
            { x: uxToCenter * 10 - 10, y: uyToCenter * 10 + 12 },
            params.showGravitationalForce // dashed if both are on
          );
        }

        // 3. Vector: Vitesse orbitale v (tangent)
        const speedArrowLength = 40;
        if (params.showVelocityVector) {
          drawArrow(
            x,
            y,
            x + uxTangent * speedArrowLength,
            y + uyTangent * speedArrowLength,
            '#ef4444', // Red for velocity
            2,
            `v⃗_{${index}}`,
            { x: uxTangent * 8, y: uyTangent * 8 - 6 }
          );
        }

        // 4. Altitude line to planet surface
        if (params.showAltitudeRuler) {
          const surfX = rEarthPx * Math.cos(angle);
          const surfY = rEarthPx * Math.sin(angle);
          ctx.save();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1;
          ctx.setLineDash([2, 3]);
          ctx.beginPath();
          ctx.moveTo(surfX, surfY);
          ctx.lineTo(x, y);
          ctx.stroke();

          // Altitude label
          const midX = (surfX + x) / 2;
          const midY = (surfY + y) / 2;
          ctx.fillStyle = '#475569';
          ctx.font = '10px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(`h${index} = ${sat.altitude.toLocaleString('fr-FR')} km`, midX + 6, midY);
          ctx.restore();
        }

        // 5. Draw Satellite Graphic Body
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle); // align with orbit

        // Solar panels (left and right blue rectangles)
        ctx.fillStyle = '#0284c7';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1;
        // Panel 1
        ctx.fillRect(-16, -4, 9, 8);
        ctx.strokeRect(-16, -4, 9, 8);
        // Panel grid
        ctx.strokeStyle = '#bae6fd';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(-11.5, -4);
        ctx.lineTo(-11.5, 4);
        ctx.stroke();

        // Panel 2
        ctx.fillStyle = '#0284c7';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1;
        ctx.fillRect(7, -4, 9, 8);
        ctx.strokeRect(7, -4, 9, 8);
        ctx.strokeStyle = '#bae6fd';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(11.5, -4);
        ctx.lineTo(11.5, 4);
        ctx.stroke();

        // Central satellite cube chassis
        ctx.fillStyle = primaryColor;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.fillRect(-6, -6, 12, 12);
        ctx.strokeRect(-6, -6, 12, 12);

        // Core gold/amber payload foil
        ctx.fillStyle = secondaryColor;
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.fill();

        // Antenna
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(0, -10);
        ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, -10, 1.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Satellite Tag
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
        const tagX = x + 16;
        const tagY = y + 4;
        ctx.fillText(sat.name, tagX, tagY);
        ctx.fillStyle = '#64748b';
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillText(`m = ${sat.mass.toLocaleString('fr-FR')} kg`, tagX, tagY + 12);
        ctx.restore();
      };

      // Draw Satellite 1 (Blue)
      drawSatellite(satellite1, rSat1Px, sat1AngleRef.current, '#2563eb', '#38bdf8', 1);

      // Draw Satellite 2 (Amber)
      drawSatellite(satellite2, rSat2Px, sat2AngleRef.current, '#d97706', '#fef08a', 2);

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    planet,
    satellite1,
    satellite2,
    params,
    omega1,
    omega2,
    zoom,
    offset,
    onUpdateSatellite1Angle,
    onUpdateSatellite2Angle,
  ]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[520px] lg:h-[600px] bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden select-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Floating Canvas Top Controls */}
      <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-200 shadow-sm text-xs text-slate-700">
        <span className="font-semibold text-slate-900 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-blue-600" />
          Référentiel géocentrique
        </span>
        <span className="text-slate-300">|</span>
        <span className="text-slate-600">Astre : <strong>{planet.name}</strong></span>
        <span className="text-slate-300">|</span>
        <span className="text-slate-500">Glisser pour déplacer · Molette pour zoomer</span>
      </div>

      {/* Floating Bottom Left Legend */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-200 shadow-sm text-xs space-y-1.5 max-w-xs">
        <div className="font-semibold text-slate-800 text-[11px] uppercase tracking-wider mb-1">
          Légende vectorielle TRC
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-1 bg-blue-600 rounded"></span>
          <span className="text-slate-700">Force gravitationnelle <code className="font-mono text-blue-700 font-bold">F⃗_{'{T/S}'}</code> (attractive)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-1 bg-emerald-600 rounded"></span>
          <span className="text-slate-700">Poids du satellite <code className="font-mono text-emerald-700 font-bold">P⃗_h = m·g_h</code></span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-1 bg-red-500 rounded"></span>
          <span className="text-slate-700">Vitesse orbitale <code className="font-mono text-red-600 font-bold">v⃗</code> (tangente)</span>
        </div>
        {params.showMutualForce && (
          <div className="flex items-center gap-2">
            <span className="w-4 h-0.5 border-t border-dashed border-purple-600"></span>
            <span className="text-purple-700 font-mono text-[11px]">F⃗₁₂ (attraction mutuelle)</span>
          </div>
        )}
      </div>

      {/* Floating Bottom Right Interactive Playback Bar */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/95 backdrop-blur-md p-2 rounded-xl border border-slate-200 shadow-sm">
        <button
          onClick={onTogglePlay}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            params.isPlaying
              ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
              : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
          }`}
          title={params.isPlaying ? 'Mettre en pause' : 'Lancer la simulation'}
        >
          {params.isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" /> Pause
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" /> Animer
            </>
          )}
        </button>

        <button
          onClick={onResetAngles}
          className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          title="Réinitialiser la position orbitale"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {/* Time multiplier selector */}
        <div className="flex items-center bg-slate-100 p-0.5 rounded-lg text-[11px] font-medium text-slate-600">
          {[1, 50, 200, 1000].map((mul) => (
            <button
              key={mul}
              onClick={() => onChangeTimeMultiplier(mul)}
              className={`px-2 py-1 rounded transition-colors ${
                params.timeMultiplier === mul
                  ? 'bg-white text-blue-700 font-bold shadow-xs'
                  : 'hover:text-slate-900'
              }`}
            >
              ×{mul}
            </button>
          ))}
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center border-l border-slate-200 pl-2 gap-1">
          <button
            onClick={() => setZoom((z) => Math.min(z * 1.2, 5))}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            title="Zoomer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(z * 0.8, 0.25))}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            title="Dézoomer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleResetView}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            title="Centrer la vue"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
