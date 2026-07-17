BreadthFirstSearch = {
  "name": "Breadth First Search (BFS)",
  "category": "Graph Algorithms",
  "type": "Graph traversal, unweighted shortest path",
  "bestTime": "O(V + E)",
  "worstTime": "O(V + E)",
  "spaceComplexity": "O(V)",
  "explanation": "BFS visits nodes in level order from a starting node, exploring all neighbors first.",
  "stepByStep": [
  "1. Enqueue the start node and mark it visited.",
  "2. While the queue is not empty, dequeue a node.",
  "3. Visit each unvisited neighbor.",
  "4. Mark neighbors visited and enqueue them.",
  "5. Continue until the queue is empty."
],
}

