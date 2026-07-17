Trie = {
    "name": "Trie",
    "advantages": [
        "Very fast prefix-based lookups",
        "Efficient for autocomplete and dictionary-style searches"
    ],
    "disadvantages": [
        "Uses more memory than a simple list",
        "Can be less efficient for storing very small datasets"
    ],
    "timeComplexity": {
        "insert": "O(m)",
        "search": "O(m)",
        "prefix_search": "O(m)"
    },
    "spaceComplexity": "O(total characters)"
    ,
    "implementation": '''class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end_of_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end_of_word = True
''',
    "explanation": "A trie is a tree-like structure used to store words or sequences by breaking them into characters. Each node represents a prefix, and edges connect to the next character. This makes prefix searching, autocomplete, and dictionary lookups very efficient because the search only follows the relevant characters. The downside is that a trie can use substantial memory, especially when storing many distinct strings with shared prefixes."
}
