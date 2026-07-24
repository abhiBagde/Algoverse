import React, { useEffect, useRef, useState } from "react";
import { Children } from "react";
import rough from "roughjs";
import { useGlobal } from "../globalVar";

export default function RoughTree({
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
  steps,
  circleFill,
}) {
  const canvasRef = useRef(null);
  const Cheight = height + 10;
  const Cwidth = width + 10;

  //Animating steps Constants

  const { animate, setAnimate, speed } = useGlobal();

  const [currStep, setCurrStep] = useState(0);
  const frame = steps[currStep];
  const visitedSet = new Set(frame?.visited || []);
  const current = frame?.current;
  console.log(visitedSet);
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
    const findRoot = (tree) => {
      const children = new Set();
      Object.values(tree).forEach((childlist) => {
        childlist.forEach((child) => {
          children.add(child);
        });
      });
      for (const node of Object.keys(tree)) {
        if (!children.has(node)) {
          return node;
        }
      }
      return null;
    };

    //compute positions using DFS
    const positions = {};
    let nextX = 0;

    function layout(node, depth) {
      const children = tree[node] || [];
      if (children.length === 0) {
        positions[node] = {
          x: nextX,
          y: depth,
        };
        nextX++;
        return;
      }
      children.forEach((child) => {
        layout(child, depth + 1);
      });

      const first = positions[children[0]];
      const last = positions[children[children.length - 1]];

      positions[node] = {
        x: (first.x + last.x) / 2,
        y: depth,
      };
    }
    const root = findRoot(tree);

    layout(root, 0);

    //converting points to positions
    Object.keys(positions).forEach((node) => {
      positions[node].x = 50 + positions[node].x * xGap;
      positions[node].y = 50 + positions[node].y * yGap;
    });
    //Draw Arrows
    Object.entries(tree).forEach(([parent, children]) => {
      children.forEach((child) => {
        drawArrow(
          rc,
          positions[parent].x,
          positions[parent].y,
          positions[child].x,
          positions[child].y + yArrow,
        );
      });
    });

    //Draw Circles
    Object.keys(positions).forEach((node, id) => {
      //coloring according to state
      let fillColor = circleFill;
      console.log("node :", node);
      if (visitedSet.has(node)) fillColor = "#4ade80";

      if (current === node) fillColor = "#ef4444";

      if (frame?.path?.includes(node)) fillColor = "#A5F3FC";

      x = positions[node].x;
      y = positions[node].y;
      rc.circle(x, y, circleSize, {
        fill: fillColor,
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
      ctx.fillText(node, x, y);
    });
  };
  //Animateing steps
  useEffect(() => {
    if (!animate) return;
    let i = 0;
    const interval = setInterval(() => {
      setCurrStep(i);
      i++;
      if (i >= steps.length) {
        clearInterval(interval);
        setAnimate(false);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [animate, steps]);
  useEffect(() => {
    // Ensure the canvas element is available in the DOM
    if (width <= 0 || height <= 0) return;
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      // Device Pixel Ratio
      const dpr = window.devicePixelRatio || 1;

      // Set the actual canvas resolution
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      // Keep the displayed size unchanged
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Reset transform before scaling
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      // Scale drawing operations
      ctx.scale(dpr, dpr);

      // Clear using CSS dimensions
      ctx.clearRect(0, 0, width, height);

      const rc = rough.canvas(canvas);

      drawTree(tree, rc, ctx);
    }
  }, [height, width, fill, tree, steps, currStep]); // Empty dependency array ensures this runs once on mount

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
