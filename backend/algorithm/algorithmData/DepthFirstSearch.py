DepthFirstSearch = {
  "name": "Depth First Search (DFS)",
  "category": "Graph Algorithms",
  "type": "Graph traversal, recursion or stack based",
  "bestTime": "O(V + E)",
  "worstTime": "O(V + E)",
"bestSpaceComplexity": "O(V)",
"worstSpaceComplexity": "O(V)",
"complexityExplanation":
"DFS explores each vertex and edge exactly once by traversing as deep as possible before backtracking, resulting in O(V + E) time complexity.",
  "explanation": "DFS travels down one branch as far as possible before backtracking.",
  "stepByStep": [
  "1. Start at the initial node and mark it visited.",
  "2. Visit a neighbor and continue deeper.",
  "3. If a dead end is reached, backtrack.",
  "4. Explore remaining unvisited neighbors.",
  "5. Repeat until all reachable nodes are visited."
],
}

from collections import deque
class DepthFirstSearchAlgo:
  def __init__(self,data):
    self.graph = data["array"]
    self.steps = []
    
  def emit(self,eventType, **kwargs):
    self.steps.append({"type": eventType , **kwargs})  

  def run(self):
    visited =set()
    start = next(iter(self.graph))
    stack = deque([start])
    self.emit(
        "search",
        visited=[],
            stack=list(stack),
            current=None
    )

    while stack:
      current = stack.pop()
      if current in visited:
        continue

      visited.add(current)
      self.emit(
                "search",
                visited=list(visited),
                stack=list(stack),
                current=current
            )
      for edge in reversed(self.graph[current]):
        neighbor = edge["node"]

        if neighbor not in visited:
          stack.append(neighbor)
    

    return self.steps
      