BinarySearch = {
  "name": "Binary Search",
  "category": "Searching Algorithms",
  "type": "Divide and conquer, requires sorted input",
  "bestTime": "O(1)",
  "worstTime": "O(log n)",
  "bestSpaceComplexity": "O(1)",
"worstSpaceComplexity": "O(1)",
"complexityExplanation":
"Binary Search repeatedly halves the search space in a sorted array. Since the remaining elements are reduced by half each step, the search completes in O(log n).",
  "explanation": "Binary Search repeatedly halves the sorted list to find the target efficiently.",
  "stepByStep": [
  "1. Set low to the first index and high to the last index.",
  "2. Find the middle index.",
  "3. Compare the middle element with the target.",
  "4. If equal, return the middle index.",
  "5. If the target is smaller, adjust high to mid - 1.",
  "6. If the target is larger, adjust low to mid + 1.",
  "7. Repeat until the target is found or bounds cross."
],
}

class BinarySearchAlgo:
    def __init__(self, data):
        self.array = sorted(data["array"])
        self.search = int(data["search"])
        self.steps = []
    def emit(self, eventType, **kwargs):
        self.steps.append({"type": eventType, **kwargs})

    def run(self):
      high = len(self.array) -1
      low = 0
      self.emit("array",array = self.array)
      while low <= high:
        mid = (high + low)//2
        # Visualize current state
        self.emit(
                "compare",
                low=low,
                high=high,
                mid=mid
            )
        if (self.search == self.array[mid]):
          self.emit( "found",Index=mid,Ele=self.array[mid])
          return self.steps
        if (self.search < self.array[mid]):
          high = mid -1
        if (self.search > self.array[mid]):
          low = mid + 1
      
      self.emit(
                "Not found"
                
            )
        # binary search logic
      return self.steps