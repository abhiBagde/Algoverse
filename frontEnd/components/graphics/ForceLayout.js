// layouts/forceLayout.js

export default function forceLayout(graph, width, height, iterations = 300) {
  const nodes = Object.keys(graph);

  if (nodes.length === 0) return {};

  //---------------------------------------
  // Random initial positions
  //---------------------------------------
  const positions = {};

  nodes.forEach((node) => {
    positions[node] = {
      x: Math.random() * (width - 100) + 50,
      y: Math.random() * (height - 100) + 50,
    };
  });

  //---------------------------------------
  // Ideal edge length
  //---------------------------------------
  const area = width * height;
  const k = Math.sqrt(area / nodes.length);

  //---------------------------------------
  // Temperature (limits movement)
  //---------------------------------------
  let temperature = Math.min(width, height) / 10;

  //---------------------------------------
  // Simulation
  //---------------------------------------
  for (let iter = 0; iter < iterations; iter++) {
    const displacement = {};

    nodes.forEach((node) => {
      displacement[node] = { x: 0, y: 0 };
    });

    //-----------------------------------
    // REPULSION
    //-----------------------------------
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const v = nodes[i];
        const u = nodes[j];

        let dx = positions[v].x - positions[u].x;
        let dy = positions[v].y - positions[u].y;

        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 1) distance = 1;

        const force = (k * k) / distance;

        const fx = (dx / distance) * force;
        const fy = (dy / distance) * force;

        displacement[v].x += fx;
        displacement[v].y += fy;

        displacement[u].x -= fx;
        displacement[u].y -= fy;
      }
    }

    //-----------------------------------
    // ATTRACTION
    //-----------------------------------
    Object.entries(graph).forEach(([from, children]) => {
      children.forEach((child) => {
        const to = child.node;

        let dx = positions[from].x - positions[to].x;
        let dy = positions[from].y - positions[to].y;

        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 1) distance = 1;

        const force = (distance * distance) / k;

        const fx = (dx / distance) * force;
        const fy = (dy / distance) * force;

        displacement[from].x -= fx;
        displacement[from].y -= fy;

        displacement[to].x += fx;
        displacement[to].y += fy;
      });
    });

    //-----------------------------------
    // MOVE NODES
    //-----------------------------------
    nodes.forEach((node) => {
      let dx = displacement[node].x;
      let dy = displacement[node].y;

      const dispLength = Math.sqrt(dx * dx + dy * dy);

      if (dispLength > 0) {
        positions[node].x +=
          (dx / dispLength) * Math.min(dispLength, temperature);

        positions[node].y +=
          (dy / dispLength) * Math.min(dispLength, temperature);
      }

      //---------------------------------
      // Keep inside canvas
      //---------------------------------
      positions[node].x = Math.max(40, Math.min(width - 40, positions[node].x));

      positions[node].y = Math.max(
        40,
        Math.min(height - 40, positions[node].y),
      );
    });

    //-----------------------------------
    // Cooling
    //-----------------------------------
    temperature *= 0.95;
  }

  return positions;
}
