WeightedGraph = {
    "name": "Weighted Graph",
    "advantages": [
        "Models cost or distance between nodes",
        "Useful for routing and optimization problems"
    ],
    "disadvantages": [
        "More complex than unweighted graphs",
        "Algorithms must consider edge weights"
    ],
    "timeComplexity": {
        "add_edge": "O(1)",
        "shortest_path": "O((V + E) log V) with Dijkstra"
    },
    "spaceComplexity": "O(V + E)",
    "implementation": '''class WeightedGraph:
    def __init__(self):
        self.adjacency_list = {}

    def add_vertex(self, vertex):
        if vertex not in self.adjacency_list:
            self.adjacency_list[vertex] = []

    def add_edge(self, u, v, weight):
        self.add_vertex(u)
        self.add_vertex(v)
        self.adjacency_list[u].append((v, weight))
        self.adjacency_list[v].append((u, weight))
''',
    "explanation": "A weighted graph is a graph where each edge has a numerical cost. This cost can represent distance, time, money, or any other meaningful metric. Weighted graphs are central to routing, shortest path, and network optimization problems. Algorithms such as Dijkstra's and Bellman-Ford use edge weights to find the cheapest or fastest route between nodes. The main challenge is that the extra weight information makes traversal and optimization more complex than in an unweighted graph."
}
