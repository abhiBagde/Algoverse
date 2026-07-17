HashTable = {
    "name": "Hash Table",
    "advantages": [
        "Very fast average lookup, insertion, and deletion",
        "Flexible and widely used"
    ],
    "disadvantages": [
        "Worst-case performance can degrade",
        "Requires a good hash function to avoid collisions"
    ],
    "timeComplexity": {
        "insert": "O(1) average",
        "search": "O(1) average",
        "delete": "O(1) average"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''class HashTable:
    def __init__(self, size=10):
        self.size = size
        self.table = [[] for _ in range(size)]

    def _hash(self, key):
        return hash(key) % self.size

    def set(self, key, value):
        index = self._hash(key)
        for item in self.table[index]:
            if item[0] == key:
                item[1] = value
                return
        self.table[index].append([key, value])

    def get(self, key):
        index = self._hash(key)
        for item in self.table[index]:
            if item[0] == key:
                return item[1]
        raise KeyError(key)
''',
    "explanation": "A hash table stores data as key-value pairs and uses a hash function to map each key to an index in an array. This allows near-constant-time access, which makes hash tables extremely useful for dictionaries, caches, and symbol tables. In practice, collisions happen when two keys map to the same index, and they are usually resolved using chaining or open addressing. A good hash function and collision strategy are essential for keeping average performance high."
}
