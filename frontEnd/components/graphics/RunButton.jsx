import React, { useState, useEffect, useRef } from "react";
import rough from "roughjs";

const RunButton = ({ className, onClick, text, color, hheight, wwidth }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const rc = rough.canvas(canvas);
    const ctx = canvas.getContext("2d");
    rc.rectangle(5, 9, wwidth, hheight, {
      roughness: 0.7,
      fill: color,
      fillStyle: "hachure",
      hachureGap: 4,
      fillWeight: 1.2,
      strokeWidth: 1.4,
    });
  }, []);

  return (
    <div
      onClick={onClick}
      className={className}
      style={{
        position: "relative",
      }}
    >
      <canvas ref={canvasRef} width={wwidth + 13} height={hheight + 10} />
      <p className="absolute top-3 left-4.5 text-lg">{text}</p>
    </div>
  );
};

export default RunButton;
