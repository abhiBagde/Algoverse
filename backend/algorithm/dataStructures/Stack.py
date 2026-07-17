Stack = {
    "name": "Stack",
    "advantages": [
        "Simple to use",
        "Excellent for last-in-first-out workflows"
    ],
    "disadvantages": [
        "Only allows access to the top element",
        "May run out of space if implemented with a fixed-size array"
    ],
    "timeComplexity": {
        "push": "O(1)",
        "pop": "O(1)",
        "peek": "O(1)",
        "search": "O(n)"
    },
    "spaceComplexity": "O(n)",
    "implementation": '''class Stack:
    def __init__(self):
        self.items = []

    def push(self, value):
        self.items.append(value)

    def pop(self):
        if not self.items:
            raise IndexError("stack is empty")
        return self.items.pop()

    def peek(self):
        return self.items[-1]
''',
    "explanation": "A stack follows the last-in-first-out principle, meaning the most recently added item is removed first. It is commonly used for function call management, expression evaluation, and backtracking algorithms. Since operations happen at one end, push and pop are efficient and constant time. The main limitation is that elements deeper in the stack are not directly accessible until the ones above them are removed."
}
