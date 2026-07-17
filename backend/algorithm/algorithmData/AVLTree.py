AVLTree = {
  "name": "AVL Tree",
  "category": "Tree Algorithms",
  "type": "Self-balancing binary search tree",
  "bestTime": "O(log n)",
  "worstTime": "O(log n)",
  "spaceComplexity": "O(n)",
  "explanation": "AVL Tree keeps its height balanced by rotating nodes when needed.",
  "stepByStep": [
  "1. Insert a node as in a BST.",
  "2. Update heights going up from the insertion point.",
  "3. Check balance factors at each ancestor.",
  "4. If unbalanced, perform single or double rotations.",
  "5. Continue until the tree is balanced again."
],
}

