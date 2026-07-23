MergeSort = {
  "name": "Merge Sort",
  "category": "Sorting Algorithms",
  "type": "Divide and conquer, stable",
  "bestTime": "O(n log n)",
  "worstTime": "O(n log n)",
"bestSpaceComplexity": "O(n)",
"worstSpaceComplexity": "O(n)",
"complexityExplanation":
"Merge Sort recursively divides the array into halves until single elements remain, then merges them in sorted order. Dividing takes O(log n) levels and each level processes all n elements, resulting in O(n log n).",
  "explanation": "Merge Sort divides the array into halves, sorts them recursively, and merges the sorted halves.",
  "stepByStep": [
  "1. If the array has one item or is empty, return it.",
  "2. Split the array into two halves.",
  "3. Recursively sort the left half.",
  "4. Recursively sort the right half.",
  "5. Merge the two sorted halves by comparing the smallest remaining elements.",
  "6. Continue until all elements are merged into a sorted array."
],
}
import copy

class MergeSortAlgo:
  def __init__(self,data):
    self.array = data["array"]
    self.oriarray = data
    self.steps = []

  def emit(self, eventType, **kwargs):
    self.steps.append({"type": eventType,  **kwargs})
  def merge(self, left, mid, right):
      
      leftArr = self.array[left:mid + 1]
      rightArr = self.array[mid + 1:right + 1]

      i = j = 0
      k = left

      while i < len(leftArr) and j < len(rightArr):

          # Compare
          self.emit(
              "compare",
              indices=[left + i, mid + 1 + j]
          )

          if leftArr[i] <= rightArr[j]:

              self.array[k] = leftArr[i]

              # Visualize writing to index k
              self.emit(
                  "swap",
                  indices=[k, left + i]
              )

              i += 1

          else:

              self.array[k] = rightArr[j]

              self.emit(
                  "swap",
                  indices=[k, mid + 1 + j]
              )

              j += 1

          k += 1

      while i < len(leftArr):

          self.array[k] = leftArr[i]

          self.emit(
              "swap",
              indices=[k, left + i]
          )

          i += 1
          k += 1

      while j < len(rightArr):

          self.array[k] = rightArr[j]

          self.emit(
              "swap",
              indices=[k, mid + 1 + j]
          )

          j += 1
          k += 1
  def mergesort(self,left,right):
    print(self.array)
    if left >=right:
        return;
    mid = (left +right) //2
    self.mergesort(left,mid)
    self.mergesort(mid+1,right)
    self.merge(left,mid,right)

  def run(self):
    self.mergesort(0,len(self.array)-1)
    print("test")
    return self.steps

    
  