AVLTree = {
    "name": "AVL Tree",
    "advantages": [
        "Guaranteed O(log n) search, insertion, and deletion",
        "Automatically balances itself after updates",
        "Maintains elements in sorted order",
        "Efficient for frequent search operations"
    ],
    "disadvantages": [
        "More complex to implement than a Binary Search Tree",
        "Insertion and deletion require rotations",
        "Slightly higher memory usage due to storing node heights"
    ],
    "timeComplexity": {
        "access": "O(log n)",
        "search": "O(log n)",
        "insert": "O(log n)",
        "delete": "O(log n)",
        "traversal": "O(n)"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None
        self.height = 1


class AVLTree:
    def __init__(self):
        self.root = None

    def get_height(self, node):
        return node.height if node else 0

    def get_balance(self, node):
        if not node:
            return 0
        return self.get_height(node.left) - self.get_height(node.right)

    def right_rotate(self, y):
        x = y.left
        t2 = x.right

        x.right = y
        y.left = t2

        y.height = 1 + max(self.get_height(y.left),
                           self.get_height(y.right))
        x.height = 1 + max(self.get_height(x.left),
                           self.get_height(x.right))

        return x

    def left_rotate(self, x):
        y = x.right
        t2 = y.left

        y.left = x
        x.right = t2

        x.height = 1 + max(self.get_height(x.left),
                           self.get_height(x.right))
        y.height = 1 + max(self.get_height(y.left),
                           self.get_height(y.right))

        return y

    def insert(self, value):
        self.root = self._insert(self.root, value)

    def _insert(self, node, value):
        if not node:
            return Node(value)

        if value < node.value:
            node.left = self._insert(node.left, value)
        elif value > node.value:
            node.right = self._insert(node.right, value)
        else:
            return node

        node.height = 1 + max(
            self.get_height(node.left),
            self.get_height(node.right)
        )

        balance = self.get_balance(node)

        # Left Left
        if balance > 1 and value < node.left.value:
            return self.right_rotate(node)

        # Right Right
        if balance < -1 and value > node.right.value:
            return self.left_rotate(node)

        # Left Right
        if balance > 1 and value > node.left.value:
            node.left = self.left_rotate(node.left)
            return self.right_rotate(node)

        # Right Left
        if balance < -1 and value < node.right.value:
            node.right = self.right_rotate(node.right)
            return self.left_rotate(node)

        return node
''',
    "explanation": "An AVL Tree is a self-balancing Binary Search Tree in which the height difference (balance factor) between the left and right subtree of every node is at most one. After every insertion or deletion, the tree performs one or more rotations (Left, Right, Left-Right, or Right-Left) to restore balance. Because the tree remains balanced, search, insertion, and deletion operations are guaranteed to run in O(log n) time. AVL trees are well suited for applications with frequent searches, where maintaining a balanced tree provides consistently fast performance."
}