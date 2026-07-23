import React, { useEffect, useRef, useState } from "react";
import { Children } from "react";
import rough from "roughjs";
import { useGlobal } from "../globalVar";

export default function RoughGraph({
  fill,
  height,
  steps,
  graph,
  xArrow,
  yArrow,
  className,
  circleSize,
  directed = true,
  yGap,
  xGap,
  width,
  text,
  circleFill,
}) {
  const { animate, setAnimate, speed } = useGlobal();
  // console.log(animate);
  const canvasRef = useRef(null);
  const Cheight = height;
  const Cwidth = width;

  //Animating steps Constants
  const [currStep, setCurrStep] = useState(0);
  const frame = steps[currStep];

  const visitedSet = new Set(frame?.visited || []);
  const frontierSet = new Set(frame?.queue || []);
  const current = frame?.current;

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
    // console.log(offset);
    return offset;
  };
  // console.log(generateOffset(11, 100));
  //Draw Arrow function
  function drawArrow(rc, x1, y1, x2, y2) {
    // Main line
    rc.line(x1, y1, x2, y2, { roughness: 0.3, strokeWidth: 1.5 });

    const headLength = 5;
    const angle = Math.atan2(y2 - y1, x2 - x1);

    const x3 = x2 - headLength * Math.cos(angle - Math.PI / 6);
    const y3 = y2 - headLength * Math.sin(angle - Math.PI / 6);

    const x4 = x2 - headLength * Math.cos(angle + Math.PI / 6);
    const y4 = y2 - headLength * Math.sin(angle + Math.PI / 6);

    rc.line(x2, y2, x3, y3, { roughness: 0.2, strokeWidth: 1.5 });
    rc.line(x2, y2, x4, y4, { roughness: 0.2, strokeWidth: 1.5 });
  }
  // console.log(graph);

  // Weights
  function drawWeight(ctx, x1, y1, x2, y2, weight) {
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const length = Math.sqrt(dx * dx + dy * dy);

    const offset = 12;

    const textX = midX - (dy / length) * offset;
    const textY = midY + (dx / length) * offset;

    ctx.save();
    ctx.font = "16px Pangolin";
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(weight, textX, textY);
    ctx.restore();
  }

  // Draw The Graph
  const drawCircle = (graph, rc, ctx) => {
    if (Object.keys(graph).length === 0) {
      return;
    }
    // Using BFS to calculate Levels
    const visited = new Set();
    const queue = [];
    const levels = {};
    const root = Object.keys(graph)[0];

    queue.push({ node: root, level: 0 });
    visited.add(root);
    while (queue.length) {
      const { node, level } = queue.shift();

      if (!levels[level]) {
        levels[level] = [];
      }
      levels[level].push(node);

      graph[node].forEach((children) => {
        if (!visited.has(children.node)) {
          visited.add(children.node);
          queue.push({ node: children.node, level: level + 1 });
        }
      });
    }
    // console.log(levels);
    //calulating positions using node
    let y = height / 2;
    let x = 20;
    let ny = height / 2;
    let nx = 20;
    let parent = null;
    let prevKey = "";
    const nodePositions = {};

    Object.entries(levels).forEach(([level, nodes]) => {
      const x = 50 + Number(level) * xGap;

      const offsets = generateOffset(nodes.length, yGap);

      nodes.forEach((node, index) => {
        nodePositions[node] = {
          x,
          y: height / 2 + offsets[index],
        };
      });
    });
    // console.log(levels);

    // //intialize x and y for the first node
    // let y = height / 2;
    // let x = 20;
    // let ny = height / 2;
    // let nx = 20;
    // let parent = null;
    // let prevKey = "";
    // const nodePositions = {};
    // // calculating positions on to draw
    // Object.keys(graph).forEach((id) => {
    //   //check if node exist in nodePosition
    //   if (nodePositions[id]) {
    //   } else {
    //     if (Object.keys(nodePositions).length === 0) {
    //       nodePositions[id] = { x: nx, y: ny };
    //     }
    //   }

    //   //plotting children
    //   const offset = generateOffset(graph[id].length, yGap);
    //   graph[id].forEach((child, idx) => {
    //     if (nodePositions[child.node]) {
    //       return;
    //     } else {
    //       // y = 300 + offset[idx];
    //       const weight = child.weight === "" ? 1 : child.weight;

    //       x = nodePositions[id].x + xGap * weight;
    //       nodePositions[child.node] = { x, y: y + offset[idx] };
    //     }
    //   });
    // });

    //Draw Arrows
    const drawnEdges = new Set();

    Object.entries(graph).forEach(([parent, children]) => {
      children.forEach((child) => {
        const edgeKey = directed
          ? `${parent}->${child.node}`
          : [parent, child.node].sort().join("-");

        if (drawnEdges.has(edgeKey)) return;

        drawnEdges.add(edgeKey);

        const x1 = nodePositions[parent].x;
        const y1 = nodePositions[parent].y;

        const x2 = nodePositions[child.node].x;
        const y2 = nodePositions[child.node].y;

        // console.log(directed);
        if (directed) {
          drawArrow(rc, x1, y1, x2 + xArrow, y2 + yArrow);
        } else {
          rc.line(x1, y1, x2, y2, {
            roughness: 0.3,
            strokeWidth: 1.5,
          });
        }

        if (child.weight !== "") {
          drawWeight(ctx, x1, y1, x2, y2, child.weight);
        }
      });
    });

    //Draw Circles

    Object.keys(nodePositions).forEach((node) => {
      let fillColor = circleFill;

      if (visitedSet.has(node)) fillColor = "#4ade80";

      if (frontierSet.has(node)) fillColor = "#facc15";

      if (current === node) fillColor = "#ef4444";

      if (frame?.path?.includes(node)) fillColor = "#A5F3FC";

      x = nodePositions[node].x;
      y = nodePositions[node].y;

      rc.circle(x, y, circleSize, {
        fill: fillColor,
        stroke: "black",
        fillStyle: "solid",
        roughness: 0.4,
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
    if (width <= 0 || height <= 0) return;
    if (!canvasRef.current) return;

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

    drawCircle(graph, rc, ctx);
  }, [height, width, fill, graph, steps, currStep]);
  return (
    <div className={` ${className}`}>
      <canvas ref={canvasRef} width={Cwidth} height={Cheight} />
      {/* 
      <p className="absolute inset-0 flex items-center justify-center text-black text-sm pointer-events-none">
        {text}
      </p> */}
    </div>
  );
}
