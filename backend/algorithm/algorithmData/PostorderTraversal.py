PostorderTraversal = {
  "name": "Postorder Traversal",
  "category": "Tree Algorithms",
  "type": "Tree traversal (left-right-root)",
  "bestTime": "O(n)",
  "worstTime": "O(n)",
  
"bestSpaceComplexity": "O(h)",
"worstSpaceComplexity": "O(n)",
"complexityExplanation":
"Postorder Traversal visits every node exactly once in left-right-root order, resulting in O(n) time complexity.",
  "explanation": "Postorder Traversal visits children before the parent node.",
  "stepByStep": [
  "1. Traverse the left subtree in postorder.",
  "2. Traverse the right subtree in postorder.",
  "3. Visit the current node.",
  "4. Repeat until all nodes are visited."
],
}

class PostorderTraversalAlgo:
  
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

  def postorder(self,node,visited):
    
    
    for child in self.tree[node]:
      self.postorder(child,visited)
    visited.add(node)
    self.emit(
            "traverse",
            visited=list(visited),
            current=node
        )
    
  def run(self):
    root = self.findRoot()
    visited=set()
    self.postorder(root,visited)

    return self.steps
