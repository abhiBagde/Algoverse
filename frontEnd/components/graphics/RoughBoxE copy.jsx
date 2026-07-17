import React, { useEffect, useRef } from "react";
import rough from "roughjs";

export default function RoughBox({ fill, height, width, text }) {
  const canvasRef = useRef(null);
  const Cheight = height + 5;
  const Cwidth = width + 10;
  const x = (Cwidth - width) / 2;
  const y = (Cheight - height) / 2;
  useEffect(() => {
    // Ensure the canvas element is available in the DOM
    if (width <= 0 || height <= 0) return;
    if (canvasRef.current) {
      const rc = rough.canvas(canvasRef.current);

      // Clear canvas before drawing to prevent duplicates during re-renders
      const ctx = canvasRef.current.getContext("2d");
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

      rc.rectangle(x, y, width, height, {
        fill,
        stroke: "black",
        strokeWidth: Math.max(0.5, height / 17),
        roughness: Math.max(0.2, height / 30),
        hachureGap: Math.max(2, height / 5),
      });
    }
  }, [width, height, fill]); // Empty dependency array ensures this runs once on mount

  return (
    <div className="flex flex-col justify-center">
      <canvas ref={canvasRef} width={Cwidth} height={Cheight} />
      <p className="relative -top-6.5 mx-auto">{text}</p>
    </div>
  );
}
