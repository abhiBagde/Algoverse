Array = {
    "name": "Array",
    "advantages": [
        "Fast random access by index",
        "Simple and cache-friendly",
        "Good for storing ordered collections"
    ],
    "disadvantages": [
        "Fixed size in many implementations",
        "Insertion and deletion in the middle are expensive"
    ],
    "timeComplexity": {
        "access": "O(1)",
        "search": "O(n)",
        "insert_at_end": "O(1) amortized",
        "insert_middle": "O(n)",
        "delete_middle": "O(n)"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''class ArrayDS:
    def __init__(self, values):
        self.values = list(values)

    def access(self, index):
        return self.values[index]

    def append(self, value):
        self.values.append(value)

    def insert(self, index, value):
        self.values.insert(index, value)
''',
    "explanation": "An array stores elements in contiguous memory locations, which makes indexing very efficient. Each element can be accessed directly using its position, so arrays are ideal when you need predictable lookup by index. However, because the data occupies a fixed block of memory, inserting or deleting items in the middle requires shifting later elements, which increases cost. Arrays are often the foundation for other data structures and are useful for representing lists, buffers, and matrices."
}
