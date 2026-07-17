Queue = {
    "name": "Queue",
    "advantages": [
        "Perfect for first-in-first-out processing",
        "Useful in scheduling and buffering"
    ],
    "disadvantages": [
        "Access to the middle element is not efficient",
        "Can be limited by capacity in fixed-size implementations"
    ],
    "timeComplexity": {
        "enqueue": "O(1)",
        "dequeue": "O(1)",
        "peek": "O(1)",
        "search": "O(n)"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()

    def enqueue(self, value):
        self.items.append(value)

    def dequeue(self):
        if not self.items:
            raise IndexError("queue is empty")
        return self.items.popleft()

    def peek(self):
        return self.items[0]
''',
    "explanation": "A queue follows the first-in-first-out principle, where the oldest item is processed first. This makes it suitable for scenarios like task scheduling, print job management, and breadth-first traversal. In Python, the standard deque class provides an efficient queue implementation with constant-time enqueue and dequeue operations. A queue is the opposite of a stack in terms of ordering, but both are simple and powerful linear data structures."
}
