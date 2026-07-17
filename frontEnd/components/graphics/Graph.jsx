import React, { useEffect, useRef } from "react";
import rough from "roughjs";

const graph = {
  nodes: [
    { id: 0, x: 70, y: 70 },
    { id: 1, x: 180, y: 40 },
    { id: 2, x: 310, y: 60 },
    { id: 3, x: 450, y: 80 },
    { id: 4, x: 560, y: 150 },
    { id: 5, x: 90, y: 230 },
    { id: 6, x: 220, y: 180 },
    { id: 7, x: 350, y: 220 },
    { id: 8, x: 500, y: 260 },
    { id: 9, x: 280, y: 340 },
  ],
  edges: [
    { from: 0, to: 1 },
    { from: 0, to: 5 },
    { from: 1, to: 2 },
    { from: 1, to: 6 },
    { from: 2, to: 3 },
    { from: 2, to: 7 },
    { from: 3, to: 4 },
    { from: 3, to: 8 },
    { from: 5, to: 6 },
    { from: 6, to: 7 },
    { from: 7, to: 8 },
    { from: 6, to: 9 },
    { from: 7, to: 9 },
    { from: 8, to: 9 },
    { from: 4, to: 8 },
  ],
};

export default function GraphCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const rc = rough.canvas(canvasRef.current);

    // Clear previous drawing
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    // Draw edges
    graph.edges.forEach((edge) => {
      const from = graph.nodes.find((n) => n.id === edge.from);
      const to = graph.nodes.find((n) => n.id === edge.to);

      rc.line(from.x, from.y, to.x, to.y);
    });

    // Draw nodes
    graph.nodes.forEach((node) => {
      rc.circle(node.x, node.y, 40, {
        fill: "#A5F3FC",
        fillStyle: "solid",
      });

      // Draw node label
      ctx.font = "14px Pangolin";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "black";
      ctx.fillText(node.id, node.x, node.y);
    });
  }, []);

  return <canvas ref={canvasRef} width={700} height={500} />;
}
