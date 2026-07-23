import json
class MergeSortAlgo:
    def __init__(self, data):
        self.array = data[:]
        self.steps = {}

    def emit(self, key, *values):
        if key not in self.steps:
            self.steps[key] = []

        self.steps[key].append(values)

    def merge(self, left, mid, right):
        leftArr = self.array[left:mid + 1]
        rightArr = self.array[mid + 1:right + 1]

        # Before merge
        self.emit((left, right), leftArr[:], rightArr[:])

        i = j = 0
        k = left

        while i < len(leftArr) and j < len(rightArr):
            if leftArr[i] <= rightArr[j]:
                self.array[k] = leftArr[i]
                i += 1
            else:
                self.array[k] = rightArr[j]
                j += 1
            k += 1

        while i < len(leftArr):
            self.array[k] = leftArr[i]
            i += 1
            k += 1

        while j < len(rightArr):
            self.array[k] = rightArr[j]
            j += 1
            k += 1

        # After merge
        self.emit((left, right), self.array[left:right + 1])

    def mergesort(self, left, right):

        # Current subarray
        self.emit((left, right), self.array[left:right + 1])

        if left >= right:
            return

        mid = (left + right) // 2

        # Split
        self.emit(
            (left, right),
            self.array[left:mid + 1],
            self.array[mid + 1:right + 1]
        )

        self.mergesort(left, mid)
        self.mergesort(mid + 1, right)

        self.merge(left, mid, right)

    def run(self):
        self.mergesort(0, len(self.array) - 1)
        return self.steps


array = [35, 36, 47, 40, 44, 19, 8, 33, 38, 20, 2, 7]

algo = MergeSortAlgo(array)

steps = algo.run()
new_steps = {}

for _, children in steps.items():

    if not children:
        continue

    # Parent node
    parent = json.dumps(children[0][0])

    if parent not in new_steps:
        new_steps[parent] = []

    # Second emit() is always the split
    if len(children) > 1 and len(children[1]) == 2:

        left, right = children[1]

        new_steps[parent].append({
            "node": json.dumps(left),
            "weight": ""
        })

        new_steps[parent].append({
            "node": json.dumps(right),
            "weight": ""
        })

    # Ensure children also exist as graph nodes
    if len(children) > 1 and len(children[1]) == 2:

        left, right = children[1]

        new_steps.setdefault(json.dumps(left), [])
        new_steps.setdefault(json.dumps(right), [])

steps = new_steps

import json
import pyperclip

json_text = json.dumps(steps, indent=4)

pyperclip.copy(json_text)

print("Copied to clipboard!")