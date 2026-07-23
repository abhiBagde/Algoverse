Dijkstra = {
  "name": "Dijkstra",
  "category": "Graph Algorithms",
  "type": "Shortest path, weighted graph with nonnegative edges",
  "bestTime": "O(E + V log V)",
  "worstTime": "O(E + V log V)",
  
"bestSpaceComplexity": "O(V)",
"worstSpaceComplexity": "O(V)",
  
"complexityExplanation":
"Dijkstra's algorithm repeatedly extracts the closest unvisited vertex using a priority queue. With a binary heap implementation, the complexity is O((V + E) log V).",
  "explanation": "Dijkstra computes the shortest path from the source to all nodes in a weighted graph.",
  "stepByStep": [
  "1. Initialize distances to infinity and source to zero.",
  "2. Use a priority queue to select the closest unvisited node.",
  "3. Relax edges from that node to update neighbor distances.",
  "4. Continue until all nodes are processed or queue is empty."
],
}
from heapq import heappush, heappop
class DijkstraAlgo:
  def __init__(self, data):
    self.graph = data["array"]
    self.startNode = data["startNode"]
    self.goalNode = data["goalNode"]
    self.steps = []

  def emit(self,eventType, **kwargs):
    self.steps.append({"type": eventType , **kwargs})  

  def run(self):
    #data structure to store nodes
    distances = {}
    for node in self.graph:
      distances[node] = float("inf")

    prevNode ={}
    visited = set()
    pq = []
    
    distances[self.startNode] =0
    heappush(pq,(0,self.startNode))

    while pq:
      currentDistance,current = heappop(pq)

      if current in visited:
        continue
      visited.add(current)

      self.emit("search", visited = list(visited),current=current,queue=[node for _,node in pq])

      if current == self.goalNode:
        break
      for edge in self.graph[current]:
        neighbour = edge["node"]
        weight = edge["weight"]

        if neighbour in visited :
          continue
        newDistance = currentDistance + weight
        if newDistance < distances[neighbour]:
          distances[neighbour]=newDistance
          prevNode[neighbour] = current
          heappush(pq,(newDistance,neighbour))

    path = []

    if self.goalNode == self.startNode:
      path = [self.startNode]
    elif self.goalNode in prevNode:
      current = self.goalNode

      while current != self.startNode:
        path.append(current)
        current = prevNode[current]
      path.append(self.startNode)
      path.reverse()

    self.emit(
            "Found",
            visited=list(visited),
        queue=[node for _,node in pq],
        current=self.goalNode,
        path=path,
        )

    return self.steps