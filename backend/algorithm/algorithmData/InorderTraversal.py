InorderTraversal = {
  "name": "Inorder Traversal",
  "category": "Tree Algorithms",
  "type": "Tree traversal (left-root-right)",
  "bestTime": "O(n)",
  "worstTime": "O(n)",
  
"bestSpaceComplexity": "O(h)",
"worstSpaceComplexity": "O(n)",

"complexityExplanation":
"Inorder Traversal visits every node exactly once in left-root-right order, producing O(n) time complexity.",
  "explanation": "Inorder Traversal visits left subtree first, then root, then right subtree.",
  "stepByStep": [
  "1. Traverse the left subtree in inorder.",
  "2. Visit the current node.",
  "3. Traverse the right subtree in inorder.",
  "4. Repeat until the tree is fully traversed."
],
}

