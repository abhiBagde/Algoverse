BreadthFirstSearch = {
  "name": "Breadth First Search (BFS)",
  "category": "Graph Algorithms",
  "type": "Graph traversal, unweighted shortest path",
  "bestTime": "O(V + E)",
  "worstTime": "O(V + E)",
  
"bestSpaceComplexity": "O(V)",
"worstSpaceComplexity": "O(V)",
"complexityExplanation":
"BFS visits every vertex at most once and examines every edge at most once. Therefore, its time complexity is O(V + E), where V is the number of vertices and E is the number of edges.",

  "explanation": "BFS visits nodes in level order from a starting node, exploring all neighbors first.",
  "stepByStep": [
  "1. Enqueue the start node and mark it visited.",
  "2. While the queue is not empty, dequeue a node.",
  "3. Visit each unvisited neighbor.",
  "4. Mark neighbors visited and enqueue them.",
  "5. Continue until the queue is empty."
],
}
from collections import deque
class BreadthFirstSearchAlgo:
  def __init__(self,data):
    self.graph = data["array"]
    self.startNode = data["startNode"]
    self.goalNode = data["goalNode"]
    self.steps = []

    # cleaning graph
    # self.graph = {}
    # for i in self.array:
    #   self.graph[self.array[i]]

    #   for c in self.array:
  def emit(self,eventType, **kwargs):
    self.steps.append({"type": eventType , **kwargs})  
  def run(self):
    visited ={self.startNode}
    queue = deque([self.startNode])
    parent ={}
    self.emit(
        "search",
        visited=list(visited),
        queue=list(queue),
        current=None
    )
    while queue:
      current = queue.popleft()
      self.emit(
            "search",
            visited=list(visited),
            queue=list(queue),
            current=current
        )
      if current == self.goalNode:
        break
      for edge in self.graph[current]:
        neighbor = edge["node"]
        if neighbor not in visited:
          visited.add(neighbor)
          parent[neighbor] = current
          queue.append(neighbor)
          self.emit(
                    "search",
                    visited=list(visited),
                    queue=list(queue),
                    current=current
                )
        
    if self.goalNode not in visited:
      self.emit(
            "search",
            visited=list(visited),
            queue=list(queue),
            current=current,
            path=[]
        )
      return self.steps
    path = [] 
    current = self.goalNode

    while current != self.startNode:
      path.append(current)
      current = parent[current]
    
    path.append(self.startNode)
    path.reverse()
    self.emit(
        "Found",
        visited=list(visited),
        queue=list(queue),
        current=self.goalNode,
        path=path
    )
    print("----------------")
    print("Current:", current)
    print("Queue:", list(queue))
    print("Visited:", visited)

    return self.steps
      
