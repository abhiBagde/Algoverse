TopologicalSort = {
  "name": "Topological Sort",
  "category": "Graph Algorithms",
  "type": "DAG ordering",
  "bestTime": "O(V + E)",
  "worstTime": "O(V + E)",
  "spaceComplexity": "O(V)",
  "explanation": "Topological Sort orders nodes of a DAG so every directed edge goes from earlier to later.",
  "stepByStep": [
  "1. Compute in-degrees for all nodes.",
  "2. Enqueue nodes with in-degree zero.",
  "3. Remove a node from the queue and add it to the ordering.",
  "4. Decrease in-degrees of its neighbors.",
  "5. Enqueue any neighbors whose in-degree becomes zero.",
  "6. Continue until the queue is empty."
],
}

