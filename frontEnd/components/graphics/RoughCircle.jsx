import React, { useEffect, useRef } from "react";
import rough from "roughjs";

export default function RoughCircle({ fill, circle, className, text }) {
  const canvasRef = useRef(null);
  const height = circle + 10; // Add some padding to the height
  const width = circle + 10; // Add some padding to the width

  const Cheight = height;
  const Cwidth = width;
  const x = height / 2;
  const y = height / 2;
  useEffect(() => {
    // Ensure the canvas element is available in the DOM
    if (width <= 0 || height <= 0) return;
    if (canvasRef.current) {
      const rc = rough.canvas(canvasRef.current);

      // Clear canvas before drawing to prevent duplicates during re-renders
      const ctx = canvasRef.current.getContext("2d");
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

      rc.circle(x, y, circle, {
        fill,
        stroke: "black",
        fillStyle: "solid",
        strokeWidth: Math.max(0.5, circle / 35),
        roughness: Math.max(0.2, circle / 40),
        hachureGap: Math.max(2, circle / 18),
      });
    }
  }, [circle, fill]); // Empty dependency array ensures this runs once on mount

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <canvas ref={canvasRef} width={Cwidth} height={Cheight} />

      <p className="absolute inset-0 flex items-center justify-center text-black text-sm pointer-events-none">
        {text}
      </p>
    </div>
  );
}
