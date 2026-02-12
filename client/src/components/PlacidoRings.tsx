/**
 * Design: "Instrumentação Cirúrgica Digital"
 * Componente SVG animado de anéis de Placido concêntricos.
 * Usado como elemento decorativo e motivo visual recorrente.
 */
import { motion } from "framer-motion";

interface PlacidoRingsProps {
  size?: number;
  rings?: number;
  className?: string;
  animated?: boolean;
  distortion?: "none" | "snowman" | "duck" | "nipple" | "bowtie";
}

export default function PlacidoRings({
  size = 200,
  rings = 8,
  className = "",
  animated = true,
  distortion = "none",
}: PlacidoRingsProps) {
  const center = size / 2;
  const maxRadius = size * 0.45;
  const step = maxRadius / rings;

  const getPath = (radius: number, index: number): string => {
    switch (distortion) {
      case "snowman": {
        // Two overlapping circles (figure-8)
        const topR = radius * 0.6;
        const bottomR = radius * 0.8;
        const offset = radius * 0.3;
        return `M ${center} ${center - offset - topR} 
                A ${topR} ${topR} 0 1 1 ${center} ${center - offset + topR}
                A ${bottomR} ${bottomR} 0 1 1 ${center} ${center - offset - topR} Z`;
      }
      case "duck": {
        // Oval shifted to one side
        const rx = radius * 1.1;
        const ry = radius * 0.8;
        const shiftX = radius * 0.2;
        const shiftY = radius * 0.15;
        return `M ${center + shiftX - rx} ${center + shiftY}
                A ${rx} ${ry} 0 1 1 ${center + shiftX + rx} ${center + shiftY}
                A ${rx} ${ry} 0 1 1 ${center + shiftX - rx} ${center + shiftY} Z`;
      }
      case "nipple": {
        // Tight central rings
        const factor = index < rings / 2 ? 0.6 : 1;
        const r = radius * factor;
        return `M ${center - r} ${center}
                A ${r} ${r} 0 1 1 ${center + r} ${center}
                A ${r} ${r} 0 1 1 ${center - r} ${center} Z`;
      }
      case "bowtie": {
        // Elongated along one axis
        const rx = radius * 1.3;
        const ry = radius * 0.7;
        return `M ${center - rx} ${center}
                A ${rx} ${ry} 0 1 1 ${center + rx} ${center}
                A ${rx} ${ry} 0 1 1 ${center - rx} ${center} Z`;
      }
      default: {
        // Perfect circles
        return `M ${center - radius} ${center}
                A ${radius} ${radius} 0 1 1 ${center + radius} ${center}
                A ${radius} ${radius} 0 1 1 ${center - radius} ${center} Z`;
      }
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
    >
      <defs>
        <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00B4D8" />
          <stop offset="100%" stopColor="#00D68F" />
        </linearGradient>
        <filter id="ring-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {Array.from({ length: rings }, (_, i) => {
        const radius = step * (i + 1);
        const opacity = 0.3 + (i / rings) * 0.7;

        return (
          <motion.path
            key={i}
            d={getPath(radius, i)}
            fill="none"
            stroke="url(#ring-gradient)"
            strokeWidth={1.5}
            opacity={opacity}
            filter="url(#ring-glow)"
            initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
            animate={
              animated
                ? {
                    pathLength: 1,
                    opacity,
                  }
                : undefined
            }
            transition={
              animated
                ? {
                    pathLength: { duration: 1.5, delay: i * 0.1 },
                    opacity: { duration: 0.5, delay: i * 0.1 },
                  }
                : undefined
            }
          />
        );
      })}

      {/* Center dot */}
      <circle cx={center} cy={center} r={2} fill="#00B4D8" opacity={0.8} />

      {/* Crosshair */}
      <line
        x1={center - 8}
        y1={center}
        x2={center + 8}
        y2={center}
        stroke="#00B4D8"
        strokeWidth={0.5}
        opacity={0.4}
      />
      <line
        x1={center}
        y1={center - 8}
        x2={center}
        y2={center + 8}
        stroke="#00B4D8"
        strokeWidth={0.5}
        opacity={0.4}
      />
    </svg>
  );
}
