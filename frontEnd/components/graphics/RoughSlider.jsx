import React, { useState, useEffect, useRef } from "react";
import rough from "roughjs";
import { useGlobal } from "../globalVar";

function RoughSlider({ className, hoverProp }) {
  const canvasRef = useRef(null);
  const { value, setValue } = useGlobal();
  useEffect(() => {
    const canvas = canvasRef.current;
    const rc = rough.canvas(canvas);
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Define strict padding boundaries
    const padding = 20;
    const trackWidth = canvas.width - padding * 2; // Available sliding area

    // 2. Calculate position inside the track boundaries
    const percentage = value / 100;
    const currentTrackX = padding + trackWidth * percentage;

    // 3. Draw background track using the same padding limits
    rc.line(padding, 25, canvas.width - padding, 25, {
      roughness: 0.3,
      strokeWidth: 2,
    });

    // // 4. Draw progress bar safely restricted to current position
    // if (trackWidth * percentage > 0) {
    //   rc.rectangle(padding, 15, trackWidth * percentage, 20, {
    //     roughness: 1.5,
    //     fill: "rgba(255, 99, 132, 0.4)",
    //     fillStyle: "hachure",
    //   });
    // }

    // 5. Draw the thumb perfectly centered on the bounded X coordinate
    rc.circle(currentTrackX, 25, 20, {
      roughness: 1,
      fill: "#A5F3FC",
      fillStyle: "solid",
      hachureGap: 2,
    });
  }, [value]);

  const handleChange = (e) => {
    setValue(Number(e.target.value));
  };

  return (
    <div
      className={className}
      style={{
        position: "relative",
      }}
    >
      <canvas
        ref={canvasRef}
        width={250}
        height={60}
        style={{ pointerEvents: "none", position: "absolute", top: 0, left: 0 }}
      />
      <input
        type="range"
        className={hoverProp}
        min="0"
        max="100"
        value={value}
        onChange={handleChange}
        style={{
          position: "absolute",
          width: "220px",
          top: "15px",
          left: "20px",
          opacity: 0,
        }}
      />
    </div>
  );
}

export default RoughSlider;
