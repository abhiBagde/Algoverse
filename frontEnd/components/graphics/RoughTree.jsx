import React, { useEffect, useRef } from "react";
import { Children } from "react";
import rough from "roughjs";

export default function RoughGraph({
  fill,
  height,
  x,
  tree,
  y,
  yArrow,
  className,
  circleSize,
  yGap,
  xGap,
  width,
  text,
  circleFill,
}) {
  const canvasRef = useRef(null);
  const Cheight = height + 10;
  const Cwidth = width + 10;

  //generateOffset for the child nodes
  const generateOffset = (len, gap) => {
    const offset = [];
    if (len % 2 === 0) {
      const start = -(len / 2 - 0.5) * gap;
      for (let i = 0; i < len; i++) {
        offset.push(start + i * gap);
      }
    } else {
      const start = -Math.floor(len / 2) * gap;
      for (let i = 0; i < len; i++) {
        offset.push(start + i * gap);
      }
    }
    return offset;
  };
  // console.log(generateOffset(11, 100));
  //Draw Arrow function
  function drawArrow(rc, x1, y1, x2, y2) {
    // Main line
    rc.line(x1, y1, x2, y2, { roughness: 0.3, strokeWidth: 1.5 });

    const headLength = 12;
    const angle = Math.atan2(y2 - y1, x2 - x1);

    const x3 = x2 - headLength * Math.cos(angle - Math.PI / 6);
    const y3 = y2 - headLength * Math.sin(angle - Math.PI / 6);

    const x4 = x2 - headLength * Math.cos(angle + Math.PI / 6);
    const y4 = y2 - headLength * Math.sin(angle + Math.PI / 6);

    rc.line(x2, y2, x3, y3, { roughness: 0.2, strokeWidth: 1.5 });
    rc.line(x2, y2, x4, y4, { roughness: 0.2, strokeWidth: 1.5 });
  }

  // Draw The tree by taking the tree adjacent list
  const drawTree = (tree, rc, ctx) => {
    //intialize x and y for the first node
    let x = width / 2;
    let y = 50;

    function findRoot(tree) {
      const children = new Set();

      Object.values(tree).forEach((arr) => {
        arr.forEach((node) => children.add(node));
      });

      return Object.keys(tree).find((node) => !children.has(node));
    }
    const positions = {};

    function layout(node, x, y, spacing) {
      positions[node] = { x, y };

      const children = tree[node];

      if (children) {
        const offsets = generateOffset(children.length, spacing);

        children.forEach((child, i) => {
          layout(child, x + offsets[i], y + yGap, spacing / 2);
        });
      }
    }
    //Calculating positions
    const root = findRoot(tree);

    layout(root, width / 2, 50, xGap);
    console.log("hello", positions);
    const keys = Object.keys(positions);
    //Draw Arrows
    Object.keys(tree).forEach((key) => {
      console.log(
        tree[key].forEach((child) => {
          drawArrow(
            rc,
            positions[key].x,
            positions[key].y,
            positions[child].x,
            positions[child].y + yArrow,
          );
        }),
      );
    });

    //Draw Circles
    keys.forEach((key, id) => {
      x = positions[key].x;
      y = positions[key].y;
      rc.circle(x, y, circleSize, {
        fill: circleFill,
        stroke: "black",
        fillStyle: "solid",
        // strokeWidth: Math.max(0.5, 222 / 35),
        roughness: 0.4,
        // hachureGap: Math.max(2, 222 / 18),
      });

      // Write text
      ctx.font = `${20 * 0.8}px Pangolin`;
      ctx.fillStyle = "black";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(key, x, y);
    });
  };
  useEffect(() => {
    // Ensure the canvas element is available in the DOM
    if (width <= 0 || height <= 0) return;
    if (canvasRef.current) {
      const rc = rough.canvas(canvasRef.current);

      // Clear canvas before drawing to prevent duplicates during re-renders
      const ctx = canvasRef.current.getContext("2d");
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

      drawTree(tree, rc, ctx);
    }
  }, [height, width, fill]); // Empty dependency array ensures this runs once on mount

  return (
    <div className={`flex  items-center justify-center ${className}`}>
      <canvas ref={canvasRef} width={Cwidth} height={Cheight} />
      {/* 
      <p className="absolute inset-0 flex items-center justify-center text-black text-sm pointer-events-none">
        {text}
      </p> */}
    </div>
  );
}
