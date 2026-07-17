DisjointSetUnion = {
    "name": "Disjoint Set Union",
    "advantages": [
        "Very fast union and find operations",
        "Useful for connectivity problems"
    ],
    "disadvantages": [
        "Not a traditional container for ordered data",
        "Requires careful path compression and union by rank"
    ],
    "timeComplexity": {
        "find": "O(α(n))",
        "union": "O(α(n))"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''class DisjointSetUnion:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        root_a = self.find(a)
        root_b = self.find(b)
        if root_a == root_b:
            return
        if self.rank[root_a] < self.rank[root_b]:
            self.parent[root_a] = root_b
        elif self.rank[root_a] > self.rank[root_b]:
            self.parent[root_b] = root_a
        else:
            self.parent[root_b] = root_a
            self.rank[root_a] += 1
''',
    "explanation": "Disjoint Set Union, also called Union-Find, is a data structure that tracks a partition of elements into disjoint sets. It supports two main operations: find, which identifies the set containing an element, and union, which merges two sets. This makes it ideal for problems involving connectivity, such as detecting cycles in a graph or building minimum spanning trees. The structure is very efficient because both operations are almost constant time on average when optimized with path compression and union by rank."
}
