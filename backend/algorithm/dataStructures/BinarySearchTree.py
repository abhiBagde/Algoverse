BinarySearchTree = {
    "name": "Binary Search Tree",
    "advantages": [
        "Fast search, insertion, and deletion on average",
        "Maintains elements in sorted order",
        "Efficient range queries and ordered traversal"
    ],
    "disadvantages": [
        "Performance degrades to O(n) if the tree becomes unbalanced",
        "Requires additional memory for pointers",
        "More complex to implement than arrays or linked lists"
    ],
    "timeComplexity": {
        "access": "O(log n) average, O(n) worst",
        "search": "O(log n) average, O(n) worst",
        "insert": "O(log n) average, O(n) worst",
        "delete": "O(log n) average, O(n) worst",
        "traversal": "O(n)"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None


class BinarySearchTree:
    def __init__(self):
        self.root = None

    def insert(self, value):
        self.root = self._insert(self.root, value)

    def _insert(self, node, value):
        if node is None:
            return Node(value)

        if value < node.value:
            node.left = self._insert(node.left, value)
        elif value > node.value:
            node.right = self._insert(node.right, value)

        return node

    def search(self, value):
        return self._search(self.root, value)

    def _search(self, node, value):
        if node is None or node.value == value:
            return node

        if value < node.value:
            return self._search(node.left, value)

        return self._search(node.right, value)
''',
    "explanation": "A Binary Search Tree (BST) is a hierarchical data structure where each node contains a value and up to two child nodes. For every node, all values in the left subtree are smaller, and all values in the right subtree are larger. This ordering property enables efficient searching, insertion, and deletion by eliminating half of the remaining tree at each step on average. However, if values are inserted in sorted order, the tree can become skewed like a linked list, degrading operations to O(n). Self-balancing variants such as AVL Trees and Red-Black Trees maintain logarithmic performance by automatically rebalancing the tree after updates."
}