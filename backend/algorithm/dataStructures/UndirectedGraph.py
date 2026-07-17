UndirectedGraph = {
    "name": "Undirected Graph",
    "advantages": [
        "Models relationships naturally",
        "Useful for networks and social graphs"
    ],
    "disadvantages": [
        "Can become difficult to manage as size grows",
        "Traversal may be expensive for dense graphs"
    ],
    "timeComplexity": {
        "add_edge": "O(1)",
        "search": "O(V + E)",
        "traverse": "O(V + E)"
    },
    "spaceComplexity": "O(V + E)",
    "implementation": '''class UndirectedGraph:
    def __init__(self):
        self.adjacency_list = {}

    def add_vertex(self, vertex):
        if vertex not in self.adjacency_list:
            self.adjacency_list[vertex] = []

    def add_edge(self, u, v):
        self.add_vertex(u)
        self.add_vertex(v)
        self.adjacency_list[u].append(v)
        self.adjacency_list[v].append(u)
''',
    "explanation": "An undirected graph is a collection of vertices connected by edges where each edge can be traversed in both directions. It is commonly used to represent friendships, roads, and other bidirectional relationships. Because there is no direction to follow, traversal algorithms like DFS and BFS can explore the structure from any starting point. The main challenge is that graphs can grow quickly and require careful memory management, especially when they are dense."
}
