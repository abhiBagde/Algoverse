import React, { useState, useEffect, useRef } from "react";
import rough from "roughjs";

const LabelBox = ({ className, onClick, text, color }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const rc = rough.canvas(canvas);
    const ctx = canvas.getContext("2d");
    rc.rectangle(4, 3, 15, 15, {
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
      <canvas ref={canvasRef} width={25} height={22} />
      <p>{text}</p>
    </div>
  );
};

export default LabelBox;
