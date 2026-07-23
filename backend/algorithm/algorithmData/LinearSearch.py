LinearSearch = {
  "name": "Linear Search",
  "category": "Searching Algorithms",
  "type": "Sequential search, no precondition",
  "bestTime": "O(1)",
  "worstTime": "O(n)",
"bestSpaceComplexity": "O(1)",
"worstSpaceComplexity": "O(1)",
  "explanation": "Linear Search checks each element one by one until the target is found or the list ends.",
  "complexityExplanation":
"Linear Search checks elements one by one until the target is found or the array ends. The best case occurs when the first element matches, while the worst case requires examining every element.",
  "stepByStep": [
  "1. Start at the first element.",
  "2. Compare the current element to the target.",
  "3. If it matches, return the index.",
  "4. Otherwise, move to the next element.",
  "5. Repeat until the target is found or the list ends."
],
}

class LinearSearchAlgo:
  def __init__(self, data):
    self.array = data["array"]
    self.searchItem = int(data["search"])
    print("search",self.searchItem)
    print("search",self.array)
    self.steps = []

  def emit(self,eventType,**kwargs):
    self.steps.append({"type":eventType,**kwargs})

  def run(self):  
    self.emit("array",array = self.array)
    for n,i in enumerate(self.array):
      if self.searchItem == i:
        self.emit("found",Index = n)
        return self.steps
      self.emit("compare",Index=n)
    self.emit("Not Found",Index="")
    print(self.steps)
    return self.steps