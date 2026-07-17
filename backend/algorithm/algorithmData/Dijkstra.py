Dijkstra = {
  "name": "Dijkstra",
  "category": "Graph Algorithms",
  "type": "Shortest path, weighted graph with nonnegative edges",
  "bestTime": "O(E + V log V)",
  "worstTime": "O(E + V log V)",
  "spaceComplexity": "O(V)",
  "explanation": "Dijkstra computes the shortest path from the source to all nodes in a weighted graph.",
  "stepByStep": [
  "1. Initialize distances to infinity and source to zero.",
  "2. Use a priority queue to select the closest unvisited node.",
  "3. Relax edges from that node to update neighbor distances.",
  "4. Continue until all nodes are processed or queue is empty."
],
}

