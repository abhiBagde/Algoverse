Heap = {
    "name": "Heap",
    "advantages": [
        "Efficient retrieval of the minimum or maximum element",
        "Useful for priority queues"
    ],
    "disadvantages": [
        "Not ideal for full ordering",
        "Finding arbitrary elements is slower than with arrays"
    ],
    "timeComplexity": {
        "insert": "O(log n)",
        "extract_root": "O(log n)",
        "peek": "O(1)"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''import heapq

class MinHeap:
    def __init__(self):
        self.data = []

    def push(self, value):
        heapq.heappush(self.data, value)

    def pop(self):
        return heapq.heappop(self.data)
''',
    "explanation": "A heap is a complete binary tree that satisfies the heap property, meaning each parent is smaller than or equal to its children in a min-heap, or larger than or equal to its children in a max-heap. It is widely used for priority queues because the smallest or largest value can be found quickly. The structure is implemented efficiently using an array and supports fast insertions and removals of the root. However, heaps do not maintain the full sorted order of the data, so they are not suitable for all search and ordering tasks."
}
