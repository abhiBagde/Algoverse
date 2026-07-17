from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from rest_framework import status
import os
from importlib import import_module

# Create your views here.
ds_choices = {
    "array": "Array",
    "singlylinkedlist": "SinglyLinkedList",
    "doublylinkedlist": "DoublyLinkedList",
    "stack": "Stack",
    "queue": "Queue",

    "binarysearchtree": "BinarySearchTree",
    "avltree": "AVLTree",
    "heap": "Heap",
    "trie": "Trie",

    "undirectedgraph": "UndirectedGraph",
    "weightedgraph": "WeightedGraph",
    "disjointsetunion": "DisjointSetUnion",

    "hashtable": "HashTable",
}
algorithm_choices = {
    "bubblesort": "BubbleSort",
    "selectionsort": "SelectionSort",
    "insertionsort": "InsertionSort",
    "mergesort": "MergeSort",
    "quicksort": "QuickSort",

    "linearsearch": "LinearSearch",
    "binarysearch": "BinarySearch",

    "breadthfirstsearch(bfs)": "BreadthFirstSearch",
    "depthfirstsearch(dfs)": "DepthFirstSearch",
    "dijkstra": "Dijkstra",
    "a*": "AStar",
    "topologicalsort": "TopologicalSort",

    "preordertraversal": "PreorderTraversal",
    "inordertraversal": "InorderTraversal",
    "postordertraversal": "PostorderTraversal",
    "binarysearchtree": "BinarySearchTree",
    "avltree": "AVLTree",

    "maximumsumsubarray": "MaximumSumSubarray",
    "longestsubstringwithoutrepeating": "LongestSubstringWithoutRepeating",
    "minimumwindowsubstring": "MinimumWindowSubstring",
    "slidingwindowmaximum": "SlidingWindowMaximum",
    "longestrepeatingcharacterreplacement": "LongestRepeatingCharacterReplacement",

    "pairsum": "PairSum",
    "threesum": "ThreeSum",
    "foursum": "FourSum",
    "containerwithmostwater": "ContainerWithMostWater",
    "trappingrainwater": "TrappingRainWater",
}
class AlgorithmData(APIView):
    permission_classes = [AllowAny]
    def get(self,request,algorithm):
        filename = algorithm_choices.get(algorithm)
        
        if filename is None:
            return Response({"error":"Algorithm not found"}, status=status.HTTP_404_NOT_FOUND)
        
        module = import_module(f'algorithm.algorithmData.{filename}')   
        data = getattr(module, filename )

        return Response(data,status=status.HTTP_200_OK)

    def post(self,request,algorithm):
        filename = algorithm_choices.get(algorithm)
        
        if filename is None:
            return Response({"error":"Algorithm not found"}, status=status.HTTP_404_NOT_FOUND)
        
        module = import_module(f'algorithm.algorithmData.{filename}')   
        algorithmClass = getattr(module, filename+"Algo" )
        
        data = request.data
        algorithm = algorithmClass(data)
        steps = algorithm.run()

        return Response({"steps" : steps}, status=status.HTTP_200_OK)

class DataStructure(APIView):
    permission_classes = [AllowAny]
    def get(self,request,dataStructure):
        print(dataStructure)
        filename = ds_choices.get(dataStructure)

        if filename is None:
            return Response ({"error":"Datastructure Not Found"}, status=status.HTTP_404_NOT_FOUND)

        module = import_module(f'algorithm.dataStructures.{filename}')
        data = getattr(module, filename)
        return Response(data, status=status.HTTP_200_OK)