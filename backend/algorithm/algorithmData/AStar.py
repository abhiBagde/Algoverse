AStar = {
  "name": "A*",
  "category": "Graph Algorithms",
  "type": "Heuristic search, weighted graph",
  "bestTime": "O(E)",
  "worstTime": "O(E)",
  "bestSpaceComplexity": "O(V)",
"worstSpaceComplexity": "O(V)",
  "explanation": "A* uses both the cost so far and a heuristic to find the shortest path.",
  "stepByStep": [
  "1. Add the start node to the open set.",
  "2. Maintain g-scores and f-scores.",
  "3. Choose the node with smallest f-score.",
  "4. If it is the goal, reconstruct the path.",
  "5. Otherwise, evaluate neighbors and update scores.",
  "6. Repeat until the goal is reached or open set is empty."
],
}

