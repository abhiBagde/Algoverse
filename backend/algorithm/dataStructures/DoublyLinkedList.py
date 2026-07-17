DoublyLinkedList = {
    "name": "Doubly Linked List",
    "advantages": [
        "Efficient traversal in both directions",
        "Fast insertion and deletion when a node reference is known"
    ],
    "disadvantages": [
        "More memory is required because each node stores two pointers",
        "More complex to implement correctly"
    ],
    "timeComplexity": {
        "access": "O(n)",
        "search": "O(n)",
        "insert": "O(1) if node reference is known",
        "delete": "O(1) if node reference is known"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''class Node:
    def __init__(self, value):
        self.value = value
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None

    def append(self, value):
        new_node = Node(value)
        if not self.tail:
            self.head = self.tail = new_node
            return
        new_node.prev = self.tail
        self.tail.next = new_node
        self.tail = new_node
''',
    "explanation": "A doubly linked list extends the singly linked list by storing both next and previous pointers in each node. This allows traversal forward or backward, which is useful for operations like undo/redo systems and browser history. Because each node points both ways, insertions and deletions can be done efficiently when the surrounding node is already known. The extra pointer increases memory usage and adds implementation complexity, but it offers more flexibility than a singly linked list."
}
