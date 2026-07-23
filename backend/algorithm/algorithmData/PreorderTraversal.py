PreorderTraversal = {
  "name": "Preorder Traversal",
  "category": "Tree Algorithms",
  "type": "Tree traversal (root-left-right)",
  "bestTime": "O(n)",
  "worstTime": "O(n)",
  
"bestSpaceComplexity": "O(h)",
"worstSpaceComplexity": "O(n)",

"complexityExplanation":
"Preorder Traversal visits every node exactly once while recursively processing the left and right subtrees, resulting in O(n) time complexity.",
  "explanation": "Preorder Traversal visits the node before its children.",
  "stepByStep": [
  "1. Visit the current node.",
  "2. Traverse the left subtree in preorder.",
  "3. Traverse the right subtree in preorder.",
  "4. Repeat until all nodes are visited."
],
}

class PreorderTraversalAlgo:
  
  def __init__(self, data):
    self.tree = data["array"]
    self.steps = []

  def emit(self,eventType, **kwargs):
    self.steps.append({"type": eventType , **kwargs})  


  def findRoot(self):
    children = set()

    for childlist in self.tree.values():
      for child in childlist:
        children.add(child)
    
    for node in self.tree:
      if node not in children:
        return node

  def preorder(self,node,visited):
    visited.add(node)
    self.emit(
            "traverse",
            visited=list(visited),
            current=node
        )
    for child in self.tree[node]:
      self.preorder(child,visited)
    
  def run(self):
    root = self.findRoot()
    visited=set()
    self.preorder(root,visited)

    return self.steps