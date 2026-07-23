import React, { useEffect, useRef } from "react";
import { Children } from "react";
import rough from "roughjs";

export default function RoughGraph({
  fill,
  height,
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
  console.log("Generated Graph :", graph);

  const canvasRef = useRef(null);
  const Cheight = height;
  const Cwidth = width;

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
  const drawCircle = (tree, rc, ctx) => {
    //intialize x and y for the first node
    let y = width / 2;
    let x = 50;
    let ny = height / 2;
    let nx = 50;
    let parent = null;
    let prevKey = "";
    const nodePositions = {};
    // calculating positions on to draw
    Object.keys(graph).forEach((id) => {
      //check if node exist in nodePosition
      if (nodePositions[id]) {
      } else {
        if (Object.keys(nodePositions).length === 0) {
          nodePositions[id] = { x: nx, y: ny };
        }
      }

      //plotting children
      const offset = generateOffset(graph[id].length, yGap);
      graph[id].forEach((child, idx) => {
        if (nodePositions[child.node]) {
          return;
        } else {
          y = nodePositions[id].y + offset[idx];
          const weight = child.weight === "" ? 1 : child.weight;

          x = nodePositions[id].x + xGap * weight;
          nodePositions[child.node] = { x, y };
        }
      });
    });

    // //   //Draw Arrows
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
      x = nodePositions[node].x;
      y = nodePositions[node].y;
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
      ctx.fillText(node, x, y);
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
      drawCircle(graph, rc, ctx);
      // drawTree(tree, rc, ctx);
    }
  }, [height, width, fill, graph]); // Empty dependency array ensures this runs once on mount

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <canvas ref={canvasRef} width={Cwidth} height={Cheight} />
      {/* 
      <p className="absolute inset-0 flex items-center justify-center text-black text-sm pointer-events-none">
        {text}
      </p> */}
    </div>
  );
}
