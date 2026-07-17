SinglyLinkedList = {
    "name": "Singly Linked List",
    "advantages": [
        "Dynamic size",
        "Efficient insertion and deletion at the head"
    ],
    "disadvantages": [
        "No direct random access",
        "Traversal from the head is required for most operations"
    ],
    "timeComplexity": {
        "access": "O(n)",
        "search": "O(n)",
        "insert_at_head": "O(1)",
        "insert_at_tail": "O(n) unless tail pointer is maintained",
        "delete": "O(n)"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class SinglyLinkedList:
    def __init__(self):
        self.head = None

    def append(self, value):
        new_node = Node(value)
        if not self.head:
            self.head = new_node
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = new_node
''',
    "explanation": "A singly linked list is a chain of nodes where each node stores a value and a reference to the next node. The list starts at a head pointer and can be traversed one node at a time. This structure shines when frequent insertions and deletions happen at the front, because we can update the head in constant time. The trade-off is that there is no direct access to the $k$-th element without traversing from the head, making random access slower than an array."
}
