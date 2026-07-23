AStar = {
  "name": "A*",
  "category": "Graph Algorithms",
  "type": "Heuristic search, weighted graph",
  "bestTime": "O(E)",
  "worstTime": "O(E)",
  "bestSpaceComplexity": "O(V)",
"worstSpaceComplexity": "O(V)",

"complexityExplanation":
"A* uses both the path cost and a heuristic estimate to guide the search. Its worst-case complexity is exponential, but with a good heuristic it often explores significantly fewer nodes than Dijkstra.",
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

from heapq import heappush, heappop
class AStarAlgo:
  def __init__(self, data):
    self.graph = data["array"]
    self.startNode = data["startNode"]
    self.goalNode = data["goalNode"]
    self.steps = []

  def emit(self,eventType, **kwargs):
    self.steps.append({"type": eventType , **kwargs})  

  def run(self):
    #data structure to store nodes
   

    return self.steps
