BubbleSort = {
  "name": "Bubble Sort",
  "category": "Sorting Algorithms",
  "type": "Comparison sort, stable, in-place",
  "bestTime": "O(n)",
  "worstTime": "O(n^2)","bestSpaceComplexity": "O(1)",
"worstSpaceComplexity": "O(1)",

  "explanation": "Bubble Sort repeatedly passes through the list, compares adjacent items, and swaps them when they are out of order.",
  "complexityExplanation":
"Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order. In the best case (already sorted), only one pass is required. In the average and worst cases, every element may need to be compared with every other element, resulting in O(n²) time.",

  "stepByStep": [
  "1. Start at the beginning of the array.",
  "2. Compare the first two elements.",
  "3. If they are out of order, swap them.",
  "4. Move one position to the right and repeat.",
  "5. Continue until the end of the array is reached.",
  "6. After each pass, the largest unsorted element moves to the end.",
  "7. Repeat until the array is fully sorted.",
  "8. If a pass has no swaps, stop early."
],
}

class BubbleSortAlgo:
    def __init__(self, data):
        self.array = data["array"]
        self.steps = []
        # print(self.array)
    
    def emit(self, eventType, **kwargs):
        self.steps.append({"type": eventType,  **kwargs})

    def run(self):
        n = len(self.array)
        for i in range(n):

            swap = False
            for j in range(0, n - 1):
                self.emit("compare", indices=[j, j + 1])
                if self.array[j] > self.array[j + 1]:
                    self.array[j], self.array[j + 1] = self.array[j + 1], self.array[j]
                    self.emit("swap", indices=[j, j + 1])
                    swap = True
            # print("Pass", i)
            if swap == False:
                self.emit("Final Sorted")
                # for i in range(len(self.steps)):
                #     # print(self.steps[i], "\n")
                # # print(len(self.steps))

                break
        return self.steps



