"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";

interface SpinningWheelProps {
  data: string[];
  onSpinComplete?: (selectedOption: string, index: number) => void;
  size?: "small" | "medium" | "large" | "xlarge" | number;
}

export default function SpinningWheel({
  data,
  onSpinComplete,
  size = "medium",
}: SpinningWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);

  // Size calculations
  const getSizeValues = () => {
    if (typeof size === "number") {
      return {
        wheelSize: size,
        radius: size / 2,
        centerSize: Math.max(12, size * 0.08),
        pointerSize: Math.max(10, size * 0.08),
        borderWidth: Math.max(4, size * 0.02),
        textSize: Math.max(10, size * 0.04),
      };
    }

    const presets = {
      small: {
        wheelSize: 200,
        radius: 100,
        centerSize: 8,
        pointerSize: 8,
        borderWidth: 4,
        textSize: 10,
      },
      medium: {
        wheelSize: 320,
        radius: 160,
        centerSize: 12,
        pointerSize: 12,
        borderWidth: 6,
        textSize: 14,
      },
      large: {
        wheelSize: 480,
        radius: 240,
        centerSize: 16,
        pointerSize: 16,
        borderWidth: 8,
        textSize: 18,
      },
      xlarge: {
        wheelSize: 640,
        radius: 320,
        centerSize: 20,
        pointerSize: 20,
        borderWidth: 10,
        textSize: 22,
      },
    };

    return presets[size as keyof typeof presets] || presets.medium;
  };

  const { wheelSize, radius, centerSize, pointerSize, borderWidth, textSize } =
    getSizeValues();

  const segmentAngle = 360 / data.length;
  const colors = [
    "#7410bc", // orange
    "#4a0765", // lightblue
    "#bc15ff", // darkblue
  ];

  const spin = () => {
    if (isSpinning) return;

    setIsSpinning(true);

    // Random number of full rotations (3-6) plus random final position
    const minRotations = 3;
    const maxRotations = 6;
    const randomRotations =
      Math.random() * (maxRotations - minRotations) + minRotations;
    const randomFinalAngle = Math.random() * 360;
    const totalRotation = rotation + randomRotations * 360 + randomFinalAngle;

    setRotation(totalRotation);

    // Calculate which segment the pointer lands on
    // The pointer is at the top (0 degrees), so we need to adjust for that
    const normalizedAngle = (360 - (totalRotation % 360)) % 360;
    const selectedSegment = Math.floor(normalizedAngle / segmentAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setSelectedIndex(selectedSegment);
      onSpinComplete?.(data[selectedSegment], selectedSegment);
    }, 4000); // 4 second spin duration
  };

  return (
    <div className="flex flex-col items-center gap-8 p-8">
      {/* Wheel Container */}
      <div className="relative">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10 rotate-180">
          <div
            className="w-0 h-0 border-l-transparent border-r-transparent border-b-red-600 drop-shadow-lg"
            style={{
              borderLeftWidth: `${pointerSize}px`,
              borderRightWidth: `${pointerSize}px`,
              borderBottomWidth: `${pointerSize * 2}px`,
            }}
          ></div>
        </div>

        {/* Wheel */}
        <div
          ref={wheelRef}
          className="relative rounded-full border-gray-800 overflow-hidden"
          style={{
            width: `${wheelSize}px`,
            height: `${wheelSize}px`,
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning
              ? "transform 4s cubic-bezier(0.23, 1, 0.320, 1)"
              : "none",
          }}
        >
          {data.map((option, index) => {
            const startAngle = index * segmentAngle; // in degrees
            const endAngle = (index + 1) * segmentAngle;
            const midAngle = startAngle + segmentAngle / 2;

            const centerX = radius; // assuming SVG viewBox is 2*radius by 2*radius
            const centerY = radius;

            // Adjust segment radius to not overlap with border
            const segmentRadius = radius - borderWidth;

            // Convert degrees to radians and adjust by -90° to start at 12 o'clock position
            const startRad = ((startAngle - 90) * Math.PI) / 180;
            const endRad = ((endAngle - 90) * Math.PI) / 180;

            // Calculate arc start point
            const x1 = centerX + Math.cos(startRad) * segmentRadius;
            const y1 = centerY + Math.sin(startRad) * segmentRadius;

            // Calculate arc end point
            const x2 = centerX + Math.cos(endRad) * segmentRadius;
            const y2 = centerY + Math.sin(endRad) * segmentRadius;

            // Determine if the arc is greater than 180 degrees
            const largeArcFlag = segmentAngle > 180 ? 1 : 0;

            // Sweep flag: 1 for clockwise, 0 for counterclockwise (adjust as needed)
            const sweepFlag = 1;

            const pathData = [
              `M ${centerX} ${centerY}`, // Move to center
              `L ${x1} ${y1}`, // Line to arc start point
              `A ${segmentRadius} ${segmentRadius} 0 ${largeArcFlag} ${sweepFlag} ${x2} ${y2}`, // Arc to arc end point
              "Z", // Close path back to center
            ].join(" ");

            // Text position - horizontal from center to border (using adjusted radius)
            const textStartRadius = segmentRadius * 0.2; // Start closer to center
            const textEndRadius = segmentRadius * 0.85; // End closer to border
            const textStartX =
              centerX +
              Math.cos(((midAngle - 90) * Math.PI) / 180) * textStartRadius;
            const textStartY =
              centerY +
              Math.sin(((midAngle - 90) * Math.PI) / 180) * textStartRadius;
            const textEndX =
              centerX +
              Math.cos(((midAngle - 90) * Math.PI) / 180) * textEndRadius;
            const textEndY =
              centerY +
              Math.sin(((midAngle - 90) * Math.PI) / 180) * textEndRadius;

            return (
              <div key={index} className="absolute inset-0">
                <svg className="w-full h-full">
                  <path
                    d={pathData}
                    fill={colors[index % colors.length]}
                    stroke="#fff"
                    strokeWidth="2"
                  />
                  <defs>
                    <path
                      id={`textPath-${index}`}
                      d={`M ${textStartX} ${textStartY} L ${textEndX} ${textEndY}`}
                    />
                  </defs>
                  <text
                    className="fill-white font-bold"
                    style={{ fontSize: `${textSize}px` }}
                  >
                    <textPath
                      href={`#textPath-${index}`}
                      startOffset="50%"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {option}
                    </textPath>
                  </text>
                </svg>
              </div>
            );
          })}
        </div>

        {/* Center Circle */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full border-white shadow-lg"
          style={{
            width: `${centerSize * 3}px`,
            height: `${centerSize * 3}px`,
            borderWidth: `${Math.max(2, centerSize / 3)}px`,
          }}
        ></div>
      </div>

      {/* Current Selection Display */}
      <div className="text-center">
        <div className="bg-white border-2 border-gray-300 rounded-lg px-6 py-3 shadow-md">
          <span
            className="text-xl font-bold"
            style={{ color: colors[selectedIndex % colors.length] }}
          >
            {isSpinning ? "?" : data[selectedIndex]}
          </span>
        </div>
      </div>

      {/* Spin Button */}
      <Button
        onClick={spin}
        disabled={isSpinning}
        size="lg"
        className="px-8 py-3 text-lg font-semibold bg-purple-800 hover:bg-purple-700 disabled:bg-gray-400"
      >
        {isSpinning ? "Spinning..." : "SPIN!"}
      </Button>
    </div>
  );
}
