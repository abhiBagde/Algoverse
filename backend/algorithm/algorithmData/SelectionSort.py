SelectionSort = {
  "name": "Selection Sort",
  "category": "Sorting Algorithms",
  "type": "Comparison sort, in-place",
  "bestTime": "O(n^2)",
  "worstTime": "O(n^2)","bestSpaceComplexity": "O(1)",
"worstSpaceComplexity": "O(1)",
"complexityExplanation":
"Selection Sort repeatedly selects the smallest element from the unsorted portion and places it at the beginning. It always scans the remaining array to find the minimum, so its time complexity remains O(n²) regardless of input order.",

  "explanation": "Selection Sort repeatedly finds the smallest element from the unsorted portion and swaps it with the first unsorted element.",
  "stepByStep": [
  "1. Start with the first element as the current minimum.",
  "2. Scan the remaining unsorted portion to find the true minimum.",
  "3. Swap the minimum with the first unsorted element.",
  "4. Move the sorted boundary one step to the right.",
  "5. Repeat until the entire array is sorted."
],
}

class SelectionSortAlgo:
    def __init__(self, data):
        self.array = data["array"]
        self.steps = []

    def emit(self, eventType, **kwargs):
        self.steps.append({
            "type": eventType,
            **kwargs
        })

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