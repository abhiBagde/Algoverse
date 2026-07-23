InsertionSort = {
  "name": "Insertion Sort",
  "category": "Sorting Algorithms",
  "type": "Comparison sort, stable, in-place",
  "bestTime": "O(n)",
  "worstTime": "O(n^2)","bestSpaceComplexity": "O(1)",
"worstSpaceComplexity": "O(1)",
  "explanation": "Insertion Sort builds a sorted list one element at a time by inserting each new element into its correct position.",
  "complexityExplanation":
"Insertion Sort builds a sorted portion one element at a time. If the array is already sorted, each element requires only one comparison, giving O(n). In the worst case, each element is shifted across the sorted portion, resulting in O(n²).",

  "stepByStep": [
  "1. Assume the first element is in the sorted portion.",
  "2. Take the next element from the unsorted portion.",
  "3. Compare it with elements in the sorted portion from right to left.",
  "4. Shift larger sorted elements to the right.",
  "5. Insert the current element at the correct position.",
  "6. Repeat until all elements are sorted."
],
}

class InsertionSortAlgo:
  def __init__(self,data):
    self.array = data["array"]
    self.steps = []

  def emit(self, eventType, **kwargs):
        self.steps.append({"type": eventType,  **kwargs})
  def run(self):
      length = len(self.array)

      for i in range(length - 1):

          minIndex = i

          for j in range(i + 1, length):

              self.emit("compare", indices=[minIndex, j])

              if self.array[j] < self.array[minIndex]:
                  minIndex = j

          if minIndex != i:

              self.emit("swap", indices=[i, minIndex])

              self.array[i], self.array[minIndex] = (
                  self.array[minIndex],
                  self.array[i],
              )

      self.emit("Final Sorted")

      return self.steps

      