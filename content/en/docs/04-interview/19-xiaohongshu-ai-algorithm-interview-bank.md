---
type: Question Bank
status: Published
level: Intermediate
topic:
  - Interview & Job Search
  - Model Training
---
# 1000 AI Algorithm Interview Questions for Xiaohongshu: Difficulty-Increasing Consolidated Edition

> Similar questions are conservatively consolidated based on their intent; different constraints, sub-questions, scenarios, and implementation requirements are retained. Questions within each secondary category are arranged in increasing order of difficulty.

# Programming and Data Structure Algorithms

## Arrays and Strings

**L0 Insufficient Context (Difficulty Undetermined)**

**Insufficient Context**

1. Should the last group be reversed or not? 「ByteDance」
2. Algorithm question: find a good subarray, similar to LeetCode Hot100. 「ByteDance」
3. Besides splitting, what other checks are there? 「Tencent」

**L1 Basic Understanding**


1. 【Python mutable and immutable】Are lists and tuples mutable? 「Alibaba」
2. 【Vector access】How do you find the second-to-last element of a vector? 「Baidu」
3. 【Two Sum】Implement a very simple two sum algorithm, similar to LeetCode 001 Two Sum. 「Tencent Hengyuan」
4. 【Array vs Linked List】Explain the main differences between arrays and linked lists, and their respective suitable application scenarios. 「Meituan」
5. 【Longest Common Prefix】Implement the longest common prefix. 「JD.com」

**L2 Principle Understanding**


1. 【NumPy advantages】What are the differences between NumPy and arrays, the benefits and reasons for using NumPy, and the advantages of NumPy over Python's native lists or interfaces? 「Meituan」
2. 【Pandas filtering】A question on filtering data using pandas. 「Baidu」
3. 【Vector vs List】What are the differences and applications of vectors and lists? 「Baidu」
4. 【Triangular matrices】Upper triangular matrix, lower triangular matrix. 「Baidu」
5. 【Two Sum】Given an integer array `nums` and an integer target value `target`, find the two integers in the array whose sum is equal to the target value and return their array indices. 「JD.com, Meituan, Tencent, Alibaba」
6. 【Two Sum II】Implement Two Sum II (LeetCode 167). 「Baidu」
7. 【Number of pairs with sum K】Code question: how many pairs of positive integers in an array sum up to K? 「ByteDance」
8. 【Best Time to Buy and Sell Stock】Best time to buy and sell stock: LeetCode 121 (one transaction) and 122 (multiple transactions). 「ByteDance」
9. 【Remove duplicates from sorted array】Implement code for LeetCode 26 (remove duplicates from sorted array) and CUDA matrix multiplication. 「Baidu」
10. 【Remove duplicate characters】Algorithm question: remove duplicate characters from a string. 「JD.com」
11. 【Prefix product】Prefix product. 「Baidu Wenxin」
12. 【Avoid duplicate solutions】If the input list may contain duplicate elements, how can you avoid duplicate solutions? 「Meituan」
13. 【Reverse words in a string】Reverse each word in a string (output the last word first). 「Meituan」
14. 【Merge two sorted arrays】Implement code to merge two ascending sequences, explain the approach and complexity. 「ByteDance」
15. 【Merge sorted arrays】Merge two sorted arrays (core code pattern). Variant: merge and remove duplicates, how to ensure time complexity? 「ByteDance, Meituan」
16. 【Majority element】Implement code to find the majority element in an array (LeetCode 169). 「ByteDance, Baidu, Meituan」
17. 【String concatenation performance】For concatenating a large number of strings (e.g., tens of thousands), what method should be used? Can you use `+` directly? What are the time complexities for using `string` and concurrency? 「Baidu, Meituan」
18. 【String addition】String version of adding two numbers (LeetCode style). 「Tencent」
19. 【String rotation】Given a string like 'abcde', sequentially move the i-th character to the end, resulting in 'abcde'->'bcdea'->'bdeac'->'bdace'->'bdaec'->'bdaec'. 「Baidu」
20. 【Remove extra spaces in a string】Code: remove extra spaces in a string, keeping only one. 「JD.com」
21. 【Peak index in a mountain array】Index of the peak in a mountain array (peak index in a mountain array). 「Meituan」
22. 【Intersection of two arrays】Common elements in two arrays (intersection of two arrays). 「Tencent」
23. 【Rotate array】Implement code to rotate a character array right by K positions (array rotation). 「Pinduoduo」
24. 【Longest substring without repeating characters】Implement code to find the longest substring without repeating characters (LeetCode 3, Hot100). Given a string `s`, find the length of the longest substring without repeating characters. Variant: length of the longest distinct subarray. 「JD.com, ByteDance Seed, ByteDance, Meituan, Tencent, Tencent Hengyuan, Alibaba」
25. 【Maximum and second maximum】Given an array, find the maximum and second maximum values in the array, aiming for the lowest possible time complexity. 「Baidu」
26. 【Maximum subarray sum】Maximum contiguous subarray sum (maximum contiguous sequence). 「Baidu, Meituan, Ant Group」
27. 【Squares of a sorted array】Algorithm question: squares of a sorted array (LeetCode 977). 「Tencent」
28. 【Summary ranges】Implement summary ranges. 「ByteDance」
29. 【Shuffle algorithm】Implement a shuffle algorithm (card shuffling). 「ByteDance」
30. 【Matrix transpose】Matrix transpose. 「ByteDance」
31. 【Maximum consecutive occurrences of the same number】Code question: find the maximum consecutive occurrences of the same number in an array (an easy question that can be solved in one pass). 「ByteDance」

**L3 Implementation and Application**


1. 【KMP algorithm】What is the KMP algorithm? Explain its core idea, including the construction of the next array and the matching process. 「Baidu」
2. 【Vector expansion and emplace_back】C++ vector-related questions: 1. Usage and expansion mechanism of vector containers; 2. Why does the vector expand by a factor of two each time, rather than three or another value? 3. Differences between `emplace_back` and `push_back`. 「ByteDance, Baidu」
3. 【Three Sum】Implement the Three Sum algorithm (LeetCode 15) and its variant: LeetCode 15 modified to 3 (specific variant not specified, retain original description). Find all unique triplets in the array which gives the sum of zero. 「JD.com, Baidu, Meituan, Tencent, Ant Group, Alibaba」
4. 【Next permutation】Implement LeetCode 31: Next Permutation. Given an integer array (representing a number), find the next lexicographically greater permutation of the number. If no such permutation exists, rearrange the array to the smallest possible ascending order. The array should be modified in place using only constant extra space. 「ByteDance Seed, Baidu」
5. 【Two Sum II - Input array is sorted】Implement finding pairs in a sorted array that sum to a given value, with time complexity O(n) and space complexity O(1). 「Alibaba Tongyi」
6. 【Maximum length of subarray with positive product】LeetCode medium 1567. Maximum length of subarray with positive product. Given an integer array, find the length of the longest contiguous subarray with a positive product. 「ByteDance」
7. 【Maximum product subarray】Implement: Maximum product subarray (LeetCode 152). Given an integer array, find the contiguous subarray (containing at least one number) which has the largest product, and return the product. 「ByteDance, Tencent」
8. 【Alternating sum】Given a list of integers like [1,2,3,4], alternately add and subtract the elements to form 1+2-3+4, then place the results in a list: [1+2, 2-3, 3+4] i.e., [3, -1, 7], and continue until only one number remains in the list. Output this number. 「Baidu」
9. 【Permutations】Implement unique permutations (LeetCode 46). Given an array of distinct integers, return all possible permutations. 「MiniMax, ByteDance, Baidu, Alibaba」
10. 【Permutations II】Implement Permutations II (LeetCode 47). 「Baidu」
11. 【Remove consecutive spaces in a string】Implement removing consecutive spaces in a string, with time complexity O(n) and space complexity O(1). 「Alibaba Tongyi」
12. 【Remove duplicate elements】Implement: Remove duplicate elements from a string II (aicoding, build a recommendation page). 「Meituan」
13. 【Prefix and suffix decomposition】A problem solved using prefix and suffix decomposition. 「ByteDance」
14. 【Merge intervals】Implement the merge intervals algorithm (LeetCode 56). Explain the approach, write the code, provide input and output, and analyze the time complexity. 「ByteDance, Baidu, Tencent, Tencent Hengyuan, Alibaba」
15. 【Subarray sum equals K】Given an integer array and a target value K, find the contiguous subarray whose sum equals K (LeetCode 560): consider both counting the number of such subarrays and finding all such subarrays, as well as returning the start and end indices of the subarrays; K can be 0. Example array for the variant: [2,1,4,-1,5,0], the specific value of K is not noted in the original record. 「ByteDance, Baidu, Ant Group, Alibaba」
16. 【Subarray sum divisible by K】LeetCode 974. Subarray sum divisible by K. Given an integer array and an integer K, return the number of contiguous subarrays whose sum is divisible by K. 「Tencent」
17. 【Find first and last position of element in sorted array】Implement LC34: Find first and last position of element in sorted array (LeetCode 34). Given a non-decreasing integer array and a target value, find the starting and ending positions of the target value in the array. If the target value does not exist, return [-1, -1]. Time complexity should be O(log n). 「ByteDance, Baidu, Alibaba」
18. 【Restore IP addresses】Implement: Given a string containing only digits, find the number of ways to correctly split it into a valid IP address. Variant: Given a string like "2552325523", perform a correct IP split and return ["255.232.55.23", "255.23.255.23"]. 「Meituan, Tencent, Alibaba」
19. 【Big integer addition】Algorithm question: LeetCode big integer addition. 「Meituan」
20. 【Subsequence sum】Implement: Given an array and a target value, return all subsequences whose sum equals the target value. 「JD.com」
21. 【String arithmetic】Code: String arithmetic (LeetCode 227). Implement a basic calculator to evaluate a simple string expression containing non-negative integers and the operators +, -, *, and /, without parentheses. 「Alibaba」
22. 【String addition】Implement string addition. 「ByteDance」
23. 【String reordering】Implement string reordering followed by overlap. 「Tencent」
24. 【Diagonal traversal of matrix】Implement diagonal traversal of a matrix. 「Meituan」
25. 【Find a peak】How to quickly find a peak in an array (a peak is an element that is greater than its left and right neighbors)? 「JD.com, ByteDance」
26. 【Find the duplicate number】Given an array `nums` of length n+1 with elements in the range [1, n], find the unique duplicate number. 「ByteDance Seed」
27. 【Island count and longest substring without repeating characters】Implement: 1. Island count (LeetCode 200): Given a 2D grid consisting of '1's (land) and '0's (water), count the number of islands. 2. Longest substring without repeating characters (LeetCode 3): Given a string, find the length of the longest substring without repeating characters. Efficient solutions using sliding window or hash table are required. 「Meituan, Tencent, Tencent Hengyuan, Alibaba」
28. 【Generate parentheses】Implement: Generate parentheses. 「ByteDance」
29. 【Search a 2D matrix】Write a solution: Search a 2D matrix, where each row is sorted in increasing order and the last element of each row is less than the first element of the next row (similar to LeetCode 240), check if the target exists. 「Baidu, Meituan」
30. 【Search in rotated sorted array】Implement search in rotated sorted array (LeetCode 33): Given an array that was sorted in ascending order and then rotated at an unknown pivot, and a target value, use binary search to find the target value in the array and return its index. If the target value does not exist, return -1. 「ByteDance, Baidu, Alibaba, Alibaba Tongyi」
31. 【Search in rotated sorted array II】Implement: LeetCode 81 Search in Rotated Sorted Array II. Assume the array was originally sorted in ascending order but rotated at an unknown pivot. Given a target value, return true if the target value exists in the array, otherwise return false. The array may contain duplicate elements. 「Pinduoduo」
32. 【Array condition marking】Special number marking: Given an array, for each number in the array, mark the position as 1 if it is greater than all numbers to its left and less than all numbers to its right, otherwise mark it as 0. 「Baidu」
33. 【Minimum value in rotated array and island count】Implement: Minimum value in rotated array (LeetCode easy), island count (LeetCode medium). 「Tencent」
34. 【Maximum product subarray】Implement the maximum product of a contiguous subarray and explain how the approach changes if the task is to find the maximum product of a contiguous subarray. 「JD.com, Baidu」
35. 【Maximum contiguous subarray (elements less than T)】Given an array, find the maximum contiguous subarray where each element is less than T. 「Baidu」
36. 【Minimum inversion pairs】Minimum inversion pairs. Given an array, find the number of inversion pairs (i.e., pairs (i, j) such that i < j and a[i] > a[j]). 「JD.com」
37. 【Longest common subarray】Implement: Longest common subarray. 「Meituan」
38. 【Longest palindromic substring】Implement the longest palindromic substring (LeetCode 5), output the substring, follow ACM format, and ensure correct input format. 「JD.com, ByteDance, Pinduoduo, Baidu, Meituan, Alibaba」
39. 【Longest distinct subsequence】Implement code for the longest distinct subsequence. 「ByteDance」
40. 【Longest consecutive sequence】Implement the longest consecutive number sequence (LeetCode 128 Longest Consecutive Sequence). 「Baidu, Tencent」
41. 【Number of valid triangles】Number of valid triangles (LeetCode 611). 「Alibaba」
42. 【Compare version numbers】Implement comparing version numbers. 「ByteDance」
43. 【Sliding window maximum and minimum】A judge's scoring, using a sliding window to record the maximum and minimum values. Given an array and a window size k, compute the maximum and minimum values for each sliding window. 「JD.com」
44. 【Combinations】Combinations (LeetCode 77). 「Alibaba」
45. 【Spiral matrix】Implement spiral matrix (clockwise traversal of a 2D matrix), i.e., LeetCode 54. 「ByteDance, Meituan, Ant Group, Alibaba Tongyi」
46. 【Scenic score】Highest scenic score. 「Baidu」
47. 【Path conversion】A path conversion question. Specific description missing, retain the original question. 「Baidu」
48. 【Jump game】Implement algorithm: Jump game. 「ByteDance」
49. 【Increasing sequence variant】Algorithm question: Increasing sequence variant. 「Meituan」
50. 【Recursive character splitting】Recursive character splitting logic. 「Meituan」
51. 【Minimum size subarray sum】Implement: Minimum size subarray sum problem (LeetCode 209/Hot100), return the minimum length. 「Pinduoduo, Baidu」
52. 【Product of array except self】Code: Product of array except self (LeetCode 238/Hot100). 「Tencent」
**L4 Optimization and Diagnosis**


1. **Median of Two Sorted Arrays** Find the median of two sorted arrays. **ByteDance**
2. **Shortest Subarray with Sum at Least K** Find the length of the shortest subarray with a sum of at least K. **ByteDance**
3. **Cylinders Through a Tunnel** Given two arrays M and N, where N represents a series of tunnels with diameters M[i], and M represents a series of cylinders with diameters N[i], push the cylinders through the tunnels in order. If a cylinder's diameter is greater than a tunnel's diameter, it will get stuck, and subsequent cylinders will not pass. Find the smallest position where the cylinders get stuck, or return -1 if all cylinders pass through. **ByteDance**
4. **Multi-dimensional Array Shape and Summation** Given a list of lists of lists, determine the shape of this array. Write the results of summing along each axis and explain the mathematical basis for summing along an axis. Why are these elements summed, and how can this be explained mathematically? **Alibaba Tongyi**
5. **Maximum Value Less Than n** Find the maximum value less than n (no original problem on LeetCode). **ByteDance**
6. **Number of Unique Elements in a Mountain Array** Given an array that first increases and then decreases, find the number of unique elements with constant space complexity and linear time complexity. **Baidu**
7. **Disperse Consecutive Identical Elements** Given a sequence, output the adjusted sequence where the goal is to disperse consecutive identical elements while trying to keep the original sequence as unchanged as possible. Example: 1322254 -> 1325242, 132225 -> 132522. **Alibaba**
8. **Trapping Rain Water** Implement the Trapping Rain Water algorithm (LeetCode 42). **Baidu, Meituan, Alibaba**
9. **Search in Rotated Array Variant** Search in a rotated array with unconventional variations. **Baidu**
10. **Sum Along Axis** Code: Write a function to sum along a given axis (sum the dimensions before and after the given axis, flatten the array, and then sum with each stride). **Alibaba Tongyi**
11. **Minimum Window Substring** Implement the minimum window substring: Given two strings s and t, find the shortest substring in s that contains all characters of t (including the required frequency). Variant 1: Find the shortest substring in a code string that contains all characters of a query string. Variant 2: Given an array of length L with m possible colors, find the smallest n such that n consecutive elements contain all m colors. **JD, Meituan, Ant Group, Alibaba Tongyi**
12. **Longest Common Subarray** LeetCode 718 Longest Common Subarray (require less than O(n)). **ByteDance Seed**
13. **Kth Smallest Element in a Sorted Matrix** Find the kth smallest element in a 2D sorted array. **Baidu**
14. **Sliding Window Longest Unique Substring** Given a stream of characters, implement a sliding window to return the length of the longest unique substring in the current window. **ByteDance**
15. **Minimum Operations to Move Balls Variant** Implement a variant of LeetCode 1769, where each move to a station requires one energy. **Xiaohongshu**
16. **Edit Distance** Implement the edit distance algorithm. **Ant Group**
17. **First Missing Positive** Given an array, find the smallest missing positive integer (LeetCode 41). The time complexity should be O(N) and the space complexity should be O(1). Explain your two-pointer (slow/fast) approach and analyze the time complexity. **ByteDance Seed, ByteDance, Baidu**
18. **Longest Substring with At Most K Distinct Characters** LeetCode 340 Longest Substring with At Most K Distinct Characters. **Baidu**
19. **Preprocessing for Query Optimization** Users will frequently adjust K; to avoid long wait times, optimize latency. During preprocessing, store the position of each punctuation mark and the length of the intervening text; later, directly query the length without re-traversing. **Alibaba**

**L5 Comprehensive and Advanced**


1. **Fleet II** LeetCode Hard 1776. Fleet II. **ByteDance**

## Linked List

**L2 Principle Understanding**


1. **Reverse Linked List in Groups of K** How should you handle reversing a linked list in groups of K when k=1 or k is greater than the length of the linked list? **ByteDance**
2. **Merge Two Sorted Linked Lists** Coding: Merge two sorted linked lists (LeetCode 21). **ByteDance, Meituan, Tencent Hunyuan**
3. **Detect Cycle in Linked List** Code: Implement cycle detection in a linked list (LeetCode 141), to determine if a linked list has a cycle. **Pinduoduo, Baidu, Meituan**

**L3 Implementation and Application**


1. **Reverse Linked List in Groups of K** Reverse a linked list in groups of K (LeetCode 25): Explain the approach and then write the code. Variant: Reverse pairs of nodes (i.e., K=2). Variant: Write the code to sort k groups of nodes (i.e., sort each group internally and then reverse? Clarification needed). **Pinduoduo, Meituan, Tencent**
2. **Remove Nth Node From End of List** Remove the nth node from the end of a linked list (LeetCode 19): Explain the approach (e.g., two-pointer or brute force). Variant: Return the kth node from the end, explain the approach. **Baidu, Tencent, Tencent Hunyuan**
3. **Delete a Node in a Linked List** How to delete a node in a singly linked list (given only a pointer to the node, not the head)? CUDA? **ByteDance**
4. **Remove Duplicates from Sorted List II** Remove duplicates from a sorted linked list II (LeetCode 82): Write the code. **JD, ByteDance**
5. **Reverse Linked List** Reverse a linked list (LeetCode 206): Implement both recursive and iterative methods; including Reverse Linked List II (partial reversal, LeetCode 92). **ByteDance, Baidu, Alibaba, Alibaba Tongyi**
6. **Merge k Sorted Linked Lists** Merge k sorted linked lists (LeetCode 23): Merge multiple linked lists. **Tencent**
7. **Detect Cycle in Linked List** Given a linked list of length n, determine if it has a cycle and return the node where the cycle begins (LeetCode 142 Linked List Cycle II), or return None if there is no cycle. **Baidu**
8. **Intersection of Two Linked Lists** Determine if two singly linked lists intersect (LeetCode 160 Intersection of Two Linked Lists)? **Tencent**
9. **Reorder List** Reorder a linked list (LeetCode 143): Write the code. **Baidu, Meituan, Alibaba Tongyi**
10. **Add Two Numbers in Linked Lists** Add two numbers represented by linked lists (LeetCode 2): Define the linked list data structure, use the two-pointer method, and analyze the time and space complexity. **ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan**
11. **Linked List Optimization** Write code for a linked list problem and discuss the time complexity. How can it be optimized? What optimizations can be made if the linked list is too long? **Meituan, Tencent**
12. **Sort Linked List by Absolute Value** Sort a linked list based on the absolute value of `node->val`. **ByteDance**

**L4 Optimization and Diagnosis**


1. **Reverse Linked List in Groups of K** Implement reversing a linked list in groups of K (LeetCode 25), including the last group if it has fewer than K nodes. Write the code. **ByteDance, Baidu, Meituan, Alibaba**
2. **LRU Cache** Implement LRUCache. **Tencent**
3. **Merge k Sorted Linked Lists** Write the code to merge k sorted linked lists (LeetCode 23. Merge k Sorted Lists), using the heap (heapq) method, and provide a complete implementation. **ByteDance, Baidu, Alibaba**
4. **Copy List with Random Pointer** Copy a linked list with random pointers. **Ant Group**
5. **Sort Linked List** Implement sorting a linked list. **ByteDance**
6. **Linked List Performance Overhead** In actual development, although the insertion and deletion operations in a linked list have lower complexity, are there other potential performance overheads? For example, in memory management or other aspects, what is your opinion? **Meituan**
7. **Determine Intersection of Two Linked Lists** Determine if two singly linked lists intersect (they may have cycles); how to determine if two linked lists intersect? **ByteDance, Baidu**

## Tree and Binary Tree

**L1 Basic Knowledge**


1. **Time Complexity of BST Search** What is the time complexity of searching in a binary search tree? **Baidu**
2. **Preorder Traversal of Binary Tree** Preorder traversal of a binary tree. **Baidu**
3. **Maximum Depth of Binary Tree** Maximum depth of a binary tree. **ByteDance**
4. **Binary Tree Traversal** What are the traversal methods for a binary tree? Explain what preorder, inorder, and postorder traversals are. What are the characteristics of the inorder traversal result? **Baidu**
5. **Number of Nodes in a Search Tree** How many nodes does a search tree typically have? **Meituan**
**L2 Principle Understanding**


1. **Degradation and Balancing of Binary Search Trees** Why does a binary search tree degrade? What happens in the worst case? How can binary tree degradation be avoided? [Baidu]
2. **Level Order Traversal of Binary Trees** Implement level order traversal of a binary tree (LeetCode 102. Binary Tree Level Order Traversal), write the code, and analyze the time and space complexity. [ByteSeed, ByteDance, Meituan, Alibaba]
3. **Searching in Multiway Trees** Search for a value in a multiway tree, with the requirement for optimal time complexity, using BFS/DFS. [Tencent]

**L3 Implementation and Application**


1. **Range Queries in B+ Trees** How are range queries (such as between) executed in B+ trees? [Baidu]
2. **Extending to N-ary Trees** How would you extend the implementation to N-ary trees? [Pinduoduo]
3. **Finding the k-th Smallest Element in a Binary Search Tree** Search for the k-th smallest element in a binary search tree. [Tencent]
4. **Range Queries in Binary Search Trees** How would you perform range queries using a regular binary search tree? [Baidu]
5. **Next Node in a Binary Tree** Find the next node in a binary tree (nodes have prev and next pointers). [Baidu]
6. **Non-recursive In-order Traversal of Binary Trees** Implement non-recursive in-order traversal of a binary tree. [ByteDance, Baidu, Alibaba]
7. **Converting a Binary Tree to a Linked List** Manually implement: Flattening a binary tree to a linked list (converting a binary tree to a singly linked list). Variant: Converting a binary search tree to a linked list. [Baidu, Tencent]
8. **Ensuring Tree Balance** (Follow-up) How can you ensure that the generated tree is balanced? [Kuaishou]
9. **Building a Binary Search Tree from Pre-order Traversal** Manually implement: Building a binary search tree from pre-order traversal (with complexity requirements). [Meituan]
10. **Inverting a Binary Tree** Invert a binary tree (non-recursive inversion of a binary tree). [Tencent, Alibaba Tongyi]
11. **Serializing Subtrees of Fixed Height** Traverse a binary tree (not necessarily a full binary tree) using your preferred language (prefer C++), and output the subtrees of fixed height K rooted at each node. Requirement: Each subtree should be serialized in depth-first order. [Tencent]
12. **Subtree Check** Code: Determine if one tree is a subtree of another tree. [Alibaba Tongyi]
13. **Symmetric Binary Tree** Algorithm question: Symmetric binary tree. [Baidu]
14. **Lowest Common Ancestor in a Binary Search Tree** Find the lowest common ancestor in a binary search tree (LeetCode 236) and the node closest to the given two nodes. [JD, ByteDance, Baidu]
15. **Converting a Sorted Array to a Binary Search Tree** Manually implement: Converting a sorted array to a binary search tree. [Kuaishou]
16. **Building a Tree** Create a tree based on input data (id, name, parentid) as quickly as possible, with an error reporting mechanism for invalid input. [ByteSeed]
17. **Level Order Traversal of a Tree** Algorithm question: Level order traversal of a tree. [Meituan]
18. **Sum of Root to Leaf Numbers** LeetCode 129. Sum Root to Leaf Numbers. [ByteDance, Ant Group]
19. **Maximum Value at Each Level** Find the maximum value at each level of a binary tree. [Baidu]
20. **Red-Black Trees and AVL Trees** Explain red-black trees and state the time complexity of red-black trees and AVL trees. [Baidu, Tencent Hunyuan]
21. **Path Sum** Given a binary tree and a target value, determine if there exists a path from the root to a leaf node such that the sum of all node values along the path equals the target value. [ByteDance, Pinduoduo, Baidu]
22. **Degradation Threshold** What is the threshold for degradation to a linked list? [ByteDance]
23. **Reconstructing a Binary Tree** Reconstruct a binary tree from pre-order and in-order traversals, and state the post-order traversal. [Baidu, Tencent Hunyuan, Alibaba Tongyi]
24. **Zigzag Level Order Traversal** LeetCode medium 103. Binary Tree Zigzag Level Order Traversal. [ByteDance]

**L4 Optimization and Diagnosis**


1. **Left and Right Views of a Binary Tree** Implement the left and right views of a binary tree, requiring the conversion of a list to a binary tree (building the tree) and outputting the left and right views, using the ACM mode (handling input and output yourself). [ByteSeed, ByteDance]
2. **House Robber III** LeetCode medium 337. House Robber III. [ByteDance]
3. **Watering Binary Tree Algorithm** Implement the watering binary tree algorithm. [MiniMax]
4. **Maximum Path Sum in a Binary Tree** Code: Maximum path sum in a binary tree (LeetCode 124, Hard). Manually implement the code to find the maximum path sum between any two nodes in a binary tree. [ByteDance, Pinduoduo, Baidu, Meituan, Alibaba, Alibaba Tongyi]
5. **Dynamic Programming for Binary Search** Scenario question: Dynamic programming for binary search. [Meituan]
6. **Path Sum III** Manually implement: Path Sum III. [ByteDance]
7. **Validating Pre-order Serialization** Manually implement: lc331 Validate Binary Tree Nodes Pre-order Serialization. Ask about complexity and optimization methods. [ByteSeed]

## Graphs and Search

**L1 Basic Understanding**


1. **BFS and DFS Basics** Coding basics: What are DFS and BFS? [Baidu]

**L3 Implementation and Application**


1. **A* Algorithm** A* algorithm related: 1. What do close and open refer to in A*? 2. What is the principle of A* algorithm? 3. The relationship between BFS, A*, and Dijkstra. 4. Introduce the differences between A* and hyper A*. 5. How can A* be optimized in autonomous driving? 6. What are the differences between A* and Dijkstra? 7. How do you find the shortest path on a routing graph? [Baidu, Tencent]
2. **Word Search** Given a 2D character matrix and a string, determine if the string exists in the matrix, where the continuous path must be formed by adjacent cells (up, down, left, right) and each cell can only be used once. Implement the word search function. [ByteDance, Baidu]
3. **Graph Search for Contagion** Manually implement the graph search for contagion problem. [Ant Group]
4. **Graph Traversal** LeetCode 841. Keys and Rooms. [ByteDance, Alibaba]
5. **Number of Islands** Island problem: 1. Implement the number of islands (LeetCode 200), requiring both DFS and BFS implementations, and explain the union-find approach (code not required). 2. Manually implement the maximum area of an island (the area of the largest connected region), requiring traversal of the grid using DFS or BFS to find the area of each island. 3. Find the size of the largest connected subgraph. 4. Manually implement the algorithm: Subset backtracking problem. [JD, ByteSeed, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Alibaba, Alibaba Tongyi]
6. **Topological Sorting** LeetCode 207. Course Schedule (Medium): Given a list of courses and a list of prerequisites (a list of course pairs where the second course depends on the first), determine if it is possible to complete all courses (i.e., if a topological sort exists). [ByteDance, Meituan]
7. **Minimum Spanning Tree** Coding: Minimum spanning tree algorithm. [Ant Group]
8. **Tabu Search** Introduce tabu search. [JD]
9. **Particle Swarm Optimization** Introduce particle swarm optimization. [JD]
10. **Shortest Path in a Maze** Algorithm question: Maze problem (DFS/BFS). Given a 2D grid where 0 represents a passable cell and 1 represents an obstacle, find the shortest path from the start to the end. [ByteDance]
11. **Knight's Shortest Path** Manually implement: Minimum steps for a knight to move from (x0, y0) to (x1, y1) on an m*n chessboard. [JD]

**L4 Optimization and Diagnosis**


1. **8-Puzzle Problem** Write the solution: Given a 3*3 array with numbers 1-8 (in any position) and one empty slot, assume you can only swap the empty slot with its adjacent elements (up, down, left, right). Determine if a given array can be transformed to the form shown in the code. [Alibaba Tongyi]
2. **Convex Hull Algorithm** Calculation of the convex hull for 3D points and the convex hull algorithm (Graham scan). [Tencent]
3. **Graph Scanning and Independence Checking** How do you scan a graph, check for independence, and decide whether to proceed? [Alibaba]
4. **Number of Different Shaped Islands** Number of different shaped islands. [MiniMax]
5. **Cycle Detection in an Undirected Grid** Cycle detection in an undirected grid with four-way connectivity. [MiniMax]
6. **Path Smoothing** How do you perform path smoothing, including setting the objective function, calculating smoothness, and defining constraints? [Baidu]

**L5 Comprehensive and Advanced**


1. **Topological Sorting for Task Scheduling** Implement topological sorting for a task scheduler and use pseudocode to implement a work-stealing optimized version. [Alibaba]
## Dynamic Programming

**L1 Basic Understanding**


1. **Climbing Stairs** Implement the climbing stairs problem (LeetCode 70), providing two solutions (such as dynamic programming and recursion/iteration), and write the code. 「JD, Baidu, Meituan」

**L2 Principle Understanding**


1. **Principle of Dynamic Programming** Explain the principle and understanding of dynamic programming from the perspective of optimal control, including core concepts such as optimal substructure, overlapping subproblems, and state transition equations. 「Baidu」
2. **State Transition Equation in Dynamic Programming** Why is `dp[i-1][j-1]` not added when finding the max in the state transition equation? Explain why, in dynamic programming problems such as finding the longest common subsequence or edit distance, the state transition equation sometimes does not include the `dp[i-1][j-1]` term but only considers the max of `dp[i-1][j]` and `dp[i][j-1]`. 「Tencent」
3. **Maximum Subarray Sum** Implement the maximum subarray sum problem (LeetCode 53), which is to find the maximum sum of a contiguous subarray. Given an integer array `nums`, find a contiguous subarray (with at least one element) that has the largest sum and return its maximum sum. 「JD, ByteDance, Meituan」
4. **Minimum Path Sum** 2D DP: Shortest path. Given a grid of non-negative integers, find a path from the top-left corner to the bottom-right corner such that the sum of the numbers on the path is minimized. You can only move down or right at any point in time. 「Tencent」
5. **Counting Grid Paths** Write code to count the number of ways to traverse a matrix: M rows and N columns 2D matrix, starting from the top-left corner and ending at the bottom-right corner, moving only right or down. How many different ways are there to reach the destination? 「Meituan」

**L3 Implementation and Application**


1. **0-1 Knapsack** Write code for a problem similar to subset partitioning, the 0-1 knapsack problem. 「Tencent」
2. **Maximum Product Subarray** Write code for the maximum product subarray problem (LeetCode 152). Given an integer array (containing positive and negative numbers), find the maximum product of a contiguous subarray. Implement using dynamic programming. 「Tencent, Tencent Mix, Alibaba, Alibaba Tongyi」
3. **Beautiful Arrangement** Write a solution for LeetCode 526, Beautiful Arrangement. 「Ant Group」
4. **Partition Equal Subset Sum** Code: 416. Partition Equal Subset Sum (0-1 knapsack to partition an array into two subsets with equal sum). 「ByteDance, Tencent」
5. **Partition-Type DP** A partition-type DP problem (related to minmax, I forgot the exact problem 6). 「ByteDance」
6. **Comprehensive Dynamic Programming** Write a dynamic programming problem of medium to hard difficulty that is not a LeetCode original problem. 「ByteDance, Tencent Mix, Ant Group」
7. **Word Break** Word Break (LeetCode 139). 「Alibaba」
8. **Perfect Squares** Given a positive integer, find the minimum number of perfect squares that sum to it. For example, 12 = 4 + 4 + 4, the answer is 3. Write code. 「Baidu, Ant Group」
9. **House Robber** Write/Implement the House Robber algorithm. 「ByteDance Seed, ByteDance, Baidu, Alibaba Tongyi」
10. **Maximum Sum Divisible by 3** Write code to find the maximum sum of elements in a positive integer array that is divisible by 3. 「Tencent」
11. **Largest Square** Write code for LeetCode 221: Largest Square. Given a 2D matrix of '0's and '1's, find the largest square containing only '1's and return its area. Implement using dynamic programming. 「ByteDance Seed, Baidu, Baidu Wenxin, Meituan」
12. **Minimum Path Sum** Write code for the minimum path sum: in a 2D matrix, find the shortest weighted path from the top-right corner to the bottom-left corner, avoiding obstacles represented by -1. Implement using dynamic programming. 「JD, Meituan」
13. **Longest Common Substring** Write code to find the longest common substring. 「ByteDance Seed, Tencent」
14. **Longest Common Subsequence** Write code for the longest common subsequence (LCS) problem, requiring a 2D dynamic programming implementation; also find the longest common substring. 「ByteDance, Pinduoduo, Baidu, Tencent, Tencent Mix, Alibaba Tongyi」
15. **Longest Palindromic Subsequence** Longest Palindromic Subsequence. 「Baidu」
16. **Longest Continuous Same Character** Given an array containing only 'a' and 'b', and m opportunities to change 'a' to 'b' or 'b' to 'a', what is the length of the longest continuous same character after the changes? 「Tencent」
17. **Longest Increasing Subsequence** Write code for the longest increasing subsequence problem (LeetCode 300): find the longest increasing subsequence in an array. For example, `nums=[1,3,5,4,7]`, return `[[1,3,4,7],[1,3,5,7]]`. Output a specific longest increasing subsequence and consider optimizations (such as an O(n log n) solution). 「ByteDance, Pinduoduo, Baidu, Baidu Wenxin, Tencent, Alibaba, Alibaba Tongyi」
18. **House Robber on a Circle** Coding: Select non-adjacent numbers from a circle to maximize their sum. 「ByteDance Seed」
19. **Circular Path Counting** Write code to count the number of different ways to return to the starting point after n steps in a circle with 10 points (0-9), starting from point 0 and moving either clockwise or counterclockwise. 「ByteDance」
20. **Edit Distance** Implement the edit distance algorithm: given two strings `str1` and `str2`, find the minimum number of operations (insert, delete, or replace a character) required to make the two strings identical (LeetCode 72). 「ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba」
21. **Decode Ways** A message containing letters from A-Z is encoded to numbers using 'A' -> 1, 'B' -> 2, ..., 'Z' -> 26. Given a non-empty string containing only digits, find the total number of ways to decode it. 「Alibaba」
22. **Jumping Boxes** Algorithm problem: Jumping Boxes. The original record does not specify the exact rules. 「Pinduoduo」
23. **Coin Change** Coin Change (LeetCode 322): given different coin denominations and a total amount, compute the fewest number of coins needed to make up that amount. Assume an infinite number of each coin type. Variations: may require outputting specific combinations or handling other constraints. 「ByteDance, Baidu, Tencent, Tencent Mix, Ant Group, Alibaba」
24. **Coin Change II** Code: solve Coin Change II (LeetCode 518), compute the number of coin combinations that make up the target amount, considering the order of combinations. 「Tencent, Tencent Mix」
25. **Non-Contiguous Maximum Sum Subsequence** Find the non-contiguous maximum sum subsequence in an array, returning the maximum sum and the subsequence itself. 「Alibaba」

**L4 Optimization and Diagnosis**


1. **Stock Trading Series** Write code for the entire series of stock trading problems, including the classic four questions (LeetCode 121, 122, 123, 188), and analyze the complexity. Variations: LeetCode 121 (one transaction), 122 (unlimited transactions), 123 (two transactions), 188 (k transactions). 「ByteDance, Baidu, Baidu Wenxin, Meituan, Alibaba」
2. **Partition-Type DP** Partition a sequence into the first k elements and the last n-k elements to maximize the sum of variances of the two parts. Given a sequence, partition it into the first k elements and the last n-k elements to maximize the sum of variances of the two parts. Find the maximum variance sum. 「ByteDance」
3. **Maximum Dot Product Subsequence** Find the maximum dot product of subsequences of two arrays: given two arrays, select subsequences of the same length and compute the maximum sum of the products of corresponding elements. 「ByteDance」
4. **Subsequence Sum Closest to Target** Find the subsequence sum closest to the target: given an integer array and a target value, find the sum of a subsequence that is closest to the target. Return that sum. 「Alibaba Tongyi」
5. **Longest Increasing Subsequence** Find the length of the longest strictly increasing subsequence in an integer array and output the sequence. If there are multiple subsequences of the same length, choose the lexicographically smallest one. 「Tencent」
6. **Longest Increasing Path in a Matrix** Find the longest increasing path in a 2D matrix and output the path (sequence). Given an integer matrix, find the length of the longest increasing path and output the path. The path can start from any cell, and at each step, you can move up, down, left, or right, with the numbers on the path strictly increasing. 「JD, Tencent」
7. **Combination Scoring DP** Given `n` and `k`, representing selecting `k` numbers from 1 to `n`, compute the score. If you select `i` but do not select `i+1`, you get one point. Find the maximum score. 「Baidu」
## Sorting and Searching

**L0 Context Insufficiency (Difficulty Undetermined)**

1. **[Context Insufficiency]** Besides hash methods, what other methods can achieve O(nlogn) complexity? [Baidu]

**L1 Basic Knowledge**

1. **[Stability of Sorting Algorithms]** What are the sorting algorithms, and which ones are stable? [Baidu]

**L2 Principle Understanding**

1. **[Binary Search]** Algorithm question: Search Insert Position, Binary Search. [Baidu]

**L3 Implementation and Application**

1. **[Heap Sort and Kth Largest Element]** Heap Sort and Kth Largest Element (LeetCode 215): Implement the heap sort algorithm; find the Kth largest element in an array, requiring a faster solution than quicksort, using heap sort or a priority queue. [JD, ByteDance, Baidu, Baidu Wenxin, Alibaba]

**L4 Optimization and Diagnosis**

**Quick Sort**

1. What is the principle of quicksort? How can it be implemented without recursion? Write the sorting code (quicksort). [Baidu, Tencent]
2. Write the quicksort code (in-place sorting) and analyze the time complexity. [ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Alibaba]

1. **[Top-K]** Top-K problem: Find the top 10 largest numbers from 100 million numbers; write the Top-K retrieval algorithm to implement fast filtering in a vector database, suitable for RAG recall scenarios; perform sharding and aggregation, then do a two-stage Top-K. [ByteDance, Tencent, Alibaba Tongyi]
2. **[Top-K Problem]** Write: Find the smallest K numbers in an array and return them in order. Variant 1: Implement using a min-heap. Variant 2: Given a list of candidate products, perform TopK filtering based on user preferences, requiring a time complexity lower than O(N log N). [ByteDance, Meituan]
3. **[Three-Way Partitioning]** Write the three-way partitioning code. [Baidu]
4. **[Median of Two Sorted Arrays]** Write the code: Median of Two Sorted Arrays, requiring a time complexity of O(log(m+n)). [ByteDance]
5. **[Median]** Write: Median of an unsorted array. [Tencent]
6. **[Middle K Values]** Write: Given a random array, output the K values that are in the middle after sorting. For example, given a random array arr=[9,3,7,1,4], when K=3, return [3,7,4] or [3,4,7]; when K=1, return [4]. The length of the given array arr and K are both odd. [Alibaba]
7. **[Binary Search]** Write the binary search code, paying attention to boundary issues; binary search variant: similar to the insert position problem, the input is in JSON format; what is the time complexity of binary search? [ByteDance, Baidu, Meituan, Tencent]
8. **[Majority Element]** Find all numbers in a sorted array that appear more than n/3 times, requiring a time complexity lower than O(n). [ByteDance]
9. **[Merge Intervals]** Write the code: Merge Intervals (LeetCode 56 and its variants). [Tencent, Alibaba]
10. **[Heap Sort]** How can heap sort be made stable? [Baidu]
11. **[Multi-Way Merge Top-K]** Given n sorted arrays of length m, find the top K largest (TopK) numbers among all the numbers. [ByteDance]
12. **[Finding a Peak Element]** Write a binary search variant: Given an array, output any peak element, defined as a[x] > a[x-1] and a[x] > a[x+1], requiring a time complexity of O(log n). [Alibaba]
13. **[Square and Sort]** Given an array [-3, -2, -1, 0, 3, 6], square and sort it. [Tencent]
14. **[Merge Sort]** Write the merge sort code. [Alibaba]
15. **[Quick Sort and Two Sum]** Write the code: Implement quicksort and two sum. [Baidu]
16. **[Stability of Heap Sort]** Is heap sort stable? [Baidu]
17. **[Optimization of Sorting]** If the array is already sorted, can it be optimized? [Meituan]
18. **[Sorting a Linked List]** Write: Sort a linked list. [ByteDance]
19. **[Search in Rotated Sorted Array]** Implement LeetCode 33 (Search in Rotated Sorted Array). [Baidu]
20. **[Kth Smallest Element in a Sorted Matrix]** Write: Find the kth smallest value in a 2D sorted matrix (LeetCode 378). The time complexity requirement is O(n log n) (the original record did not specify the exact complexity requirement). [ByteDance, Tencent, Alibaba]
21. **[Kth Largest Element]** Write the code: Find the Kth largest element in an unsorted array (LeetCode 215). Implement the QuickSelect algorithm and analyze the time complexity (average O(n), worst O(n^2)). Optional optimization methods include using heap sort or partial quicksort. [JD, Tencent, Alibaba, Alibaba Tongyi]
22. **[Car Fleet]** LeetCode 853. Car Fleet (Medium). [ByteDance]

## Greedy and Two-Pointers

**L2 Principle Understanding**

**Greedy and Two-Pointers Combined**

1. Swap two digits of a positive integer to make it as large as possible. Given a positive integer, you can swap any two digits at most once, return the largest integer you can get. [ByteDance]
2. Split a balanced string. In a balanced string, the number of 'L' and 'R' characters is the same. Given a balanced string, split it into as many balanced substrings as possible, return the maximum number of splits. [ByteDance]

**L3 Implementation and Application**

1. **[Task Scheduler]** Task Scheduler (LeetCode 621): Given a list of tasks represented by a character array and a cooldown time n, each unit of time can complete one task, and the same task must be at least n units of time apart, find the shortest time required to complete all tasks. [Alibaba]
2. **[Gas Station]** Gas Station algorithm: On a circular route, there are N gas stations, each with gas[i] fuel, and it costs cost[i] to travel from the i-th station to the (i+1)-th station. Determine which gas station to start from to complete the circuit, or return -1 if it is not possible. [Baidu]
3. **[Two-Pointers]** Implement the two-pointers algorithm: Given a sorted array, use the two-pointers method to solve problems such as two sum, three sum, or removing elements. The specific problem is not specified and needs to be implemented on-site. [Meituan]
4. **[Jump Game]** Jump Game: Given a non-negative integer array, starting from the first index, each element represents the maximum jump length from that position, determine if it is possible to reach the last index. Variant: Write a greedy strategy problem (Jump Game). [Baidu, Ant Group, Alibaba Tongyi]

## Stack, Queue, and Heap

**L3 Implementation and Application**

**Stack, Queue, and Heap**

1. Do you know PriorityQueue, and have you used it? [Meituan]
2. Suppose we are in a scenario with frequent insert and delete operations, such as implementing a queue or stack, would you choose an array or a linked list? [Meituan]
3. Implement LRU Cache: 1. Require get/put to be O(1). 2. LRU with expiration time. [ByteDance]
4. Implement a typical monotonic stack. [Pinduoduo]
5. Implement the string decoding algorithm (LeetCode 394), the original record did not specify the input format and output requirements. [Baidu, Alibaba, Alibaba Tongyi]
6. Implement the longest valid parentheses (LeetCode 32). [ByteDance, Baidu]
7. Implement the valid parentheses (LeetCode 20). [ByteDance, Baidu, Meituan, Alibaba]
8. Implement the daily temperatures algorithm. [ByteDance]
9. Implement a queue: 1. Use a stack to implement a queue (LeetCode 232). 2. Write the implementation of a queue (any method). [ByteDance]
10. Write a simple algorithm problem (related to stack usage). [ByteDance Seed]
11. Write two: Longest valid parentheses and binary tree level order traversal. [Meituan]
12. Write the code for the top K frequent elements. [ByteDance]
13. Generate Parentheses (LeetCode 22): Generate all combinations of n pairs of valid parentheses. [Tencent Hunyuan]
14. What data structure is used at the bottom of a min-heap? [Meituan]
15. Largest Rectangle in Histogram (LeetCode 84). [Baidu]
16. Sliding Window Maximum (1D), requiring O(n) time complexity; some sessions require finding the kth largest element; ACM mode, write C++ from scratch. Design how to use a heap to achieve the fastest implementation. Implement the maximum value of a queue. [ByteDance, Baidu, Tencent, Alibaba]
17. Please introduce List, Set, and Sorted Set and their typical application scenarios. [Meituan]
18. Evaluate Reverse Polish Notation. [Baidu]
## Hashing and Sets

**L0 Context Insufficient (Difficulty Undetermined)**


1. 【Context Insufficient】In what data structure is a series of lannet stored? 「Baidu」

**L1 Basic Knowledge**


1. 【HashMap and Map Interface】1. What is the difference between HashMap and Map? 2. What is the difference between Map and Set? 「Baidu」

**L2 Principle Understanding**


1. 【Map Key-Value Design】How should the key and value of a map be designed? 「Baidu」
2. 【STL Associative Containers】map and multimap; set and multiset 「Baidu」
3. 【Hash Table Underlying Data Structure and Treeification Conditions】What is the underlying data structure of HashMap? Specifically, include the underlying implementation data structures of Java HashMap and STL Map, HashTable. When does HashMap convert from a linked list to a red-black tree? Why must the array length be > 64? 「ByteDance, Meituan, Alibaba」
4. 【Most Frequent String Statistics】Code: Find the string with the highest frequency and return the string and its frequency. 「Baidu」
5. 【Set Storage and Existence Check】If you need to store a batch of products and check for their existence, which data structure should you use? 「Baidu」

**L3 Implementation and Application**


1. 【LRU Cache】Coding question: Implement LRU (logical storage); what are the common mistakes? What are the invariants? 「MiniMax, JD, ByteDance, Alibaba Tongyi」
2. 【Trie Prefix Tree】Implement a Trie prefix tree. Support insert, search, and prefix search operations. 「Alibaba」
3. 【Concatenation of All Words Substring】Concatenation of all words substring. Given a string `s` and a list of words `words`, find the starting indices of all substrings in `s` that can be formed by concatenating all words in `words`. 「ByteDance」
4. 【Subarray Sum Equals K】LeetCode 560. Subarray Sum Equals K. Given an integer array and an integer K, count and return the number of contiguous subarrays whose sum equals K. 「ByteDance」
5. 【Hash Counting Squares】Coding question: Given a sequence of points, determine how many squares can be matched. 「Pinduoduo」
6. 【Implementing a Map】How to implement a Map? 「Tencent」
7. 【Deduplication of Long Lists】How to quickly deduplicate a list if the list is very long (without changing the data format)? 「Baidu」

**L4 Optimization and Diagnosis**


1. 【Word Frequency Statistics and Retrieval in Big Data】In big data scenarios, count the number of words appearing in a string table (split); perform efficient retrieval in large-scale (millions) data. 「Pinduoduo, Alibaba」

## Mathematics and Bitwise Operations

**L0 Context Insufficient (Difficulty Undetermined)**

**Context Insufficient**

1. A coding question about Bayes 「ByteDance Seed」
2. XOR sum (the question is not clear, it seems to involve the parity of numbers) 「Baidu」

**L1 Basic Knowledge**


1. 【Definition of Perfect Numbers】What are perfect numbers? 「Alibaba Tongyi」
2. 【Integer Reversal】Input 123, output 321 (integer reversal). 「ByteDance」
3. 【Recursive Sum】Use recursion to find the sum from 1 to n. 「JD」

**L2 Principle Understanding**


1. 【Multiplication Implementation】Coding question: Write a function to implement multiplication. 「JD」
2. 【Count of 1s in Binary Representation】Given a number, return the count of 1s in its binary representation. 「Tencent」
3. 【Cosine Similarity】Manually implement cosine similarity calculation, suitable for embedding vector retrieval scenarios (one-dimensional vector input). 「Alibaba Tongyi」
4. 【Fibonacci Sequence】Coding question: Write the Fibonacci sequence. 「Baidu」
5. 【Hamming Distance】LeetCode: Calculate the Hamming distance between two integers, prototype: `int hammingDistance(int x, int y);` 「Tencent」
6. 【Prime Factorization】Coding question: Find the prime factorization of k. 「Baidu」
7. 【Distance Metrics】Manually implement Euclidean distance and Manhattan distance, and compare the application scenarios of three vector distance algorithms. 「Alibaba Tongyi」
8. 【Count of Trailing Zeros in Factorial】How many zeros are there in 1000!? 「Meituan」
9. 【Random Number Generation】Random number generation. 「Baidu」
10. 【Random Sampling for Probability】Use the random number function `randf()` to represent probability, such as the probability of selecting a number from an array being 0.5. 「ByteDance」
11. 【Differences in Random Sampling Functions】After reviewing the documentation for Python's `random.choices` and `random.sample`, what are the differences? What are the differences in expressions from a probability perspective? 「Baidu」

**L3 Implementation and Application**


1. 【Representation of Powers of 2】NOIP1998 Junior Group First Question: Representation of powers of 2. 「ByteDance」
2. 【Bitwise Optimization】For a very long number with only a few bits set to 1, how can you optimize finding the positions of these 1s? The problem can be transformed into finding the lowest bit set to 1. 「Tencent」
3. 【Circular Ring Return to Origin】Circular ring return to origin problem. 「Baidu」
4. 【Square Root Calculation】Implement square root calculation. Variants: 1. Manually implement IoU and square root to three decimal places (without using libraries); 2. Implement `sqrt(x)` and round down; 3. Find the square root of a non-negative integer (binary search); 4. Implement square root using polymorphism; 5. Implement square root; 6. Find the square root of a floating-point number (Newton's method/binary search), write the Newton iteration method, set the convergence threshold, and discuss the advantages of this method; 7. Calculate the square root of a number with precision 0.00001. 「ByteDance, Baidu, Tencent, Alibaba」
5. 【Sampling with Probability】Sampling with probability. Variants: 1. Implement a function that, given a `nums` array and a probability array, returns a number from `nums` based on the probability; 2. Uniform sampling within a probability interval. 「ByteDance, Baidu」
6. 【Integer Partitioning】Integer partitioning problem. Variants: 1. How many ways can m apples be placed into n plates (plates can be empty)? 2. Find all ways to write n as the sum of k positive integers and the number of such ways; 3. Algorithm question: Integer partitioning. 「ByteDance, Baidu, Tencent Hanyuan」
7. 【Valid Square Check】Code: Valid square. 「Baidu」
8. 【Rational Number Class Implementation】Manually implement a rational number class, including addition, subtraction, and simplification (finding the greatest common divisor), and define the numerator and denominator, as well as the placement of functions. 「Meituan」
9. 【Floating Point Exponentiation】Exponentiation of a floating-point number. 「Pinduoduo」
10. 【Point Inside Polygon Check】Determine whether a point is inside a convex or concave polygon. 「Baidu」
11. 【Guess Number Game】Algorithm question: Guess number. 「Baidu」
12. 【True Fraction Combination Count】Given an array of prime numbers and a k, how many combinations of two numbers from the array form a true fraction greater than k? 「ByteDance」
13. 【Matrix Euclidean Distance】Manually implement the calculation of Euclidean distances between all pairs in an m×d matrix (complexity no more than m^2). 「Tencent」
14. 【Cube Root Calculation】Write a function to compute the cube root of a number with an error of 1e-5. 「ByteDance, Pinduoduo」
15. 【Josephus Problem】Ice-breaking game (Josephus problem). 「ByteDance」
16. 【Calculating Pi】How to use a computer to calculate π, with no time complexity limit, allowing up to 100 million iterations? 「Alibaba」
17. 【Division Implementation】Find the quotient and remainder of a/b without using division or modulus, requiring two methods, one of which uses addition and subtraction to implement integer division. 「Alibaba」
18. 【Random Number Generation】Use `Rand7()` to implement `Rand10()` (LeetCode 470). 「ByteDance, Baidu, Alibaba, Alibaba Tongyi」

**L4 Optimization and Diagnosis**


1. 【Kth Smallest Number in Lexicographical Order】Find the kth smallest number in lexicographical order from 1 to n. 「ByteDance」
2. 【Weighted Random Sampling】Given an array `weights` of length n, where `weights[i]` is the non-negative weight of element i, how can you perform a large number of, nearly infinite, weighted random samples with the lowest possible time complexity for a single sample? Implement a weighted random sampling algorithm. 「Tencent」
3. 【Rotated Bounding Box IOU】Implement rotated bounding box IOU. Calculate the intersection over union (IOU) of two rotated rectangles (rotated bounding boxes). 「Tencent」
4. 【Longest Subsequence with GCD Not 1】Given a sequence of length n, `a1, a2, ..., an`, we want to select a subsequence whose greatest common divisor (GCD) is not 1. Find the length of the longest such subsequence and the total number of such longest subsequences. If two subsequences contain the same elements with the same multiplicities, they are considered the same, regardless of the order of elements. 「Alibaba」
5. 【Streaming Random Sampling】Longest streaming random sampling. Implement a streaming random sampling algorithm to uniformly and randomly select k samples from a data stream (reservoir sampling). 「Baidu」
6. 【Maximizing Division Expression】Given an integer array `a`, perform floating-point division on adjacent integers, such as `a=[2,3,4]`, which is `2/3/4`. Add any number of parentheses at any position to change the arithmetic precedence and maximize the value, then output the expression. 「Baidu」
## Algorithm Complexity

**L0 Context Insufficient (Difficulty Undetermined)**


1. **[Context Insufficient]** What is the relationship between time complexity? 「Tencent」

**L1 Basic Understanding**


1. **[Complexity of Ordered Array Operations]** What is the time complexity of inserting into an ordered array? What is the time complexity of searching in an ordered array? 「Baidu」

**L2 Principle Comprehension**


1. **[Complexity Analysis]** Analyze the time complexity and space complexity of the given code, and describe the problem-solving approach. Specific follow-up questions: Which step exactly produces O(n^2)? How is this complexity calculated? Why is it this complexity? 「JD, ByteDance, Kuaishou, Baidu, Meituan, Alibaba, Alibaba Tongyi」

**L4 Optimization and Diagnosis**


1. **[Complexity Optimization]** How do you consider reducing the complexity of the code? If the data scale is very large, do you have any optimization ideas? 「Baidu, Alibaba」

## Comprehensive Programming Questions

**L0 Context Insufficient (Difficulty Undetermined)**

**Context Insufficient**

1. Tear down Notes. 「Ant Group」
2. Algorithm questions seem unnecessary. 「ByteDance」
3. Algorithm questions are very interesting, open the compiler yourself. Tear down: found it was question 15. 「JD」
4. Algorithm questions or CUDA. 「Tencent」
5. Computer fundamentals and coding languages. 「Pinduoduo」
6. Talk about the AI Coding written test. 「Meituan」
7. The question did not limit space; how else can it be changed? 「Alibaba」


1. **[LeetCode Difficulty Distribution]** leetcode: mostly easy questions, a few medium questions. 「Alibaba Tongyi」
2. **[Code Addition Location]** Where should you add code in your implementation? 「ByteDance」
3. **[Programming Language Skills]** Coding skills, such as C++, Python, SQL. 「Baidu」
4. **[Frequency of Coding Questions]** How often are coding questions asked? 「Alibaba」

**L1 Basic Understanding**


1. **[Purpose of if __name__ == '__main__']** What is the purpose of `if __name__ == '__main__'`? 「Alibaba」
2. **[Difference Between i++ and ++i]** What is the difference between `i++` and `++i`? 「Baidu」
3. **[Python Collection]** Do you understand Python Collection? 「Meituan」
4. **[Usage of Python help and dir]** Usage of `help` and `dir` in Python. 「Meituan」
5. **[Handwritten Sigmoid Function]** Handwrite the code for the sigmoid function. 「Alibaba」
6. **[Friend Concept]** Do you understand the concept of friend functions? 「Tencent」
7. **[Internship Duration]** Algorithm questions and other topics; internship duration of a few months. 「JD」
8. **[Mastery of Deep Learning Frameworks]** Which deep learning frameworks (PyTorch/TensorFlow) are you proficient in? 「JD」
9. **[Coding Fundamentals]** Handwrite and verbally explain coding fundamentals. 「Baidu Wenxin」
10. **[Coding Tools and Languages]** What coding software do you usually use? What languages do you usually use? 「JD, Tencent」
11. **[Setting Up Coding Environment]** Handwrite and enable auto-completion. 「JD」
12. **[Stuck on Algorithm Questions]** Always stuck on algorithm questions. 「ByteDance」
13. **[Time Limit for Algorithm Questions]** Handwrite: 10min, 20min, 45min. 「Tencent, Ant Group」
14. **[Testing Method for Algorithm Questions]** Handwrite: LeetCode core mode, write sample tests to pass. 「Tencent」
15. **[Difficulty Range of Algorithm Questions]** Handwrite: LeetCode mid, hard, non-LeetCode. 「Meituan」
16. **[Boundary Check]** Why add boundary checks like `if(id<n)`? 「Baidu」
17. **[Shared Static Member Variables]** Which type of member variable is shared among objects of a class? 「Baidu」

**L2 Principle Comprehension**


1. **[C++ Type Casting]** What are the four types of type casting in C++? 「Baidu」
2. **[C++ Templates]** Can a class member function be a template? 「Baidu」
3. **[Difference Between DataLoader, Dataset, and Sample]** What are the differences between `DataLoader`, `Dataset`, and `Sample`? 「Baidu」
4. **[Modifying Return Value with defer]** Can `defer` modify the return value of a function? 「Baidu」
5. **[Difference Between delete and delete[]]** What is the difference between `delete` and `delete[]`? 「Baidu」
6. **[IoU Calculation]** Handwrite the code for calculating the area of a rectangle (i.e., IoU calculation). 「Tencent Hunyuan」
7. **[Implementation Principle of make_unique]** What is the implementation principle of `make_unique`? 「Baidu」
8. **[NumPy Formula Implementation]** Can you write a formula using NumPy? 「Meituan」
9. **[Python **, **kwargs, @decorator]** What does `**` do in Python? What does `**kwargs` do? What does the `@` character do? 「ByteDance Seed」
10. **[Python self Error]** Handwrite an algorithm without adding `self` and it throws an error (quickly debug and add `self`). Core issue review (the original question is in the image!). 「Baidu」
11. **[Python Multithreading, Multiprocessing, and List Deduplication]** Does Python have true multithreading? Python libraries for multithreading and multiprocessing; how to quickly deduplicate a list? Common Python multithreading implementation. 「ByteDance, Baidu, Meituan」
12. **[Python Decorators]** Do you know Python decorators? What is the principle behind decorators? 「ByteDance Seed, Alibaba」
13. **[Python Interpreter and Loop vs. Recursion]** Introduce the Python interpreter; what are the differences between loops and recursion? 「ByteDance Seed」
14. **[Python Reading Large Files]** How does Python read large files? 「Meituan」
15. **[Python Closures and with Statements]** What are closures in Python? What is the `with` statement, and what are its benefits? 「Tencent」
16. **[PyTorch view Usage]** Why use `view`? 「ByteDance」
17. **[PyTorch Tensor Operations]** Name the functions for dimension transformation in PyTorch. 「JD」
18. **[Implementation with static Variables]** Can `static` variables be used for implementation? 「Baidu」
19. **[Vector Expansion Factor]** Why does the STL `vector` expand by 1.5 times or 2 times? 「Baidu」
20. **[Deduplication and Merge Sort]** The code writing section involves a very simple deduplication and merge sort. 「Meituan」
21. **[Role of Rvalue References]** What is the role of rvalue references? 「Tencent」
22. **[Role of Callback Functions]** What is the role of callback functions? 「Baidu」
23. **[Complex Task Command and List vs. Tuple]** Basic Q&A: Coding (how to command complex tasks), Python (differences between Python list and tuple). 「Baidu Wenxin」
24. **[Exception Handling]** How do you handle exceptions if an intermediate step fails? 「Ant Group」
25. **[Scope of Data Structure Knowledge]** Data structures. Must know: arrays, linked lists, stacks, queues, trees, graphs, heaps, hash tables; Optional: segment trees, binary indexed trees, union-find sets, tries, etc. 「Alibaba」
26. **[Choosing Arrays vs. Trees]** In what scenarios do you choose arrays, and in what scenarios do you choose trees? 「Baidu」
27. **[File Traversal]** Find all paths to `data.txt` in multi-level directories. 「Baidu」
28. **[Necessity of Method Extraction]** If a method is only used in one scenario and will not be used now or in the future, do you need to extract this method? 「Meituan」
29. **[Difference Between Deep Copy and Shallow Copy]** What is the difference between deep copy and shallow copy? 「Baidu, Alibaba」
30. **[Similarity Recall]** Recall the top 1 text based on similarity (the built-in function is provided, just need to write the code according to the logic). 「Tencent」
31. **[Type System]** Complete types and incomplete types. 「Baidu」
32. **[Application of Programming Languages in CV]** What are the specific applications of your proficient programming languages (such as Python, C++) in computer vision? 「JD」
33. **[Virtual Functions]** Which of the following can be set as virtual: constructors, destructors, static member functions, friend functions? 「Baidu」
34. **[Wild Pointers]** Wild pointer issues? How to avoid them? How to detect them? 「Baidu」

**L3 Implementation and Application**
1. [CUDA Programming or Algorithm Question] Implement: Optional CUDA or algorithm question 「Tencent Hunyuan」
2. [K-means Clustering] Implement K-means 「Alibaba」
3. [LeetCode Hot 100] Implement a medium difficulty original problem from LeetCode Hot 100. 「ByteDance, Baidu, Tencent, Ant Group」
4. [LeetCode Question 4] Code: lc4 「Alibaba」
5. [LRU Cache] Coding: LRU Cache. Core ideas of LRU Cache. Implement LRU/LFU cache algorithms for LLM conversation caching and high-frequency query caching optimization scenarios. 「Alibaba Tongyi」
6. [SQL Query] Write an SQL query to get the Nth highest salary from the Employee table. 「Baidu」
7. [SQL Programming] Implement an SQL question. 「Alibaba Tongyi」
8. [std::move Implementation] Implement std::move using template functions and namespaces. 「Baidu」
9. [STL vector Implementation and Iterator Invalidation] Implementation of STL vector, deletion of elements, and how iterators are affected. Can memory space be reused when the space is contiguous? 「Baidu」
10. [Code Optimization] How can the following code be optimized? 「Baidu」
11. [Task Scheduling] Implement: Task Scheduler 「Alibaba Tongyi」
12. [Meeting Room Booking] Meeting room booking problem: Determine if a specific time can be booked, and find the nearest available booking time. 「Tencent」
13. [Permutations] Given a positive integer n, output all permutations of 1 to n. 「ByteDance Seed」
14. [Geometric Calculation] Distance from each point to a dense polyline segment. 「Baidu」
15. [Forward and Backward Propagation; Stock Prices] First code question: forward and backward propagation; Second question: stock price problem/LeetCode original problem. 「Baidu Wenxin」
16. [Singleton Pattern] Implement the Singleton pattern: Eager initialization and Lazy initialization; What are the differences between them? 「JD, ByteDance」
17. [Perfect Forwarding] Implement std::forward. 「Baidu」
18. [Constant Merging] If a constant is used in many places, how do you determine if it can be merged? 「Alibaba」
19. [Exception Safety] What happens if an exception is thrown in a destructor? 「Baidu」
20. [Parentheses Generation] Code: 22. Parentheses Generation. 「Tencent」
21. [Data Structure Design] How to design a data structure that supports fast insertion and range queries? Implement in Java and explain how to design seats and intervals. 「Baidu, Ant Group」
22. [Dataset Abstraction] Flexible dataset abstraction? 「Alibaba」
23. [Text Chunking Algorithm] Implement a simple text chunking algorithm to achieve fixed-length + semantic constraint text chunking. 「Alibaba Tongyi」
24. [Longest Consecutive Sequence and Merge Intervals Hybrid Question] Code: Original question, not difficult. A hybrid version of lc128 Longest Consecutive Sequence and lc56 Merge Intervals. 「Meituan」
25. [Rvalue References in Generic Functions] Why do generic functions also need rvalue references? 「Tencent」
26. [Stream Data Processing] Stream data system, output tuple recursively. 「Baidu」
27. [Algorithm Implementation] Implement an algorithm/related problem. 「Ant Group」
28. [Algorithm Selection] Optional: KMP, Manacher, Sweep Line Algorithm, Reservoir Sampling, Flood Fill, etc. 「Alibaba」
29. [Coding Question] Coding: 3 questions. Explain the idea and write the code in 3 minutes. AI coding question. Implement the code, including the code itself, usage, etc., and create test cases. Code implementation: write code or pseudocode on-site, evaluating engineering skills. 「Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group」
30. [Virtual Table Lookup] How does a base class pointer find the actual object's virtual table? 「Tencent」
31. [Greedy Algorithm] Implement: Maximum Number of Integers to Choose From a Range I. 「Baidu」
32. [Sampling Algorithm] Implement bucket sampler. 「Tencent Hunyuan」
33. [Tournament Algorithm] Implement tournament, based on the competition process, and finally print a table. 「ByteDance Seed」
34. [Non-Hot100 Algorithm Question] Implement a non-LeetCode Hot 100 algorithm question. 「Baidu」
35. [Project Practice] Run an actual project, not just analysis. 「Ant Group」

**L4 Optimization and Diagnosis**

1. [DeepResearch Pseudocode] Write the pseudocode for DeepResearch (possibly referring to a search or inference process similar to Deep Research). 「Ant Group」
2. [TopK and BatchNorm Implementation] Write the code for: 1. LeetCode TopK (i.e., finding the Kth largest or top K elements in an array); 2. Implement forward and backward propagation of BatchNorm (Batch Normalization) in any deep learning framework. 「Alibaba」
3. [Vibe Coding Agent Creation] The coding phase involves opening a vibecoding interface to create an agent, with specific functionalities provided by the interviewer. 「Alibaba」
4. [Frontend AI Assistant Page Development] Develop a frontend AI assistant page. 「Alibaba」
5. [Coroutine Lifecycle] For example, a data loading solution implemented using coroutines, you need to identify if there are any lifecycle management issues. 「Alibaba」
6. [Graph Theory Variant and Deep Learning Library] Coding is a variant of a LeetCode Hot 100 graph theory question (such as Number of Islands, Course Schedule, etc.) and an examination of commonly used deep learning libraries (such as PyTorch, TensorFlow, etc.). 「Meituan」
7. [Multithreading, LRU, Logging System] Write a simple multithreading question (possibly RWLock, can't remember); write an LRU cache; write a mysterious logging system, a scenario-based question. 「ByteDance」
8. [Perfect Rectangle Variant] LeetCode Perfect Rectangle variant (original question: determine if multiple rectangles can exactly cover a larger rectangle without overlap or gaps; the variant may add conditions or change the output). 「Pinduoduo」
9. [Text Chunking Algorithm] Implement the splitting of an extremely long text (possibly tens of millions of characters) with rules: 1. Each segment has a maximum length K, and segments end with punctuation; 2. If a segment reaches K without encountering punctuation, find the nearest punctuation as the segment end (allowing it to exceed K); 3. If several adjacent short sentences combined do not exceed K, try to merge them into one segment to make the length as close to K as possible. 「Alibaba」
10. [Puzzle, Binary Tree Path Sum, GRPO Pseudocode] Three codes: 1. Puzzle (specific question not given); 2. Number of paths in a binary tree with a path sum equal to the target (paths from root to leaf? or any node to any node? needs clarification); 3. GRPO pseudocode. 「Alibaba Tongyi」
11. [Wildcard Matching] Implement LeetCode Hard difficulty question 44 Wildcard Matching (not a Hot 100 original question). Implement wildcard matching, supporting '?' to match a single character and '*' to match any character sequence (including an empty sequence). 「Baidu」

**L5 Comprehensive and Advanced**

1. [Anomaly Detection] Please design an algorithm to efficiently detect anomaly patterns (such as fraudulent transactions) from a massive transaction stream. Briefly describe your approach, the core algorithms used, and complexity analysis. 「Ant Group」

# Machine Learning Fundamentals

## Supervised Learning

**L0 Insufficient Context (Difficulty to be Determined)**

**Insufficient Context**

1. So, from the second meaning, there won't be any bias in positive and negative samples, right? 「Meituan」
2. Is this labeling model a multi-class classification model or something else? 「Meituan」

**L1 Basic Understanding**

1. [Classification Algorithms and Supervised Learning Projects] List the traditional machine learning classification algorithms you are familiar with or have used, and describe your experience with supervised learning projects (including project background, task, algorithms used, results, etc.). 「Baidu, Alibaba」

**L2 Principle Understanding**

1. [Decision Trees] What do you know about decision trees? 「Baidu」
2. [Support Vector Machines] Introduce the SVM algorithm. 「Meituan」
3. [Text Classification] (For example, classifying whether a user's search for "apple" refers to a fruit or a phone) How would you classify it, supervised or unsupervised? 「Tencent」
4. [Overview of Machine Learning Algorithms] Introduce the machine learning algorithms you know. Provide a detailed introduction to the one you are most familiar with. 「JD」
5. [Tree Models] Introduce tree models, including the differences between various tree models and the main reasons for choosing a tree model. 「JD, Meituan」
6. [Supervised Learning Comparison] What are the differences between supervised learning and unsupervised learning? What are the differences between supervised learning and reinforcement learning? 「Baidu」
7. [Logistic Regression] Principles and introduction of LR. 「Pinduoduo」
**L3 Implementation and Application**


1. **Class Imbalance** In classification tasks, how do you handle class imbalance issues when the number of samples in different classes is extremely unbalanced (such as in intent recognition scenarios) or when positive and negative samples are difficult to distinguish? Please explain the solutions using models like softmax. 「ByteDance, Baidu, Tencent Yuan」
2. **Linear Regression and Logistic Regression** Linear regression & logistic regression, including the reasons for choosing the loss function. 「ByteDance」

**L4 Optimization and Diagnosis**


1. **Regression Prediction** Scenario question: How would you predict the number of chairs sold next week? Would you collect historical data and use a regression method in machine learning? If the independent variables are very sparse or far outside the range of the sample data, how would you predict the dependent variable? 「JD.com」
2. **Multi-Class Classification** Scenario question: How would you handle a classification task with a large number of categories, such as intent recognition? 「JD.com」

## Unsupervised Learning

**L3 Implementation and Application**


1. **DeepWalk** Explain the principle of DeepWalk. 「Tencent」
2. **LDA** What is the LDA model? 「Baidu」
3. **PU Learning** Which category does PU learning belong to: supervised, semi-supervised, or unsupervised? What are the definitions of these three types of supervision? 「Ant Group」
4. **Application of Unsupervised Learning** Please share a case where you used unsupervised or semi-supervised learning methods to solve a risk control problem. 「Ant Group」
5. **Unsupervised Learning Algorithms** What are some unsupervised learning algorithms? 「Baidu」
6. **Positive Samples Without Negative Samples** Only the user's investment in assets can determine if they have money. Predicting the user's potential assets involves only positive samples and no negative samples. What type of machine learning task is this? 「Ant Group」
7. **Information Gain in Clustering** In clustering, how do you calculate information gain when classifying numbers? 「ByteDance」
8. **Clustering Algorithms** Clustering algorithms: core principles, mainstream implementation methods (such as K-means, hierarchical clustering, DBSCAN, etc.). Improvements to K-means, methods for selecting centroids, methods for determining the optimal K value, distance calculation methods, advantages over manual classification, and whether a global optimal solution exists. 「ByteDance, Baidu, Meituan, Alibaba」
9. **Dimensionality Reduction Algorithms** How many dimensionality reduction algorithms do you know? 「Baidu」

## Feature Engineering

**L2 Principle Understanding**


1. **Numerical Feature Processing** What are the methods for processing numerical features? 「Meituan」
2. **Feature Importance Evaluation** What is information gain? 「Tencent Yuan」
3. **Discrete Feature Processing** How should discrete features (such as age) be handled in models like decision trees? 「Baidu, Meituan」

**L3 Implementation and Application**


1. **Small Sample Learning** How do you handle small data volumes? 「Pinduoduo」
2. **Feature Binning and Grouping** What are the techniques for feature binning and grouping? Please introduce your experience with feature binning during your internship and common techniques for feature grouping. 「Tencent」
3. **Feature Encoding and Discretization** Categorical feature encoding: using GroupMean or other statistics? Numerical feature discretization: regressing to continuous values or discretizing into bins? Please discuss each. 「ByteDance」
4. **Feature Importance Evaluation** How do you determine the importance or effectiveness of features? Please list multiple methods, including but not limited to the feature importance principles of tree models (such as XGBoost), model-based feature importance evaluation (such as through masking or permuting features), and methods for large-scale feature selection and strongly correlated features with labels. What are the possible reasons for a feature being particularly effective? 「JD.com, ByteDance, Baidu, Meituan, Tencent」
5. **Similarity Measurement** Similarity measurement: If vectors are not normalized, what differences will there be between InnerProduct and Cosine results? Besides cosine, what other methods are there for measuring similarity? Are you familiar with contrastive learning? 「Meituan, Tencent Yuan」
6. **Handling Heavy-Tailed Distributions** What are the traditional methods for handling heavy-tailed distributions? 「Tencent」

**L4 Optimization and Diagnosis**


1. **Feature Engineering Process** How do you perform feature engineering in your projects? This includes methods for feature selection, the specific process of feature experimentation, the most original features, how features are utilized, the motivation for generating additional features, and the results and AB test outcomes of feature engineering. 「ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba」
2. **Feature Extraction for Biological Signals** How do you extract features from biological signals? 「Meituan」
3. **Handling Class Imbalance** Handling class imbalance: including the impact of class imbalance on model performance and mitigation methods; class imbalance handling in feature engineering; data distribution imbalance handling; handling from the perspectives of samples, loss, model structure, and evaluation metrics; describing handling experience; data imbalance handling; sample imbalance problems (such as 99% straight driving on the road, with very few left turns and lane changes) in data sampling and loss design; positive and negative sample ratios; the differences between directly upweighting and directly duplicating long-tail samples, and other handling methods. 「JD.com, ByteDance, Pinduoduo, Meituan, Ant Group, Alibaba, Alibaba Tongyi」
4. **Adaptive Threshold** How is the adaptive threshold controlled based on density distribution or SNR? 「ByteDance」

## Loss Functions

**L1 Basic Knowledge**


1. **Binary Classification Loss** What loss function is used for binary classification? 「ByteDance Seed」

**L2 Principle Understanding**


1. **MAE and MSE** Explain the concepts, mathematical meanings, and usage of MAE and MSE, including formulas, advantages and disadvantages, and applicable scenarios. 「Meituan」
2. **Cross-Entropy and Focal Loss** 1. Explain the concept of entropy. 2. Write the formula for cross-entropy loss (including binary and multi-class forms), explain its physical meaning, and implement the calculation of cross-entropy loss. 3. Introduce BCE (Binary Cross Entropy) and Focal Loss, including formulas, principles, and applicable scenarios. 「ByteDance, Baidu, Tencent Yuan, Alibaba, Alibaba Tongyi」
3. **Classification and Regression Loss Functions** 1. How many loss functions do you know? Introduce common classification loss functions and regression loss functions, and explain their differences and advantages (such as MSE and CrossEntropyLoss). 2. Write the loss function for logistic regression. 3. In what scenarios are which loss functions used? 「JD.com, ByteDance, Pinduoduo」
4. **Loss Function Selection Scenarios** In what scenarios are which loss functions used? Please explain for classification and regression tasks separately. 「Meituan」

**L3 Implementation and Application**


1. **Comparison of BCE and MSE** What are the differences between BCE and MSE? When are they respectively suitable? Analyze their advantages and disadvantages from the gradient perspective. Why is cross-entropy (CE/BCE) commonly used for classification tasks instead of mean squared error (MSE), and why is MSE commonly used for regression tasks instead of cross-entropy? Please explain from the principles (such as gradient convergence, loss function characteristics) and provide the cross-entropy formula. 「JD.com, ByteDance Seed, ByteDance, Baidu, Tencent Yuan, Alibaba」
2. **BCE Gradient Derivation** How do you calculate the partial derivatives of BCE? 「ByteDance」
3. **KL Divergence and Cross-Entropy** What are the relationships, differences, and connections between KL divergence and cross-entropy? Please derive the formulas and explain the calculation methods for each. What is the purpose of KL divergence? Why is KL divergence used? Cross-entropy, information entropy, KL divergence. What is KL divergence? Please introduce its definition. What is its relationship with loss? 「ByteDance, Baidu, Meituan, Tencent Yuan, Ant Group, Alibaba, Alibaba Tongyi」
4. **KL Divergence for Classification** Can KL divergence be used for classification tasks? 「Ant Group」
5. **Hinge Loss and RankNet Loss** Explain hinge loss and RankNet loss, write the formulas, and specify how many samples are needed. 「Baidu, Ant Group」
6. **Cross-Entropy Derivation** Write the formula for cross-entropy and derive it. 「Baidu, Alibaba」
7. **Common Loss Functions** 10 commonly used loss functions and their Python implementations. 「Tencent」
8. **Loss Functions** What is a loss function? How is it defined? What is it optimizing? Derive loss functions (including norm, etc.). What is the loss function for linear regression? What is the loss function for logistic regression? Derive 4 loss functions. What are the common types of loss functions? How do you handle sample imbalance, and explain your understanding of Focal Loss and its use in multi-class tasks (PyTorch)? What are the differences between similarity and KL divergence, and their differences in training loss? Explain what each term in your loss function does. What is your approach to defining a custom loss function? 「JD.com, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Ant Group, Alibaba」
9. **Deriving Loss Functions** Derive BCE, InfoNCE, and cross-entropy loss functions, and explain: Why is BCE loss suitable for classification tasks, and how do InfoNCE and BPR differ in contrastive learning? How is InfoNCE calculated, and why is normalization necessary? What is the role of the temperature coefficient? How do you sample negative data in contrastive learning, and how do you balance positive and negative samples in a batch? Provide an example to explain why a certain weight is set in the loss. Why is MSE not used for classification tasks? Is it mathematically feasible to use MSE? Why can't the loss function for logistic regression be MSE? 「JD.com, ByteDance, Baidu, Tencent, Tencent Yuan, Alibaba」
**L4 Optimization and Diagnostics**


1. **InfoNCE vs. Sampled Softmax** What are the differences between InfoNCE and Sampled Softmax? 「Alibaba」
2. **Forward KL vs. Reverse KL** What are the differences between forward KL and reverse KL, and their relationship with cross-entropy? Which methods are using them? 「ByteDance」
3. **Loss Function Design** How do you design or choose a loss function? What are the differences between different loss functions? 「ByteDance, Baidu, Alibaba」

## Optimization Algorithms

**L1 Basic Understanding**


1. **Weight Determination and Optimization Iteration** What are the optimization iteration methods? Are the weights manually tuned or learned? Why is the weight set to 0.1 instead of 0.5? 「ByteDance, Baidu, Meituan」

**L2 Principle Understanding**


1. **Optimization Objective** Why do we optimize the loss function instead of the model or scoring formula? 「Alibaba」
2. **Momentum Accumulation** What can the momentum in Momentum SGD be considered as the accumulation of? 「Alibaba」
3. **Avoiding Local Optima** How do you avoid the local optima problem? 「Baidu」
4. **Gradient Descent Variants** Explain the differences between BGD, MBGD, and SGD. 「ByteDance」
5. **Mathematical Principles of Gradient Descent** Explain gradient descent from a mathematical perspective. 「JD.com」
6. **Model Optimization Directions** From which aspects can you optimize a model? 「JD.com」

**L3 Implementation and Application**


1. **Optimizer Principles and Comparisons** Please introduce the optimizers you know and elaborate on the optimizer you commonly use and its principles. Include the differences and improvements between SGD, Adam, and AdamW. Compare SGD, Adam, and AdamW optimizers, explain their relationships and differences, and describe the development process from SGD to Adam and their respective ideas. Explain the principles of the Adam optimizer in detail, including the information it stores (first-order momentum, second-order momentum), the mechanism for dynamically adjusting the learning rate, the calculation formula (write out the Adam calculation formula), and the meaning and role of each term in the formula. 「JD.com, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Alibaba, Alibaba Tongyi」
2. **Gradient Descent** Is gradient descent a local optimum or a global optimum? 「Baidu」
3. **Learning Rate Scheduling Implementation** Implement dynamic learning rate scheduling manually. 「ByteDance」
4. **Loss Scaling and Learning Rate** Are the following two processing methods equivalent for the same model: one is multiplying the entire batch loss by 0.1, and the other is keeping the loss unchanged and multiplying the learning rate by 0.1? (Consider the optimizer) 「Tencent」
5. **Comparison of Gradient Descent Algorithms** Explain the principles of gradient descent algorithms in detail and compare the advantages and disadvantages of Stochastic Gradient Descent (SGD), Mini-batch Gradient Descent (Mini-batch GD), and Momentum, as well as their applicable scenarios. 「Ant Group」
6. **Step Size Adjustment** How does the step size dynamically adjust in line search? 「Baidu」
7. **Linear Regression Implementation with Gradient Descent** Implement the complete training process of linear regression based on gradient descent, ensuring it runs and the loss converges. 「MiniMax」
8. **Importance Sampling** What is the principle of importance sampling? 「ByteDance Seed」

**L4 Optimization and Diagnostics**


1. **Implementation of Adam Optimizer** Implement the Adam optimizer (including the AdamW variant). Requirements: 1) Implement the `MyAdam` class, including `__init__(self, params, lr=1e-3, betas=(0.9, 0.999), eps=1e-8)`, `step()`, and `zero_grad()` methods; `step()` should use bias correction: `m_hat = m / (1 - beta1^t)`, `v_hat = v / (1 - beta2^t)`; the numerical results should match those of `torch.optim.Adam`. 2) Implement AdamW, which adds weight decay (`weight_decay` parameter) to Adam, updating the parameters by subtracting `lr * weight_decay * param`. 「ByteDance, Tencent」

## Generalization and Regularization

**L0 Context Insufficiency (Difficulty to be Determined)**


1. **Context Insufficiency** What are the differences between depth-first and breadth-first search? How do you prevent overfitting using these two methods, and what parameter settings are involved? 「Tencent」

**L2 Principle Understanding**


1. **Generalization and Regularization** 1. What are the differences between L1 and L2 regularization? Please write out their formulas. 2. What is the trade-off between variance and bias? 3. What is the fundamental cause of model overfitting? 4. Introduce overfitting and underfitting, including common causes of overfitting and how to address overfitting and underfitting. 「JD.com, ByteDance Seed, Pinduoduo, Baidu, Meituan, Ant Group, Alibaba, Alibaba Tongyi」

**L3 Implementation and Application**


1. **Overfitting and Regularization** 1. How do you determine if a model is overfitting? If the model performs well on the training set but poorly on the test set, what might be the reasons? How do you handle overfitting, and compare the ease of overfitting between large and small models? 2. How do you generally address overfitting? Please list and explain multiple methods (including but not limited to regularization, data augmentation, early stopping, Dropout, reducing model complexity, cross-validation, etc.); are there other methods besides depth and number of trees? 3. Why does regularization work? What is its role, what problems does it solve, and how does it do it? Please describe its working process. 「JD.com, ByteDance, Baidu, Meituan, Ant Group, Alibaba, Alibaba Tongyi」

## Model Evaluation

**L0 Context Insufficiency (Difficulty to be Determined)**

**Context Insufficiency**

1. If 0.75 represents a certain meaning, how should it be adjusted to lower or raise it? 「Baidu」
2. How much does this contribute to reducing variance? 「ByteDance」
3. How is accuracy predicted? 「Tencent」

**L1 Basic Understanding**


1. **Precision and Recall** Define precision and recall. Explain the differences between recall and precision verbally (without formulas). 「Baidu」

**L2 Principle Understanding**


1. **Cross-Validation** How do you perform 5-fold cross-validation? Is the model cross-validated? 「Meituan, Tencent」
2. **Classification Metrics** Concepts of evaluation metrics for binary classification models: acc, precision, f1-score, AUC, etc. The impact of imbalanced samples on metrics, and how to choose a metric? 「JD.com, Tencent, Alibaba Tongyi」
3. **Common Misclassification Cases** What are some common cases where basic models misclassify? 「Baidu」
4. **Optimal Classification Threshold** Does an optimal threshold exist? 「ByteDance」
5. **Determining Overfitting** How do you specifically determine overfitting? 「Ant Group」

**L3 Implementation and Application**


1. **AUC Definition and Properties** What is the definition of AUC? Please introduce its two physical meanings, formula, and time complexity, and state whether there are other definitions. If one model's output is twice that of another, what difference will there be in AUC during testing? (No difference, AUC is a ranking metric) 「JD.com, ByteDance Seed, ByteDance, Baidu」
2. **ROC and PR Curves** Explain the principles of ROC curves and PR curves, and the differences between AUC and GAUC. 「ByteDance」
3. **SHAP Variants** Besides TreeSHAP, what other SHAP variants do you know? 「JD.com」
4. **Classification vs. Regression** From which perspectives should you consider defining a problem as classification or regression? 「Alibaba」
5. **Metric Selection** In which scenarios are AUC, Accuracy, F1, Recall, and Precision most suitable? Why choose AUC and F1-score as core metrics instead of accuracy or recall? 「JD.com」
6. **Model Bias** Have you considered that the model might judge positive and negative classes based on content categories rather than content quality? 「Tencent」
7. **Overfitting and Generalization** Why does the model perform better on the test set than on the training set? 「Baidu, Meituan」
8. **Risk Control Metrics** In the field of risk control, besides accuracy, which other metrics are equally important? 「Ant Group」

**L4 Optimization and Diagnostics**


1. **AUC Implementation** Implement AUC calculation from scratch (without using numpy) and optimize the time complexity. Variants: Implement AUC (without using numpy); Code: Implement AUC; From scratch: Given labels and predicted scores, implement AUC code and optimize the time complexity. 「JD.com, ByteDance, Baidu」
2. **Inconsistent Loss and Metrics** The loss decreases but F1 and other metrics do not improve. How do you address this? 「Meituan」
3. **SHAP Calculation** How is SHAP calculated? 「JD.com」
4. **Causal Inference Learners** What are the differences between T-learner, S-learner, X-learner, and DR-learner? Which one would you choose for small samples? 「Pinduoduo」
5. **Concept Drift** In financial risk control, how do you address the "concept drift" problem faced by models? 「Ant Group」
**L5 Synthesis and Frontiers**

1. 【Model Interpretability】In financial risk control scenarios where model interpretability is extremely critical, how can the decision-making process of complex models (such as deep learning) be made understandable? 「Ant Group」

## Ensemble Learning

**L2 Principle Understanding**

1. 【Bagging vs. Boosting Difference】What is the difference between Bagging and Boosting? 「JD.com, ByteDance, Alibaba Tongyi」
2. 【Tree Model Stopping Condition】How does a tree model stop splitting? 「ByteDance」
3. 【Tree Height and Query Speed】Why is querying faster with fewer tree heights? 「ByteDance」
4. 【Random Forest Process】What is the algorithmic process of Random Forest? 「ByteDance」
5. 【Ensemble Learning Method Comparison】Besides Stacking, what other ensemble learning methods are there? What are the differences between these methods? 「JD.com」

**L3 Implementation and Application**

1. 【Bagging vs. Boosting Tree Depth】Regarding tree models, including the characteristics of Bagging and Boosting, after switching from Bagging to Boosting, is it more appropriate for tree depth to increase or decrease? 「ByteDance」
2. 【GBDT vs. XGBoost Difference】What is the difference between GBDT and XGBoost? 「JD.com」
3. 【GBDT vs. Random Forest Comparison】What is the difference between GBDT and Random Forest? Please also explain their similarities and differences. 「JD.com, ByteSeed」
4. 【GBDT Principle and Splitting Rule】What is the principle of GBDT? What is the rule for splitting nodes? 「Pinduoduo, Ant Group」
5. 【LightGBM Training Speed】Why is LightGBM training fast? 「JD.com」
6. 【Stacking Advantages】What are the advantages of Stacking compared to Boosting and Bagging? Why does it have stronger generalization capability? Why choose Stacking? 「JD.com, ByteSeed」
7. 【XGBoost/LGBM Improvements】What improvements do XGBoost/LGBM have over GBDT? 「Tencent」
8. 【XGBoost vs. Random Forest Difference and Variance Comparison】What is the difference between XGBoost and Random Forest? Which one has smaller variance? 「Ant Group」
9. 【XGBoost vs. Random Forest Scenarios】What kind of business scenarios are XGBoost and Random Forest respectively suitable for? 「Pinduoduo」
10. 【XGBoost Advantages】What is good about XGBoost? What are its advantages, and why is it commonly used in machine learning? 「JD.com, Meituan」
11. 【XGBoost Principle】Please introduce the principle and specific process of XGBoost. 「Pinduoduo, Baidu, Ant Group」
12. 【XGBoost Loss Function and Regularization Term】What are the loss function and regularization term of XGBoost? Please explain their design. 「JD.com, ByteDance」
13. 【XGBoost Node Splitting】What is the node splitting method of XGBoost? 「Ant Group」
14. 【XGBoost Sampling】What is the sampling method of XGBoost? 「Ant Group」
15. 【Binary Classification Algorithm Selection】What binary classification algorithms do you know? Alternatively, why use LightGBM instead of Random Forest, Logistic Regression, or XGBoost? 「Baidu」
16. 【Bias-Variance Decomposition】Which aspect (variance or bias) do GBDT and Random Forest respectively address, and why? 「ByteSeed」
17. 【Tree Model Hyperparameter Tuning】What are some hyperparameter tuning techniques for tree models? 「Ant Group」
18. 【Tree Model Hyperparameter Selection】How to choose the depth and number of trees for tree models? 「JD.com」
19. 【Feature Importance】How does XGBoost determine feature importance? How is the Gini index calculated? How does an NN model determine importance? 「ByteDance, Tencent」
20. 【Ensemble Model AUC Improvement】Why is the AUC improvement of ensemble models not significant compared to single models? 「Meituan」

**L4 Optimization and Diagnostics**

1. 【GBDT Parallelization】How is GBDT parallelized? 「ByteDance」
2. 【LightGBM vs. XGBoost Comparison】What optimizations does LightGBM have compared to XGBoost and GBDT? What are their main differences? Including model structure, histogram algorithm, block-wise parallelization, acceleration principles, and differences in parallelization. Do they belong to boosting or bagging? In what scenarios should LightGBM be chosen, and in what scenarios should XGBoost be chosen? 「JD.com, Baidu, Tencent, Ant Group」
3. 【LightGBM Parallelization】How does LGBM achieve parallelization? 「Ant Group」
4. 【XGBoost Training Acceleration】The training process of XGBoost is relatively long. What methods do you have to shorten its training time? 「Meituan」
5. 【Causal Forest vs. Random Forest】What is the difference between Causal Forest and traditional Random Forest? 「Baidu」
6. 【Random Forest Variant Optimization】Have you considered using variants of Random Forest for algorithmic-level adaptive optimization? 「Baidu」

## Probabilistic Models

**L2 Principle Understanding**

1. 【KL Divergence】Introduce KL Divergence. 「Alibaba」

## Other Machine Learning

**L3 Implementation and Application**

1. 【KL Divergence】What forms of KL estimation exist? 「ByteDance」
2. 【Optimization Algorithms】What do you know about intelligent optimization methods? 「JD.com」
3. 【Information Theory】How to understand from the perspective of the information bottleneck? 「Baidu」
4. 【Causal Inference】1. Explain the difference between causal inference and machine learning. 2. When only observational data is available, how to estimate causal effects? Introduce methods like PSM, DR-learner, etc. 「Pinduoduo, Meituan」
5. 【Graph Neural Networks】What does SAGE stand for in GraphSAGE? What is its difference from GAT and GCN? 「Alibaba」
6. 【Plane Extraction】Methods and principles of plane extraction: Least Squares, RANSAC. What is the difference between the two? What do you think is the difference between RANSAC and Least Squares? 「Baidu」
7. 【Time Series】What time series prediction models do you know and have used? Please discuss your understanding of time series machine learning models. 「JD.com, Meituan」
8. 【Machine Learning Fundamentals】Are you familiar with traditional machine learning algorithms? Do you understand related concepts in machine learning? 「JD.com, Ant Group」
9. 【Weight Allocation】Explain how weights are allocated. 「Ant Group」
10. 【Hybrid Methods】Are you trying to combine traditional methods with learning? 「Baidu」
11. 【Generative Models】What is the calculation formula for the score in Score matching? 「Alibaba」
12. 【Matrix Factorization】Introduce the principle of SVD and how to determine the latent vector dimension? 「Tencent, Alibaba」
13. 【Comprehensive Modeling】Based on the VRP problem, examine modeling for a series of new scenarios. Machine learning algorithm: Choose a familiar algorithm for examination. What are the methods for handling missing values? Dual objectives? In-depth project questioning. A written test question. 「ByteDance」
14. 【Robustness】How to enhance robustness through algorithms? How to improve model robustness through sampling or augmentation? 「JD.com」

# Deep Learning Fundamentals

## Neural Network Fundamentals

**L0 Insufficient Context (Difficulty TBD)**

1. 【Insufficient Context】What is it, what is the distillation objective? 「ByteDance」

**L1 Basic Cognition**

1. 【Loss Function and Activation Function】Write the formulas for sigmoid and softmax. What is the classification loss function for multi-class classification (combined with Softmax)? Please write the loss function. 「Baidu, Tencent, Tencent Hunyuan, Alibaba」
2. 【Deep Learning Model Overview】What other deep learning models are you familiar with? Please list and briefly explain. 「Pinduoduo」
3. 【Activation Function and FFN】Overall structure of DNN, what are the activation functions for the output layer? What is the purpose of FFN (Feed-Forward Network)? What is its dimensionality? Common activation functions for FFN (e.g., ReLU): formulas, usage, and existing issues. What are the common activation functions? Please list and explain. 「JD.com, ByteDance, Pinduoduo, Meituan, Alibaba, Alibaba Tongyi」

**L2 Principle Understanding**

1. 【Adam Optimizer Formula】Are you familiar with optimizers? Adam formula. 「ByteDance」
2. 【CV vs. NLP Comparison】What are the differences and connections between CV and NLP? 「Baidu Wenxin」
3. 【Dropout】Please introduce the principle, function, advantages, and usage location (which layers or structures) of Dropout, and explain the difference between the training phase and the inference phase (can it be used during prediction? Why?). 「ByteSeed, ByteDance, Baidu, Alibaba, Alibaba Tongyi」
4. 【Encoder-Decoder Difference】What is the difference between encoder and decoder? Please introduce encoder and decoder separately. 「Baidu, Tencent」
5. 【FFN and Residual Connection Significance】What is the significance of the FFN layer & shortcut structure? Introduce the FFN block calculation formula? 「ByteDance, Tencent」
6. 【FFN Dimensionality Increase/Decrease Reason】Why does FFN first increase and then decrease dimensionality? 「Tencent」
7. 【GeLU Calculation Formula】Introduce the GeLU calculation formula. 「Tencent」
8. 【LLM Activation Function】Which activation functions do various LLMs use? 「Tencent Hunyuan」
9. 【NumPy Matrix Operations】Do you understand the principles of NumPy matrix operations? 「Baidu」
10. 【Pooling Method】How is pooling finally done, average pooling or sum pooling? 「Meituan」
11. 【Sigmoid Issues in MLP】Why isn't sigmoid used as the activation function in MLP? What are the problems? 「Alibaba」
12. 【Softmax Function】Hand-write the softmax function; How are Softmax and cross-entropy loss calculated? What about binary cross-entropy? How to solve exponent overflow during Softmax calculation? What is the formula to prevent data overflow? Introduce the principle, function, and implementation of the Softmax function. Compare the differences between Softmax and Sigmoid, and explain under what circumstances Softmax can replace Sigmoid? 「JD.com, ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba」
13. 【Swish Calculation Formula】Introduce the Swish calculation formula. 「Tencent」
14. 【Cross-Entropy and Softmax Relationship】Why is cross-entropy loss often used together with Softmax? 「JD.com」
15. 【All-Zero Initialization Problem】In neural networks (e.g., MLP), if all weights are initialized to 0, what will happen? Why? What will the training result be? 「JD.com, ByteDance, Baidu, Tencent Hunyuan」
16. 【Forward Propagation】How is forward propagation done? 「Alibaba」
17. 【Parameter Sharing】How to distinguish between soft sharing and hard sharing? 「Meituan」
18. 【Parameter Count Calculation】How to calculate the model parameter count? 「JD.com」
19. 【Residual Connection】What is a residual? What is the function of residual connections? 「JD.com, ByteDance, Ant Group」
20. 【Residual Connection Function】Why do deep networks need residual connections? 「JD.com」
21. 【Reasons for Deep Learning Development】Traditional neural networks and machine learning were proposed as early as the 70s and 80s. Why do you think they have only matured or even developed so rapidly now? What factors caused this? 「Meituan」
22. 【End-to-End Learning】What exactly is end-to-end? 「ByteDance」
**L3 Implementation and Application**

1. 【DropPath】Are you familiar with DropPath? 「ByteDance」
2. 【Embedding Principle】Explain the principle of embedding in PyTorch. How is it implemented at a low level? 「JD.com」
3. 【Encoder and Scaling】Can't the Encoder just scale the data or model parameters? Discuss the necessity of scaling. 「Tencent Hunyuan」
4. 【FFN Widening Considerations】Is widening the FFN as simple as just making it wider? What needs to be considered? 「Baidu」
5. 【FFN Structure and SwiGLU】FFN Structure and SwiGLU: 1. How many layers does a typical FFN have, and what is the non-linear transformation in the middle? What are the advantages of using SwiGLU now? 2. Handwrite the SwiGLU function; what are the advantages of the SwiGLU activation function compared to GeLU? 3. Provide the calculation formulas for: a GLU block using GeLU, an FFN block using a GLU linear gating unit, and a GLU block using Swish. 「ByteDance, Meituan, Tencent」
6. 【LoRA Initialization and Update】LoRA Initialization and Update: 1. During LoRA initialization, B is typically initialized to 0 and A is randomly initialized (e.g., Gaussian distribution), making the initial ΔW=BA=0, so the model equals the original model at the start of training. Why is this initialization important? What would happen if A were initialized to all zeros and B randomly, or if B=0 (i.e., B initialized to 0 but A is non-zero)? 2. How are the A and B matrices in LoRA initialized and updated? 「ByteDance, Baidu, Meituan」
7. 【MLP Implementation】Handwrite an MLP implementation using PyTorch. Follow-up: How would you modify this MLP for use on images? 「ByteDance, Ant Group」
8. 【MoE vs. Dense Comparison】MoE vs. Dense Comparison: 1. What are the benefits of MoE compared to Dense? 2. Explain Dense models and MoE models separately, and their differences. When working on a business task, how do you choose between a dense model and an MoE model? 「Tencent Hunyuan, Ant Group」
9. 【MoE Architecture】Explain the MoE (Mixture of Experts) architecture, including its advantages and disadvantages, differences from Dense models, routing mechanism (Router design), calculation of the load balancing loss, and its characteristics and strengths. 「ByteDance, Meituan, Ant Group, Alibaba」
10. 【nn.Module Inheritance】Why call super() when inheriting from nn.Module? What class should a custom model inherit from? 「Baidu Wenxin」
11. 【RMSNorm】Handwrite an RMSNorm layer. 「Meituan」
12. 【Sampled Softmax】Introduce sampled softmax. 「Meituan」
13. 【Softmax Numerical Stability】What if the e^x in softmax exceeds the float range? 「Tencent Hunyuan」
14. 【Reason for Division in softmax】Why divide when we already have softmax? 「Ant Group」
15. 【ViT Parameter Count Calculation】Hands-on: Write a function to calculate the parameter count of a ViT. Define your own inputs (number of layers, dimensions, etc.) and output the total model parameters. 「ByteDance Seed」
16. 【Two-Layer Neural Network】Hands-on: Implement a two-layer neural network, requiring you to define the parameter matrices and implement forward and backward propagation (calculate gradients yourself). 「ByteDance Seed, Alibaba」
17. 【Binary Classification Network Implementation】Handwrite a binary classification network using PyTorch. 「Meituan」
18. 【Cross-Entropy Implementation】Handwrite the code for cross-entropy. 「Alibaba」
19. 【Task-Shared Experts】How do you determine whether to use task-shared experts? 「Baidu」
20. 【Optimizer Selection and Adjustment】What optimizers are you familiar with? Under what circumstances would you adjust the optimizer for Adagrad or Adam? 「Tencent」
21. 【Feed-Forward Layer Implementation】Hands-on: Use NumPy to implement a feed-forward layer for a neural network: a four-layer fully connected network with 2-3 activation functions and a loss function. 「Meituan」
22. 【Impact of Parameter Sharing】What is the impact of using the same matrix? 「Baidu」
23. 【Parameter Initialization and Neuron Parameters】In a click-through rate estimation scenario, input x, label y (click or not), using DNN for fitting. What are the parameter initialization methods for the trained model? What parameters are in a neuron (w, b)? Can both matrices a and b be initialized with Gaussian? What do the k1 and b parameters control respectively? 「Meituan, Ant Group, Alibaba」
24. 【Backpropagation】Manually implement and derive the backpropagation process for a neural network. Include the BP algorithm, gradient calculation, and propagation. 「Pinduoduo, Baidu, Tencent, Tencent Hunyuan」
25. 【Multi-Class Training】Handwrite a neural network for multi-class training. 「MiniMax」
26. 【Loss Function Selection】What loss function would you use? 「Meituan」
27. 【Maximum Likelihood Estimation】How do you understand "Maximum Likelihood Estimation" (MLE) in the context of deep learning loss functions? 「Alibaba」
28. 【Module Structure】Can you introduce the structure of the two modules you designed in detail and explain their roles? 「ByteDance」
29. 【Model Architecture Design】What is the specific architecture of the model and why was it designed this way? 「JD.com」
30. 【Residual Connection】What problem does the residual connection solve? Details of residual term processing? 「ByteDance, Meituan」
31. 【Residual Connection and Layer Normalization Order】Residual connection and Layer Normalization order: a(x)+LayerNorm(x) or LayerNorm(x+a(x))? Why choose this way? 「Ant Group」
32. 【Residual Connection Initialization】Are you familiar with weight initialization for layers with residual connections? 「ByteDance」
33. 【Summation Operation】Where in deep learning do we encounter summing over the first axis? 「Alibaba Tongyi」
34. 【Temperature Parameter】Principle of the temperature parameter; 「JD.com」
35. 【Neural Network Layer Operators】What operators are in each layer? 「Baidu」
36. 【Computational Graph】Construction of computational graphs, dynamic graphs vs. computational graphs. 「Baidu」
37. 【Difference Between Training and Inference】Difference between training and inference? 「Baidu」
38. 【Training Process】Process of algorithm model training? 「Alibaba」
39. 【Design Purpose】What problem does this design fundamentally solve? 「ByteDance」
40. 【Output Dimension】What is the dimension of the output vector? 「Meituan」
41. 【Channel Attention Mechanism Implementation】You mentioned there's an automatic channel attention mechanism inside. How is it implemented? 「ByteDance」
42. 【Reparameterization Trick】Principle of the reparameterization trick? 「Baidu」
43. 【Number of Gates】Do you think we can do without two gates? 「Meituan」
44. 【Purpose of Gating Mechanism】What problem was the gating mechanism proposed to solve? 「Alibaba Tongyi」
45. 【Source of Non-Linearity】What provides the non-linearity? 「ByteDance Seed」

**L4 Optimization and Diagnostics**

1. 【LoRA Implementation】Hands-on LoRA implementation. A link to the problem was sent via email on the spot, on a separate page from the interview. 「Alibaba Tongyi」
2. 【Mixup and Affn】Hands-on: Briefly wrote about mixup and affn, also content about rankmixer. 「Meituan」
3. 【MMoE Expert Convergence】How to solve the phenomenon in MMoE where output features become identical and expert parameters eventually converge? 「Baidu」
4. 【MoE Implementation】Hands-on MoE implementation. 「ByteDance」
5. 【MoE Polarization】Multi-expert network polarization problem. 「Alibaba」
6. 【Online Softmax】Explain the difference between Online Softmax and regular Softmax, the reason for its application, and how its numerical stability is handled. Also, handwrite an implementation of Online Softmax. 「ByteDance, Alibaba」
7. 【RankMixer Motivation】Why create rankmixer? 「Meituan」
8. 【Softmax C++ Implementation】Implement a CPU-based C++ version of Softmax, using templates. 「Baidu」
9. 【Low-Rank Decomposition】In what situations do you think a matrix is suitable for low-rank decomposition? 「JD.com」
10. 【Parameter Initialization and Loss Function】What happens if all parameters are 0? What about 1? What's the difference in training effect between a model with parameters set to 1 and a normal model? For this scenario, introduce the optimizers you know. What loss function would you choose? Why choose BCE? Why can't MSE be used? Code: Maximum product subarray? 「Ant Group」
11. 【Hands-on Various Modules】Hands-on: IOU, NMS, forward convolution, pooling, BN, ResNet, FCN, multi-head attention. 「Tencent」
12. 【Orthonormal Basis Constraint】How to make the output vector y of an input vector x, after passing through one or more fully connected layers, lie in a subspace whose basis is as close as possible to an orthonormal basis? 「Tencent」
13. 【Chain Rule and Matrix Derivative】Find the partial derivative: y=f(C); C=AB; A is input, B is parameter, f is activation function, y is output. Given that the partial derivative of y with respect to C is P, find the size of the partial derivative matrix of y with respect to B: A[m,k]; B[k,n]; C[m,n]; P[m,n] 「Alibaba」
## CNN

**L1 Foundational Knowledge**

1.  **【CNN Basics】** 1. Introduce the structure and advantages of CNNs. 2. Explain the concept of the receptive field. 「Pinduoduo, Tencent」

**L2 Principle Understanding**

1.  **【CNN Applications】** Can CNNs be used for language modeling? 「JD.com」
2.  **【CNN Model Variants】** What are some models based on CNNs, and what are their differences? 「Pinduoduo」
3.  **【Image Preprocessing】** Why resize images to multiples of 28? 「Baidu」
4.  **【Vanishing Gradient】** Why might vanishing gradients occur in convolutional networks? 「Baidu」
5.  **【Skip Connections】** How are feature maps fused in skip connections? 「Baidu」
6.  **【Lightweight Networks】** What are some classic lightweight networks? 「Tencent Hunyuan」

**L3 Implementation & Application**

1.  **【CNN vs. ViT Comparison】** The computational process of CNNs, the computational process of ViT, what are the differences between CNNs and ViT? Where is each effective? What are the differences between Transformer and traditional CNNs, and what are the advantages? 「ByteDance, Ant Group」
2.  **【SENet】** How does SENet enhance features? Explain its working principle and state whether you have observed the results of SENet. 「JD.com, Alibaba」

**L4 Optimization & Diagnostics**

1.  **【Convolution Implementation & ResNet】** Handwrite the implementation process of 2D convolution (cannot use APIs, must write the sliding window logic). Hand-code the torch series: ResNet (Deep Residual Network) principle and code implementation (based on PyTorch). 「ByteDance, Tencent」

## RNN & Sequence Models

**L2 Principle Understanding**

1.  **【LSTM vs. GRU Comparison】** The structure of LSTM, the problems it solves, and its differences from GRU. Specifically includes: 1. How does LSTM solve the RNN vanishing gradient problem through gating mechanisms (forget gate, input gate, output gate) and cell state? 2. The simplified structure of GRU compared to LSTM (reset gate, update gate) and their differences in parameter count, computational efficiency, and performance. 3. The causes of RNN vanishing gradients (activation function derivative < 1, long time steps causing multiplicative effects) and the mitigation principles of LSTM/GRU. 「Baidu, Meituan」
2.  **【Sequence Modeling Methods】** What are common sequence modeling methods? Including but not limited to: RNN, LSTM, GRU, Bidirectional RNN, Attention Mechanism, Transformer, CNN (e.g., TCN), Graph Neural Networks (e.g., GNN for sequences), etc., and briefly describe their characteristics. 「Alibaba Tongyi」

**L3 Implementation & Application**

1.  **【LSTM Discrete Feature Handling】** LSTM discrete feature handling: How does LSTM handle discrete features in projects (e.g., embedding layers, one-hot encoding, feature engineering)? 「Meituan」
2.  **【Bidirectional RNN Implementation】** Bidirectional RNN implementation: The structure of BiGRU, the specific implementation of the bidirectional process (concatenation of forward and backward hidden states), and the difference between bidirectional and reconstruction processes. 「JD.com」
3.  **【Sequence Modeling & Temporal Understanding】** Sequence modeling and temporal understanding mechanisms: Includes the differences between LSTM and Transformer; long-term and short-term memory mechanisms (how to achieve short-term, medium-term, long-term memory); methods to solve sequence temporal problems; other sequence modeling methods besides LSTM (e.g., GRU, Transformer, TCN, etc.); how models understand time (positional encoding, time steps, gating mechanisms, etc.). 「JD.com, ByteDance, Baidu」

**L4 Optimization & Diagnostics**

1.  **【Transformer for Time Series Forecasting & Long Sequence Modeling】** 1. How to combine time series forecasting and Transformer? 2. What do you know about long sequence modeling (e.g., simtwintwinv2)? 「Alibaba」

## Transformer & Attention

**L0 Insufficient Context (Difficulty TBD)**

**Insufficient Context**

1.  Interleaved RoPE in 3, explain in detail. 「ByteDance」
2.  Hand-code decodelayer 「Alibaba」
3.  What is MHA2? 「Baidu」
4.  Which library is Transformer based on? 「Baidu」
5.  Think from the perspective of QKV calculation method? 「Ant Group」

**L1 Foundational Knowledge**

1.  **【Attention Function】** What role can the attention mechanism play? 「Tencent」
2.  **【Attention Formula】** Write the attention formula. 「JD.com」
3.  **【QKV Concepts】** Classic QKV? 「ByteDance」
4.  **【Self-Attention Basics】** Introduce self-attention. 「Baidu」
5.  **【Transformer/Bert/GPT】** Introduce Transformer/Bert/GPT 「Tencent」
6.  **【Transformer Knowledge】** Since we mentioned Transformer, are you familiar with it? 「ByteDance」
7.  **【Transformer Overview】** Briefly describe the overall structure and working principle of the Transformer model. 「ByteDance Seed, ByteDance, Baidu, Tencent」
8.  **【Transformer Architecture Overview】** Introduce the Transformer architecture. 「Baidu, Alibaba」
9.  **【Positional Encoding Necessity】** Why use positional encoding? 「Alibaba」
10. **【Attention Mechanism】** Explain the attention mechanism in Transformer? 「ByteDance Seed」
11. **【Attention Calculation】** How is attention calculated? 「JD.com」

**L2 Principle Understanding**

1.  **【Add & Norm】** The Add&Norm module in Transformer, how is it specifically done? 「Tencent Hunyuan」
2.  **【Attention Mask】** What is the purpose of the Attention Mask? How is it implemented? How is the mask added in the Decoder, and what is the purpose? What needs to be noted when predicting the next word (mask mechanism)? What are the differences between the multi-head attention mechanisms in the Encoder and Decoder? Is their attention globally visible? How do the masks differ? Do they perform consistently? 「JD.com, ByteDance, Baidu, Alibaba」
3.  **【Attention vs Self-Attention】** The difference between Attention and self-attention? What is the functional difference between Self-Attention and Cross-Attention? Please compare with other attention mechanisms and state which type of attention Qwen uses. 「Baidu, Alibaba」
4.  **【Attention Complexity】** What is the time and space complexity of Attention? Why does the time cost increase rapidly as the sequence length grows? What is the time complexity of MHA? 「ByteDance Seed, ByteDance, Tencent」
5.  **【Attention Mechanism Details】** Details of the Transformer architecture (Attention mechanism). 「Tencent Hunyuan」
6.  **【Attention Scaling Reason】** What is the calculation process of self-attention in Transformer? Why scale (divide by √d_k) the dot product result before softmax? Can we divide by d_k? Can we divide by other numbers? Are there equivalent methods? 「JD.com, ByteDance Seed, ByteDance, Pinduoduo, Baidu, Baidu Wenxin, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
7.  **【Encoder-Decoder Interaction】** In the Decoder's causal attention, where do Q, K, V come from respectively? What are the differences between the Transformer decoder and encoder? Where do q, k, v come from in cross attention? How do the Encoder and Decoder interact? 「ByteDance, Tencent Hunyuan」
8.  **【Encoder-Decoder Differences & Mask】** What are the main differences between the encoder and decoder in Transformer, and why is masking done? 「JD.com, ByteDance」
9.  **【FFN Dimension】** Why is FFN typically 4×dim? 「JD.com」
10. **【Multi-Head Attention Advantages】** Advantages of MHA? What is the role of Multi-Head Attention in Transformer? 「JD.com, Baidu Wenxin」
11. **【QKV Roles】** In the Transformer architecture, what are the respective roles of the Q, K, V matrices? 「ByteDance」
12. **【Reason for Different K and Q】** Why use different K and Q, why can't the same value be used? 「Tencent Hunyuan」
13. **【Self-Attention Principle & QKV】** What is Attention, how is it calculated? Please explain the specific implementation of Multi-Head Attention (MHA), as well as the calculation process, formula, and principle of Self-Attention, how does it solve long-range dependency problems? Explain the implementation principle of Self-Attention, why is it divided into Q, K, V three vectors? Explain the mechanism of Self-Attention, with further questions. Why divide the attention score by the square root of d, and what are the advantages of multi-head attention over single-head attention? How are QKV specifically designed? What are they, and what are the differences? 「JD.com, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent Hunyuan, Alibaba, Alibaba Tongyi」
14. **【Softmax & QKV Mechanism】** Can you first introduce the Softmax function? Then talk about the Transformer model as a whole, especially the QKV (Query, Key, Value) mechanism inside, can you explain this process in detail? 「Alibaba」
15. **【Transformer vs LSTM】** LSTM can capture long-term dependencies, how does Transformer solve this problem? 「ByteDance Seed」
16. **【Transformer vs RNN】** What are the advantages of Transformer compared to RNN? Please explain from a fundamental principle perspective why Transformer can replace RNN, and explain the differences and advantages of the two. 「JD.com, Meituan, Ant Group, Alibaba」
17. **【Transformer Advantages & Attention Motivation】** What are the advantages of Transformer compared to other deep learning models (e.g., MLP)? What problem does the Attention mechanism aim to solve? 「Meituan, Tencent」
18. **【Transformer Pros and Cons】** Pros and cons of Transformer? 「Tencent Hunyuan」
19. **【Transformer Sources of Inspiration】** Which elements in Transformer are borrowed from previous work? 「Alibaba Tongyi」
20. **【Transformer Layer Structure】** What is the structure of a Transformer layer? Please explain which components its forward calculation includes, and describe the Transformer architecture and Transformer Block. 「ByteDance Seed, ByteDance」
21. **【Transformer Parallelization】** Please discuss how Transformer achieves parallel computation. 「Tencent Hunyuan」
22. **【Transformer Overall Structure】** Please describe the structure of Transformer in detail, including its overall architecture, various components (such as self-attention mechanism, multi-head attention, positional encoding, feed-forward neural network, layer normalization, residual connections, etc.) and their roles, and explain the composition and workflow of the encoder and decoder. 「JD.com, Pinduoduo, Meituan, Tencent, Ant Group」
23. **【Transformer Architecture & Variants】** Transformer and its variants 「ByteDance」
24. **【Transformer Component Insights】** The role of Transformer, decoder mask, multi-head attention, self-attention mechanism, which part are you most insightful about? 「Alibaba」
25. **【Positional Encoding】** Why use sine-cosine positional encoding (sin_cos)? 「Alibaba」
26. **【Positional Encoding Necessity】** Why does Transformer need positional encoding? The input sequence already has a sequential order, why add position embedding? How does this help the model understand relative positions? Explain Transformer and positional encoding. 「JD.com, ByteDance, Pinduoduo, Baidu」
27. **【Positional Encoding Comparison】** Compare commonly used positional encoding methods? 「Tencent」
28. **【Multi-Head Attention Motivation】** Can you explain the motivation for Transformer using the multi-head attention mechanism? 「Tencent Hunyuan」
29. **【Core Mechanisms & Modules】** What are the core mechanisms and core modules of Transformer? 「JD.com, ByteDance」
30. **【Residual Connections】** Where are residual connections used in Transformer? 「Ant Group」
31. **【Attention vs MLP Computation Comparison】** How does the computation of Attention compare to MLP? 「Baidu」
32. **【Attention Complexity】** What is the computational complexity of the self-attention mechanism? Please provide its formula and explain the complexity. 「ByteDance」
33. **【Attention Mechanism & Multi-Head Attention】** Introduce the attention mechanism in Transformer, including: 1. Basic concepts of the attention mechanism, formula (Q, K, V) and intuitive understanding, why divide by √dk, why subtract max_x (numerical stability), the process after Softmax multiplied by V. 2. The difference and role between self-attention and cross-attention. 3. The structure of Multi-Head Attention: how to split heads, how to concatenate, advantages of multiple heads (why single head is insufficient), physical meaning of attention scores, weights in the attention layer. 4. Masked attention: the mask form of causal self-attention, the role of masked attention. 5. The forward process of Transformer and the input/output shapes at each step. 「JD.com, ByteDance Seed, ByteDance, Baidu, Baidu Wenxin, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
34. **【Attention Mechanism Details】** How is the attention mechanism specifically done? State the attention calculation formula, what is the impact of removing softmax? 「Ant Group, Alibaba」
35. **【Temperature Coefficient Role】** What is the role of the temperature coefficient t? What other application scenarios does the temperature coefficient have? 「ByteDance」
36. **【Number of Linear Layers】** How many linear layers are there in Transformer? 「Ant Group」
37. **【Scaling Factor Reason】** Why divide the attention score matrix QK^T by sqrt(dk)? Also explain which core problems Transformer solves compared to RNN and CNN in terms of long-range dependencies, parallel computation, and expressive power. Simultaneously explain the structural differences between Encoder and Decoder and their respective applicable scenarios. 「JD.com, ByteDance, Baidu, Meituan, Tencent, Alibaba, Alibaba Tongyi」
38. **【Self-Attention & Cross-Attention】** Self-attention cross-attention? 「Baidu」
39. **【Self-Attention & Multi-Head Attention Applicable Scenarios】** What are self-attention and multi-head attention respectively suitable for? 「Tencent」
40. **【Self-Attention Mechanism】** What is the self-attention mechanism in Transformer? Please introduce its process. What is the output of Transformer self-attention? 「Baidu, Ant Group」
41. **【Self-Attention Mechanism Detailed Explanation】** Self-attention mechanism (Self-Attention) 22: Explain the self-attention mechanism (Self-Attention) in Transformer in detail, and elaborate on its calculation process and advantages. Please explain the self-attention mechanism in more detail. The mathematical logic of the self-attention mechanism? 「JD.com, Meituan, Alibaba Tongyi」
42. **【Decoder KV Source】** Where do the K, V matrices at the decoder come from? 「Alibaba」
**L3 Implementation and Application**


1. **Attention Variants**  
   What are the variants of Attention? Please introduce their principles. 「Baidu, Tencent Yuan」
2. **Comparison of Attention Variants**  
   Introduce the subsequent developments of multi-head attention, including the differences between MHA, MQA, GQA, and MLA; what is Grouped-Query Attention? Please compare these four attention mechanisms. 「ByteDance, Baidu, Tencent Yuan, Ant Group, Alibaba Tongyi」
3. **Limitations of Traditional Attention**  
   What are the limitations of traditional Attention? 「Tencent Yuan」
4. **Mathematical Essence of Attention**  
   What is the mathematical essence of Attention? What is the essence of Attention in the Transformer? 「Alibaba」
5. **Attention Scaling Factor**  
   In the Multi-Head Attention of the Transformer, why is the attention score divided by √d_k (or √d) during computation? Please answer from two perspectives: one is to explain how dividing by √d_k prevents numerical overflow/underflow in softmax, and the other is to explain its relationship with variance stability. At the same time, please provide the attention formula and explain the role of softmax. 「JD, Meituan, Tencent, Tencent Yuan, Alibaba」
6. **Feature Extraction Issues in Decoder**  
   What problems can the Decoder structure encounter in feature extraction? 「ByteDance」
7. **Features of DiN Attention**  
   What are the features of DiN attention? 「JD」
8. **Advantages of Encoder-Decoder Architecture**  
   In which scenarios does the Encoder-Decoder architecture (such as T5) have an advantage? 「ByteDance」
9. **LoRA Formula**  
   What is the formula for LoRA, how is it initialized, and why? 「Tencent」
10. **LoRA Initialization**  
    What is the principle of LoRA? How are matrices A and B initialized? Have you explored other initialization methods? 「Tencent」
11. **Principles and Drawbacks of LoRA**  
    Why is LoRA done? Introduce its principles and drawbacks. 「JD」
12. **Comparison of LoRA Variants**  
    What are the differences compared to standard LoRA? 「JD」
13. **Differences Between MHA, MQA, and GQA**  
    1. What is the principle of GQA (Grouped-Query Attention)? How is it implemented?  
    2. Explain the differences between MHA, MQA, and GQA, as well as their differences in inference efficiency and memory usage.  
    3. Introduce Multi-Query Attention. 「ByteDance, Baidu, Tencent Yuan, Alibaba」
14. **Parameter Count of MHA**  
    How many parameters are involved in the computation of multi-head attention? 「Alibaba」
15. **Complexity and Tokenization of MHA**  
    Derive the time and space complexity of multi-head attention. Underlying details: How does tokenization work? 「Alibaba」
16. **Implementation of MHA**  
    1. Write MHA code from scratch.  
    2. Write multi-head attention (MHA) from scratch using PyTorch. 「JD, ByteDance Seed, ByteDance, Tencent, Ant Group, Alibaba」
17. **Problems with Multi-Head Attention**  
    What are the issues with Multi-Head Attention? 「Tencent Yuan」
18. **Padding Mask in Attention Score Calculation**  
    How is padding masked during the calculation of attention scores? 「Tencent Yuan」
19. **Pre-Norm vs Post-Norm**  
    What is the order of modules like FFN in the Transformer? What are the design differences between Pre-Norm and Post-Norm? 「ByteDance, Tencent」
20. **QKV Matrix Sharing**  
    Can the three matrices Q, K, and V be the same? 「Baidu」
21. **RoPE Positional Encoding**  
    1. What is the principle, core idea, and role of RoPE (Rotary Positional Encoding)?  
    2. What is 2D RoPE? How does it differ from 1D RoPE? Why does RoPE positional encoding work? 「ByteDance, Meituan, Tencent」
22. **Scaled Dot-Product Attention**  
    1. Write attention: Why is the scale divided by √dk instead of dk?  
    2. Why does attention need to be scaled (divided by √dk)? What happens if it is not scaled? Why choose to divide by √dk instead of other values? In the multi-head attention mechanism, does √dk need to change? Please introduce the formula for Scaled Dot-Product Attention in the Transformer architecture and explain the core role of dividing by √dk. 「ByteDance, Pinduoduo, Baidu, Meituan, Ant Group」
23. **Implementation of Self-Attention**  
    1. What are the core operators in the Attention mechanism? Please write a simple pseudo-code for a Self-Attention module using PyTorch and explain the role of each operator.  
    2. Implementation of Attention operators.  
    3. Write self-attention from scratch, requiring the use of matrix multiplication. 「Baidu, Tencent, Alibaba」
24. **SwiGLU**  
    What does SwiGLU fusion reduce? 「Ant Group」
25. **Transformer and Attention**  
    Discuss the parallelization of the Transformer; what are the differences between the attention in the encoder and decoder; why is the attention score divided by sqrt{d_k} during computation? 「Tencent, Ant Group, Alibaba Tongyi」
26. **Comparison of Transformer with RNN/LSTM**  
    Please explain the core idea of the Transformer model (self-attention mechanism) and analyze its advantages and potential challenges in handling long sequence data compared to RNN/LSTM. 「Ant Group」
27. **Transformer Forward Process**  
    If you were to walk through the entire process from an input sentence to the output, how would you connect the embedding, positional encoding, attention, and FFN? 「ByteDance」
28. **Parameters and Computation in Transformer**  
    Where are the parameters distributed in the Transformer, and which part has the largest number of parameters? Which part has the highest computational cost, and why? 「Meituan」
29. **Transformer Architecture and Reinforcement Learning**  
    Introduce the architecture of the Transformer (principles of attention, other components of the model, and their respective roles), models and classifications in reinforcement learning (differences between on-policy and off-policy and examples), and the principles of reinforcement learning. 「JD」
30. **Variants of Transformer Architecture**  
    Introduce the variants of the Transformer architecture (advantages and disadvantages of encoder-only, decoder-only, and encoder-decoder models, and examples of each). How is the Encoder implemented? What are the differences between the Encoder and Decoder? 「ByteDance Seed, ByteDance, Baidu, Alibaba」
31. **Mainstream Transformer Models**  
    Introduce the mainstream Transformer-based model architectures. 「Tencent」
32. **Positional Encoding**  
    What are the commonly used positional encoding methods in the Transformer? Please list and briefly explain them. Further questions: Besides sine and cosine, what else? Have you heard of LLaMA? How is positional encoding done in recommendation systems? Introduce positional encoding in the Transformer, including its role, common methods (sine positional encoding, learnable positional encoding, rotary positional encoding RoPE, etc.), and their principles. Compare the advantages and disadvantages, particularly explaining why relative positional encoding is better than absolute positional encoding, and the principles and implementation of RoPE. 「ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
33. **Limitations of Single-Head Attention**  
    What are the limitations of single-head attention? In which aspects might the model be limited if only single-head attention is used? 「Tencent, Tencent Yuan」
34. **Parameter Count Calculation**  
    How is the parameter count of the Transformer calculated? Which layers have parameters? Please provide a method for parameter estimation. 「JD, Baidu, Meituan, Tencent Yuan」
35. **Causal Masked Attention Implementation**  
    Write the forward propagation code for scaled dot-product attention with a causal mask from scratch. 「ByteDance」
36. **Variants of Multi-Head Attention**  
   Compare ordinary multi-head attention (MHA) with GQA in terms of balancing speed and performance. Provide a detailed explanation of the differences between MHA, MQA, GQA, and MLA, including their principles and formulas, and analyze their impact on inference speed (first-token latency, generation speed). Are you familiar with other attention mechanisms (such as Flash Attention)? 「ByteDance, Baidu, Tencent, Alibaba」
37. **Implementation of Multi-Head Attention**  
   Write the multi-head attention mechanism (MHA) from scratch, including the implementation of self-attention and positional encoding, using numpy. Explain the advantages and implementation methods of multi-head attention. Implement multi-head self-attention. 「ByteDance Seed, Pinduoduo, Baidu, Meituan, Tencent, Tencent Yuan, Alibaba, Alibaba Tongyi」
38. **Multi-Head Attention Mechanism and Tensor Shapes**  
   How is the multi-head attention mechanism implemented in the Transformer? Please describe the input and output, the self-attention computation process, the definition and computation of Q, K, V, and the changes in tensor shapes (including dimension changes). What is the difference between `view` and `reshape`? 「ByteDance, Pinduoduo」
39. **Multi-Scale Attention**  
   What is multi-scale attention? 「ByteDance」
40. **Safe Softmax Implementation**  
   Write a safe softmax implementation from scratch. 「Alibaba」
41. **Performance Issues of Transformer**  
   What are the performance issues of the Transformer? 「Baidu」
42. **Masked Attention**  
   Introduce the Transformer and how masked MHA is handled. What masks are there in the Transformer? Have you read the latest large model papers? 「Meituan, Alibaba, Alibaba Tongyi」
43. **Complex Number Representation in RoPE**  
   Why is rotation represented using complex numbers? 「Meituan」
44. **Time Complexity Analysis of Transformer**  
   What is the computational complexity of the Transformer? Why is it O(n^2) for sequence length and O(d) for hidden dimension? Which step is the main contributor? 「JD, Tencent」
45. **Avoiding Attention Focus on a Few Items**  
   How can you avoid the attention mechanism focusing only on a few items? 「ByteDance」
46. **Application of Attention Mechanism in Multimodal Tasks**  
   Please explain the role of the attention mechanism in multimodal tasks. 「ByteDance」
47. **Attention Focusing Mechanism**  
   Attention focusing mechanism: Why does this make the model more focused, and how is it implemented? 「ByteDance」
48. **Role of Temperature Coefficient and Distillation**  
   What is the role of the temperature coefficient? What distributions do high and low temperatures learn during distillation? 「ByteDance」
49. **Temperature Control Mechanism in Transformer**  
   Temperature control mechanism in the Transformer. 「Alibaba Tongyi」
50. **Comparison of Sparse/Local Attention with Full-Sequence Native Attention**  
   What are the differences between sparse/local attention and full-sequence native attention? 「ByteDance」
51. **Scaled Dot-Product Attention**  
   Please explain the parallelization mechanism in the Transformer and the specific implementation steps of multi-head attention (Multi-Head Attention), as well as why the dot product results need to be scaled (i.e., divided by the square root of dk) when calculating attention scores. 「ByteDance, Tencent, Tencent Yuan」
52. **Order of Self-Attention and Cross-Attention**  
   Why does the backbone in the project use self-attention first and then cross-attention? 「Baidu」
53. **Self-Attention and Residual Connections**  
   Write self-attention from scratch, and then ask: In the "Attention is all you need" paper, besides the attention computation of Q/K/V, what is another key step? 「ByteDance」
54. **Application of Self-Attention in Audio-Video Processing**  
   Please explain the application of the self-attention mechanism in audio-video processing. 「ByteDance」
55. **Self-Attention Mechanism**  
   Write the self-attention mechanism (MHA) from scratch. 「Tencent」
**L4 Optimization and Diagnostics**

1. **[AdaLN]** How does AdaLN work, and why is the injection of t done using AdaLN? 「Tencent HunYuan」
2. **[Attention Optimization]** What are the optimization directions for attention? What are the current mainstream optimization directions for Multi-Head Attention? What optimization methods are there under each direction? 「Tencent HunYuan, Alibaba Tongyi」
3. **[Understanding and Quantizing Attention]** How to understand attention itself, and why is attention often more difficult to quantize than weights? 「Ant Group」
4. **[Cross-Attention]** Usage of cross-attention. What are q, k, and v in cross-attention? Code: MCG model, similar to cross-attention. Implement Cross Attention from scratch. 「Baidu, Tencent HunYuan, Alibaba」
5. **[KV Cache MHA Implementation]** Implement MHA with KV cache from scratch. 「Baidu」
6. **[MHA Token Mixing]** Implement MHA token mixing from scratch. 「ByteDance」
7. **[MHA and RoPE]** Implement MHA + RoPE. Implement Rotary Position Embedding (RoPE). 「ByteDance, Meituan」
8. **[MHA Implementation]** Implement MHA with a causal mask, and discuss the computational complexity. Implement Multi-Head Attention (with Mask) from scratch. Implement Multi-Head Self-Attention (PyTorch or TensorFlow) from scratch. Implement MHA and discuss scenario questions. Explain the role of `contiguousO` in Multi-Head Attention. 「ByteDance, Baidu, Meituan」
9. **[MQA/GQA/MLA]** Implement GQA. Implement MQA. What do MQA, GQA, and MLA optimize, respectively? Implement MQA and GQA from scratch and explain the benefits of Multi-Query Attention. Discuss PLE, MMoE, and the principle of LoRA. Discuss MHA and GQA. Can KV Cache still be used when there is a lot of traffic, and how? Discuss TRPO and PPO. 「JD, ByteDance, Baidu, Tencent, Tencent HunYuan, Alibaba」
10. **[Qwen Attention Implementation]** Implement the Qwen series from scratch. 「JD」
11. **[RankMixer]** Introduce the RankMixer structure and compare its advantages over the Transformer structure. 「ByteDance」
12. **[RoPE Derivation]** Derive RoPE. 「Pinduoduo」
13. **[TokenMixer]** TokenMixer related: 1. Introduce TokenMixer and discuss its advantages and disadvantages compared to Transformer. 2. How is TokenMixer specifically implemented? What is the difference between TokenMixer and MMCN? 3. Why wasn't a 20M TokenMixer used? 「Tencent」
14. **[Transformer Decoder Implementation]** Implement a Transformer Decoder from scratch. 「ByteDance Seed」
15. **[Transformer Encoder]** Describe the structure of the Transformer encoder and implement it from scratch. 「ByteDance, Meituan」
16. **[Transformer Complexity and Acceleration]** Transformer complexity and acceleration: 1. What is the computational complexity of the Transformer self-attention process? Time complexity and space complexity. 2. What works do you know that reduce the training time complexity? 3. What acceleration methods do you know? Which large models use linear attention, and how is it specifically implemented? 4. What major improvements did DeepSeek make to the Transformer? 「ByteDance, Tencent, Ant Group, Alibaba」
17. **[Transformer Implementation]** Implement Transformer from scratch. 「Pinduoduo, Baidu, Alibaba Tongyi」
18. **[Transformer Attention Mechanism]** Comprehensive questions on the Transformer attention mechanism: 1. Introduce Transformer components: attention (excluding dk layernorm, rmsnorm, ffn, swiglu, MoE, LoRA, and initialization), GQA. 2. Introduce several variants and improvement methods of MHA. 3. Introduce FlashAttention. 4. Introduce long sequence attention. 5. Implement the core code of Multi-Head Self-Attention (MHA); implement the MHA module and optimize it to MGA; implement the multi-head attention mechanism, including softmax and numerical overflow handling; write pseudo-code for self-attention (predict the fourth token using abc, given feature dimensions and number of heads). 6. Discuss whether multi-head attention can improve computational efficiency and derive it. 7. In multi-round dialogue tasks for Agents, what are the limitations of attention? 8. If QK becomes the same matrix, what impact will it have, and how can it be addressed? 「JD, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Tencent HunYuan, Alibaba, Alibaba Tongyi」
19. **[Conflicts and Design of Multiple Loss Functions]** In the project, will using different loss functions cause conflicts, and why are these loss functions used? Explain each loss function. 「Meituan」
20. **[Linear Attention Complexity Reduction and Implementation]** How does linear attention (LinearAttention) reduce complexity from O(N^2) to O(N)? Implement linear attention from scratch. 「ByteDance」
21. **[Stacking Self-Attention and Cross-Attention Layers]** Write the stacked self-attention and cross-attention layers from a paper and explain their roles. 「JD」
22. **[Optimizations for Long Sequence Attention]** What methods are there to reduce the computational complexity of attention in long sequences? List and categorize them. One method is FlashAttention; explain its technical differences from other methods. 「ByteDance, Baidu, Tencent, Alibaba」

**L5 Comprehensive and Cutting-Edge**

1. **[OneTrans vs RankMixer]** What are the advantages and disadvantages of OneTrans compared to RankMixer? 「ByteDance」
2. **[Attention Mechanism Implementation]** Implement attention mechanism variants: 1) MHA/MQA/GQA compatible version, set parameters in `init` for Tongyi Wannxiang data; 2) Implement MLA; 3) Introduce LoRA into the linear transformation layers of Q, K, V in MultiHeadAttention; 4) Design an efficient attention implementation to reduce time/space complexity. 「JD, ByteDance, Tencent, Alibaba Tongyi」

## Normalization and Activation

**L0 Insufficient Context (Difficulty to be Determined)**

1. **[Insufficient Context]** Ask if I am familiar with: RMS norm, layer norm, activation functions (used in LLava), q-former, qk norm, RoPE, SwiGLU. 「Baidu」

**L1 Basic Understanding**

1. **[Role of Normalization]** What is the role of normalization in deep learning? 「JD」

**L2 Principle Understanding**

1. **[BatchNorm Principle and Process]** BatchNorm principle, training and testing logic, learnable and non-learnable parameters, and statistics acquisition. Variants: 1) How are the learnable parameters (scaling and shifting parameters) in BN obtained? How are the mean and variance calculated across which dimensions? 2) Explain the BN module, training, and testing logic. 3) What are the mean and variance in BN during training and inference? How are the mean and variance obtained during training and inference? 4) Introduce the principles, methods, and training of BatchNorm and LayerNorm, and explain the significance of BN layers and their learnable and non-learnable parameters. 「ByteDance Seed, ByteDance, Baidu, Alibaba」
2. **[Dimensions of BN and LN]** Dimensions of BN and LN: Given a three-dimensional matrix bsz×seq_len×dim, on which dimensions do BN and LN operate, respectively? 「JD」
3. **[Position of Normalization]** Is normalization placed before or after the activation function? What are the benefits of placing it before? 「Baidu」
4. **[BN Application in Images]** How is BN used in images? 「JD」
5. **[Comparison of Normalization Techniques]** Differences between layer normalization (LN) and RMS normalization? Differences between LN and batch normalization (BN)? 「ByteDance」
6. **[Overview of Normalization Techniques]** What normalization techniques are there, and what are their roles? 「ByteDance Seed」
7. **[Normalization Differences and Selection]** Which normalization techniques are used in CNNs and Transformers, respectively? The role of LN and residual connections, can Transformers use BN? Differences in normalization between image and text domains. 「JD, ByteDance, Baidu, Meituan, Alibaba」
8. **[Activation Functions and Gradient Issues]** Activation functions and gradient issues: Why does ReLU alleviate the vanishing gradient problem? Introduce common activation functions, and explain why sigmoid can lead to vanishing or exploding gradients. What activation functions are commonly used in LLMs? 「Baidu, Meituan, Alibaba」
**L3 Implementation and Application**


1. **Normalization and Activation**
   1. Implementation and comparison of normalization layers: 1. Implementing BatchNorm (training/inference), including the calculation of cumulative mean and variance; How to implement BN in TensorFlow? 2. Implementing LayerNorm (formula and implementation); Implementing RMSNorm; Implementing Softmax. 3. Differences between BN and Dropout during training and inference? Differences in BN training and inference calculations in CNNs? 4. Principles, differences, and use cases of LayerNorm and BatchNorm? Why do Transformer and LLM use LN instead of BN? Explain from the characteristics of NLP/CV tasks, variable sequence length, and training stability. 5. Consequences of using BN in NLP with varying sentence lengths? 6. Differences between Pre-LN and Post-LN? Impact on training stability and convergence speed? Which is more suitable for recommendation tasks? 7. Differences between layer normalization and column normalization in Transformers? Why can't it be placed after LayerNorm? 8. Which type of layer normalization is used in different LLM models? 「JD, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Tencent HunYuan, Ant Group, Alibaba, Alibaba TongYi」

**L4 Optimization and Diagnosis**


1. **DeepNorm** Please explain the idea behind DeepNorm and provide its code implementation. Requirements: Explain the principles, formulas, relationship with Post-LN, and how it improves training stability. 「Tencent HunYuan」
2. **Online Softmax** Implement online softmax. Requirements: Implement the online softmax algorithm, explain its principles and advantages (such as numerical stability, reduced memory access). 「ByteDance」
3. **Comparison of RMSNorm and LayerNorm** What are the main differences between RMSNorm and LayerNorm? Why do large models (like GPT) prefer RMSNorm? Please provide detailed implementations for both (standard Transformer and large models), and explain the optimization points and reasons for the improvement of RMSNorm over LayerNorm. 「ByteDance, Baidu, Meituan, Tencent HunYuan」
4. **Normalization Code Implementation** Implement RMSNorm and explain/Implement LayerNorm and explain/Implement BatchNorm and explain/Implement a Decoder block; Code question: Implement layernormalization; Implement RMSNorm. Requirements: Write the code and explain the principles, including formulas, parameters, and calculation steps. 「ByteDance, Baidu」
5. **Normalization Position Design** What are the differences in common normalization position designs, and how do these differences affect training stability and performance? Compare the advantages and disadvantages of Pre-LN, Post-LN, Sandwich-LN, etc., and explain how to choose in Transformers. 「ByteDance」
6. **Gradient Calculation in Normalization** Confusing points: Differences in gradient calculation between LayerNorm and BatchNorm during training? Please analyze the differences in gradient calculation, including the process of deriving the mean and variance, and the impact of these differences on training stability and performance. 「Alibaba」

## Training Stability

**L0 Insufficient Context (Difficulty to be determined)**

**Insufficient Context**

1. What impact does this have on training stability? 「Meituan」
2. What are some possible solutions? 「Baidu」

**L1 Basic Understanding**


1. **Training Trend** Does the training trend gradually increase or decrease? 「Alibaba」

**L2 Principle Understanding**


1. **Impact of Batch Size** What are the differences between large and small batches? Please analyze the impact of batch size on training. 「ByteDance」
2. **Distillation vs. Training Stability** What is the difference between model distillation and training stability? Please explain the differences. 「Tencent」
3. **Importance of Parameter Initialization** Why are different parameter initialization methods used? Why is parameter initialization important? Please explain the importance of parameter initialization. 「JD, ByteDance」
4. **Noise Introduction** Does it introduce noise? Please explain the problem of noise introduction. 「Meituan」
5. **Consequences of Not Decaying Learning Rate** What are the consequences of not decaying the learning rate? Please explain the consequences of not decaying the learning rate. 「ByteDance」
6. **Definition of Small Learning Rate** How small is considered a small learning rate? Please define the standard for learning rate size. 「Ant Group」
7. **Learning Rate Adjustment** How should the learning rate be adjusted at this point? Please explain the methods for adjusting the learning rate. 「Alibaba」
8. **Impact of Small Random Initialization** What happens if both A and B are initialized with small random values? Please analyze the impact of small random initialization on the model. 「Baidu」
9. **Impact of Weight Size** What phenomena occur when weights are too large or too small? Please analyze the impact of weight size. 「ByteDance」
10. **Vanishing and Exploding Gradients** What are vanishing and exploding gradients? Please explain their causes, fundamental reasons, solutions, and mitigation methods. 「JD, ByteDance, Meituan, Alibaba, Alibaba TongYi」
11. **Necessity of Gradient Clipping** What happens if gradient clipping is not performed? Please explain the necessity of gradient clipping. 「Tencent」
12. **Risk of Model Degradation** Does it lead to model degradation? Please explain the risk of model degradation. 「ByteDance」
13. **Training Process and Loss Function Parameters** Can you explain the training process and the meanings of the parameters in the loss function? Please explain the training process and loss function parameters. 「Ant Group」
14. **Impact of Training Stability on Performance** What is the impact of training stability on performance? Please analyze the impact of training stability on model performance. 「Tencent」
15. **Importance of Evaluation Loss** Why is evaluation loss more important than training loss during training? Please explain the importance of evaluation loss. 「JD」
16. **Overfitting and Underfitting in Large Models** How do you determine overfitting and underfitting in large models? Please explain the methods for determining overfitting and underfitting. 「Alibaba」
17. **Overfitting and Generalization** If the model fits the ground truth at every step, does it mean the generalization is poor? Please explain the relationship between overfitting and generalization. 「Baidu」
18. **Gradient Propagation in Long Sequences** Does a very long sequence lead to a very long gradient propagation chain? Please explain the issues with gradient propagation in long sequences. 「ByteDance」

**L3 Implementation and Application**


1. **Dropout and Overlapping IDs** If there is overlap between some IDs, should dropout be applied? 「ByteDance」
2. **Handling Loss Spikes** Have you encountered loss spikes? How do you solve them? 「Meituan, Ant Group」
3. **Solving Loss Not Decreasing** What should you do if the loss does not decrease during training? 「Alibaba」
4. **Loss Tugging Phenomenon** Have you observed the loss tugging phenomenon? 「Tencent HunYuan」
5. **Controlling Loss Calculation Range** How do you ensure that only the necessary part of the loss is calculated? 「Alibaba」
6. **Reasons and Solutions for Loss Instability** What are the possible reasons for loss instability (oscillation) during training, and how do you diagnose and optimize it? Especially when the validation loss oscillates during fine-tuning Qwen, what are the possible reasons? 「ByteDance, Ant Group, Alibaba」
7. **Optimizer Comparison** Why is Adam mostly used for training large models instead of SGD, and what are the differences between the two? 「JD」
8. **Types of Optimizers** What types are there, such as SWA? 「ByteDance Seed」
9. **Parameter Range Degradation** Does a large range lead to degradation? 「ByteDance」
10. **Gradient Continuity in Online Learning** If the model outputs a point at one moment and immediately performs backpropagation based on that point, will it cause the gradients at time T-1 and T to be disconnected? 「ByteDance」
11. **Balancing Weights of Different Loss Terms** (Follow-up) How do you balance the weights of different loss terms? 「Tencent」
12. **Reasons for Multiple Loss Design** Why did you use multiple losses such as MSE + Contrastive Loss + KL Divergence in your project? 「Tencent HunYuan」
13. **Learning Rate and Batch Size Adjustment** How should the learning rate be set? How should the learning rate and batch size be adjusted? 「Alibaba」
14. **Adjustments for Training Small Models** What changes are needed when training small models? 「Tencent」
15. **Methods to Solve Polarization** Besides dropout, what other methods can be used to solve polarization? 「JD」
16. **Principles of Gradient Checking** What are the principles of gradient checking? 「Tencent」
17. **Mitigating Vanishing and Exploding Gradients** How do you mitigate vanishing and exploding gradients when training deep models (such as Transformers, large models)? Please explain using specific methods (such as residual connections, layer normalization, gradient clipping, initialization strategies, etc.). 「ByteDance Seed, Baidu, Tencent, Alibaba」
18. **Methods to Stabilize Gradients** What methods can be used to make gradients more stable? 「ByteDance」
19. **Experimental Tricks for Model Performance Improvement** What experimental tricks do you know for improving model performance (gaining points)? 「Baidu」
20. **Problems with Stacking Multiple Layers of Transformers** What problems can arise when stacking multiple layers of Transformers? 「ByteDance」
21. **Catastrophic Forgetting** What is catastrophic forgetting? Explain from both the model and external perspectives. Can auxiliary tasks improve the main task without causing catastrophic forgetting? Causes and solutions for overfitting and catastrophic forgetting during fine-tuning. 「Tencent, Ant Group, Alibaba TongYi」
22. **Reasons for NaN in Training** What are the possible reasons for NaN during model training? 「Alibaba」
23. **Diagnosing Non-Convergence in Training** What should you do if the model does not converge during training? 「JD」
24. **Adjusting Auxiliary Loss Coefficients** How do you adjust the coefficients of auxiliary loss? 「Baidu」
25. **Overfitting and Underfitting** What is overfitting? How do you determine and mitigate overfitting? What are the causes and solutions for underfitting and loss oscillation? Additionally, please explain the differences and applicable scenarios of BN and LN, as well as the issues of gradient explosion, residual connections, and model parameter initialization. 「Pinduoduo, Tencent, Alibaba」
26. **Prioritizing Diagnostics for Overfitting and Validation Metrics** If the training loss continues to decrease, but the validation metrics do not improve or even get worse, what should you prioritize in your diagnostics? 「ByteDance」
27. **Methods to Mitigate Overfitting** What are some common methods to mitigate overfitting during model training or fine-tuning? Please list multiple methods. Besides learning rate decay, what other optimization strategies or tricks are commonly used to prevent overfitting and improve generalization in training deep neural networks? 「ByteDance, Meituan, Ant Group」
**L4 Optimization and Diagnosis**

1. **Loss Design and Adaptive Weighting** How is the loss designed in the project, and do you know some methods for adaptively adjusting loss weights? **Meituan**
2. **PCGrad** Introduce PCGrad, how effective is it, and why does it produce such effects? **Meituan**
3. **Solving Collapse Issues** How to solve collapse issues? **ByteDance**
4. **Multi-task Loss Balancing** Multi-task loss weighting: uncertainty weighting / GradNorm / DWA, their respective applicable scenarios. How to handle significant differences in multi-task losses? Including methods for balancing multi-task losses, handling regression loss dominance during training, and how to consider loss weights. **ByteDance, Baidu, Meituan, Tencent, Tencent HunYuan**
5. **Solving Multi-task Conflicts** How to handle task conflicts/trade-offs when a single model covers multiple tasks? **Ant Group**
6. **Solving Overfitting in Multi-modal Models** Please provide an example of how you solve overfitting in multi-modal models. **Ant Group**
7. **Common Optimization Challenges in LLM Training** What are the common optimization challenges during LLM training? **ByteDance Seed**
8. **Mitigating Polarization** How to mitigate polarization? **Baidu**
9. **Gradient Explosion Analysis** If gradient explosion occurs in a certain layer of attention, how should the cause be analyzed? **ByteDance**
10. **Model Capacity and Training Diagnosis** How to determine whether the poor performance after stacking parameters is due to the model's bound or the training method? **Baidu**
11. **Knowledge Distillation Implementation** Write down knowledge distillation. **ByteDance**
12. **Trade-off Between Training Smoothness and Computational Resources** Is the smoothness gained from computational resource expenditure worth it? **ByteDance**
13. **Improving Training Strategies** Do you think there are any improvements that can be made to current training strategies? **ByteDance Seed**
14. **Load Balancing Loss Function** How to solve load balancing issues by modifying the loss function? **Ant Group**
15. **Solving Seesaw Phenomenon** How to solve the seesaw phenomenon? **Tencent**
16. **Handling Premature Convergence** In large models, whether using reinforcement learning or SFT, if you hope the model can learn to classify 100,000 images but it converges after 50,000 steps, what should you do? **Alibaba**

## Representation Learning

**L1 Basic Understanding**

1. **Overview of Contrastive Learning** What is contrastive learning? What is its purpose? **Baidu, Ant Group**

**L2 Principle Understanding**

1. **Embedding Initialization** How to initialize new embeddings? **Ant Group**
2. **Contrastive Learning Loss Function** What is InfoNCE Loss? Please write down its formula and briefly explain its principle. **JD, Baidu, Alibaba**
3. **Applications of Representation Learning** What are the uses of latent embeddings obtained after the encoder? **ByteDance**
4. **Physical Meaning of Representations** What is the physical meaning of representations? **Alibaba**

**L3 Implementation and Application**

1. **Methods to Smooth Embedding Distribution** What methods can be used to make the embedding distribution smoother? **ByteDance**
2. **Contrastive Learning** Introduce the idea of contrastive learning, common paradigms (symmetric structures like SimCLR, asymmetric structures like BYOL, SimSiam), and common methods (such as MoCo). Explain contrastive loss functions (InfoNCE, Triplet Loss, etc.) and similar loss functions. Discuss the need for positive and negative samples and their construction methods, and the importance of negative samples and solutions when the cost of constructing negative samples is too high. **JD, ByteDance, Pinduoduo, Tencent HunYuan, Ant Group, Alibaba, Alibaba Tongyi**

**L4 Optimization and Diagnosis**

1. **Applications of Contrastive, Self-supervised, and Transfer Learning in Audio-visual Representation Learning** Please explain the applications of contrastive learning, self-supervised learning, and transfer learning in audio-visual representation learning. Contrastive learning: using positive and negative sample pairs to learn discriminative representations, such as the application of SimCLR and MoCo on video frames or audio segments. Self-supervised learning: learning features from unlabeled audio-visual data by designing pretext tasks (such as rotation prediction, temporal order prediction, masked reconstruction), the advantage is that it does not require manual labeling and can be pre-trained on a large scale. Transfer learning: transferring pre-trained models (such as those trained on ImageNet or AudioSet) to downstream audio-visual tasks (such as action recognition, speech emotion analysis) through fine-tuning or feature extraction to adapt to new tasks. **ByteDance**

## Generative Models

**L2 Principle Understanding**

1. **Comparison Between GAN and VAE** What are the advantages of GAN compared to VAE? Please compare them in terms of generation quality, training stability, and mode coverage. **ByteDance Seed**
2. **Principle of VQ-VAE** Introduce the principle of VQ-VAE (Vector Quantized Variational Autoencoder), including its core components (such as encoder, decoder, vector quantization layer, prior distribution) and the training process. **Baidu**
3. **Loss Function of Diffusion Models** What is the loss function of diffusion models? Please derive and explain its meaning, which usually includes the variational lower bound (ELBO) or simplified mean squared error loss. **Tencent**

**L3 Implementation and Application**

1. **Instability and Mode Collapse in GAN Training** Why is GAN model training unstable? Variations: - How to solve the problem of single output results (mode collapse)? - How is the generator trained, and what are the training strategies? **JD, ByteDance Seed, ByteDance**
2. **Why VAE is More Mainstream** Why is VAE more mainstream? **Tencent HunYuan**
3. **Comparison of Autoencoder Variants** What are the principles and differences of AE, VAE, and VQ-VAE? Variations: - What components are included in the VAE loss? Please write down the VAE training loss. - What loss function is used in VQ-VAE, and what is the training process? - How does VQ-VAE compare to VAE, or discrete vs. continuous features? **Tencent HunYuan, Alibaba**

**L4 Optimization and Diagnosis**

1. **Applications of Generative Adversarial Networks in Audio-visual Generation** Please explain the application of generative adversarial networks in audio-visual generation. **ByteDance**
2. **VQ-VAE Related Issues** VQ-VAE related issues: 1. Write down the pseudo-code for VQ-VAE. 2. In VQ-VAE, some codes in the codebook are rarely used, how to solve this? **Alibaba**
3. **Parameter Settings in Diffusion Language Models** In diffusion language models, how to set the block size, decoding steps, and decoding threshold? How to determine when to stop, and what optimizations have been made? **Tencent**
4. **Trends in Generative Model Architectures** Do you think there will be more Encoder-Decoder structured generative models in the future? **Tencent**

## Other Deep Learning

**L3 Implementation and Application**

**Other Deep Learning**

1. What are the main structures of mixup and affn? **Meituan**
2. Which deep learning frameworks have you used, and what are their respective advantages and disadvantages? **Alibaba**
3. Are you familiar with rankmixer? Please introduce its effects. **ByteDance**
4. What is your understanding of tokenmixer, and what are its main benefits? What is the ideal structure? **ByteDance**
5. Adversarial attacks, untargeted attacks, and targeted attacks **Meituan**
6. Have you studied model fusion? **Tencent**
7. Discuss variational mode decomposition (VMD) and spatiotemporal networks (VAE). **Baidu**
8. Please explain the application of meta-learning in few-shot learning for audio-visual data. **ByteDance**
9. Please explain the application of graph neural networks in modeling relationships in audio-visual data. **ByteDance**
10. Please explain the application of multi-task learning in audio-visual processing and its advantages. **ByteDance**

# Large Language Models and NLP

## Pre-training and Architecture

**L0 Context Insufficiency (Difficulty to be Determined)**

**Context Insufficiency**

1. What is the specific structure of BR166? **Alibaba Tongyi**
2. How does cross solve complexity issues? **ByteDance Seed**
3. What is the structure of dpsk? **Alibaba**
4. How is `n` implemented (commonly used RoPE variants, sliding window attention, sparse attention; Qwen uses YaRN and window attention to extend context)? **Alibaba Tongyi**
5. What are the differences between pSeek (Qwen uses GQA+SwiGLU+RM SNorm, very similar to the LLaMA architecture, but with better support for Chinese training data and tokenizer; DeepSeek only uses MoE/M LA architecture, and the Qwen series are mainly dense models)? **Alibaba Tongyi**
6. How is the number of `P` determined? **Baidu**
7. Why does the LMS failure occur? **Tencent**
8. Why must large models model this distance? **ByteDance**
9. Why is it widely used in LLaMA2/3? **ByteDance**
10. Why do ordinary models perform poorly? **Baidu Wenxin**
11. Why is opd needed? **Tencent**
12. Introduce large models. **Alibaba**
13. What is the relationship with LLMs? **Alibaba**
14. Common eight-part questions about large models. **Ant Group**
15. Details of large model training. **Alibaba Tongyi**
16. Have there been any changes in the main encoding methods? **JD**
17. How are the training units and precision performance? **JD**
18. What problem does it solve with the KV Cache? **Meituan**
19. What is the significant impact on performance, the latest Qwen? **Tencent**
20. Data, objectives, and decoding methods? **Meituan**
21. What is the model structure? **Alibaba**
22. What is your understanding of specific experts? **Baidu**
23. How can large models be made to handle and understand? **ByteDance**
**L1 Basic Understanding**


1. **[Full Name of GPT]** What is the full name of GPT? 「Meituan」
2. **[LLaMA3 Context Length]** What is the context length of LLaMA3? 「Tencent」
3. **[LLaMA Activation Function]** What is the activation function used in LLaMA? 「ByteDance, Meituan」
4. **[Definition of MHA]** What is MHA? 「Baidu」
5. **[Qwen3]** Have you seen any leaks about Qwen3? 「Ant Group」
6. **[Transformer Original Paper Structure]** How many encoders and decoders are there in the original paper? 「Baidu」
7. **[Advantages of LLMs]** What are the advantages of large models (LLMs)? 「ByteDance, Baidu, Tencent Hunyuan」
8. **[Disadvantages of LLMs]** What are the disadvantages of large models (LLMs)? 「ByteDance, Baidu, Tencent Hunyuan」
9. **[Overview of LLMs]** Please introduce the basic concepts, characteristics, and development history of large models (LLMs). Give a brief introduction to large models (LLMs). 「JD, ByteDance Seed, ByteDance, Baidu, Tencent Hunyuan, Alibaba」
10. **[Model Usage Experience]** Which AI base models have you used? Which open-source large language models have you followed? Which model do you use the most? 「JD, ByteDance Seed, Meituan」
11. **[Model Parameter Count]** What do the numbers 175B, 60B, 540B, etc., after large models (LLMs) represent? What do the numbers 7B, 13B, 70B, etc., in the parameter count of large models essentially represent? 「ByteDance, Baidu, Tencent Hunyuan」
12. **[Model Structure Learning]** Have you studied the model structure of large models? 「Alibaba」
13. **[Definition of Language Model]** What is a language model? 「JD」
14. **[Project Model Structure]** What is the large model structure used in your project? 「ByteDance」
15. **[BERT vs. BART]** What are the differences between BERT and BART? 「Ant Group」
16. **[BERT vs. Beam Search]** Do you understand BERT and beam search? 「ByteDance」
17. **[BERT vs. GPT vs. T5]** Please explain in detail the core differences between BERT, GPT, and T5, including their model architectures (such as BERT's encoder-only, GPT's decoder-only, T5's encoder-decoder), training methods (such as BERT's MLM and NSP, GPT's autoregressive language model, T5's span corruption), and the specific use of masks (such as BERT's random masking, GPT's causal masking, T5's sentinel tokens). 「ByteDance, Baidu, Tencent」
18. **[BERT vs. LLM]** What are the differences between BERT and LLM? 「ByteDance」
19. **[Introduction to BERT Model]** Introduce the BERT model: architecture (Transformer encoder-only), principles (bidirectional attention, pre-training + fine-tuning), input representation (token/segment/position embedding), pre-training tasks (MLM and NSP). 「JD, Baidu, Meituan, Alibaba」
20. **[BERT Input Embedding]** What embeddings are used as input when using BERT for downstream tasks? 「ByteDance」
21. **[BERT Pre-training]** What are the two pre-training tasks of BERT? What is the role of MLM? Additionally, please explain which parts are included in BERT's embedding layer. 「ByteDance, Meituan, Ant Group, Alibaba」
22. **[Codex and Claude]** Have you studied how Codex and Claude are implemented? What do you think are the differences between Codex and Claude? 「JD, ByteDance」
23. **[Advantages and Limitations of Decoder-only]** What are the significant advantages and limitations of the decoder-only structure? 「Tencent」
24. **[Introduction to LLM Decoder-Only Architecture]** Introduce the LLM Decoder-Only architecture. 「Alibaba」
25. **[DeepSeek]** Have you heard of DeepSeek? 「Baidu」
26. **[Embedding Layer vs. Output Layer]** What are the differences between the embedding layer and the last layer (output layer)? 「Tencent」
27. **[Differences Between Decoder and Encoder]** What are the specific differences between the decoder and the encoder in implementation? 「ByteDance」
28. **[Fluid Framework]** Have you studied the fluid framework? 「Alibaba」
29. **[GME]** Do you know what GME is? 「ByteDance」
30. **[Introduction to GPT-3.5]** Introduce GPT-3.5. 「Baidu」
31. **[GPT vs. BERT]** Compare the structure and parameter count of GPT and BERT. Explain GPT's autoregressive generation mechanism and the fundamental differences with BERT. 「Alibaba, Alibaba Qwen」
32. **[GQA]** What is GQA (Grouped Query Attention)? 「Alibaba Qwen」
33. **[GQA Models]** Which large models use Grouped-query Attention? 「Tencent Hunyuan」
34. **[KV Cache]** How is KVCache calculated, and why is it needed in large model inference? What is KV Cache? Why is KV Cache necessary? Why is KV Cache effective? 「Ant Group, Alibaba」
35. **[Principle of KV Cache]** Please explain the principle and role of KV Cache. 「ByteDance, Alibaba」
36. **[LLaMA Norm Improvements]** What improvements have been made to Norm in LLAMA? 「ByteDance, Meituan」
37. **[Number of FC Layers in LLaMA]** How many FC (fully connected) layers are there in the entire LLaMA? 「Baidu」
38. **[LLaMA Architecture]** What is the architecture of LLaMA? 「Tencent」
39. **[LLaMA Input Length Limitation]** Can the input sentence length of LLaMA theoretically be infinitely long? 「Tencent」
40. **[Understanding of LLM Underlying Principles]** Have you studied the underlying principles of LLMs? 「ByteDance」
41. **[Introduction to LLM Architecture]** Introduce the architecture of large models (LLMs). 「Tencent, Tencent Hunyuan」
42. **[Tendency of LRM and GR]** What are the tendencies of LRM and GR? 「ByteDance」
43. **[Introduction to MoE Architecture]** Introduce the MoE (Mixture of Experts) architecture. 「Alibaba」
44. **[MQA Models]** Which models use Multi-Query Attention? 「Tencent Hunyuan」
45. **[Differences Between NLP and LLM]** What is the biggest difference between NLP and LLM? 「Meituan」
46. **[Perplexity (PPL)]** Do you understand Perplexity (PPL)? How is PPL calculated when using it for filtering? 「Meituan, Tencent」
47. **[Concept and Formula of PPL]** Explain the concept and formula of PPL. 「Meituan」
48. **[Prefill Stage]** What is prefill? 「Alibaba」
49. **[Qwen3-30B-A3B]** What kind of model is Qwen3-30B-A3B? 「Tencent」
50. **[Differences Between Qwen Instruct and Think Models]** What are the differences between Qwen's instruct and think models? 「Tencent」
51. **[Attention Mechanism of Qwen]** What attention mechanism does Qwen use? 「ByteDance」
52. **[Rationale for Using RMSNorm]** Why use RMSNorm? 「Baidu Wenxin」
53. **[Rationale for Using RoPE]** Why use rotational position encoding (RoPE)? 「Alibaba Qwen」
54. **[Principle and Role of RoPE]** Please explain the principle, role, and advantages of RoPE (rotational position encoding) compared to traditional position encoding. 「ByteDance, Baidu」
55. **[Parameters Updated in Transformer Training]** Which parameters are typically updated during the training of large models using Transformer? 「Meituan」
56. **[Comparison of Encoder-only, Decoder-only, and Encoder-Decoder Architectures]** Compare the advantages, disadvantages, differences, and application scenarios of encoder-only, decoder-only, and encoder-decoder models. Which architecture does Alibaba Qwen belong to? 「JD, ByteDance, Baidu, Alibaba, Alibaba Qwen」
57. **[Importance of Code Data]** What is important in the code data phase? 「Tencent」
58. **[Common Position Encoding Methods in Large Models]** What are the common position encoding methods used in large models? What are some extensions (such as RoPE)? 「Baidu Wenxin, Tencent, Alibaba Qwen」
59. **[Overview of Cutting-edge Technologies in Large Models]** Cutting-edge technologies in large models: such as RLHF, MoE, and Prompt Engineering. 「Tencent Hunyuan」
60. **[Relationship Between Parameter Count and Model Capability]** What is the relationship between parameter count and model capability? 「ByteDance」
61. **[Incremental Pre-training]** What does the "incremental" in incremental pre-training specifically refer to? 「Tencent」
62. **[Introduction to Large Models]** Which large models do you know? Please briefly introduce one or two. 「Tencent」
63. **[Advantages of Large Models Over Traditional Models]** How are large models better than traditional models? 「Tencent」
64. **[Principles of Large Models]** Explain the principles of large models. 「Baidu」
65. **[Basic Knowledge of Large Models]** Talk about your understanding of large models (mentioning attention, Transformer, decoder-only structure, SFT, RLHF, DPO, generative recommendation). 「Baidu」
66. **[Training Process of Large Models]** Introduce the training process of large models: pre-training, post-training (including SFT, RL, etc.), and inference. 「ByteDance Seed, Baidu, Baidu Wenxin」
67. **[Mainstream Open-source Model Technical Reports]** Have you read any mainstream open-source model technical reports? 「Ant Group」
68. **[Mainstream Open-source Model Systems]** What are the current mainstream open-source model systems? 「Baidu, Tencent, Tencent Hunyuan」
69. **[Parameter Sharing]** Are the parameters of the input embedding layer and the final output layer shared? 「Baidu」
70. **[Model Comparison]** What are the differences in experience between Claude and GPT/Codex? 「Meituan」
71. **[Purpose of Scaling Up]** What is the purpose of scaling up? 「Tencent」
72. **[Scalability of Model Size]** What scenarios is a 750B model used for? 「Baidu」
73. **[Activation Functions in LLMs]** Which activation functions are used in various LLMs? 「Tencent」
74. **[Catastrophic Forgetting in Large Models]** What is catastrophic forgetting in large models? 「Meituan」
75. **[Understanding of Baidu AI Large Models]** What do you know about Baidu's AI large models? 「Baidu」
76. **[Knowledge Injection Stage]** Which stage, pre-training or fine-tuning, is used for knowledge injection? 「ByteDance, Baidu, Tencent Hunyuan」
77. **[Introduction to Encoding and Decoding]** Introduce encoding and decoding. 「Alibaba」
78. **[Necessity of AR]** Why is AR (autoregressive) necessary? 「Tencent Hunyuan」
79. **[Training Objective of LLMs]** What is the training objective of large models (LLMs)? 「Baidu, Tencent Hunyuan」
80. **[Training Stages of LLMs]** What are the training stages of large models? How do you understand the pre-training and fine-tuning processes of large models? Please explain the differences and procedures of pre-training and fine-tuning. 「ByteDance Seed, ByteDance, Tencent Hunyuan」
81. **[Pre-training Loss]** What loss function is used in pre-training? 「Meituan」
82. **[Calculation of Pre-training Loss]** Do both the prompt and response need to be calculated in the pre-training loss? 「ByteDance, Pinduoduo」
83. **[Types of Pre-training Tasks]** What types of pre-training tasks are there? 「ByteDance Seed」
84. **[Differences from Pre-training]** What are the differences compared to pre-training? 「Alibaba」
85. **[Pre-training Process]** What is the pre-training process like? 「JD」
**L3 Implementation and Application**


1. **[ALiBi Positional Encoding]** Explain the principle of ALiBi (Attention with Linear Biases) positional encoding. **ByteDance**
2. **[Bert Classification]** Using Bert for classification tasks: How is it done? How is the output processed? **ByteDance, Meituan**
3. **[BERT Interpretability]** What are the methods for analyzing BERT's activation of key words? **JD.com**
4. **[BERT Improvement]** How can BERT be improved? **ByteDance**
5. **[BERT Length Limitations]** BERT length-related issues, etc. **Ant Group**
6. **[ChatGLM Architecture]** What is the structure of ChatGLM? Why use GLM-style attention? **Meituan**
7. **[ChatGPT Forward Pass]** What is the complete forward pass process for ChatGPT? **Alibaba**
8. **[Chat Template Comparison]** What are the differences between the chat templates of InternVL and Qwen? **Tencent**
9. **[CKA]** You mentioned using CKA; can you explain how it is calculated? **Tencent HunYuan**
10. **[Decoder-only vs Encoder-Decoder]** In generative large models, why is the Decoder-only architecture typically used instead of the Encoder-Decoder structure? **Tencent**
11. **[Decoder-only Advantages]** Why does ChatGPT use a decoder-only architecture? **Ant Group**
12. **[Decoder-only Architecture]** Why do large models use a Decoder-only architecture? What are the advantages compared to the Encoder-Decoder architecture? **JD.com, ByteDance Seed, ByteDance, Baidu, Tencent, Tencent HunYuan, Alibaba**
13. **[Decoder-only Feature Extraction]** What issues might arise with feature extraction in a decoder-only architecture, and how can they be addressed? **ByteDance**
14. **[Dense vs MoE]** What are the differences between Dense models and MoE models? How do you evaluate the training performance? **Tencent**
15. **[ERNIE Architecture and Training]** What are the differences in the architecture and training strategies of ERNIE? **JD.com**
16. **[GLM5.2 Technical Report]** Have you read the technical report of glm5.2? **Baidu**
17. **[Understanding GLM5.2]** Can you explain your understanding of glm5.2? **Baidu Wenxin**
18. **[Technical Features of GLM Model]** Can you explain the technical features and architecture of the glm model? **Alibaba**
19. **[GPT Implementation Principle]** How is GPT implemented? **ByteDance**
20. **[Evolution of GPT Series]** Can you explain the evolution from GPT-1 to GPT-2 to GPT-3? **Baidu**
21. **[GPT Training and Inference Differences]** What are the differences between training and inference in GPT? **Baidu**
22. **[GQA Modification]** Modify GQA. Please explain the principle of GQA (Grouped Query Attention), the differences from MHA (Multi-Head Attention) and MQA (Multi-Query Attention), and how to modify the model to apply GQA (such as adjusting attention head grouping, sharing key-value pairs). **Tencent**
23. **[GQA Attention Mechanism]** Can you explain GQA? **JD.com**
24. **[KV Cache]** What is the principle of KV Cache? Why is query not cached? What are the basic principles of KV Cache and Flash Attention? How does KV Cache save memory? What are the differences between GQA and MQA? Have you heard of Page Attention? Why is it effective? Does KV cache cause excessive memory usage? How can it be addressed? Please explain your understanding of KV cache. What are the characteristics of the context? Why is KV cache used to optimize the context? **ByteDance, Xiaohongshu, Meituan, Ant Group, Alibaba**
25. **[KV Cache and GQA]** To optimize inference speed, KV Cache is a crucial technology. What is its principle? Why does KV cache only cache K and V, not Q? Why doesn't RNN need KV cache? Why do LLMs need KV cache? Have you heard of KV cache? What is the idea behind GQA? **ByteDance, Tencent, Alibaba**
26. **[KV Cache and Attention Mechanism]** What is the principle of KV Cache? What is the computational complexity of MHA? What are the acceleration methods? How is the size of KV Cache calculated? How is KV Cache implemented? What are the memory optimization methods for KV Cache? What is the relationship between MLA and KV Cache? What is the approximate memory usage of KV Cache for MHA, MQA, and GQA? **ByteDance, Baidu, Tencent, Alibaba**
27. **[KV Cache Dependency]** Which stages strongly depend on KV cache? **Alibaba**
28. **[LLaMA and Decoder-only Architecture]** What is the inference process of Llama2? What improvements have been made to the Transformer in LLaMA compared to ordinary ones? What improvements have been made to the decoder in LLaMA? Why do LLMs use a decoder-only architecture and not the T5 architecture? What is the logic of tensor dimension changes during the complete inference process when the input dimension of LLMs is b, s? **ByteDance, Baidu, Baidu Wenxin, Meituan, Alibaba**
29. **[Long-think Inference Model]** Have you studied the Long-think inference model? Please explain the concept of Long-think models (such as Chain-of-Thought, Self-Consistency, Tree-of-Thoughts), how they enhance complex reasoning capabilities, and typical application scenarios. **Tencent**
30. **[LoRA Principle]** What is the principle of LoRA? Why is ΔW low-rank, and how does it specifically reduce computational requirements? **Pinduoduo**
31. **[Comparison of MHA, MQA, GQA]** What are MHA, MQA, and GQA? What are their respective advantages and disadvantages, applicable scenarios, and differences in terms of inference speed and memory usage? **Baidu**
32. **[Mid Training]** What is the role of mid training? **Baidu**
33. **[MiMo Model]** How much do you know about the MiMo series of models? Please introduce the core ideas, architectural features (such as how text and images are fused), training methods, and representative models (such as Flamingo, BLIP-2) of MiMo (Mixture of Modalities) or similar multimodal models. **ByteDance**
34. **[MLA Principle]** Explain the principle of MLA, including matrix absorption and whether matrix absorption is performed in both the prefill and decode stages. **ByteDance, Tencent**
35. **[MoE]** What is MoE (Mixture of Experts)? How is routing set up? How are experts selected? What are the core advantages of MoE compared to Dense architecture? Why has MoE become mainstream? What are the differences between MoE and Pipeline? What issues can arise during training, and how can they be addressed? At which layer is MoE typically placed? Why is it placed in the FeedForward layer and not the Attention layer? **JD.com, Baidu, Meituan, Tencent, Tencent HunYuan, Ant Group**
36. **[MoE Architecture]** Explain the MoE (Mixture of Experts) architecture, including its basic principles, advantages, and disadvantages, and specifically discuss the implementation of DeepSeek MoE. **JD.com, ByteDance, Baidu**
37. **[MoE Architecture and Routing]** Please provide a detailed explanation of the MoE architecture's operation process, including tensor dimension changes, the specific implementation of routing mechanisms, and the characteristics of MoE. Also, analyze the issues that may arise during routing (such as load imbalance, expert failure) and their solutions. **Tencent, Alibaba**
38. **[MoE Training and SFT Differences]** What are the differences between training MoE and ordinary SFT? **Tencent**
39. **[M-RoPE Positional Encoding]** Introduce M-RoPE positional encoding, including its improvements and advantages over the original RoPE, and whether the low-frequency part corresponds to the time dimension or the spatial xy dimension in implementation. **JD.com, Alibaba**
40. **[Packing vs Padding]** What are the differences between packing and padding during pre-training? What are the advantages and disadvantages of packing, and which one is better? **Alibaba Tongyi**
41. **[Padding Optimization]** How can padding be minimized for data of varying lengths? **Tencent**
42. **[PPL Calculation and Masking]** PPL calculation and masking: What issues are there in the code? **ByteDance**
43. **[PrefixLM vs CausalLM]** What are the differences between PrefixDecoder, CausalDecoder, and Encoder-Decoder? What are the core differences between PrefixLM and CausalLM, and their respective applicable generation scenarios? **Baidu, Tencent, Tencent HunYuan, Alibaba Tongyi**
44. **[Qwen2 Architecture Improvement]** Since you have fine-tuned Qwen2, can you explain the model structure of Qwen2 and the improvements made compared to Qwen1? **ByteDance**
45. **[Qwen2 Configuration Parameters]** Qwen2 configs (a diagram was provided, and the parameters were explained, with extensions based on these parameters, such as the number of generated tokens if the prompt is 32767). **Xiaohongshu**
46. **[Qwen3 FFN]** Qwen3 ffn **ByteDance**
47. **[Qwen3 RoPE]** Qwen3vl positional encoding; What is the principle of Qwen3's RoPE? **ByteDance, Tencent HunYuan**
48. **[Qwen3 Think Mode]** Have you studied the think/non-think mode of Qwen3? **Tencent**
49. **[Qwen3 Series]** Explain Qwen3 and Qwen3-next. **ByteDance**
50. **[Reason for Choosing Qwen3]** Why choose Qwen3? **Alibaba**
51. **[Qwen QKV Bias]** Do you understand how Qwen handles QKV bias? **Tencent**
52. **[Qwen vs DeepSeek]** What are the differences between Qwen and DeepSeek? **Tencent, Tencent HunYuan**
53. **[Qwen and LLaVA]** Do you understand the structure of Qwen? Have you studied Qwen, LLaVA, and other large models? What are their core features? How are they fine-tuned and trained? **ByteDance**
54. **[Qwen Model]** Explain your understanding of the Qwen model. **ByteDance**
55. **[Comparison of Qwen, ChatGLM, and Llama Architectures]** What are the core architectural differences between Qwen, ChatGLM, and Llama? Explain the differences between Qwen and ChatGLM. How does Qwen differ from Llama? What is the structure of the Qwen model, and how does it differ from LLaMA and DeepSeek? What are the similarities and differences between Qwen and models like LLaMA and DeepSeek? Please provide a detailed explanation of the architectural features of the Qwen series of models. Introduce the architecture and training methods of the Qwen series of models. Explain the Qwen architecture. **JD.com, ByteDance, Baidu Wenxin, Meituan, Ant Group, Alibaba, Alibaba Tongyi**
56. **[Comparison of Qwen2.5 and Qwen3]** What are the differences between Qwen2.5 and Qwen3? What improvements does Qwen3 have over Qwen2.5? What architectural improvements have been made to Qwen3? Please provide a detailed explanation and specify the specific improvements over Qwen2.5. **Baidu Wenxin, Tencent, Alibaba Tongyi**
57. **[Qwen Training Packing]** What are the differences between packing and multi-round forms during Qwen training? **Ant Group**
58. **[Comparison of RAG, SFT, and RL]** What are the differences between RAG, SFT, and RL in large models, and what scenarios are they each suitable for? **Alibaba**
59. **[Response Entropy and Thinking Entropy]** In the paper, there are response entropy and thinking entropy. Have you noticed any differences? **Alibaba Tongyi**
60. **[Rewarmup]** What is the impact of using Rewarmup on the performance of large models during initial pre-training? **Tencent HunYuan**
61. **[RoPE]** Write RoPE (Rotary Positional Encoding) by hand; How is the "rotation" characteristic of RoPE explained in the complex domain? **ByteDance**
62. **[RoPE Positional Encoding]** Explain the principle of RoPE (Rotary Positional Encoding), its advantages (such as relative position, extrapolation), and methods for length extrapolation. Compare it with other common positional encodings (such as ALiBi) and discuss the intuitive differences in long context extrapolation. **ByteDance, Meituan, Alibaba, Alibaba Tongyi**
63. **[Scaling Factor]** How is the scaling factor calculated? **Baidu**
64. **[Scaling Paradigm]** What is the main scaling paradigm here? **Tencent**
65. **[Temperature=0 Differences]** Why is there a difference when temperature = 0? **Baidu**
66. **[Top-k Sampling]** Implement the simplest top-k sampling (given logits/probabilities, take top-k and renormalize for sampling), and explain how to handle edge cases. **Pinduoduo**
67. **[Unified Model]** Do you understand unified models, and what are their main limitations? **Tencent HunYuan**
68. **[Context Memory Mechanism]** What is the key to the model remembering the context? **Baidu Wenxin**
69. **[Overview of Mainstream LLMs]** What are the common LLMs, and what improvements have they made? What is the current mainstream open-source large model, and what is its specific architecture? What are the advantages and disadvantages of the latest open-source large models (such as Grok, LLaMA3)? Please list representative LLMs (such as the GPT series, LLaMA, Mistral, Grok), explain their architectural improvements (such as RoPE, GQA, MoE), and provide a detailed analysis of the architectural details of the current mainstream open-source models (such as LLaMA3) (number of layers, attention mechanism, activation function), and analyze the advantages and disadvantages of the latest models (such as performance, efficiency, open-source level). **ByteDance, Tencent, Tencent HunYuan**
70. **[Positional Encoding]** What are the common positional encodings used in large models, and what are their respective advantages and disadvantages? **Baidu**
71. **[Positional Encoding and Long Sequences]** Explain positional encoding and how to implement long sequence encoding. **ByteDance, Meituan**
72. **[Parameter Calculation]** Parameter calculation: How is the "14B" in Qwen-14B calculated? **Alibaba**
73. **[Domain-specific Pre-training]** What is your view on pre-training with domain-specific data, and what effects are expected from continued pre-training? **Ant Group**
74. **[Base Model vs Business Model Differences]** What are the differences between building a base large model and a business-specific large model? **Meituan**
75. **[Incremental Pre-training]** How much data is used for incremental pre-training, and how is the training performance evaluated? **Tencent**
76. **[Model Combination Choice]** Should a large model or a combination of small models be prioritized? **ByteDance**
77. **[History of Large Models]** Which large models and multimodal large models do you know, and how have they evolved? Discuss the evolution of models like Transformer, BERT, GPT, LLaMA, Qwen, and the 01 inference model. **Alibaba Tongyi**
78. **[Overview and Structural Differences of Large Models]** What changes have occurred from Transformer to the current large models? Introduce the large language models and multimodal large models you know, and provide a detailed explanation of the structural differences between these models. **ByteDance, Baidu, Meituan**
79. **[Training Large Models]** How do you train a large model, and do your products use large models? How do you train your own large model? Please describe the complete process of training a large model: data collection and preprocessing, model architecture design (such as transformer), training strategies (distributed training, mixed precision), hyperparameter tuning, evaluation, and iteration. Also, explain how large models are applied in products (such as API calls, fine-tuning deployment). **ByteDance, Baidu, Meituan, Tencent HunYuan**
80. **[Overfitting in Large Models]** How do you determine overfitting in large models? Please explain the signs of overfitting (such as training loss decreasing while validation loss increases), detection methods (such as monitoring validation set performance, using early stopping), and possible mitigation measures (such as regularization, data augmentation, dropout). **Tencent**
81. **[Training and Distillation of Small Models]** What are the training characteristics of small models (such as 8B)? Can you directly distill large models like GPT-5.5, and what issues might arise? Please explain the advantages of small model training (such as lower computational resource requirements, faster inference) and challenges (such as limited capacity), and the issues that may arise during distillation (such as insufficient knowledge transfer, catastrophic forgetting, distribution shift). **Baidu, Ant Group**
82. **[Speculative Decoding]** This position involves speculative decoding. Have you studied this direction? **Tencent**
83. **[Loss Functions and Calculation]** What are the loss functions used in the pre-training and post-training of large models? How is the loss for predicting tokens calculated in large models? Please explain that pre-training typically uses autoregressive language modeling loss (cross-entropy), and post-training (such as fine-tuning) may use cross-entropy or contrastive learning loss, and explain the calculation method of token-level loss (such as taking the negative log of the predicted probability for each token). **Meituan**
84. **[Inference Pipeline]** What is the complete inference pipeline for large language models when a user inputs a query? Please describe the entire process from input preprocessing (tokenization, padding), model forward pass (transformer layer computation), decoding strategies (such as autoregressive generation), to output post-processing (detokenization). **Alibaba**
85. **[Data Packing]** How is data packing performed? **Pinduoduo**
86. **[Data Proportion]** What are the proportions of data from different domains, and the proportions for multi-task learning? **ByteDance Seed**
87. **[Model Optimization Techniques]** What are the main techniques for optimizing models? Please list and explain key technologies, such as model pruning, quantization, distillation, architectural optimization (MoE, GQA), training techniques (FlashAttention, mixed precision), and inference acceleration (vLLM, TensorRT). **Tencent HunYuan**
88. **[Multilingual Adaptation of Models]** How can an English large language model support Chinese? What specific work is needed to localize LLaMA3 to Chinese? Please explain the methods for multilingual adaptation: expanding the vocabulary (adding Chinese tokens), continued pre-training (Chinese corpus), instruction fine-tuning (Chinese instruction data), evaluation, and alignment. For LLaMA3, specific steps include modifying the tokenizer, preparing Chinese pre-training data, and adjusting training hyperparameters. **ByteDance, Alibaba Tongyi**
89. **[Model Comparison]** Comparison of models like DeepSeek and Qwen? **Alibaba**
90. **[Information in Different Layers of Models]** What information is stored in different layers of large models? Please provide a detailed explanation of the types of knowledge typically encoded in different layers (such as syntax, semantics, facts). **Meituan**
91. **[Architectural Differences in Models from Different Vendors]** What are the differences in model scale and architecture choices among different vendors? What are the similarities and differences in the architectural design of current mainstream LLMs (such as Llama, Qwen, ChatGLM)? Why are Decoder-only architectures used instead of Encoder-Decoder architectures like T5? What is the current architecture of large models? Why are current large models mostly Decoder-only, while BERT is Encoder-only? Explain the differences and reasons for this design. What is the main structure of current large models, and using Qwen as an example, explain how Decoder-only architecture large models are constructed? **JD.com, ByteDance, Meituan, Alibaba**
92. **[Comparison of Model Sizes]** Why are the results of 2.5-7B better than 3-8B? **ByteDance**
93. **[Model Scale Expansion]** What is the role of expanding the model scale from 0 to 1 and from 1 to 10? **Baidu**
94. **[Model Selection]** Model selection: When to use BERT models, when to use large models like LLaMA and ChatGLM, and how to choose? What factors are generally considered when selecting a base model? **ByteDance, Baidu, Tencent HunYuan**
95. **[Temperature Parameter]** When calling a large model, if the input is fixed and the temperature is set to 0, why does the output still diverge? **Alibaba**
96. **[Relationship Between Generation and Understanding]** How does understanding help generation? How does generation help understanding? **Tencent HunYuan**
97. **[Knowledge Distillation and Unsupervised Training]** Knowledge distillation and unsupervised sample training? **Tencent HunYuan**
98. **[Sparsity]** Has sparsity been addressed? **Baidu**
99. **[Continued Pre-training]** Have you done continued pre-training? **Pinduoduo**
100. **[Self-selected Large Model Knowledge]** Explain two large model-related knowledge areas you believe you have a good grasp of, whether it's model structure, inference, or training. **JD.com**
101. **[Decoding Strategies]** Decoding strategies for large models. In generative tasks, what are the common decoding methods for decoders? What are the mainstream decoding strategies in the industry for large models? Please list common decoding methods (such as greedy search, Beam Search, Top-k sampling, Top-p sampling, Temperature) and explain their principles and applicable scenarios. **JD.com, ByteDance Seed, Alibaba**
102. **[Performance Improvement in Training]** Large model training: How can model performance be more easily improved? Please list key technologies for performance improvement, such as data quality, model architecture optimization (MoE, GQA), training techniques (learning rate scheduling, gradient clipping), and distributed training strategies. **Baidu Wenxin**
103. **[Training and Inference Process with SFT/RLHF]** Explain the complete process of training and inference for large models, focusing on the specific roles of SFT (supervised fine-tuning) and RLHF (reinforcement learning with human feedback). **Tencent, Tencent HunYuan**
104. **[Setting of Memory Tokens]** How should the length of memory tokens injected into the model be set, and how can it be limited? **Baidu**
105. **[Principles of Language Understanding]** How do these principles support the model's language understanding capabilities? **JD.com**
106. **[Prediction and Fine-tuning]** How does large model prediction work, and why is there a difference in accuracy between large models and standard models? How is fine-tuning done, what is the base model, have you used more advanced models? What are the input features? What are the advantages of large models in specific scenarios? Please explain the inference process of large model prediction (autoregressive generation), the reasons for the differences in accuracy compared to standard models (such as traditional classification models) (such as parameter count, training data, generalization ability), the methods of fine-tuning (full fine-tuning, LoRA, etc.), the choice of base model, the input features (such as tokenized text), and the advantages of large models in complex tasks (such as context understanding, multitask capability). **Tencent**
107. **[Pre-training Loss Implementation]** Pre-training loss: Have you implemented it yourself? **Pinduoduo**
108. **[Pre-training and SFT Loss]** What are the differences between pre-training and SFT loss? **Baidu Wenxin**
109. **[Pre-training and Post-training Objectives]** Technical understanding: What are the differences in constructing training objectives between pre-training and post-training? Please explain the differences between pre-training objectives (such as autoregressive language modeling, masked language modeling) and post-training objectives (such as instruction fine-tuning, RLHF), and their respective purposes (pre-training learns general knowledge, post-training aligns with human preferences). **Baidu Wenxin**
110. **[Pre-training Data Processing]** Pre-training data processing workflow. **Baidu**
111. **[Pre-training Probability Formulas]** What other probability calculation formulas are there during the pre-training stage? **Baidu**
112. **[Pre-training Objective]** Why use next-token prediction instead of MLM? **Baidu**
113. **[Pre-training Strategies]** Besides the ratio experiment strategy, do you have any other strategies (such as learning rate) for pre-training? **ByteDance**
114. **[Pre-training Experience]** Have you done pre-training of models? What pre-training experience can you share? **JD.com**
115. **[Pre-training Evaluation Dimensions]** What are the dimensions of pre-training evaluation? **Pinduoduo**
116. **[Building High-quality Pre-training Corpus]** How do you build a high-quality pre-training corpus? Please explain the sources of the corpus (such as web pages, books, code), the cleaning process (deduplication, filtering low-quality content, privacy protection), data ratios (proportions from different domains), and quality evaluation methods. **ByteDance**
117. **[Pre-training Seesaw Effect]** Does pre-training have a seesaw effect? **Meituan**
118. **[Pre-training Process and Loss]** Explain the training process of large models and the pre-training loss. Please describe the general process of training large models (data preparation, forward pass, loss calculation, backward pass, parameter update), and explain the commonly used loss functions during the pre-training stage (such as cross-entropy loss for autoregressive language modeling). **Meituan**
119. **[Focus of Pre-training Stage]** What is the focus of the pre-training stage? **Tencent**
120. **[Domain-specific Knowledge Injection Strategy]** To make the model learn knowledge from a specific domain or industry, should you use pre-training or fine-tuning? Please analyze the applicable scenarios for both methods: pre-training is suitable for large-scale, general knowledge injection but is costly; fine-tuning is suitable for specific tasks and small-scale knowledge injection but may lead to overfitting. It is recommended to choose based on data volume, computational resources, and target tasks. **ByteDance, Baidu, Tencent HunYuan**
**L4 Optimization and Diagnostics**


1. **[AReaL Core Innovation]** What is the core innovation of AReaL by Ant Group? 「蚂蚁集团」
2. **[bge-m3 Model]** What is the training process, loss design, etc., of the bge-m3 model? 「京东」
3. **[Codex Technical Principles]** Explain the technical principles of Codex, and how they relate to your research direction. 「京东」
4. **[Decoder Classification Improvement]** How can the decoder model be modified to perform classification tasks? 「字节跳动」
5. **[DeepSeek R1]** Introduce DeepSeek R1, including explanations of key modules. 「字节Seed、字节跳动、蚂蚁集团」
6. **[DeepSeek-R1 MLA]** How does R1's MLA achieve KV-Cache savings? 「字节跳动、美团」
7. **[DeepSeek and MoE Architecture]** Introduce the architecture, innovations, and training techniques of the DeepSeek series models, including the MoE architecture (fine-grained experts, shared experts, load balancing, solving training instability), GRPO, MLA (including RoPE design), MTP (Multi-Token Prediction), token dropping mechanism, V3 structure pseudocode, V4 innovations; compare with ERNIE 4.5's MoE design; discuss the differences and instability reasons between MoE and Dense models in RL training. 「京东、字节跳动、百度、美团、腾讯、腾讯混元、蚂蚁集团、阿里通义」
8. **[Embedding Update Judgment]** If the pre-trained embeddings are frozen during business data training, how do you determine whether the embeddings need to be updated when there are significant changes in business data? 「字节跳动」
9. **[GDN Architecture]** Explain the GDN (gated delta attention) architecture and its background. Why is qwen3.5 designed this way? 「阿里巴巴」
10. **[KV Cache Optimization]** Core principles of KV Cache, optimization of hit rate in multi-round dialogues, impact of quantization on generation quality, and methods for handling pollution. 「字节跳动、蚂蚁集团」
11. **[KV Cache Management]** Implement key-value caching mechanisms during inference, manage and optimize long text generation. 「字节跳动」
12. **[Future Directions of LLMs]** Discuss the future directions of LLMs, including trends such as quantization, offloading, and FlashAttention. 「阿里巴巴」
13. **[Loss Spike]** What are the reasons for Loss Spikes during pre-training? 「字节跳动」
14. **[Memory Strategies]** Introduce your memory strategies and the mainstream strategies you have studied. 「字节Seed」
15. **[MLA Position Loss Reduction]** How does MLA reduce position loss in long sequences? 「字节跳动」
16. **[MLA Attention Mechanism]** Explain MLA. 「百度」
17. **[MoE Architecture]** Introduce the MoE architecture, including: which layers MoE is typically placed in? What are the benefits of MoE compared to Dense models? What are the issues with the MoE architecture? How to eliminate the dependency on routing replay in MoE models during RL training, and understand the above two advantages from a mathematical perspective. Familiar open-source large model frameworks (such as LLaMA, HuggingFace). 「百度、腾讯、腾讯混元」
18. **[MoE Architecture and Optimization]** How is MoE structure optimization implemented in large models? What are the differences between Qwen3's MoE architecture and DeepSeek's MoE architecture? What are the main training challenges of MoE structures compared to Dense structures? Why does DeepSeekMoE perform well, and what are the innovative points worth learning from? If a route does not reach the desired expert, what is your penalty strategy? 「百度、阿里巴巴、阿里通义」
19. **[MoE Training Non-Differentiability]** How should the non-differentiability of the MoE training process when selecting top-k be handled? 「百度」
20. **[MoE Load Balancing]** If a certain Expert in the MoE architecture has a high token load, how is load balancing specifically implemented? What specific methods are used for load balancing? 「百度、蚂蚁集团、阿里通义」
21. **[MoE Routing Design]** What are your thoughts on MoE routing design? 「百度」
22. **[MTP and Eagle]** Differences between MTP and Eagle, the prefill process of the MTP head, and changes in the KV Cache of the MTP head. 「阿里巴巴」
23. **[OneTrans]** Introduce OneTrans, and how it handles heterogeneous tokens. 「腾讯」
24. **[Qwen3 vs DeepSeek MoE]** What are the differences between Qwen3 MoE and DeepSeek MoE? 「阿里通义」
25. **[Qwen3 vs DeepSeek-R1]** What are the key architectural differences between Qwen3 and DeepSeek-R1? 「腾讯」
26. **[Qwen vs DeepSeek Comparison]** Introduce the technical differences in architecture between Qwen and DeepSeek series models (including Qwen3, DeepSeek-R1, etc.), and explain the structural changes of Qwen compared to the original Transformer, the improvements in Qwen2, and the main differences between Qwen and LLaMA, DeepSeek. Also, discuss how to select Qwen series models, the differences between LoRA and full parameter fine-tuning, and the evaluation and value assessment of post-training models. 「京东、腾讯、腾讯混元、阿里通义」
27. **[RoPE Improvement]** In long text scenarios, RoPE can decay. What are the improvement methods? 「字节跳动」
28. **[RoPE Adaptation]** Can RoPE be used with odd-dimensional hidden sizes? How to adapt it? 「蚂蚁集团」
29. **[Scaling Law]** Understanding of scaling law, does it apply to multimodal large models? In which direction should model scaling be done, what phenomena can be observed, and what conclusions can be drawn? 「京东、字节Seed、字节跳动、美团、蚂蚁集团」
30. **[Scaling Methods]** What other methods do you know for scaling, and introduce OneTrans. 「腾讯」
31. **[TokenMixer vs OneTrans]** Introduce the differences between TokenMixer and OneTrans. 「字节跳动」
32. **[Training Experience of Chinese LLMs]** What are your experiences in training large Chinese models? 「字节跳动、百度、腾讯混元」
33. **[Comparison of Mainstream Architectures]** Compare mainstream LLM architectures: Llama / DeepSeek / Qwen, focusing on DeepSeek's MoE routing strategy and MLA low-rank attention. 「百度」
34. **[Evolution of Mainstream Architectures]** Evolution of mainstream model architectures: from llama1 to llama3, how MoE is implemented in qwen3, and DeepSeek's MTP. 「字节Seed」
35. **[Comparison of Mainstream Model Architectures]** Compare the model architectures of Qwen3 and DeepSeek-R1, including the core architectural differences between DeepSeek V3 and R1, their training processes, and data sources. Explain the key technical path differences in their design. Have you paid attention to the latest Qwen3.5? Have you used Qwen series models? Outline the development of the Qwen series. 「字节跳动、百度、美团、腾讯混元、阿里通义」
36. **[Repository-Level Code LLM Capabilities]** How are repository-level code LLM capabilities? 「字节Seed」
37. **[Task Balance]** How do you choose the balance between general tasks and specific tasks? 「字节Seed」
38. **[Positional Encoding]** What is the principle of 3D RoPE? 「腾讯混元」
39. **[Low-Rank Fine-Tuning]** Why can low-rank matrix decomposition approximate the effects of full fine-tuning? 「字节跳动」
40. **[Frontier Trends]** What are the frontier trends you are familiar with? Introduce them. 「百度」
41. **[Post-Training Strategies]** Discuss your understanding of the possible differences in post-training strategies between open-source large models and self-developed large models. 「蚂蚁集团」
42. **[Base Model Evaluation]** What are the differences between business base models and general base models? How should the performance of business base models be evaluated? 「字节跳动」
43. **[Incremental Pre-Training]** (Follow-up) How does incremental pre-training affect the final model's training speed and accuracy? 「腾讯」
44. **[Multilingual Adaptation]** How to adapt to the multi-language large model scenario of Alibaba International? 「阿里巴巴」
45. **[Underlying Principles of Large Models]** Deep dive into the underlying principles of large models, such as Transformer and fine-tuning, with very detailed questions. 「美团」
46. **[Chain of Thought and Reasoning Training]** How are CoT and deep reasoning capabilities in large models trained? 「阿里巴巴」
47. **[Choice of Expansion Method]** (Follow-up) Why choose this expansion method instead of others? 「腾讯」
48. **[Speculative Decoding]** Analyze the speculative decoding algorithm, including its definition, lookahead, n-gram, medusa, eagle variants, point out its shortcomings, possible improvement directions, and whether there are inherent flaws in this paradigm. 「字节Seed、百度」
49. **[Model Comparison]** (Follow-up) What are the differences in training efficiency and model performance between DeepSeek, Llama, and the current solution? 「腾讯」
50. **[Model Architecture Improvement]** For example, low-rank adaptor, LoRA fusion, or replacing part of the token path with Mamba? 「美团」
51. **[Model Training Limits]** What are your thoughts on model training, and where is the current mid-training limit? 「百度」
52. **[Emergent Capabilities]** The reasons for the emergence of emergent capabilities in large models, and why small models do not possess emergent capabilities. What are the reasons for emergent capabilities? 「百度、腾讯、腾讯混元、阿里通义」
53. **[Hybrid Inference]** Explain what hybrid inference is in your model. 「腾讯」
54. **[Generative Architectures]** Detailed explanation of generative architectures you have tried, including differences in tokenization, the reasons for these structures, their starting points, parameter counts, and sample sizes. 「美团」
55. **[Natural Language Understanding]** Describe the specific implementation scheme of the natural language understanding module in large models, including key technologies for semantic parsing and intent recognition. 「腾讯」
56. **[Cross-Vocabulary Knowledge Distillation]** OPD is used, but there are differences between the teacher model and the student vocabulary. How is cross-vocabulary OPD implemented, and what is the optimization objective of OPD? 「字节跳动」
57. **[Comparison of Qwen Series Models]** Technical features of the Qwen series models, and their connections and differences with open-source LLaMA and Qwen models. 「阿里通义」
58. **[Long Sequence Optimization]** CoT is too long, how are pre-trained samples optimized? 「字节Seed」
59. **[Long Text Training Strategy]** How is long text training done in multiple stages? 「腾讯」
60. **[Pre-Training and SFT Problem Diagnosis]** How do you determine whether a case belongs to pre-training issues or SFT issues? 「蚂蚁集团」
61. **[Thoughts on Pre-Training and Post-Training]** Share your thoughts on model pre-training and post-training. 「拼多多」
62. **[Domain-Specific Continue Pre-Training]** How can the model learn more knowledge during domain-specific continue pre-training? How is the data selected? 「字节跳动、百度、腾讯混元」
**L5 Comprehensive and Frontier**


1. **Model Architecture Optimization** How can you optimize the architecture of an old soup model, such as widening the parameter layers, to make the new model outperform the old soup model? 「Baidu」
2. **Knowledge Graph Mapping** How can you map the relationship between neurons in a knowledge graph and a large model? 「Alibaba」
3. **Unified Generation and Understanding Model Design** If you were to design a model that unifies generation and understanding at the output end, how would you do it? 「Tencent」

## Tokenizer and Embedding

**L1 Basic Understanding**


1. **Embedding Dimension** What is the dimension of the embedding? 「Baidu, Tencent」
2. **Tokenization Methods** What tokenization method is generally used in large models? What other tokenization methods do you know? 「JD」

**L2 Principle Understanding**


1. **BERT Encoding Fusion** Why can the three types of encoding in BERT represent different information and be added together (will the information be confused)? Please briefly describe the three types of encoding in BERT. 「Baidu」
2. **Embedding and Vectorization** 1. How is embedding done, and what are the implementation methods from id to embedding? 2. Is there any special processing for embedding? 3. How is token vectorization specifically calculated? 4. Introduce the embedding models you know (including common vector models) and their current development status. 5. How does the degree of information compression differ? 6. Are the vectors of the same token the same at different positions? 7. How do you understand the distance between words? 「ByteDance Seed, ByteDance, Baidu, Tencent, Ant Group, Alibaba」
3. **Tokenizer and Embedding Integration** 1. Briefly describe the BPE algorithm. 2. Explain the vectorization process. 3. What is the structure of the embedding model used in the project? 4. What is the scale of the vocabulary table reconstructed in the project, and what is the base model? 「JD, Baidu, Meituan, Tencent」
4. **Tokenization and Vocabulary** 1. What are the differences and similarities between BPE and WordPiece? 2. How does Byte-Pair Encoding (BPE) build a vocabulary? 3. Introduce the SentencePiece approach? 4. What is the tokenization process in Transformer models? 5. Why can't a single vector be used to represent everything? 6. Provide examples and introduce the tokenization methods of different large models (LLMs) and their differences? 7. What are the encoding methods used in large models? 8. How is the vocabulary generated and used in large models? 9. Describe the text tokenization pipeline. 10. What are the differences between Chinese and foreign large models in terms of vocabulary? 「ByteDance, Baidu, Tencent, Tencent Huiyuan, Alibaba」
5. **Sequence Processing and Padding** 1. Left padding or right padding? 2. What related processing is done on sequences? 「ByteDance, Ant Group」

**L3 Implementation and Application**


1. **Embedding Vector Processing** How are embedding vectors normalized, stored, and indexed in practical use? 「Meituan」
2. **Embedding Model Selection** How do you choose an embedding model, and have you fine-tuned it? What model do you use, and why did you choose it? If you chose BGE, please explain the reasons. 「ByteDance, Tencent, Ant Group」
3. **Embedding Model Deployment** Is the embedding model deployed online? Why not consider offline deployment? 「Alibaba」
4. **Embedding Representation Bias** Pain point 6: The issue of significant bias in embedding model representation of text chunks. 「Tencent Huiyuan」
5. **OOV Impact on SFT** If BPE tokenization is used during pre-training, how will the model perform when encountering OOV (out-of-vocabulary) words during SFT (supervised fine-tuning)? 「ByteDance」
6. **Tokenizer Implementation** Explain how a tokenizer is specifically implemented? What are the implementation methods for tokenizers? 「ByteDance Seed, Meituan」
7. **Context Insufficiency** Have you compressed individual assistant responses? 「Tencent」
8. **Multilingual Tokenizer** How is the tokenizer generally handled in multilingual training? What are the common issues in mixed Chinese-English training (such as tokenization granularity, mixing ratio, symbol handling)? 「Pinduoduo」
9. **Truncation and Semantic Loss** During your project, how often did truncation lead to semantic loss? 「Tencent」
10. **Rotary Positional Encoding vs. Sine-Cosine** What are the differences between rotary positional encoding and traditional sine-cosine positional encoding? 「Alibaba Tongyi」
11. **Vocabulary Expansion Necessity** Is vocabulary expansion necessary for domain models? 「ByteDance, Baidu, Tencent Huiyuan」
12. **Vocabulary Evaluation** After reconstructing the vocabulary, are there ways to evaluate the quality of the vocabulary training? 「Baidu」
13. **Semantic vs. Subword Tokenization** Why not use embedding-based semantic tokenization? 「ByteDance」
14. **Continuous and Discontinuous Data Handling** How do you handle continuous data and discontinuous data? How do you achieve the specific tokenization required? 「JD」

**L4 Optimization and Diagnosis**


1. **Tokenizer Implementation** Code: Implement a Tokenizer using only basic PyTorch syntax. 「Baidu, Baidu Wenxin」
2. **Tokenizer Issues** If you were responsible for the tokenizer in a code completion Agent using Qwen3, what problems would you encounter, and how would you handle them? 「Baidu」
3. **Multi-Vector and Embedding Training** How are multi-vector models and embedding models trained? 「Alibaba」
4. **Matrix Data to Token** How do you convert matrix data into tokens (very detailed)? 「Pinduoduo」
5. **Vocabulary Expansion and Training** Vocabulary expansion: brand terms are cut too finely by BPE, how do you expand the vocabulary and train the new tokens well? 「Ant Group」

## SFT and Instruction Fine-Tuning

**L1 Basic Understanding**


1. **Fine-Tuning Experience** Have you done fine-tuning before? 「JD」

**L2 Principle Understanding**


1. **LoRA and PEFT** 1. What is the core principle of LoRA (Low-Rank Adaptation)? Please explain its basic idea, formulas (including the relationship between AB matrices and W matrix), and parameter freezing methods. 2. On which layers is LoRA added, and why? 3. What are the roles and application scenarios of LoRA? 4. What is PEFT (Parameter-Efficient Fine-Tuning)? Please provide an overview. 5. Why is LoRA used for fine-tuning? Explain the LoRA formula. (Follow-up) On which layers is LoRA inserted? Besides LoRA, what other PEFT methods are there? 「JD, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Tencent Huiyuan, Ant Group, Alibaba, Alibaba Tongyi」
2. **SFT and Fine-Tuning Basics** 1. What is SFT (Supervised Fine-Tuning)? Please explain its motivation, purpose, process, loss function calculation method, training duration, computational stages (prefill or decode), differences in motivation from RLHF, differences from post-training, differences from pre-training, and differences from directly using the main model for prediction. 2. What is post-training (Post-training)? What are the common methods? 3. What is catastrophic forgetting, and how can it be mitigated? 4. What post-training methods have you used before, and what sizes of models have you fine-tuned? 「JD, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Ant Group, Alibaba」
3. **SFT Learning Content** What does a large model (LLM) learn during SFT operations? 「ByteDance, Tencent Huiyuan」
4. **Full Fine-Tuning Experience** Have you done full fine-tuning? 「Tencent」
5. **Post-Training Overview** Do you understand post-training? What are your thoughts on it? Have you done post-training for any models? 「Baidu, Tencent, Alibaba」
6. **Alignment Stage** At which stage is the alignment task generally performed? 「Ant Group」
7. **Fine-Tuning Data Structure and Scale** What is the structure of the fine-tuning dataset, and how many data points does it contain? 「Tencent, Ant Group」
8. **Fine-Tuning Method Selection** What method is used in the fine-tuning project for large models? How do you perform fine-tuning (SFT)? 「JD, Ant Group」
9. **Fine-Tuning Frameworks** Which frameworks have you used for fine-tuning large models? Please specifically explain the frameworks based on PyTorch. 「JD, Pinduoduo, Tencent」
10. **Advantages of Instruction Fine-Tuning** What are the benefits of instruction fine-tuning? 「ByteDance, Baidu, Tencent Huiyuan」
11. **Training Module Selection** Which modules need to be trained? 「ByteDance」
**L3 Implementation and Application**

**SFT and Instruction Fine-Tuning**

1. What is the forward propagation formula for LoRA? 「Tencent HunYuan」
2. How were the training stages and loss functions chosen for fine-tuning Qwen in the project? 「Alibaba」
3. What are the differences between pre-training and SFT operations? 「ByteDance, Tencent HunYuan」
4. What are the requirements for instruction and data input format for domain model fine-tuning? 「ByteDance, Baidu, Tencent HunYuan」

1. **CoT Data Impact** Will the CoT training data benefit the results that do not use CoT? 「Ant Group」
2. **CoT Data Construction** How do you construct CoT data? 「Meituan」
3. **Epoch Number Selection** Why only two or three rounds of epochs? 「Ant Group」
4. **InstructGPT** Introduce the content of InstructGPT. 「Baidu」
5. **LLM Training Recommendations** What are some useful recommendations for training LLMs? 「Tencent HunYuan」
6. **LoRA and PEFT** Explain the principles of LoRA, the training methods, the advantages of low-rank matrix updates, and the changes in parameters before and after using LoRA; discuss why LoRA is chosen even beyond resource constraints (e.g., in the LLaMA Factory framework). Discuss the experience in choosing LoRA rank values. Explain the rationality of the low-rank assumption. Can LoRA only be inserted into Linear layers? When to use LoRA and when to use full parameter fine-tuning? Please share your understanding and application experience of parameter-efficient fine-tuning techniques. What other PEFT methods are there? What are the differences between Prefix-tuning and P-tuning? Explain the core principles of QLoRA and its differences from standard LoRA. 「JD, ByteDance, Baidu, Meituan, Tencent, Ant Group」
7. **LoRA vs Prefix Tuning** What are the differences between LoRA and Prefix Tuning? 「JD」
8. **LoRA vs QLoRA** Have you heard of QLoRA? What are the differences between LoRA and QLoRA? 「Tencent」
9. **LoRA vs Full Parameter Fine-Tuning** What are the differences, advantages, and disadvantages of LoRA compared to full parameter fine-tuning? What are the basic concepts of LoRA and its advantages over full fine-tuning? 「ByteDance, Meituan, Ant Group」
10. **LoRA Initialization** How are the trainable matrices A and B initialized in LoRA? Why use different initialization methods (A with Gaussian random initialization, B with zero initialization)? Can A or B be initialized to 0? Have you explored other initialization methods? 「JD, ByteDance, Baidu, Tencent, Tencent HunYuan, Alibaba」
11. **LoRA Initialization and Rank Setting** Explain the principle of LoRA fine-tuning. How are matrices A and B initialized? What is the rank setting for LoRA fine-tuning? 「Ant Group」
12. **LoRA Principle** Do you understand LoRA? Please introduce the principles of LoRA, including the rationality of the low-rank assumption, the initialization methods of the two matrices, the definitions of three key parameters (rank, alpha, dropout), and the problems LoRA solves (efficient fine-tuning of large models). What are some improvements to LoRA? 「JD, ByteDance, Tencent, Alibaba, Alibaba Tongyi」
13. **LoRA Principle and Inference Speed** What is the mathematical principle of LoRA? What is its purpose? How does the inference speed change when using LoRA for inference? 「ByteDance, Baidu」
14. **LoRA Application Position** Should LoRA be attached to the mlp layer of an LLM? 「Ant Group」
15. **LoRA Fine-Tuning and Other Methods** What is the principle of LoRA fine-tuning? What are its benefits? What other fine-tuning methods do you know besides LoRA? 「Tencent」
16. **LoRA Fine-Tuning and Quantization** What are the details of LoRA fine-tuning? What knowledge about quantization is relevant? 「Tencent」
17. **LoRA Fine-Tuning Practice** When fine-tuning with 5000 data points using LoRA, which metrics and parameters should be closely monitored? 「Baidu」
18. **LoRA Inference Fusion** What is the principle of LoRA? How does LoRA fuse with the original parameters during inference without adding time costs? 「Alibaba」
19. **LoRA Data Construction** How to construct positive and negative samples for LoRA? 「Alibaba」
20. **LoRA Memory Saving Principle** Explain the principle of LoRA fine-tuning and why it saves memory. 「ByteDance Seed」
21. **LoRA Rank and Task Relationship** For fine-tuning logical reasoning tasks, should the rank (r) be larger or smaller compared to dialogue tasks? 「Alibaba」
22. **LoRA Rank Setting** What is your understanding of LoRA rank settings? 「Tencent HunYuan」
23. **LoRA Settings and Improvements** How is LoRA set up? Have you tried a better LoRA? 「Alibaba Tongyi」
24. **LoRA Hyperparameter Impact** What happens if LoRA alpha is particularly strong or weak? 「Baidu」
25. **LoRA Hyperparameter Setting** How are the rank (rank) and Alpha parameters set in LoRA fine-tuning? What is the typical rank value? Why choose this value? What are the impacts of rank and Alpha on the model? How is LoRA initialized? Are LoRA weights trained together with the original weights? Does LoRA increase training time? Are you familiar with other methods similar to LoRA? 「JD, ByteDance, Baidu, Ant Group」
26. **LoRA Hyperparameter Selection** How are hyperparameters selected during LoRA training? What are the bases for learning rate and batch size? 「ByteDance」
27. **PEFT LoRA Usage** How to use LoRA in the PEFT library? 「ByteDance」
28. **Post-Training Methods** What are the common Post-Training methods after SFT, and what are their different purposes? 「Alibaba」
29. **Prefix-tuning vs P-tuning** What are the differences between Prefix-tuning and P-tuning? 「ByteDance」
30. **Pretrain vs SFT vs LoRA** What are the differences between Pretrain, SFT, and LoRA? What are the differences in loss functions between Pretrain and SFT? Explain the differences between QLoRA and LoRA. 「Baidu, Tencent, Alibaba」
31. **PRM** Do you understand PRM? 「Ant Group」
32. **Prompt Tuning Post-Strategy** When prompt tuning reaches its limit, would you prioritize changing the model, adjusting parameters, or applying SFT? 「ByteDance」
33. **QLoRA** Introduce QLoRA. 「ByteDance」
34. **QwenReranker Training** How is QwenReranker trained? 「Tencent」
35. **SFT+DPO Data Organization** How do you organize the data for SFT+DPO training? 「Meituan」
36. **SFT vs Continued SFT** What are the differences between SFT and continued SFT? When should RL be introduced? 「ByteDance Seed」
37. **SFT vs RL** What are the differences between SFT and RL? Why SFT before RL? Can SFT be skipped and go directly to RL, or only do SFT without RL? How do prompt few-shot and SFT influence the model's output? 「Tencent」
38. **SFT and RL Scenario Selection** In what scenarios do you use SFT, and in what scenarios do you use RL? 「JD, Ant Group」
39. **SFT and RL Data Synthesis** How are SFT data and RL data synthesized? 「Baidu」
40. **SFT and RL Data Set Sharing** Can SFT and RL use the same data set? 「Alibaba」
41. **SFT and Pretraining Loss Differences** What are the differences in loss functions between large model SFT and pretraining? 「Alibaba Tongyi」
42. **SFT Cold Start** What is the purpose of cold starting R1 during SFT? What factors should be considered when constructing the dataset for cold starting SFT? 「ByteDance, Alibaba」
43. **SFT Cold Start Agent Capability** How effective is the cold start of large model SFT in enhancing the Agent's tool invocation capabilities? 「Meituan」
44. **SFT Side Effects** Why does the LLM seem less intelligent after SFT? 「ByteDance, Baidu, Tencent HunYuan」
45. **SFT Base Model Selection** When performing SFT, should the base model be Chat or Base? 「ByteDance, Baidu, Tencent HunYuan」
46. **SFT Practice Details** What model was used in the SFT stage, what was the data source, how was data processing done, and what framework was used? 「ByteDance」
47. **SFT Limitations** Can business needs be met solely by relying on SFT? 「Meituan」
48. **Necessity of SFT** With the base capabilities becoming stronger, why is SFT still necessary? 「Alibaba」
49. **Discussion on SFT Necessity** If resource constraints are not considered, would you use SFT? 「ByteDance」
50. **Methods to Improve SFT Accuracy** What are the common methods to further improve model accuracy through SFT? 「Baidu」
51. **Judging SFT Effectiveness** How do you determine if SFT has been done properly? 「Baidu」
52. **SFT Data Packeting** How is SFT data packeting done? Have you explored this? 「Alibaba Tongyi」
53. **SFT Data Optimization** For example, have you done optimizations like to-do lists? Why do they make the model more focused? 「ByteDance」
54. **SFT Data Distribution Selection** How is the SFT data distribution typically chosen? Why choose this distribution over others? 「Baidu」
55. **SFT Data Application** You mentioned a 14B in-vehicle model. How did you use SFT data for fine-tuning? 「Tencent HunYuan」
56. **SFT Data Characteristics** What does SFT data look like, and what do difficult cases look like? What do you think the data should look like in the SFT stage? 「ByteDance Seed, Baidu」
57. **SFT Data Ratio** How do you configure the SFT data for supervised fine-tuning? 「ByteDance」
58. **SFT Data Set Size** Is a larger SFT data set always better? What is the ideal data volume, and how is it determined? 「JD, Baidu, Ant Group」
59. **SFT Methods and Effect Evaluation** What are the SFT methods, and how do you determine if the SFT effect has been achieved? 「Alibaba」
60. **SFT Method Classification** What are the different types of SFT methods? Are you familiar with other SFT methods? 「JD, Tencent」
61. **SFT Label Cleaning** During SFT, were the category labels cleaned or corrected? 「Baidu」
62. **SFT Sample Mining and Update Frequency** How is SFT done, and how are samples mined? What is the update frequency of the model? 「ByteDance」
63. **SFT Process and Data Construction** Introduce the core process and complete execution process of SFT, as well as the data set construction strategy and methods. 「Meituan, Alibaba」
64. **SFT Training Method** Did you train SFT uniformly or separately in your paper? 「Tencent」
65. **SFT Hyperparameter Tuning** How are hyperparameters selected for SFT fine-tuning? Please share your tuning experience. 「Ant Group, Alibaba」
66. **SFT Stage Problem Diagnosis** Could the problems have originated in the SFT stage? 「Tencent」
67. **Balancing Easy and Complex Tasks in SFT** How do you balance the training weights of simple and complex tasks during SFT training? 「Meituan」
68. **Effectiveness of Skills** Are skills useful? 「Ant Group」
69. **Impact of Thinking Mechanism** What is the difference in training with and without the thinking mechanism? 「Meituan」
70. **Full SFT vs LoRA** If resources are sufficient, why not do full SFT, and why are LoRA parameters chosen this way? 「Tencent」
71. **Optimization for Classification Tasks** What are the optimization and improvement strategies for large model classification tasks if the performance is poor? 「ByteDance」
72. **Reason for Single-Round SFT** Why only a single round of SFT for model training, and not multiple rounds? 「Tencent」
73. **Parameter Adjustment Strategy** Do different types of math problems require different parameter adjustments? 「Meituan」
74. **Necessity of Post-Training** Why is post-training necessary after SFT? 「Tencent」
75. **Post-Training Stages** What are the post-training stages for Qwen3? What are the training stages for R1? 「Alibaba, Alibaba Tongyi」
76. **Incremental Pretraining** Have you considered incremental pretraining in your scenario (my paper)? 「Ant Group」
77. **Multi-Task Data Construction** How is the data for downstream fine-tuning of a unified generation understanding model constructed for each task? 「Baidu」
78. **Handling Multi-Round Feedback Data** If there is multi-round user feedback, how would you handle this type of data? 「ByteDance Seed」
79. **Multi-Round Dialogue Fine-Tuning** How do you fine-tune the model for multi-round dialogue tasks? How do you maintain the consistency of the model's output format? 「ByteDance, Baidu, Tencent HunYuan」
80. **Multi-Round Dialogue Training** How do you perform multi-round dialogue training? 「Tencent HunYuan」
81. **Multi-Stage SFT** Why is multi-stage SFT necessary? 「Ant Group」
82. **Comparison of Dialogue and Reasoning Models** What are the differences in training objectives and capabilities between dialogue models and reasoning models? 「ByteDance」
83. **Role of Dialogue Data** What do you think is the role of dialogue data in improving the model's generalization ability? Can you provide an example of successful enhancement? 「Baidu」
84. **Alignment Principle** What is the principle of alignment, and how do you view it? 「Ant Group」
85. **Data Source for Small Models** You mentioned training a small model. How do you obtain the data for the small model? 「Meituan」
86. **Key Points of Fine-Tuning** Introduce the responsibilities of fine-tuning. What is the most important aspect of fine-tuning large models? 「Meituan」
87. **Hyperparameter Tuning Experience** Which parameters have you tuned, and what are your experiences? 「Alibaba」
88. **Post-Fine-Tuning Optimization** What optimization strategies are there after fine-tuning large models? 「Alibaba」
89. **Common Fine-Tuning Methods and Layer Selection** What are the common fine-tuning methods for large models, and how is the layer for fine-tuning determined? 「Baidu」
90. **Comparison of Fine-Tuning Methods** What are the core differences between full parameter fine-tuning, LoRA low-rank fine-tuning, and QLoRA quantized low-rank fine-tuning? 「Meituan」
91. **Comparison and Selection of Fine-Tuning Methods** What are the core differences between full parameter fine-tuning, LoRA, QLoRA, and PrefixTuning? How do you select the appropriate method in Alibaba's business? What are the advantages and disadvantages of full fine-tuning and LoRA fine-tuning? Do you have experience with full fine-tuning? Compare the performance of the two fine-tuning methods. How is the fine-tuning of large models done in the company, and which parameters are adjusted? Which blocks do you typically adjust during post-training? Which parameters need to be adjusted during LoRA fine-tuning? What are the adjustable parameters in LoRA? In JD's business scenarios (such as intelligent customer service), how do you choose the appropriate fine-tuning strategy (such as LoRA, full parameter fine-tuning)? In what scenarios do you choose LoRA? Principle & Why it can efficiently fine-tune large models? What is the base model (Qwen), and what are the differences between different bases? How is fine-tuning done? 「JD, Pinduoduo, Baidu, Tencent, Tencent HunYuan, Alibaba, Alibaba Tongyi」
92. **Reason for Choosing Fine-Tuning Method** Is the model fine-tuned using full parameter fine-tuning or LoRA fine-tuning, and why was this choice made? 「JD」
93. **Model Selection for Fine-Tuning** Why are small models always used for fine-tuning? 「Ant Group」
94. **Comparison of Fine-Tuning Strategies** Have you tried comparing different fine-tuning strategies? 「Alibaba」
95. **Evaluation of Fine-Tuned Models** How do you evaluate large models after fine-tuning? 「Baidu」
96. **Hyperparameter Setting for Fine-Tuning** How are hyperparameters set for fine-tuning, and what are the experiences with setting hyperparameters for full parameter fine-tuning and LoRA fine-tuning? 「Tencent」
97. **Tracing the Need for Fine-Tuning** How do you trace the need for fine-tuning? 「Ant Group」
98. **Training of Intent Classification Model** What model and method were used to train the intent classification model? 「JD」
99. **Instruction Data Construction** How do you construct high-quality and diverse instruction data during the instruction fine-tuning stage? 「Ant Group」
100. **Instruction Verification** How is the correctness of instructions verified? 「ByteDance Seed」
101. **Data-Level Mitigation of Catastrophic Forgetting** Besides adjusting the loss and model structure, what data-level methods can mitigate catastrophic forgetting? Specifically, how do you address the decline in general capabilities after domain data training? 「ByteDance, Baidu, Tencent HunYuan」
102. **Data Screening Method** You mentioned a binary classification screening process. Is this binary classification also done through Qwen? 「JD」
103. **Data Quality Classification to SFT** When building a data quality classification model, how do you convert manually labeled data into SFT data? 「Tencent」
104. **Method Selection** If you were to do it, which method would you choose? 「Ant Group」
105. **Framework Comparison** Why use Metatron-Swift instead of the general MS-Swift? What are the differences? 「Tencent」
106. **Catastrophic Forgetting and Mitigation** What is catastrophic forgetting in large models? How do you solve it? How do you understand catastrophic forgetting, the decline in general capabilities, and the degradation of capabilities after fine-tuning (catastrophic forgetting)? How do you mitigate it? 「ByteDance, Baidu, Tencent, Tencent HunYuan」
107. **Preventing Catastrophic Forgetting During Fine-Tuning** How do you prevent catastrophic forgetting during fine-tuning? 「Baidu」
108. **Stable JSON Output** How do you ensure the input and output formats of the data to achieve stable JSON output from the large model? 「Alibaba」
109. **Optimization of Answer Generation** What optimizations were made in the answer generation phase? 「Baidu」
110. **Selection of Teacher Model for Distillation** How do you choose an appropriate TeacherModel for distillation of large models? 「ByteDance」
111. **Usage of Distillation Trajectories** Are all trajectories used for SFT during model distillation? 「Tencent」
112. **Training and Inference Process with SFT/RLHF** Explain the training and inference process of large models, and the respective roles of SFT and RLHF. 「Tencent HunYuan」
113. **Training Sample Selection for Llama2** How did you select the training samples for fine-tuning Llama2? 「Baidu」
114. **Training Strategy Selection** Start from scratch or fine-tune? 「Meituan」
115. **Training Stage Selection for Qwen** How was the training stage determined when fine-tuning Qwen? 「Alibaba」
116. **Hyperparameter Setting** How did you set the batch_size and seq_len during fine-tuning training? 「Tencent」
117. **General Alignment Data** What data did you use in the general alignment stage? 「Ant Group」
118. **Mixing General Data** Should general data be mixed? 「Meituan」
119. **Mitigating General Capability Decline** If the model's general capabilities decline after fine-tuning, besides data ratio and continued use of LoRA, what other solutions are there? 「JD, ByteDance」
120. **Domain Data Characteristics** For example, when fine-tuning a general model to adapt to JD's fresh produce recognition, what data characteristics should be noted? 「JD」
121. **Domain Data Set Preparation** How would you prepare a domain data set? 「Baidu」
**L4 Optimization and Diagnosis**


1. **[COT Data Construction Pipeline]** What is the complete COT data construction pipeline for 5000 data points, and how is the division of labor? **[Baidu]**
2. **[CoT Distillation Error Handling]** In CoT distillation, how do you handle incorrect inference chains generated by the TeacherModel? **[ByteDance]**
3. **[LongLoRA vs LoRA Comparison]** What are the differences between LongLoRA and LoRA? **[JD]**
4. **[LoRA vs ControlNet]** Why use LoRA for fine-tuning, and why not use ControlNet? **[Alibaba]**
5. **[LoRA and AdaLora]** Explain LoRA and AdaLora, and how to initialize the matrices? Extended question: Are you familiar with other initialization strategies for LoRA (such as Gaussian distribution initialization, sparse initialization, etc.) and their impact on fine-tuning performance? **[ByteDance, Tencent HunYuan]**
6. **[LoRA Low-Rank Assumption]** Why use LoRA instead of full fine-tuning? How do you understand the core assumption of LoRA: when fine-tuning a model for a specific task, the weight matrix updates have an extremely low intrinsic rank? **[Tencent]**
7. **[LoRA Variants]** Introduce several variants of LoRA, such as QLoRA, DoRA, and LoRA+: what problems do they solve respectively? **[ByteDance]**
8. **[LoRA Application Position Differences]** What are the differences when applying LoRA to Q, K, and FFN? **[Meituan]**
9. **[LoRA Fine-Tuning Issues]** Have you encountered issues such as model non-convergence or unexpected loss of instruction output format when using LoRA for fine-tuning? **[Baidu]**
10. **[Pretrain vs SFT Resource Allocation]** What problems do pretraining and SFT solve respectively? When resources are limited, should you prioritize SFT or continue pretraining? What is the basis for this decision? **[Pinduoduo]**
11. **[SFT/RL Training Details]** Project details: the synthesis details of SFT data, training details of SFT/RL, and the reward function. **[Meituan]**
12. **[SFT and RL Data Ratio and Validation]** What is the data ratio between SFT and RL, the data production process, and the criteria for validating the model? **[Alibaba]**
13. **[Importance of General Data After SFT]** What problems can arise if general data is not used after SFT (e.g., decline in general capabilities, decline in instruction-following capabilities)? Share practical usage experience. **[Ant Group]**
14. **[Complete SFT Training Workflow]** Describe in detail the training workflow from preprocessing to SFT for a text file stored in a txt format. Include data preprocessing, tokenization, forward pass, loss calculation, and parameter updates. The more detailed, the better. **[ByteDance Seed]**
15. **[SFT Limitations]** A challenging question: Is SFT sufficient? **[Baidu Wenxin]**
16. **[SFT Data Business Adaptation and Deduplication]** How can SFT data be made more business-relevant: how to avoid over-templating? How to perform basic train/test deduplication to prevent evaluation distortion? **[Pinduoduo]**
17. **[SFT Data Distribution Shift]** The data used for SFT may differ significantly from the data distribution used during the original model's pretraining. How do you address this? **[Ant Group]**
18. **[SFT Data Construction]** How do you construct SFT data? What if there is a lack of data? Explain the core process and data construction strategies of SFT. How can you construct data to maximize the benefits of SFT? **[JD, ByteDance, Baidu, Tencent, Tencent HunYuan, Ant Group, Alibaba]**
19. **[SFT Data Ratio and Dynamic Adjustment]** What is the data ratio for SFT, such as the mix of high-quality data and ordinary data? Should you dynamically adjust the ratio based on training performance? **[ByteDance]**
20. **[SFT Negative Sample Ratio Control]** How do you control the ratio of "negative samples" when building an SFT dataset to improve the model's robustness against interference? **[ByteDance]**
21. **[Skill Training Method]** What is the specific training method for the skills mentioned above? **[Tencent]**
22. **[ToolCall Data Construction and Hallucination Control]** You mentioned building an SFT dataset for a crop image toolcall. How do you control the crop coordinates, and will the LLM introduce hallucinations that could cause the toolcall code to crash? How do you control this? **[ByteDance]**
23. **[Professional Capability Fine-Tuning Plan]** If you were to train Doubao's professional output capability, how would you do it? **[ByteDance Seed]**
24. **[Full Parameter Training Catastrophic Forgetting]** How do you address the significant impact of full parameter training on other tasks, such as image understanding? For example, if you perform full parameter training, the precision of this task may improve during testing, but the precision of other tasks may drop. **[Alibaba]**
25. **[Post-Training Business Applications]** Several scenario questions (how to use post-training to solve business-related problems). **[ByteDance]**
26. **[Post-Training Techniques Comparison]** Please explain the differences, connections, and respective goals of post-training techniques such as instruction fine-tuning, reinforcement learning with human feedback, and value alignment. **[Ant Group]**
27. **[Post-Training Data Stratification]** How do you stratify post-training data to fit different character roles in a game? **[Tencent]**
28. **[Post-Training Architecture]** How do you build your entire post-training architecture? **[ByteDance]**
29. **[Quality of Response Judgment]** How do you determine if a response of appropriate length is not just padding to exploit loopholes? **[Ant Group]**
30. **[Domain-Specific Fine-Tuning and General Capability Retention]** After domain-specific instruction fine-tuning, the general capabilities decline. How do you address this? Specifically, how do you maintain general domain capabilities after training in a vertical domain? How do you balance the performance of a large model in general capabilities and specific domains (such as financial risk control, customer service)? **[Ant Group, Alibaba]**
31. **[Retaining General Capabilities in Vertical Domain Fine-Tuning]** Project: If you need to fine-tune this model for certain vertical domains while retaining multimodal general capabilities, what methods can you use to preserve the model's capabilities as much as possible? **[Meituan]**
32. **[Multi-Task Loss Weight Balancing]** During the SFT phase, how do you balance the loss weights for multiple tasks (code, math, general conversation)? **[ByteDance]**
33. **[Multi-Task Fine-Tuning Catastrophic Forgetting]** When using LoRA for multi-task fine-tuning, how do you address the catastrophic forgetting or negative transfer between tasks? **[ByteDance]**
34. **[Multi-Stage SFT Strategy Experimentation]** How do you implement a multi-stage SFT strategy, and what experiments have you compared to draw conclusions? **[Tencent]**
35. **[Multi-Turn Dialogue Loss Calculation]** How do you calculate the loss for tools and thinking in multi-turn dialogues? **[Pinduoduo]**
36. **[Improving Multi-Turn Dialogue Capability]** Open-ended question: If you want to improve the multi-turn dialogue capability of a large model, what improvements can you suggest? **[ByteDance]**
37. **[Challenges in Multi-Turn Dialogue Training]** What are the infra and algorithmic challenges in training multi-turn dialogues? **[Tencent HunYuan]**
38. **[Multi-Domain Data Fusion]** How do you fuse data from multiple domains or directions (math, code, Chinese, agent) during post-training? **[ByteDance]**
39. **[Balancing Multi-Domain Mixed Training Capabilities]** During multi-domain mixed training, how do you avoid the improvement of one capability leading to a decline in others? **[ByteDance]**
40. **[Handling Large-Scale Data for Post-Training]** How do you reasonably process data on the scale of billions for complete post-training in the industrial setting? **[Ant Group]**
41. **[Safety Alignment Post-Training]** How do you optimize the specific capability of "refusing to answer harmful questions" during post-training? Please describe the technical approach. **[Ant Group]**
42. **[Distilling Thinking Models with Small Models]** How can you distill a model with thinking capabilities using a smaller model in edge scenarios? **[ByteDance Seed]**
43. **[Fine-Tuning Method Selection]** For different tasks, how do you choose the most suitable fine-tuning method or framework? **[Tencent]**
44. **[Performance Decline Diagnosis]** When post-training leads to a performance decline in a downstream task, how do you diagnose and attribute the cause? **[Ant Group]**
45. **[Instruction Fine-Tuning Data Construction]** When the base model already has certain agentic capabilities, why is it necessary to construct business-specific agentic data for further training? **[ByteDance]**
46. **[Abstract Extraction Fine-Tuning]** How do you train a large model to better extract precise summaries? (Scenario question: How do you train a large model to accurately extract summaries?) **[Baidu, Baidu Wenxin]**
47. **[Data Splitting Strategy]** How do you split conversation windows to prevent data leakage while ensuring character dialogue coherence? **[Tencent]**
48. **[Weight Generalization Adjustment]** If I switch to a different batch of data for testing, the weights may no longer be applicable. How do you adjust them? **[Ant Group]**
49. **[Model Distillation and Domain Adaptation]** Assuming you have a large model with strong inference capabilities, how can you use a smaller model to achieve a similar effect in a specific domain? **[ByteDance]**
50. **[Hybrid Fine-Tuning Strategy]** Have you tried using LoRA for local models and full parameter fine-tuning for others? **[Tencent]**
51. **[Catastrophic Forgetting Mitigation]** What strategies are there to prevent catastrophic forgetting during the SFT phase of LLMs? Specifically, how do you address catastrophic forgetting when incrementally training with LoRA? **[JD, Baidu]**
52. **[Structured Output Training]** Tool use & function calling: How do you train an LLM to stably output JSON schema? **[ByteDance]**
53. **[Training Phase Merging]** In your scenario, if you use a two-stage training process, how can you adjust it to a one-stage process? **[Baidu]**
54. **[Evaluation Method Comparison]** How do you fairly compare zero-shot, few-shot, and fine-tuning? **[Alibaba Tongyi]**
55. **[Vocabulary Modification Impact on Post-Training]** After making large-scale additions and deletions to the vocabulary, have you encountered issues where certain model capabilities cannot be corrected during post-training? **[Baidu]**
56. **[Long COT Data Construction]** How do you construct long COT data, and what is the complete process? How is COT training done, and how is the data constructed? **[Meituan, Alibaba Tongyi]**
57. **[Long-Tail Knowledge Data Construction]** For long-tail knowledge (obscure historical events, specific domain terms), how do you construct data to ensure the model can remember and not forget it? **[ByteDance]**
58. **[Non-Inference Mode Fine-Tuning]** You mentioned using Qwen3's small model for SFT, which has inference and non-inference modes. How did you implement non-inference fine-tuning? **[Tencent HunYuan]**
59. **[Domain-Specific Large Model Fine-Tuning Strategy]** If you need to train a domain-specific large model, how do you choose the pretraining model and design the fine-tuning strategy? **[Baidu]**
**L5 Comprehensive and Cutting-Edge**

1. **Post-Training Project Workflow and End-to-End Solution Design** Please describe a typical workflow for a large model post-training project from requirement analysis to deployment. Variant: Given the scenario of generating e-commerce product descriptions, design an end-to-end solution (input → model → strategy → output → monitoring) and explain the key points of each stage. 「Pinduoduo, Ant Group」

## RAG and Knowledge Base

**L1 Basic Understanding**

1. **Basic Concepts and Motivation of RAG** What is RAG (Retrieval-Augmented Generation)? Please introduce its basic concepts, motivation, process, modules, and the differences from traditional retrieval + model generation. What problems does RAG solve compared to fine-tuning? Why choose RAG over fine-tuning? What ablation experiments have you conducted to validate the solution? How does RAG improve generation quality? Why do large models need an external (vector) knowledge base? What are the main problems that using an external knowledge base solves? Why not use GraphRAG? Why not use ds directly? What is the primary role of large models in RAG? 「JD, Byte Seed, ByteDance, Tencent, Tencent Honyuan, Alibaba, Alibaba Tongyi」
2. **Post-Retrieval Processing** Is the output directly provided to the user after retrieval? Please explain the post-retrieval processing workflow. 「ByteDance」
3. **Knowledge Base Size** How much data does your knowledge base contain? 「Tencent」

**L2 Principle Understanding**

1. **LangChain Indexes and Retrievers** What are Indexes and Retrievers in LangChain? 「Baidu, Tencent Honyuan」
2. **RAGFlow Framework** Have you heard of ragflow? 「Alibaba」
3. **RAG Pipeline** Have you implemented a "recall-filter-generate" three-stage pipeline in RAG in your project? 「Meituan」
4. **RAG Definition, Differences from Traditional Processes, Evaluation, and Quality Improvement** What is RAG, and how does it differ from traditional retrieval + generation processes? How do you evaluate whether a RAG system works, and how do you improve generation quality? 「Alibaba」
5. **Common Issues in RAG** What are the most common issues encountered when using retrieval-augmented generation in practice? 「ByteDance」
6. **Mature Open-Source RAG Solutions** Have you explored any mature open-source RAG solutions? 「Alibaba」
7. **RAG Construction and Data Sources** How is RAG built, and what data is used? How is RAG constructed? 「ByteDance, Alibaba」
8. **RAG Framework Selection** Why didn't you use a framework for RAG? 「Baidu」
9. **RAG Workflow and Optimization Strategies** Please describe the workflow of a RAG system and the optimization strategies that can be applied. 「JD」
10. **Overall Architecture and Construction Process of RAG System** Describe the overall architecture and construction process of a RAG system, including the role of each module, the length of text truncation, and potential latency and accuracy issues in Agent landing scenarios. Variants: - Briefly describe the complete RAG chain and the core role of each module. - How is text chunking done? What strategy is used for document slicing? How is semantic segmentation performed? How is the research paper assistant chunked? How long is each chunk, and is there any overlap? How large is the knowledge base, and how are chunks divided? - What additional information is saved when documents are indexed after calculating embeddings? - Have you implemented vector indexing? Have you tried other vector similarity calculations? Euclidean space? Is the retrieval method dense retrieval, sparse retrieval, or hybrid retrieval? - What is the recall strategy for the knowledge base? Is an external search engine called? Can similar questions be searched once on the web? - What is the fallback if the knowledge base cannot be retrieved? - What are the advantages of using a chain over a pure prompt? How does it improve over TF-IDF? - Do scenarios like greetings and closing remarks also require RAG knowledge retrieval? 「JD, ByteDance, Baidu, Meituan, Tencent, Tencent Honyuan, Ant Group, Alibaba」

**L3 Implementation and Application**

**RAG and Knowledge Base**

1. **Form of RAG Construction** What form does RAG take in your project? 「Alibaba」
2. **Introduction to Other Knowledge Graphs and Usage Scenarios** Please introduce other knowledge graphs and provide examples of their usage scenarios. 「Alibaba」

1. **Chunking Strategy and Full RAG Chain** Project: What is the chunking strategy for RAG? Please introduce different document slicing methods and the full RAG chain process. 「Tencent, Ant Group」
2. **Comparison of Memory Mechanism and RAG** Compare the Memory mechanism with RAG retrieval augmentation in terms of differences, advantages, and application scenario differences. Can RAG be used to retrieve Memory? 「Meituan」
3. **Memory Implementation and Hierarchical Retrieval** How is Memory implemented? What is your memory mechanism? Is Memory retrieval hierarchical? 「ByteDance, Meituan」
4. **MinerU Document Parsing** How is MinerU roughly implemented, and why is its parsing quality good? 「ByteDance」
5. **PDF Parsing Repair** When using MinerU to parse PDFs, if LaTeX parsing is incomplete or incorrect, how is it generally fixed? 「Baidu」
6. **Query and Document Matching** How are queries and paper summaries matched in the second project? 「Ant Group」
7. **Common Query Rewriting Methods** What are the common query rewriting methods? Have you read or referenced any papers on query rewriting / query expansion? 「Meituan」
8. **Query Disambiguation Strategy** When a user's question is ambiguous, should you ask for clarification first or directly retrieve from the knowledge base? 「Alibaba」
9. **Knowledge Retrieval in Projects** 1. How is knowledge retrieval implemented in your project? 2. In what scenarios is GraphRAG needed, and what are its benefits? 「JD, Tencent」
10. **Optimization of RAG** What are the optimizations for RAG? What points in the RAG process can be optimized? How can the RAG process be optimized in combination with the Transformer structure and its improvements? 「JD, Meituan」
11. **Full RAG Chain Process** Fully describe the RAG chain process: data cleaning, document chunking, vector storage, retrieval recall, re-ranking, generation enhancement, and result tracing. 「Alibaba Tongyi」
12. **Core Principles and Techniques of RAG** Please explain the core principles, key technologies, and strategies of RAG, and how RAG can mitigate the hallucination problem in large models. 「Tencent, Tencent Honyuan, Alibaba」
13. **Comparison of RAG Variants** What are the differences between your RAG and ordinary RAG? Is your RAG project relatively simple? Have you thought about how to improve it later? 「JD, Ant Group」
14. **Evaluation of RAG System Response Quality** How do you evaluate the response quality of a RAG system? Have you used RAGAS or similar evaluation frameworks? 「ByteDance」
15. **Implementation, Recall Evaluation, and Improvement of RAG** How is RAG implemented, how is the recall result evaluated, and how is RAG improved? 「ByteDance」
16. **Improved RAG Methods** Besides the naive RAG paradigm, what other improved RAG methods do you know? 「JD」
17. **Guarantee and Evaluation of RAG Effectiveness** How do you ensure the recall rate and accuracy of RAG? How does RAG perform in different types of generation tasks? Are there any limitations? How does RAG mitigate hallucinations and solve the three core issues of large model hallucinations, knowledge lag, and missing private domain knowledge? How do you evaluate the effectiveness of RAG? What is the most important aspect of the RAG evaluation system? 「JD, Meituan, Tencent, Alibaba, Alibaba Tongyi」
18. **Evaluation of RAG Project Effectiveness** How do you evaluate the effectiveness of a RAG project? 「Tencent」
19. **Document Isolation in RAG** How is document isolation done in RAG? 「Meituan」
20. **Applicable Scenarios for RAG Solutions** What scenarios are suitable for retrieval, summarization, and clipping solutions? 「ByteDance」
21. **RAG Update Mechanism** How is RAG updated? 「Tencent」
22. **Guarantee of Content Relevance in RAG Retrieval** How does RAG ensure that the retrieved content meets user expectations? 「JD」
23. **RAG Retrieval and Re-ranking Process and Optimization** How are retrieval and re-ranking done in RAG? How is similarity matching specifically performed in RAG, and what is the process? How do query rewriting, query expansion, and intent recognition optimize RAG retrieval results? 「ByteDance, Baidu, Tencent, Alibaba Tongyi」
24. **Hybrid Scheme of Pull and Push** Would a hybrid scheme of pull and push be better? 「Tencent」
25. **Evaluation of RAG System Effectiveness** How do you evaluate whether a RAG system works or is effective? 「Alibaba」
26. **RAG Paradigms** What other RAG paradigms do you know? 「Ant Group」
27. **Evaluation of RAG System** How do you evaluate the effectiveness of a RAG system? Have you used end-to-end RAG evaluation frameworks? Have you optimized the evaluation module? Have you handled document directory structure parsing? 「Meituan, Alibaba」
28. **RAG Evaluation Metrics** From which dimensions should RAG systems design quantitative evaluation metrics (such as recall rate, accuracy rate) to measure overall effectiveness? Please explain the evaluation methods in specific application scenarios and mention the models and recall rate, accuracy rate testing methods used. 「JD, Meituan, Ant Group, Alibaba Tongyi」
29. **Adjustment of Semantic Segmentation Issues in RAG Development** If semantic segmentation issues are found during RAG development, how are they adjusted subsequently? 「JD」
30. **Principles and Applications of Reranker** Why is Reranker effective? What is the essential difference between Reranker and embedding retrieval? What is the relationship between Reranker and Cross-Encoder / Bi-Encoder? What problem does Reranker solve in the overall retrieval chain? Is the Reranker model (such as BGE-rerank) fine-tuned? How is the training data constructed? Why combine BM25 and BGE-rerank? 「JD, ByteDance, Meituan, Tencent, Alibaba Tongyi」
31. **Trade-offs in Chunk Size** What problems arise from chunks that are too large or too small? How do you balance recall coverage and information precision? 「Alibaba Tongyi」
32. **Chunking Strategies** What chunking strategies (fixed chunking, recursive chunking, semantic chunking) did you use in your project, and what are their respective advantages and disadvantages? What issues did you encounter, and how did you optimize them? 「Alibaba Tongyi」
33. **Chunking Strategies and Balancing** What strategies are typically used for chunking documents in RAG? How do you balance chunk size and information completeness? 「Tencent Honyuan」
34. **Handling Recall Results** What do you do if the recalled answer is not the desired one? 「Ant Group」
35. **High-Quality Context Recall for LLM** How do you recall high-quality context to feed into the LLM? 「Tencent Honyuan」
36. **Introduction to Vectorization** Can you provide more details on vectorization? Vectorization models? Vector databases? Re-ranking methods? 「Alibaba」
37. **Vector Database Selection** Comparison of vector database selection (Milvus, FAISS, ES, Chroma), commonly used internal Alibaba solutions, and reasons. 「Alibaba Tongyi」
38. **Vector Retrieval and Embedding Selection** What are the common vector retrieval models in RAG systems? Which vector model did you choose (such as OpenAI Embedding, specific dimensions)? Why did you choose this model? Have you conducted comparative evaluations of different embedding models? Why do vectorization? Why choose this vector database? 「ByteDance, Meituan, Tencent, Ant Group」
39. **Principles of Vector Retrieval** What are the principles of vector retrieval, why is it fast, and why might it be ineffective? 「ByteDance」
40. **Optimization of Vector Index Construction** How is the subsequent vector retrieval index (such as FAISS) constructed and optimized? 「Tencent Honyuan」
41. **Vector Index Structure** What is the structure of FAISS-HNSW when building RAG? What are the other options? 「JD」
42. **Impact of Vector Dimension on Retrieval** How does the size of the vector dimension affect retrieval performance and effectiveness? Does doubling the dimension always improve recall? 「Meituan」
43. **Architecture for Multi-Modal RAG** For enterprise-level multi-modal retrieval-augmented generation (RAG) systems, when the underlying image and text vector database reaches the billion level, how do you design a two-stage collaborative architecture for efficient dense vector recall and multi-modal re-ranking to achieve the optimal balance between recall rate and computational latency? 「Tencent」
44. **Handling 200-Page PDF Documents in RAG** How do you handle 200-page PDF documents and their table and image data in RAG systems? 「JD」
45. **Handling Excessive Vector Data** What do you do if there is too much data in the vector space? HNSW? 「Alibaba」
46. **Embedding Model Selection** What are the main considerations for choosing BGE as the embedding model in RAG practice? 「Tencent Honyuan」
47. **Citation Generation** How do you ensure that each sentence in the final generated response has a citation? 「JD」
48. **Chunking Strategies and Hyperparameters** What chunking strategies are used in RAG? How are hyperparameters like chunk size and overlap set? How is text chunking specifically done in your project? What are some tricks? How are files split? How much data is involved? 「Baidu, Meituan, Tencent, Alibaba」
49. **Chunking Strategy for Documents** What is the chunking strategy for RAG? Why not use fixed length, but instead use hierarchical chunking based on Markdown structure? How are your papers stored, and how are chunks divided? 「ByteDance, Meituan, Tencent」
50. **Handling Unclear Document Structure** What do you do if the document structure is unclear? 「ByteDance」
51. **Query Rewriting in Projects** Have you done query rewriting in your project? 「ByteDance」
52. **Comparison of Retrieval and Re-ranking Models** What are the differences between BM25, vector retrieval, hybrid search, BGE-rerank, Qwen3-Embedding, and BGE-M3 in terms of retrieval and re-ranking models? What are the differences between pure vector retrieval, BM25 keyword retrieval, and hybrid retrieval in the RAG recall stage? Why does Alibaba business mainly promote hybrid retrieval? 「JD, Tencent, Alibaba Tongyi」
53. **Post-Retrieval Processing and Re-ranking** What do you do if the order of the retrieved documents in RAG is not good? How do you exclude low-quality segments from the RAG recall results? Is query rewriting placed before or after retrieval? 「ByteDance, Baidu, Tencent Honyuan」
54. **Design of Retrieval Module in RAG System** How is the retrieval module typically designed in RAG systems? 「Alibaba」
55. **Model Role** Is this model essentially an evidence retriever or a general language model used to filter evidence? 「Alibaba」
56. **Hybrid Retrieval and Recall Optimization** How is the retrieval stage done, and why is hybrid retrieval more effective? How do you ensure that the recalled documents are as relevant as possible to the query? 「ByteDance, Tencent Honyuan」
57. **Hybrid Retrieval Strategy in Projects** What is the hybrid retrieval strategy in your RAG project? 「Tencent」
58. **Improving LLM Response Quality** How do you ensure that the LLM generates high-quality responses based on the query and context? 「Tencent Honyuan」
59. **Controlling Generation Quality** How do you control the quality of the generated answers? Have you introduced external knowledge sources or enhanced model capabilities? 「Baidu」
60. **Directory Routing** When a customer asks a question, they do not specify a directory. How do you determine which directory to prioritize? 「Tencent」
61. **Knowledge Layering** Where is the knowledge layering action completed, and how is it done? 「Alibaba」
62. **Impact of Knowledge Matching on Segmentation Accuracy** Does knowledge matching error significantly affect the accuracy of segmentation? 「Alibaba」
63. **Construction and Update of Knowledge Base** How is the knowledge base typically constructed and updated? 「Tencent Honyuan」
64. **Methods for Constructing RAG Knowledge Base** How was the RAG knowledge base constructed during your internship (what methods were used)? 「Alibaba」
65. **Index Construction and Acceleration** How is the FAISS index constructed? How does LangChain handle embedding and vector storage? What is the acceleration principle of LangChain indexing? 「Baidu, Tencent, Tencent Honyuan」
66. **Memory System** How is the memory system implemented? 「Ant Group」
67. **Optimization of Semantic ID Generation** What optimizations were made in the process of generating semantic IDs? 「Meituan」
68. **Semantic Segment Splitting and Information Extraction** Semantic segment splitting and key information extraction from paragraphs (sentences). 「Tencent Honyuan」
69. **Overall Logic of Semantic Caching** What is the overall logic of semantic caching? 「ByteDance」
70. **Handling Overlong Paragraphs** What do you do if the paragraph length exceeds chunk_size? 「Tencent」
71. **Routing Decision** If asked "How high is Mount Everest," what is the principle behind the AI's decision to route to a specific directory? 「Tencent」
72. **Error Localization** If the answer is incorrect, how do you determine whether it is a retrieval error or a generation error? 「Ant Group」
73. **Handling Long Context in RAG** How do you handle long context in RAG? 「Alibaba」
74. **QA for Long Documents** How is QA for long documents done, including the pipeline? 「Tencent Honyuan」
75. **Domain Segmentation** The complexity of queries in different domains (such as medical, scientific, papers) varies. Has your project done domain segmentation? 「Alibaba」
**L4 Optimization and Diagnosis**


1. **[AgenticRAG]** What are the differences between traditional RAG and AgenticRAG, and the business scenarios they are suitable for? Have you ever explored solutions like AgenticRAG or proactive RAG? **[Meituan, Alibaba Tongyi]**
2. **[DeepResearch Enhancement]** How can the professional depth of DeepResearch be enhanced? **[Baidu]**
3. **[Embedding and Rerank Model Selection and Fine-tuning Data Construction]** What embedding and rerank models are used, and how would you construct the fine-tuning data? **[Ant Group]**
4. **[GraphRAG]** How does GraphRAG handle incremental scenarios? How is retrieval implemented in GraphRAG? What problem scenarios is GraphRAG suitable for that traditional RAG struggles with? Please introduce the approach, applicable scenarios, benefits, and challenges of GraphRAG. **[ByteDance, Meituan, Tencent, Tencent Hunyuan]**
5. **[HNSW vs IVF-Flat]** What are the advantages and disadvantages of HNSW and IVF-Flat vector indexing structures? How would you choose between them for a document collection of a million documents? **[ByteDance]**
6. **[Mem0 Memory System]** What are the implementation details of the Mem0 memory system? **[Meituan]**
7. **[RAG vs Fine-tuning Comparison and Trade-offs]** The core trade-offs between RAG and fine-tuning: when to use RAG, when to use fine-tuning, and when to combine both? Which do you think is more important? **[Tencent, Alibaba Tongyi]**
8. **[RAG and Progressive Disclosure]** In a progressive disclosure architecture, is RAG still necessary? **[Ant Group]**
9. **[RAG Optimization Methods]** How do you optimize RAG? **[Meituan]**
10. **[RAG Full Pipeline Construction]** How do you build the entire pipeline from data cleaning to the launch of the retrieval service, and how do you handle chunk splitting? **[Meituan]**
11. **[RAG Recall Issues Resolution]** How do you address issues such as inaccurate recall, missing context, and noisy recall in RAG? **[Alibaba Tongyi]**
12. **[RAG Incremental Updates and Distribution Bias]** How do you build a knowledge base in RAG and dynamically update it incrementally? How do you avoid retrieval bias caused by distribution inconsistencies between new and old documents? With a large number of daily document additions and modifications in the business knowledge base, how would you design a real-time incremental update solution to ensure low-latency and controllable consistency in retrieval results? **[ByteDance, Meituan]**
13. **[RAG Application Scenarios]** How can a large model be used to find the most suitable supplier based on a tender document? **[JD]**
14. **[RAG Improvement Directions]** Open-ended question: What improvements do you think are needed or possible for current RAG systems? **[JD]**
15. **[RAG System Troubleshooting]** What should be done if the RAG system performs poorly after deployment? **[Meituan]**
16. **[RAG Bottlenecks]** What do you think is the biggest bottleneck in RAG currently? **[Meituan]**
17. **[RAG Bottlenecks and Development]** Discuss papers and projects, talk about RAG bottlenecks and future development perspectives, including LoRA training. **[Alibaba Tongyi]**
18. **[RAG Generation Optimization]** In RAG, after retrieval, the query and document snippets are input into a large model to generate answers. Are there any other methods that could improve the effectiveness of this process? **[Tencent]**
19. **[RAG System Design]** You need to implement a RAG Q&A service. Please describe the invocation order and timeout budget for the core components on the backend side (vectorization service, vector database, keyword retrieval, rerank service, LLM generation service). **[Meituan]**
20. **[RAG Pipeline Construction for Specialized Domains]** Scenario question: Given some specialized domain knowledge, such as medical knowledge or legal statutes, how would you build a RAG pipeline to create an intelligent assistant? **[ByteDance]**
21. **[Code-RAG Design]** How would you design Code-RAG? **[Meituan]**
22. **[Complex Document Processing]** How do you parse, chunk, and store complex documents (tables, images, PDF scans)? **[Alibaba Tongyi]**
23. **[Multi-Source Conflict Priority]** If the retrieved literature, patient records, and web search results conflict, how do you prioritize them? **[ByteDance]**
24. **[Multi-Path System Enhancement]** How do you implement multi-path system enhancement strategies? **[Tencent]**
25. **[Multi-Turn Dialogue Retrieval]** Scenario question: In multi-turn dialogues, if the question contains a demonstrative pronoun like "it," how do you perform retrieval in the vector database? **[Tencent]**
26. **[Large-Scale Document Library Optimization]** With a document library of tens of millions of documents, generation is too slow. Besides hybrid recall, are there other methods to optimize this? **[ByteDance]**
27. **[Real-Time Update Consistency]** If the product knowledge base is updated in real-time, how do you ensure that the RAG recall results are consistent with the inventory? **[JD]**
28. **[Embedding Model Fine-tuning]** How do you fine-tune the embedding model, select negative samples, and what other fine-tuning methods can be used in RAG? **[Tencent]**
29. **[Retrieval Techniques and Evaluation]** Including FAISS, IVF, IVF-PQ, HNSW, rerank, hard negatives, and how to evaluate retrieval effectiveness. **[ByteDance]**
30. **[Hybrid Content Chunking Strategy]** If a user's document contains both large blocks of text and dense table data, would you use a uniform chunking strategy? **[ByteDance]**
31. **[Special Document Handling]** How do you handle relational documents and industry-specific documents in RAG? **[Meituan]**
32. **[Reasonableness of Similarity Filtering]** In medicine, there are cases where semantic similarity is high but the actual conditions differ significantly. Is using similarity filtering reasonable? **[Meituan]**
33. **[Knowledge Graph Construction]** How do you construct a knowledge graph, and how are nodes extracted? **[Tencent, Alibaba]**
34. **[Answer Traceability and Compliance]** How do you implement answer traceability and citation annotation in RAG Q&A to ensure compliance and controllability of responses? **[Alibaba Tongyi]**
35. **[Long Context Models and RAG Substitution]** 128k ultra-long context models are becoming common. Do you think they can completely replace traditional RAG vector retrieval in actual business scenarios? What scenarios still require RAG? **[ByteDance]**

**L5 Comprehensive and Cutting-Edge**


1. **[Enterprise-Level RAG Design]** Design an enterprise-level RAG system, including a hierarchical memory architecture: L1 sliding window, L2 summary compression (LLM and rule-based pruning), L3 long-term file storage. **[ByteDance Seed, ByteDance]**

## Agent and Tool Invocation

**L0 Insufficient Context (Difficulty to be Determined)**

**Insufficient Context**

1. How many intents are defined in total? **[JD]**
2. What are the common failures? **[JD]**
3. How can the Agent achieve this? **[Baidu Wenxin]**
4. What is the role of the Agent? **[ByteDance]**
5. Do you have any experience with Agent-related questions? **[ByteDance]**

**L1 Basic Understanding**


1. **[Agent Basic Concepts]** 1. What is an Agent? What is the difference between an Agent and an LLM? 2. What is Function Call? 3. What is AgentScope? 4. What is LangChain? What is a LangChain model? 5. What are Skills? Please introduce the eight core concepts related to Agents and discuss your understanding of Agents. **[JD, ByteDance, Baidu, Tencent, Tencent Hunyuan, Ant Group, Alibaba]**

**L2 Principle Understanding**


1. **[Agent Skills Understanding]** Please explain your understanding of Agent Skills. **[Baidu]**
2. **[Agent vs Workflow Comparison]** Agent vs Workflow: Compare the differences between Agents and Workflows. **[Alibaba]**
3. **[Agent and Tool Invocation]** 1. If no post-training is done, does the Agent algorithm position still belong to the algorithm position? Please analyze from the perspective of the algorithm position definition. 2. Have you used Skills in Agent projects? Please describe the definition, role, and usage scenarios of Skills. **[Tencent, Alibaba]**
4. **[Agent and Tool Invocation Comprehensive]** Please introduce the following Agent-related concepts: 1. Agent working principles and components; 2. Agent autonomous planning; 3. Agent application scenarios; 4. Differences between Agent, Pipeline, Workflow, and CLI; 5. Multi-Agent concept; 6. Sub-Agent task definition; 7. ReAct idea and implementation (whether using Python components); 8. LangChain Agent; 9. LangChain vs LangGraph selection; 10. MCP protocol (definition, role, framework principles, application scenarios) and its relationship with Agents; 11. MCP interface usage; 12. Number of MCP tools described; 13. Skill content (whether to include code); 14. Models with strong tool orchestration capabilities; 15. Applications of AI/Agent in data processing; 16. LLM practical application experience. **[JD, ByteDance, Baidu, Baidu Wenxin, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba]**
5. **[Agent Principle]** Agent principle: Explain the basic principles of Agents. **[Baidu]**
6. **[Agent External Tool Invocation]** Which external tools does the Agent invoke? **[ByteDance]**
7. **[Agent Definition Boundaries]** Is tagging considered an Agent? **[Alibaba]**
8. **[Agent Loop Process]** What is the loop process of an Agent? **[Meituan]**
9. **[Agent Performance Evaluation]** Is the performance improvement of Agents in tasks significant? For example, how effective are they in developing chatbots and text generation tools? **[JD, Baidu]**
10. **[Agent Data Interaction]** How does data interaction occur in Agents? **[JD]**
11. **[Agent Overall Process]** How is the overall process of an Agent implemented? **[Meituan]**
12. **[Agent Architecture vs LLMChain]** Briefly describe the basic architecture of Agents and explain the differences between it and traditional LLMChain. **[Meituan]**
13. **[Agent Architecture Evolution]** Is the Agent application development you are currently working on a new architecture or the previous one? **[Ant Group]**
14. **[Agent Framework Tools]** What tools did you use to build this Agent framework? **[Tencent]**
15. **[Agent Components and Working Principle]** How does an Agent work, and what are its components? **[Baidu]**
16. **[Agent Evaluation Dimensions]** What dimensions are typically included in the evaluation system for Agents? **[Alibaba]**
17. **[AI Coding Usage]** How is AI coding generally used? **[Ant Group]**
18. **[Codex Command Line]** Isn't using Codex in the command line also a form of dialogue? What makes it advanced? **[Tencent]**
19. **[Codex Efficiency Improvement]** How does Code/Codex improve efficiency? **[Ant Group]**
20. **[Coze Platform]** Have you used popular platforms like ByteDance's Coze? **[JD]**
21. **[Function Call and Tool Invocation Relationship]** What is the relationship between Function Call and Agent tool invocation? **[ByteDance]**
22. **[HANAS Mode]** Have you used HANAS mode? **[Ant Group]**
23. **[LangChain Agents and Toolkits]** What are Agents and Toolkits in LangChain? **[Baidu, Tencent Hunyuan]**
24. **[LangChain ExampleSelectors]** What are ExampleSelectors in LangChain? **[Baidu]**
25. **[LangChain Features and Functions]** What features does LangChain include, and what functions does it support? **[Baidu, Tencent Hunyuan]**
26. **[LangChain Components and Chains]** What are Components and Chains in LangChain? **[Baidu]**
27. **[LangChain Component Linking]** How does LangChain link multiple components to handle a specific downstream task? **[Tencent Hunyuan]**
28. **[LangChain LLM Invocation]** How does LangChain invoke LLMs to generate responses? **[Tencent Hunyuan]**
29. **[LangGraph vs In-House Development]** LangGraph or in-house development? **[ByteDance]**
30. **[MCP Architecture]** What are the responsibilities of the three layers in the MCP architecture: Host, Client, and Server? **[Meituan]**
31. **[OpenClaw]** Discuss the technical innovations of OpenClaw. **[Tencent]**
32. **[ReAct Idea]** Explain the ReAct idea. **[JD]**
33. **[README Acceptance Process]** Your goal is to accept the project according to README.md. Requirement: Verify each item in the README, and mark which have been done and which have not. **[Ant Group]**
34. **[Superpowers Framework]** Are you familiar with Superpowers? **[Meituan]**
35. **[Code Generation Application Scenarios]** In which scenarios is AI-generated code applicable? **[Ant Group]**
36. **[Tool Invocation Methods and Types]** How are tools invoked? What types of tools are there? How is a specific tool executed? **[Ant Group]**
37. **[Open-Source Memory Frameworks]** Ask about some open-source memory frameworks, such as MemGPT and Zeta. **[Alibaba]**
38. **[New Agents]** Have you explored any new Agents? **[Alibaba]**
39. **[Manual Handover]** How do you switch to manual intervention? **[JD]**
**L3 Implementation and Application**


1. **[Agent Training Output Tokens]** What is the average number of output tokens in your Agent training? 「Tencent」
2. **[Agent JSON Format Error]** Have you encountered JSON format errors with your Agent? 「ByteDance」
3. **[Agent SFT Training]** How is an Agent trained through SFT? 「Alibaba」
4. **[Agent Skill Development and Usage]** Have you written your own Skills? Have you written or used any Skills yourself? 「Meituan, Ant Group」
5. **[Agent vs Fine-Tuning Applicability]** What problems are Agents and model fine-tuning respectively suitable for? 「Alibaba」
6. **[Agent/Workflow Construction]** Have you built some small Agent/Workflow demos? Have you constructed any workflows or agents? 「Baidu, Alibaba」
7. **[Agent Context Optimization]** Have you optimized the context for your Agent? How is the context specifically layered and assembled in requests to large models? 「Meituan, Tencent」
8. **[Agent vs OpenClaw Comparison]** What is the essential difference between your Agent and products like OpenClaw? 「Ant Group」
9. **[Agent and RAG Integration]** Have you used Agent and RAG together? 「JD」
10. **[Agent Business Application]** What are the latest applications of Agent technology in specific business scenarios? 「Ant Group」
11. **[Agent Business Problem Modules]** Which modules of an Agent do you think are most likely to encounter issues in real business scenarios? 「Baidu」
12. **[Agent Task Planning Prompt]** What Prompt strategy does your Agent use for task planning? 「Ant Group」
13. **[Agent Information Collection and Conclusion Output]** How does your Agent determine when it has collected enough information and finally provide the output conclusion? 「ByteDance」
14. **[Agent Collaboration Modes]** Are you familiar with collaboration modes like Agent Team and SubAgent? 「Ant Group」
15. **[Agent Applicability in Scenarios]** Why use an Agent to solve this scenario? 「JD」
16. **[Agent Multi-Round Dialogue Memory]** How does an Agent avoid forgetting the initial task in multi-round dialogues? 「Alibaba」
17. **[Agent Workflow and Architecture]** Can you introduce the workflow of your Agent? What architecture did you use in your previous Agent project? How did you design different blocks in the demo you built? 「ByteDance, Meituan, Alibaba」
18. **[Agent Tool Use]** Have you worked on agent tool use? 「Alibaba Tongyi」
19. **[Agent Tool Design and Invocation]** Can you explain the multi-tool invocation chain in a project with an example? How did you design the Agent tool invocation process in the project? Was the tool design in the form of a workflow? How was the DAG graph constructed? You used LangGraph to implement the multi-tool invocation chain. What are the core advantages compared to pure Prompt engineering methods? Can you explain the Agent's approach in the project? 「JD, ByteDance Seed, ByteDance, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba」
20. **[Agent Application Value]** What problems has the Agent application development you are currently working on solved that were previously unsolvable? 「Ant Group」
21. **[Agent Development Process]** The core approach is divided into six steps. Can you briefly explain them? First, let the AI read through the README, output the project goals and functional points, verify if there are any misunderstandings, and do not write code yet. 「Ant Group」
22. **[Agent Contradictory Instruction Handling]** How does an Agent handle contradictory instructions? 「Baidu Wenxin」
23. **[Agent Data Security]** Data security issues often arise in Agents. Have you handled any? 「Tencent Hunyuan」
24. **[Agent Construction Bottlenecks]** What bottlenecks did you encounter while building an Agent? 「Baidu」
25. **[Agent Composition and Implementation Methods]** What are the components of an Agent, and what specific implementation methods do you know? What are the core modules? What is the core architecture? Can you briefly explain the construction of an AI application (Agent), including the modules involved? What are the components and implementation methods of an Agent? 「ByteDance, Baidu, Baidu Wenxin, Meituan, Ant Group」
26. **[Agent Workflow vs Architecture]** What is the difference between Agentic Workflow and Agentic Architecture? 「Meituan」
27. **[Agent Frameworks and Design]** Which Agent frameworks are you familiar with? Besides large models, what other parts would you design for a good Agent? 「Tencent」
28. **[Agent Framework Comparison]** Which Agent development frameworks (such as LangChain, LlamaIndex, LangGraph, MetaGPT) do you know? What are their core application scenarios and fundamental differences? 「Meituan, Alibaba」
29. **[Agent Framework Understanding]** What is your understanding of Agent frameworks (LangChain, LangGraph)? 「Alibaba」
30. **[Agent Model Capability vs Framework]** In an Agent, is model capability more important or is designing the framework more important? 「Alibaba」
31. **[Agent Model Deployment]** How was the model deployed in your Agent project (API calls)? 「Alibaba Tongyi」
32. **[Agent Horizontal Comparison and Evaluation]** Have you conducted a horizontal technical comparison or evaluation of your Agent with other excellent open-source projects? 「Alibaba」
33. **[Agent Infinite Loop Resolution]** How do you resolve infinite loop issues in Agents? 「Meituan」
34. **[Agent Process Optimization]** If fewer steps are needed to achieve the user's desired effect, how would you improve the process? 「Baidu」
35. **[Agent State Controllability, Recoverability, and Observability]** How do you understand the controllability, recoverability, and observability of an Agent's state? 「Meituan」
36. **[Agent Perspective and Key Points]** What is your perspective on Agents? What are the key points to making a good Agent? 「Ant Group, Alibaba」
37. **[Agent System Prompt Design and Iteration]** How did you design and iterate the system Prompt for your Agent? 「Baidu」
38. **[Agent Comprehensive Understanding and Design]** What is your understanding of Agents? Which Agent frameworks have you used? How do you ensure fast response times? How do you improve recognition accuracy? How do you manage the user's context? What is your understanding of LangGraph? What is your understanding of MCP? What is your understanding of good Agent memory in the industry? What are the common solutions in the market? Is there any pre-analysis for code parsing? How does it handle and store long-term memory? How do you write a tool Schema? How do you schedule tool invocations? What are the methods to solve format chaos in tool invocation outputs? When the tool returns a long result, should it be trimmed, summarized, discarded, or compressed? Can the toolchain be skillized? What are the core links affecting the alignment of tool invocations in large models? How do you ensure high accuracy of the Agent? How do you improve the efficiency of multi-tool invocations? How do you use Claude to connect to Notion MCP? How is the intent planning designed? What are the common memory types and design techniques for anthropomorphic memory? Is the overall structure master + subAgent or Workflow? Does it make "brain" decisions or just "mouth" explanations? 「JD, ByteDance Seed, ByteDance, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba」
39. **[Agent Paradigm Comparison]** Comparison of Agent paradigms with three-node state machines: - What are the differences between the Plan & Execute and ReAct paradigms? Please introduce their basic principles and characteristics. - How does the state machine flow between Planner → Executor → Replanner? 「Meituan, Alibaba」
40. **[Agent Planning and Replanning]** Do you handle both judgment and replanning simultaneously? 「Meituan」
41. **[Agent Memory and Skills]** How is the memory space managed in an Agent? What is the principle behind the skills function of an Agent? How are short-term and long-term memory implemented in an Agent? How is the memory function implemented in an Agent? In a conversation, it relies on the context window to remember, and for cross-conversations, it extracts summaries and stores them in a long-term memory database, which is retrieved and recalled the next time. What solutions do you think exist for memory issues in Agents? 「JD, ByteDance, Tencent, Alibaba」
42. **[Agent Output Optimization]** What do you do if the Agent's output is not satisfactory? 「JD」
43. **[Agent Selection Considerations]** Why not directly use Claude Code or an internal Agent? Why consider the LangGraph framework? Why choose to use LangChain? 「ByteDance, Meituan, Alibaba」
44. **[Agent Long Context Handling Capability]** How does an Agent handle long contexts? What capabilities does an Agent have for handling long texts? 「Baidu Wenxin, Alibaba」
45. **[Agent Long and Short-Term Memory Design]** How do you design long and short-term memory in an Agent? 「Tencent」
46. **[AI Agent Development]** Discuss your understanding of the development of AI Agents (from pure LMs to the introduction of Tools/MCP, thought chains, few-shot learning, RAG, multi-agents, and skills). 「Alibaba」
47. **[AI Agent in Code Engineering]** What do you think about using AI Agents to help write code, review, and organize engineering? 「Alibaba」
48. **[AI Coding Tools]** The specific process of AI coding. Are you familiar with Claude Code, Codex, etc.? What model does Claude Code use? What is the purpose of Claude Code's hook? In what scenarios? How is the memory mechanism designed in Claude Code? What are the built-in tools? What are the differences in how Claude Code and Cursor invoke large models at the bottom layer? 「ByteDance, Baidu Wenxin, Meituan, Tencent, Alibaba」
49. **[Coding Agent Modes]** What are the common modes when using a Coding Agent? 「Baidu」
50. **[Coding Agent Modes and Capabilities]** What are the common usage modes of a Coding Agent, and what are the differences between them? Please describe the capabilities of a Coding Agent. 「Baidu」
51. **[DeepResearch]** Are you familiar with DeepResearch? What is its core? 「Ant Group」
52. **[Dify Usage Issues and Optimization]** What issues did you encounter while using Dify, and how did you optimize it? 「Baidu」
53. **[Function Calling vs MCP]** For example, what are the differences between Function calling and MCP? 「Meituan」
54. **[Function Call vs MCP vs Skill]** What are the advantages of Function Calling, MCP, and Skill? Explain the differences and pros and cons of Function Call to MCP to Skills. 「Meituan, Alibaba」
55. **[GUIAgent]** GUIAgent. Although I don't know what this is used for in game AI, many game companies are working on this during interviews. 「Tencent Hunyuan」
56. **[LangChain]** What are the core concepts of LangChain? How do you use LangChain? Does LangChain also have a Plan or React framework? Why not use LangChain? What are the inefficiencies in token usage in LangChain? What are the problems and disadvantages of LangChain? Introduce the differences between LangChain and Dify. What are the main differences between LangChain and LangGraph, and how do you understand them? 「ByteDance, Baidu, Tencent Hunyuan, Alibaba」
57. **[LangChain Comparison]** What are the advantages and disadvantages compared to LangChain? 「Meituan」
58. **[LangGraph]** How do you build a LangGraph framework? What is it implemented with? What is the principle of the state machine in LangGraph? What specific actions does LangGraph have? (The specific topology of LangGraph) What are the advantages of LangGraph compared to other open-source intelligent agent orchestration tools? Does LangGraph have compatibility issues with other tools? If so, how did you solve them? 「Baidu, Meituan, Alibaba」
59. **[LangGraph vs LangChain Paradigm]** Can the LangGraph paradigm replace the LangChain (Plan) paradigm? Please compare the design philosophies, application scenarios, and pros and cons of both. 「Alibaba」
60. **[MCP Invocation in LangGraph]** How do you make the model invoke MCP in LangGraph? 「Alibaba」
61. **[Necessity of LangGraph State Management]** Is state management in LangGraph necessary in existing scenarios? 「Baidu」
62. **[Question-Answer System Construction with LangGraph]** What components are needed to build a question-answer system based on LangGraph, and what are the specific steps? 「Baidu」
63. **[LLM and Appium Integration]** How do you integrate LLM with Appium? Please describe how to use LLM to drive Appium for mobile automation testing or operations. 「Alibaba」
64. **[Long-Term Memory Implementation]** How do you understand the implementation of long-term memory? 「Baidu」
65. **[MCP, Prompt, CLI, Skill, Harness Relationship]** How do you understand the concepts of MCP, Prompt, CLI, Skill, and Harness, and their relationships? 「Tencent」
66. **[MCP Principle and Comparison]** - Explain the principle of MCP. - What are the specific dynamic routing mechanisms in MCP? - What are the differences between MCP and Function Call? Introduce MCP and its advantages over Function Call. - What are MCP and Skill, and what are their functional differences? - What are the differences between Skills and MCP? 「ByteDance, Baidu, Meituan, Alibaba」
67. **[Mock Implementation]** How is Mock implemented? Please explain the implementation principle and common methods of Mock in Agent or tool invocation testing. 「ByteDance」
68. **[Multi-Agent Construction, Role Division, and Communication]** - How do Agents communicate in a multi-Agent system? - Role division in multi-Agent collaboration: planner, executor, critic. - How is a multi-Agent system constructed, and how does it meet business needs? 「ByteDance, Meituan」
69. **[Reflection and Memory Mechanisms in Multi-Agent]** Introduce the roles of Reflection and Memory mechanisms in a multi-Agent system. 「Baidu」
70. **[OpenClaw and Skills]** Are you familiar with OpenClaw? Have you written your own Skills? Are you familiar with OpenClaw's Skills? Please introduce OpenClaw and its Skills mechanism. 「Alibaba」
71. **[Agent Frameworks like OpenClaw]** Have you used agent frameworks like OpenClaw? Can you discuss how you used them in your projects? 「Ant Group」
72. **[RAG Tool Invocation]** How is tool invocation done in RAG? Please describe how to integrate tool invocations in an RAG system. 「Baidu」
73. **[React vs Reflection]** Explain the differences between the React and Reflection paradigms of intelligent agents. 「Meituan」
74. **[ReAct Principle and Comparison]** - What is the basic principle of ReAct? What are its advantages over CoT? Introduce the ReAct mechanism and the entire process. - Can the thinking part of CoT in the ReAct framework automatically invoke tools? - Compare ReAct with Workflow, and explain the differences between ReAct and other paradigms. - Is replanning always necessary? 「JD, ByteDance, Meituan, Ant Group」
75. **[ReAct Loop]** Please explain the working principle of the ReAct loop, including how it identifies actions, executes tools, receives observations, and continues reasoning. Why use ReAct? 「ByteDance, Tencent」
76. **[Skills vs Function Call]** Can Skills replace Function Call? How can they replace it? Analyze the similarities and differences between Skills and Function Call, and the conditions for replacement. 「Tencent」
77. **[Skills Mechanism]** What is the principle of the Skills mechanism? What does it specifically do? Why do we need skills? How would you design a good skill? 「ByteDance, Meituan, Ant Group, Alibaba」
78. **[Skills Design and Optimization]** How do you design and implement the Skills system? Have you written any Skills yourself, and how did you optimize them? 「ByteDance, Ant Group」
79. **[Skills Quality Evaluation]** How do you evaluate the quality of a Skill? 「Ant Group」
80. **[Skill Encapsulation Principles]** What kind of functions do you think are suitable for encapsulation into Skills? 「Tencent」
81. **[Skill Development Experience]** What Skills have you written yourself? 「ByteDance Seed」
82. **[Subagent Design]** What is the design of Subagents? 「Meituan」
83. **[Summary Node Role]** In project two, the Summary node was mentioned. What do you think is the role of this Summary node in Agent projects or the entire report generation chain? 「Tencent」
84. **[Token Consumption Investigation]** How do you investigate rapid token consumption? 「ByteDance」
85. **[Tool Calling vs ReAct Comparison]** What are the differences between tool calling and ReAct? 「ByteDance」
86. **[Tool Calling Implementation]** How did you implement tool calling in your project? 「ByteDance」
87. **[Tool Schema Design]** How do you design a Tool Schema? 「Tencent」
88. **[Workflow vs Agent Comparison]** What are the core differences and application scenarios between Workflow and Agent? If the logic is already clear, why use a complex architecture Agent instead of a workflow? What are the differences between workflow and agent, and why make it an agent instead of directly using a workflow? 「JD, ByteDance, Meituan」
89. **[Expert System Model and Path Matching]** What model is used in the expert system, and do you know about path matching? 「Tencent」
90. **[Business Agent vs General LLM]** Briefly introduce your understanding of Meituan's business Agent and its core differences from a general LLM chatbot. 「Meituan」
91. **[Code Feeding to LLM]** How do you feed project code to LLMs using tools like Trae? 「Meituan」
92. **[Code Generation and Workflow Constraints]** Do you use workflow constraints when writing code? 「Meituan」
93. **[Internal Module Integration]** If some modules within the team have been packaged into pip, how do you make the Agent aware of these functions and invoke them at the appropriate time? 「Baidu」
94. **[Single Agent vs Multi-Agent Architecture Selection]** Is the project using a single Agent or a multi-Agent architecture? How do you choose between a single Agent and a multi-Agent architecture? 「ByteDance, Meituan」
95. **[Reflection Mechanism Role]** What is the role of the reflection mechanism? 「Meituan」
96. **[Reflection Module Logic]** Explain the logic of the reflection module in an Agent. 「JD」
97. **[Reason for External Tool Encapsulation]** Why do you need to encapsulate an additional layer after integrating external tools? 「Meituan」
98. **[Multi-Agent Technology and Mainstream Frameworks]** What technologies are related to multi-Agent systems? What are the most mainstream frameworks or methods recently? 「Baidu」
99. **[Skill Definition and Work Mode in Multi-Agent Systems]** What is a Skill in a multi-Agent system, and what is its specific work mode? 「Baidu」
100. **[Communication Between Intelligent Agents]** How do intelligent agents communicate with each other? 「Ant Group」
101. **[Multi-Level Memory Design]** How do you design short-term, medium-term, and long-term memory? What are the differences between short-term and long-term memory, and how do you distinguish and store them? 「JD, Meituan」
102. **[Large Model Tool Invocation Implementation]** How is tool invocation implemented in large models? Variants: - How is tool invocation implemented in large models? - How do large models implement tool invocations? 「Baidu, Baidu Wenxin」
103. **[Subagent Task Division]** What are the core tasks and divisions of each subagent? 「ByteDance」
104. **[Subagent Error Handling]** What do you do if a subagent responds incorrectly? 「Meituan」
105. **[Dialogue System Response Speed]** If the dialogue system needs to respond promptly, what should you do? 「Alibaba Tongyi」
106. **[Tool Invocation Accuracy Calculation]** How is the accuracy of model tool invocations calculated? 「Tencent」
107. **[Tool Invocation Failure Handling]** If a tool invocation fails, how does the system continue to complete the task? 「Alibaba」
108. **[Tool Invocation Order]** How is the order of different tool invocations determined? 「Alibaba」
109. **[Tool Boundaries]** Do you have any understanding of tool boundaries? 「Baidu」
110. **[Tool Return Result Schema Validation]** How do you ensure that the return results of external tool invocations by the Agent conform to the business Schema specifications? 「Meituan」
111. **[Open-Source Agent Memory Structure]** What is your opinion on the memory structures of some open-source Agents? 「Alibaba」
112. **[Parallel Thinking and Tool Invocation]** Can the model think and invoke tools simultaneously? 「JD」
113. **[Search Engine Result Filtering]** If the Agent invokes a search engine, how do you avoid irrelevant results affecting the response? 「Meituan」
114. **[Natural Language Exceeding Process Handling]** What happens if natural language exceeds the process? 「Alibaba」
115. **[Interaction Between Planning and Execution Modules]** How do the planning module and the execution module interact? 「Alibaba」
116. **[Memory Recall Strategy]** When using a memory system, which memories should be recalled and used, and which should not be used? 「Baidu」
**L4 Optimization and Diagnosis**


1. **[Agent Harness]** Explain your understanding of Agent Harness, including its possible design principles or philosophy. **[ByteDance]**
2. **[Agentic RL]** When using Agentic RL, when should tools be used? What is the design philosophy of Agentic RL? **[ByteDance, Alibaba]**
3. **[Agentic Training Loss]** What is the agentic training loss? **[Pinduoduo]**
4. **[Agent/RAG Stress Testing]** Stress testing plans for Agent/RAG systems, focusing on metrics such as QPS, response latency, throughput, error rate, hallucination rate, and token consumption. **[Alibaba Tongyi]**
5. **[Agent Sandbox]** What is the relationship between Agent Sandbox scheduling and Kubernetes scheduling? What are the core metrics for scheduling? What is the essence of scheduling problems? What should be modeled in resource profiling? How do you perform pre-warming? Why is it necessary to have sleep and wake-up mechanisms? How do you design multi-level caching? **[Alibaba Tongyi]**
6. **[Agent SFT Optimization Selection]** How do you determine which Agent should undergo SFT optimization? **[ByteDance]**
7. **[Agent SFT Dependency Analysis]** During the agent training process, which is more dependent on SFT: tool invocation itself or subsequent content generation based on the tool invocation results? **[Alibaba]**
8. **[Agent Token Optimization]** When designing an Agent, how do you reduce token consumption while ensuring effectiveness? **[Alibaba]**
9. **[Agent Business Implementation]** How do you implement an Agent in a business context? **[Meituan]**
10. **[Agent Human Supervision and Cost]** Agents can help with tasks, but analyzing and breaking down problems still requires human oversight due to the cost of training and inference profiles. You can't easily trust an agent and use TDD to get results as you would in traditional development. **[ByteDance]**
11. **[Agent Task Decomposition and Quality Relationship]** How do you think an Agent should decompose tasks to do a good job? What is the relationship between the number of decomposition steps and the final delivery quality? **[Alibaba]**
12. **[Agent Observability System Design]** How do you design an observability system for an Agent? **[Meituan]**
13. **[Agent Benchmarking]** Have you thought about how to benchmark an Agent? **[ByteDance]**
14. **[Agent Multi-Step Inference Evaluation and Optimization]** How do you evaluate and optimize an agent's multi-step inference capabilities? **[Tencent]**
15. **[Agent Multi-Step Planning Engineering]** Engineering details of the Agent system: how is multi-step planning implemented? **[Alibaba]**
16. **[Agent Application Development Trends]** What changes do you expect in Agent application development by 2026 compared to last year? **[Ant Group]**
17. **[Agent Fine-Tuning and Reinforcement Learning]** Have you performed overall fine-tuning of an Agent? Do you understand overall fine-tuning of an Agent (including RL)? **[Tencent, Alibaba]**
18. **[Agent Inference Chain Optimization]** How do you optimize the Agent inference chain? **[Alibaba]**
19. **[Agent Inference Chain Latency Optimization]** Assuming an Agent inference chain involves 3 tool invocations and has a high request frequency, leading to high overall system latency, how would you optimize it? **[Alibaba]**
20. **[Agent Improvement Directions]** If you were to continue improving, what directions would you take (e.g., adding skills, MCP, expanding the knowledge base)? **[Ant Group]**
21. **[Agent Future Core Capabilities]** What do you think will be the core capabilities of agents in the future? **[Baidu Wenxin]**
22. **[Agent Architecture and Multi-Agent Collaboration]** What are the core modules of a complete Agent? What are its engineering components? In the project framework, how are tools and memory orchestrated? What evaluation metrics are used? Why does harness enhance agent capabilities? Why use multiple agents? How do you use multi-agent collaboration to improve inference accuracy? **[ByteDance Seed, ByteDance, Baidu, Tencent, Ant Group, Alibaba]**
23. **[Agent Module Design]** If you were to design an Agent, what modules would you consider? **[ByteDance]**
24. **[Agent Infinite Loop Handling]** How do you handle situations where the model gets stuck in an infinite loop or the number of turns far exceeds expectations, such as repeatedly asking irrelevant questions or generating gibberish? **[ByteDance]**
25. **[Agent Generalization and Robustness]** In open scenarios, how do you ensure the generalization and robustness of tool invocations for large model agents? **[Meituan]**
26. **[Agent Process Design]** If you were to implement a certain feature, how would you design the Agent process? **[ByteDance]**
27. **[Agent Deep Research]** What are some deep research topics in agents? **[Alibaba]**
28. **[Agent Offline Evaluation System]** How do you set up an offline evaluation system for agents in a project? **[Meituan]**
29. **[Agent Breaking Thought Chain Limitations]** Most agents cannot break through thought chain limitations. How did you achieve this for your agent? **[Pinduoduo]**
30. **[Agent Implementation Bottlenecks and Model Capability Gaps]** 1. What do you think is the biggest bottleneck for Agent implementation at this stage? 2. Do you think there is still a gap in the current model capabilities in the Agent domain when it comes to implementation? **[ByteDance Seed, Ant Group, Alibaba]**
31. **[Agent Planning and Recovery Mechanisms]** How does planning and recovery work in an agent? **[Alibaba]**
32. **[Agent Training Loss Masking]** In Agent training, which tokens participate in the loss, and which tokens need to be masked? **[ByteDance]**
33. **[Agent Memory and Self-Improvement]** How does an Agent handle memory and self-improvement? **[Alibaba]**
34. **[Agent Memory and Planning Modules]** In your Agent project, how are the memory and planning modules designed? **[Alibaba]**
35. **[Agent Design]** Open-ended question: If you were to design an Agent, how would you do it, and why? **[Baidu, Baidu Wenxin]**
36. **[Common Issues in Agent Design and Iteration]** What are some significant pitfalls you encountered while designing and iteratively optimizing an Agent? **[Ant Group]**
37. **[New Agent Design Paradigms]** Discuss harness and Hermes, and share the latest papers you have read. **[ByteDance]**
38. **[Avoiding Path Oscillation]** How does your product avoid re-planning at each step, leading to path oscillation? **[Tencent]**
39. **[Agent Chain Scheduling and Multi-Round Dialogue State Maintenance]** You mentioned building an in-vehicle Agent platform. How is the Agent chain scheduled? How is state maintained in multi-round dialogues? **[Tencent Hunyuan]**
40. **[Agent Error Handling and Self-Healing Mechanisms]** ReAct vs Reflexion: How do you handle errors in the reasoning+acting loop? In the Reflection mechanism, how do you determine whether an Agent's failure is due to knowledge gaps or tool invocation errors? Should Retry (retry) and Replan (re-plan) be responsibility-separated? How is the StateGraph designed? How is the workflow designed? How do you design self-healing for complex interactions in an Agent? **[JD, ByteDance, Meituan, Alibaba]**
41. **[Agent Problem Localization]** When a bad case occurs, how do you quickly pinpoint which specific Agent step is problematic? **[ByteDance]**
42. **[API Adaptation]** How do you adapt to multiple third-party business APIs? **[Meituan]**
43. **[Code Agent Challenges and Quality]** Context engineering for code agents, challenges in generating code, directions for improving mainstream agent frameworks, how to ensure the quality and controllability of AI-generated code, and how to test the correctness of generated code? **[Ant Group]**
44. **[Coding Agent and Framework Implementation]** Understanding of vibe coding: Which coding agents have you used, and what are their technical differences (not process differences)? Are you familiar with the source code implementation of ClaudeCode? Are you familiar with current Agent frameworks (such as Cloud, OpenCloud)? How do they implement and handle related issues? **[Tencent, Ant Group, Alibaba]**
45. **[Function Call Generalization]** How can the generalization of function calls be improved? What if the model doesn't know how to call a new function? **[Tencent]**
46. **[LangChain Memory Isolation]** How does LangChain's default memory mechanism handle isolation in multi-user concurrent scenarios? **[Baidu]**
47. **[LangGraph Framework and Source Code]** Have you looked into or compared LangGraph? Have you read LangGraph's source code? **[ByteDance, Alibaba]**
48. **[MCP Context Bloat]** How can the context bloat caused by MCP be addressed? **[Alibaba]**
49. **[MCP Protocol and Server Design]** What is MCP? Why did it emerge? Provide a detailed explanation of MCP. How is your MCP server designed, and what is the basis for the design architecture? **[Tencent, Ant Group, Alibaba]**
50. **[Modular Agent Multi-Step Planning]** How does multi-step planning work in a modular Agent? **[Alibaba]**
51. **[NL2SQL Agent Design]** Design an Agent that converts natural language input into SQL statements. How would you approach this? **[Ant Group]**
52. **[Automated NPC Character Consistency Evaluation]** How do you automate the evaluation of NPC dialogue character consistency? **[Tencent]**
53. **[Prompt Optimization Evaluation]** When optimizing prompts, how do you determine whether the optimized prompt improves performance in the Agent inference chain? **[Alibaba]**
54. **[Skill Layering and Data Flow]** Discuss your understanding of skills, how layering is done, where the entire data flow is written, how it is read, read strategies, where it is added after reading, and how it is implemented. Is it through starting a thread or another method? Specifically, how is read-write storage handled? **[ByteDance Seed]**
55. **[Gradual Skill Disclosure Mechanism]** How would you design a gradual skill disclosure mechanism for a large model Agent? **[Meituan]**
56. **[Spec Coding and Harness]** Discuss spec coding and harness. **[ByteDance Seed]**
57. **[Context Management]** How is context management generally handled in systems like OpenCloud/ClaudeCode? **[ByteDance]**
58. **[Code Review System Design]** Design a code review system. **[Ant Group]**
59. **[Full-Thinking Model and Fast/Slow Thinking Switching]** How is a full-thinking model implemented, and how does fast/slow thinking switching work? **[Alibaba]**
60. **[Dynamic Task Routing Accuracy]** How do you ensure the accuracy of dynamic task routing? **[Alibaba]**
61. **[Avoiding Infinite Loops in Dual Agents]** How do you avoid infinite loops in a dual-agent system? **[Alibaba]**
62. **[Handling Difficult Code Unit Test Generation]** For code that is difficult to generate unit tests for using AST and LSP, how would you handle it? **[ByteDance]**
63. **[Online RL and Tool Invocation Necessity]** Why is online RL and tool invocation necessary? **[Ant Group]**
64. **[Complex Task Automatic Decomposition]** How do you automatically decompose complex multi-step tasks? **[Meituan]**
65. **[Multi-Agent Collaboration]** What are your thoughts on Multi-Agent collaboration? **[Alibaba]**
66. **[Multi-Agent Collaboration and Context Management]** In project two, how is multi-agent collaboration and context management handled when the context exceeds limits? **[Ant Group]**
67. **[Multi-Agent Collaboration and Conflict Resolution]** The implementation思路 of multi-agent collaboration, how do you resolve task conflicts and resource contention between agents? **[Meituan]**
68. **[Multi-Agent Asynchronous Task Stability and Consistency]** In a multi-agent system, how do you ensure the stability of asynchronous task execution and the consistency of results? **[Alibaba]**
69. **[Solving Infinite Loops and Information Redundancy in Multi-Agent Systems]** How do you solve "infinite loops" or "information redundancy" issues in multi-agent systems? **[Meituan]**
70. **[Multi-Agent Systems]** How are multi-agent systems implemented? What are the communication methods used in multi-agent systems? **[Tencent, Alibaba Tongyi]**
71. **[Multi-Step Planning]** How is multi-step planning implemented in a modular Agent? **[Alibaba]**
72. **[Multi-Round Dialogue System Architecture Optimization]** If you were to optimize the maintainability of a multi-round dialogue system, what architectural changes would you make? **[ByteDance]**
73. **[Dialogue System Design]** What factors should be considered when designing a dialogue system based on a large model? **[Tencent Hunyuan]**
74. **[Stability of Tool Invocation in Small Models]** How do you address the instability of tool invocations in models like Qwen3-8B? **[Alibaba]**
75. **[Tool Use Data Synthesis and Training Paradigms]** In Toolformer, how does self-supervised learning generate tool call data? What are the differences between this training paradigm and RLHF? How is tool use data synthesis performed? **[JD, Pinduoduo]**
76. **[Tool Invocation Accuracy]** (Follow-up) Have you designed a similar error prevention mechanism? How do you ensure the accuracy of tool invocations? Does the accuracy of tool invocations affect the overall model performance? How do you balance this? **[Tencent]**
77. **[Tool Invocation History Loss and Repeated Invocations]** How do you handle the loss of tool invocation history during compression, which can lead to repeated tool invocations? **[Meituan]**
78. **[Tool Invocation Enhancement and Fault Tolerance]** Introduce tool enhancement during inference (e.g., Kimik2.6). From an algorithm design perspective, how do you address issues like invalid tool invocations and failed tool invocation parameters? How many external tools does your Agent use, and how do you ensure fault tolerance and timeout mechanisms in the invocation chain? **[Baidu, Tencent, Alibaba]**
79. **[Tool Invocation Fault Tolerance and Context Management]** If an Agent fails to invoke a tool during multi-step reasoning, how do you design fault tolerance and rollback mechanisms without letting the context window bloat out of control? **[ByteDance]**
80. **[Tool Invocation Fault Tolerance and Retry Mechanism Design]** Design of tool invocation fault tolerance and retry mechanisms: including strategies for handling tool invocation failures, parameter errors, API timeouts, and returning dirty data, format errors, or missing fields; practical experience in exception handling and latency optimization; design of feedback strategies after tool invocation failures; whether to consider using the large model itself to handle API timeouts and errors. **[ByteDance, Baidu, Meituan, Alibaba]**
81. **[Impact of Tool/API Concurrency, Timeouts, and Retries on Agentic RL Training Efficiency]** How do tool/API concurrency, timeouts, and retry mechanisms affect the training efficiency of Agentic RL? **[ByteDance]**
82. **[Optimizing Tool Invocation Verification Costs]** When the number of tool invocations increases and the path becomes more complex, the cost of manual verification significantly rises. What optimization solutions are there? **[Tencent]**
83. **[Tool Invocation Scheduling Strategy]** The project mentions multiple tool invocation chains. How is the scheduling strategy designed? **[Alibaba]**
84. **[Search and Recommendation Agent Division of Labor]** If you were to combine the capabilities of search and recommendation into an Agent, which would be better suited for recall decisions and which for content generation? **[ByteDance]**
85. **[Balancing Naturalness and Semantic Accuracy in Digital Customer Service]** When designing digital customer service, how do you balance the naturalness of speech and semantic accuracy? **[JD]**
86. **[Model Tool Use Training]** How does a model specifically learn to use the Office suite? **[ByteDance Seed]**
87. **[Ensuring Reliability and Trustworthiness of Help Agents]** How do you ensure the reliability and trustworthiness of help agents? **[Ant Group]**
88. **[Shortcomings of Self-Attention Architecture in Agents]** What are the limitations of self-attention in multi-round Agent dialogues? What are the shortcomings of the native self-attention architecture in multi-round dialogue Agent scenarios? **[Meituan, Alibaba]**
89. **[Value of API-Calling Agents]** In an era where base models are becoming increasingly powerful, is there still value in agents that call APIs but are not trained on them? **[Tencent]**
90. **[Distinguishing and Implementing Initial Generation and Multi-Round Supplement Chain Routing]** How do you distinguish and implement the chain routing for initial generation and multi-round supplements? **[ByteDance]**
91. **[Automated Dataset Construction for Question-Answering Agents]** In your question-answering Agent project, how is the automated dataset construction process implemented? **[Alibaba]**
**L5 Comprehensive and Frontier**


1. **[Agent Architecture Design]** Design a three-layer Agent architecture of Planner-Actor-Supervisor to achieve task decomposition, dependency management, tool routing, and parallel scheduling, supporting multi-step automatic execution of complex tasks. **[ByteDance Seed]**
2. **[Agent System Optimization]** What specific deep optimizations have you made for the reliability and concurrency of the Agent system? **[Tencent]**
3. **[Agent Autonomous Evolution Technology]** The specific technical implementation logic for Agent autonomous evolution. **[Ant Group]**
4. **[Agent Repeated Invocation Issue]** Online user feedback: Meituan merchant intelligent Agent occasionally repeats the same tool invocation, initiating the same API request multiple times. Analyze the root cause and provide a complete fix and prevention strategy. **[Meituan]**
5. **[AI Agent Intelligent Operations]** Scenario: How can an AI Agent be used to achieve intelligent operations of a system? **[Alibaba]**
6. **[AI Interview Agent Design]** Scenario question: If given a hypothetical requirement, such as using an agent to implement an AI interview program, how would you design it? **[Tencent]**
7. **[Enterprise-Level LLM Application Technology Selection]** If you were to build an enterprise-level LLM application from scratch, how would you make the technology selection? **[ByteDance]**
8. **[Low-Code Agent Platform]** Design a low-code LLM Agent platform. **[ByteDance]**
9. **[Active AI Response in Video Calls]** How can an AI in a video call actively respond during the conversation? Explained a multi-agent approach, with different agents responsible for visual intent and response triggers. Also asked, what if the AI interrupts the user's speech? **[ByteDance]**

## Prompt and Context

**L1 Basic Understanding**


1. **[Types and Definitions of Prompts]**
   1. What is a prompt?
   2. What are other types of prompts? Please list and briefly explain them. **[ByteDance, Ant Group]**

**L2 Principle Understanding**


1. **[Concepts of LangChain Components]** What are Chat Message History, Components and Chains, Example Selectors, Output Parsers, Prompt Templates and Values in LangChain? How do you modify a prompt template? **[Baidu, Tencent Huyan]**
2. **[Prompt Sensitivity]** Pain point 7: Different prompts can produce completely different results. **[Tencent Huyan]**
3. **[Sources of Prompts]** Where can prompts come from? **[ByteDance Seed]**
4. **[Difference Between Skill and Prompt]** What is the difference between skill and prompt? **[Ant Group]**
5. **[Context Insertion Methods]** How do you insert context? **[Meituan]**
6. **[Cosine Similarity Threshold]** What is the threshold for cosine similarity? **[Alibaba]**
7. **[Principles and Design of Chain-of-Thought (CoT)]** Please explain the principles of Chain-of-Thought (CoT) and why it is effective. **[ByteDance, Pinduoduo, Tencent]**
8. **[Control of Thinking Mode]** How does Qwen3 enable or disable thinking mode? **[Alibaba]**
9. **[Mechanism of Prompt Influence]** How do prompts change the model's output? **[Meituan]**
10. **[Essence of Writing Prompts]** What is the essence of writing prompts? **[Meituan]**
11. **[Building Prompt Templates]** How are prompt templates constructed? **[ByteDance, Meituan]**
12. **[Practical Prompt Writing]** How do you write prompts in practice? What specific methods do you use? **[ByteDance, Meituan]**
13. **[Types of User Queries]** What are the main types of user queries to large models? **[Baidu]**
14. **[Decoding Parameter Tuning]** What are Temperature, top_k, and top_p? **[ByteDance, Baidu]**
15. **[Problem Description for AI]** How do you observe the way you describe problems to AI? **[Alibaba]**

**L3 Implementation and Application**


1. **[Building CoT Data]** How do you build CoT data? **[Tencent]**
2. **[CoT Quality Inspection]** How do you inspect the quality of CoT? **[Alibaba]**
3. **[CoT Length Management]** What is the average length and maximum length of CoT? Is truncation needed? **[Alibaba]**
4. **[Comparison of Few-shot and CoT in Prompt Engineering]** In what scenarios are Few-shot and Chain-of-Thought more effective in Prompt Engineering? Can they be used together? **[ByteDance]**
5. **[Usage of Guidance and Positive/Negative Prompts]** How is guidance used? How are positive and negative prompts used? **[Alibaba]**
6. **[Scenarios and Limitations of In-Context Learning]** What are the application scenarios and limitations of In-Context Learning in Zero-Shot/Few-Shot? What are the sampling methods for examples (random vs retrieval)? **[Alibaba, Alibaba Tongyi]**
7. **[Prompt Optimization and Compression]** How do you optimize prompts based on model output? Do you use embeddings or similarity retrieval to optimize prompts? Have you tried prompt compression or embedding representation? **[Meituan, Alibaba]**
8. **[Prompt Engineering Design and Optimization]** Please introduce your Prompt Engineering project experience, including general design methods, construction processes, iterative optimization strategies, implementation methods (such as Prompt implementation and optimization in Agents), and any insights, techniques, or tips you can share. **[JD, ByteDance Seed, ByteDance, Baidu, Ant Group, Alibaba]**
9. **[Prompt Rewriting and Design]** How does DeepResearch rewrite prompts? How do you write prompts using DeepResearch? Google's tips say to start with a simple prompt, so my prompt is: **[Baidu]**
10. **[Prompt Effect Comparison]** Have you compared the direct output effects of different prompts? What is the difference? **[Tencent Huyan]**
11. **[Prompt Evaluation]** How do you evaluate the quality of prompts? **[ByteDance, Meituan]**
12. **[Basis for Prompt Adjustment]** What is the basis for adjusting prompts? **[Alibaba]**
13. **[Placement of Skills and Prompts]** Why are skills in Claude Code written in the system rather than in the user's query+skill? **[Baidu]**
14. **[Context Compression]** When using React for multi-round dialogues, is there context compression? What method is used for compression, or tools? **[Alibaba]**
15. **[Context Engineering Practice and Optimization]** Context Engineering practice and optimization: Please introduce your practical experience in context engineering and common context optimization solutions. **[ByteDance]**
16. **[Concept and Practice of Context Engineering]** What is context engineering? What are the core issues? What is the most critical work in context engineering? **[ByteDance, Meituan, Ant Group]**
17. **[Context Truncation Strategy]** Why consider this truncation length for the context? **[Meituan]**
18. **[Context Management Structure]** How is context managed? Is the context structure: SystemPrompt + Memory + Tools Result + Conversation? **[Meituan]**
19. **[Context Length and Field Placement]** What is the context length, and why are these fields not included in the LLM prompt if they are not too long? **[Tencent]**
20. **[Order of Multimodal Prompts]** Is there a difference when placing text before or visual tokens before in the prompt during experiments? Have you tried this? **[Alibaba]**
21. **[Enhancing Multi-Round Capabilities]** How do you enhance multi-round capabilities besides adding data? **[Ant Group]**
22. **[Multi-Round Dialogue State Management]** How is the context state managed in multi-round dialogues? **[Baidu]**
23. **[LLM Classification vs Embedding+MLP]** What are the differences between using a large model directly for classification and using embedding+MLP for classification? **[Baidu]**
24. **[Storage of Multi-Round Dialogue History]** How is the history of multi-round dialogues stored? **[Ant Group]**
25. **[Principles and Design of Chain-of-Thought (CoT)]** Principles and design of Chain-of-Thought (CoT): What are the core principles of CoT and ToT? Why does CoT reduce the transfer rate from xx% to xx% by enforcing a reasoning path? How is CoT designed? Why use CoT, and what are the benefits compared to direct answers? How do you know that constructing CoT this way is effective, and is there authoritative certification? For classification tasks, should the model output CoT before giving the conclusion? **[JD, Tencent, Alibaba, Alibaba Tongyi]**
26. **[Standardization of Intent Names]** Will there be issues with non-standard, overlong, or shortened intent names? **[JD]**
27. **[Unifying User Intent]** How can a large model help unify user intent when user input is chaotic? **[ByteDance]**
28. **[Intent Completion]** How do you complete user intent when the user's request is incomplete? **[Baidu]**
29. **[Prompt Design and JSON Guidance]** How do you design prompts? What is the output format? How is the JSON format output guided? **[Alibaba]**
30. **[Time Window Dialogue Systems]** Have you worked with dialogue systems that have time window/offset constraints? **[Baidu]**
31. **[Multi-Dimensional Query Rewriting]** What is multi-dimensional query rewriting? **[ByteDance]**
32. **[Model Comparison and Selection]** Have you compared the effects of different models in Cursor? **[ByteDance Seed]**
33. **[Handling Model Instruction Misunderstanding]** AIGC heavily relies on model capabilities. What if the model misunderstands the instructions? **[Alibaba]**
34. **[Prompt Adjustment for Different Models]** How do you adjust prompts for different models to adapt to their characteristics? **[Alibaba]**
35. **[Handling Ambiguous User Input]** What if the user's input is extremely ambiguous? **[Alibaba]**
36. **[Enhancing Generation Diversity]** How do you make the responses from large models more diverse? **[Alibaba]**
37. **[Designing User Participation for Information Supplement]** How do you design prompts when rewriting requires user participation for additional information? **[ByteDance]**
38. **[Implementing Short-Term Memory]** What are the methods for implementing short-term memory? (Besides Redis) **[Alibaba]**
39. **[System Design and Edge Cases]** What does the system you designed look like, and have you considered any edge cases in the prompts? **[Tencent]**
40. **[Decoupling Perspectives with Prompts]** How do you write specific prompts to decouple perspectives using Qwen? **[JD]**
41. **[Decoding Parameter Tuning]** The role of the temperature parameter Temperature in model generation, and the effects of high and low values. The roles of temperature coefficient, Top-P, and Top-K parameters, and how to tune parameters in business scenarios. Handwritten decoding strategies for Top-k Sampling or Top-p Sampling. **[ByteDance, Baidu, Alibaba Tongyi]**
42. **[Semantic and Relational Distance]** Besides positional distance, what other semantic or relational distances are there? **[ByteDance]**
43. **[Handling Unexpected Output]** If the model's output does not meet expectations, how should it be addressed? **[Ant Group]**
**L4 Optimisation and Diagnostics**

1. 【AI Coding Instruction Design】How to design reasonable optimisation instructions for AI Coding assistants? 「Meituan」
2. 【CoT vs. RAG/SFT Choice】Why use a CoT approach instead of RAG or SFT? 「ByteDance」
3. 【CoT Length Management】What if the CoT is too long? Specific scenario: Doubao's CoT is relatively long. While longer CoT often leads to better reasoning performance, it has drawbacks like excessive token consumption and increased user wait time. How can we compress the CoT length while maintaining model performance? Please analyse and propose methods. 「JD.com, ByteDance Seed」
4. 【Prompt Version Management】How to manage prompts/templates: versioning, rollback, and avoiding widespread impact from a single change? 「Pinduoduo」
5. 【Prompt Automatic Optimisation】What optimisation strategies are used in the prompt auto-recommendation module? How to make the model automatically iterate and improve annotation prompts? Have you done any prompt auto-optimisation? 「Baidu, Tencent, Alibaba」
6. 【Prompt Tuning Conflict Resolution】During prompt tuning, the issue of "fixing one type of problem while breaking another" often occurs. How do you solve this? 「ByteDance」
7. 【Information Entropy and Reasoning Key Nodes】The theoretical basis for selecting logical dependency using information entropy. Why are high-entropy tokens key nodes in reasoning? 「ByteDance」
8. 【Multi-turn Dialogue Enhancement】In JD.com's customer service scenario, how to improve the fluency of multi-turn dialogues? 「JD.com」
9. 【Generated Content Creativity】How can technical personnel reflect content creativity in model generation results? 「ByteDance」
10. 【Stable JSON Output Methods】To make the model stably output JSON data conforming to a Schema, besides Function Calling, what other methods have you used? What are the applicable boundaries of each? 「ByteDance」
11. 【Decoding Diversity Optimisation】Batch text generation tends to be highly homogeneous. How to optimise diversity from the model decoding level? 「ByteDance」
12. 【Decoding-stage Constraints to Mitigate Hallucination and Convergence】LLM-generated recommendation content is prone to hallucination and content convergence. What constraints can be added during the decoding stage? 「ByteDance」
13. 【Repetitive Generation and Decoding Optimisation】Causes of model repetitive generation/echoing issues, and how to optimise and solve them at the decoding level? 「Alibaba Tongyi」
14. 【Error Attribution Analysis】If code consistently has errors, how do you evaluate whether it's a problem with the prompt or insufficient model capability itself? 「Ant Group」

**L5 Synthesis and Frontier**

1. 【LLM-as-a-Judge Framework】Mentioning similarity between a certain task and your project: For open-ended questions, how to define a good LLM-as-a-judge framework, and how to ensure the accuracy of its judgments? 「Alibaba Tongyi」

## Traditional NLP Tasks

**L3 Implementation and Application**

1. 【NLP Fundamentals】What is your level of understanding of NLP? Are you familiar with some classic algorithms? 「Ant Group」
2. 【Chinese Word Segmentation】jieba segmentation. 「Baidu」
3. 【Information Type Distinction】How to distinguish between structured information and textual information? 「Meituan」
4. 【Named Entity Recognition】How is the NER task done? How is data imbalance resolved? Variant: Introduce entity extraction (i.e., NER). 「Baidu, Alibaba」
5. 【Intent Recognition】How is intent recognition specifically done? How to improve the model's intent recognition capability? If you were to implement intent recognition, how could it be done? Have you done intent recognition? How are intent recognition and the Rewrite mechanism specifically implemented? What is the output format of the intent recognition model? How many intents does the intent recognition model need to recognise? How are ambiguous intents, multi-intents, and intent classification handled? Why use BERT for intent recognition instead of a large model? 「JD.com, Baidu, Meituan, Tencent, Ant Group, Alibaba」
6. 【Text Classification and Word Segmentation】Introduce methods for text classification word segmentation. 「Baidu」
7. 【Text Generation Evaluation Metrics】Explain BLEU and ROUGE. 「Tencent」
8. 【Text Similarity】What are the text similarity metrics? 「Tencent」
9. 【Word Sense Disambiguation and Context Modelling】What are the core methods for word sense disambiguation and context modelling respectively? 「JD.com」
10. 【Word Vectors and Graph Embeddings】The two training principles of word2vec. Are you familiar with DeepWalk? 「ByteDance Seed, Baidu」
11. 【Word Vectors and Text Classification】What is the principle of the fasttext model? How are positive and negative samples selected? How are training parameters determined, and is there tuning? 「Tencent」
12. 【Semantic Segmentation】What common semantic segmentation methods do you know? 「Tencent」
13. 【Semantic Similarity】How to measure whether user questions are semantically the same? 「ByteDance」
14. 【Semantic Equivalence】How is semantic equivalence handled? 「Tencent」

## Hallucination and Safety

**L3 Implementation and Application**

**Hallucination and Safety**

1. What is LLM hallucination? Includes causes of the "parrot problem" (repetitive content generation) and nonsensical output. How to evaluate the hallucination rate? How to mitigate hallucination problems? Specific methods include: RLHF, possible causes and handling of hallucinations after SFT, post-training to reduce hallucinations deviating from character, avoiding hallucinations when many MCP tools are used, solving cases in LMMs where the model fabricates things not in the image, using algorithms to avoid false images/text and privacy leaks, using adversarial testing/red teaming to discover security vulnerabilities, the role of post-training in safety and compliance. How to mitigate in practical applications? Have you encountered it in projects? How to solve bias issues? 「JD.com, ByteDance, Baidu, Baidu ERNIE, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
2. LLM hallucination-related questions: 1. What are the causes of hallucination? 2. How to judge hallucination? 3. How to mitigate/solve hallucination (including methods like RAG, RLHF alignment, factual supervision)? 4. How to investigate hallucination bad cases (e.g., an answer stating "0.05% daily interest rate" as "interest-free")? 5. How to control hallucination risk? 6. How to prevent the model from answering nonsense? 7. Have you compared hallucination differences before and after? 8. Have you considered the correctness of answers (e.g., whether recommended products truly meet user needs) beyond just length or fluency? 9. Can the model recognise completely new species never seen in pre-training? 10. How to solve the two common types of hallucination the model encounters? 11. The user's instruction contains hallucination? How to evaluate if it meets interactive standards? 12. The customer doesn't know the model is hallucinating, why does hallucination directly lead to transfer to a human agent? 13. How to avoid being misled? 「JD.com, ByteDance, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
3. If Q&A performance is poor, how to investigate bad cases? 「JD.com」

**L4 Optimisation and Diagnostics**

1. 【Hallucination Mitigation】Please explain in detail methods to mitigate model hallucination, including but not limited to: 1) The background and specific practices for suppressing hallucination in your resume project; 2) Solutions for memory conflicts; 3) Solutions for hallucination and repetitive generation problems; 4) Common engineering approaches besides prompt constraints (e.g., rules, retrieval, refusal to answer, human handover) and specific methods during the generation stage. 「ByteDance, Pinduoduo, Meituan, Tencent, Tencent Hunyuan, Alibaba」

**L5 Synthesis and Frontier**

1. 【Hallucination Detection】Design a large model hallucination detection system. 「ByteDance」

## Long Context

**L3 Implementation and Application**

**Long Context Handling Methods**

1. Long context handling methods: Including context window overflow, storing large amounts of interaction information, length extension strategies (e.g., DeepSeek, Llama approaches), KV Cache pollution and isolation, theoretical input length limits, compromise solutions for long text (summarisation/segmentation/sliding window/key information extraction), context mechanism implementation, long context compression (e.g., compression needed when exceeding 30%), length extrapolation (RoPE, ALiBi, NTK Scaling, YaRN), 10k long sequence modelling (attention optimisation, position encoding optimisation), chunk problems and solutions. Also includes lightweight solutions (besides summarisation and simplification), deep search frameworks (e.g., DeepSeek 100k token), MemGPT motivation, strategies for solving long sequences, alternatives to truncation causing semantic loss, handling of long-term and short-term memory and the significance of long-term memory for the current turn. 「JD.com, ByteDance Seed, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba」
2. Long context handling methods: Including reasons for context window limitations, information forgetting (lost in the middle), engineering breakthroughs (e.g., KIMI, Qwen), context compression, sequence length extension, model architecture improvements, etc. Specific questions: Which contexts cannot be easily compressed or deleted? Why do models easily experience information forgetting? Reasons for LLM context window limitations and how to achieve engineering breakthroughs? How to handle ultra-long context (e.g., KIMI)? How to maintain context memory? How to handle long sequence problems in LLM inference? How to improve context understanding ability? How to solve the long context problem? How to enable the model to process longer text? How to expand token count? Have you practically encountered lost in the middle? Industry practices and Qwen's approach? Mainstream solutions for input exceeding the window? How to extend context length? How to consider the context length problem? Models with the longest context? Engineering methods for handling long Q&A? Have you considered context compression? Have you verified the effect of further extending the sequence? Problems and solutions for models processing long context? 「JD.com, ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
**L4 Optimization and Diagnosis**


1. **Context Compression and Offloading** In long context Agent scenarios, what are the strategies for context compression and offloading? 「Meituan」
2. **Context Expansion Framework** Regarding the issue of context explosion, the popular openclaw framework effectively addresses this. Do you know how it solves this problem? 「Tencent Hunyuan」
3. **Handling Context Bloat** How do you handle the context bloat issue caused by long-term operation? 「Meituan」
4. **Context Decay Problem** In long context Agent scenarios, how can the context decay problem be addressed? 「Meituan」
5. **Implementation of Ultra-Long Context** How are ultra-long contexts (such as Kimi) and ultra-long sequence modeling specifically implemented? 「Baidu Wenxin, Tencent」
6. **Challenges and Optimization of Ultra-Long Context Inference** What challenges does ultra-long context inference (such as 1M token) face? How can it be optimized? Please share your understanding of ultra-long context in models. 「Baidu」
7. **Optimization of Long CoT Inference** Does long CoT training enable think during inference? How can inference latency be optimized? 「Alibaba」
8. **Methods for Handling Long Context** Long context is a research hotspot in LLMs. When the input exceeds the model's context length, what methods can be used to solve or mitigate the long context problem? Please list methods such as context compression. 「Meituan, Tencent, Alibaba」
9. **Extending Long Context** How can long context be further extended? 「Tencent」
10. **Convergence and Performance in Long Text Training** How do you ensure the convergence and performance of the model during long text training? 「Tencent」
11. **Long Document PDF Handling** For handling long document PDFs, what long context expansion techniques have you used? 「Meituan」

## Other LLM and NLP

**L0 Context Insufficiency (Difficulty to be Determined)**

**Context Insufficiency**

1. Is it also in a Q&A format? 「Alibaba」
2. It can only solve granularity issues, with limited effect. Are there any algorithms that can address this? 「Baidu Wenxin」
3. What is the difference with ORM? 「Ant Group」

**L1 Basic Understanding**


1. **AI and GPT Awareness** Are you familiar with AI and GPT? 「Baidu」
2. **API Calling Experience** Have you called the API of AI foundation models? 「Meituan」
3. **NLP Expertise** What specific areas of NLP are you proficient in? Could you elaborate? 「Alibaba」
4. **Perplexity** What is ppl? 「Baidu」
5. **Understanding of Large Models** What large models (including NLP models) do you know? Please briefly introduce one or two and mention which LLMs are performing well in the market. 「Baidu Wenxin, Meituan, Tencent, Tencent Hunyuan」

**L2 Principle Understanding**


1. **Introduction to Dify Platform** Introduce the Dify platform. 「Ant Group」
2. **Using LangChain** How does LangChain call LLMs to generate responses? 「Baidu」
3. **LangChain Components** What is ChatMessageHistory in LangChain? What is OutputParsers? 「Baidu」
4. **Introduction to Ms-swift Platform** Introduce the Ms-swift platform. 「Ant Group」
5. **Understanding of Mainstream Solutions** What do you know about current mainstream solutions? 「Alibaba」
6. **Focus on Large Model Usage** What do you think are the key focuses when using these large models, or how do you typically use them? 「Meituan」
7. **Views on Large Model Development** What are your views on the current development of large models? Please share your understanding. 「Tencent Hunyuan, Alibaba」
8. **Comparison of Large Models** What are the main differences between several large models in China? Compare and analyze the advantages and disadvantages of domestic and international mainstream large models. 「Baidu, Ant Group」
9. **Model Comparison** What are the disadvantages of these models compared to others? What are their respective advantages and disadvantages? 「Baidu Wenxin, Alibaba」

**L3 Implementation and Application**


1. **Open Discussion on LLMs** Open discussion about LLMs. 「ByteDance」
2. **Comparison of Code Models** What are the differences between Codex and Claude Code? 「ByteDance」
3. **Code Generation** What are your thoughts on code generation? 「Meituan」
4. **Maintenance of Multi-turn Dialog Systems** Why does a multi-turn dialog system become harder to maintain as the number of turns increases? 「ByteDance」
5. **Views on Large Model Development** 1. Is understanding the application of large models more important than understanding the principles now? 2. What are the issues with LLM generation quality? 3. What cutting-edge technologies and research in large models are you currently paying attention to? 4. (Fine-grained RL) How can LLMs be followed by a mask model? What recent papers on LLMs and masking have you read? 5. How do you mitigate negative transfer? 6. Can you elaborate on which large models you use regularly? 7. What are the advantages and disadvantages of rule-based, model-based, and generative methods? 8. Discuss some open-ended questions: What tasks are large models good at, and what tasks are they not good at? How can the latter be optimized? 9. How do you filter out code that cannot be generated by AST and LSP? 10. Do different professional domains require their own large models to serve? 11. In your opinion, what might be the current upper limit of large model development? 12. What problems do common large model application frameworks in the open-source ecosystem solve? 13. How do you standardize the output of models? 14. Do you understand large models? 15. What are some recent developments? 16. Have you performed normalization or event abstraction? 17. Have you considered which types of code might reduce the accuracy and coverage of generated code? 18. Have you thought about the potential confusion in ASR content? 「ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
6. **Application of Large Models in Business Scenarios** How do you use large models in business scenarios? 「ByteDance, Tencent」
7. **Parallel Intent Recognition** What is parallelized intent recognition? 「ByteDance」
8. **Optimizing Text Quality** From which dimensions can the quality of the final generated text be optimized? 「Meituan」
9. **Model Parsing Differences** Different models parse the same MD document differently. How can execution differences be avoided? 「Tencent」
10. **Design of Memory Lifecycle** In a memory system, how long should long-term memory be retained? How do you design the memory lifecycle? 「Baidu」
11. **Judging the Importance of Memories** In a memory system, which memories are important and which are not? How do you make this judgment? 「Baidu」

**L4 Optimization and Diagnosis**


1. **Cross-domain Application of LLMs** How are LLMs modeled in biological signals? 「Meituan」
2. **Challenges and Trends in Post-training** What do you think are the main technical challenges and development trends in the post-training of large models? 「Ant Group」
3. **Views on Large Model Development** What are your views on the future development of large models? Including the necessity of foundation models. What improvements do you think can still be made to large models? What problems do you think currently exist in large models? Are there any solutions? Where do you think the current upper limit of large models lies? Please analyze from aspects such as inference capability, long-term memory, embodied interaction, and energy efficiency, and discuss whether architectural innovation and multimodal integration are needed. 「ByteDance Seed, Baidu, Baidu Wenxin, Meituan, Tencent, Tencent Hunyuan, Alibaba Tongyi」
4. **Bottlenecks in Large Model Deployment** What do you think is the biggest bottleneck in deploying large models today? 「ByteDance」
5. **Speculative Decoding** Why might speculative decoding not necessarily improve satisfaction in business applications? 「ByteDance Seed」
6. **Trend of Model Alignment** Why are new models starting to abandon alignment? 「Ant Group」
7. **Model Performance Troubleshooting** When a company's generative model performs poorly, and performance does not improve even after switching to a more expensive model, how should the issue be diagnosed? 「Tencent」
8. **Algorithm Selection for Optimization** How do you choose the appropriate algorithm to optimize large models in practical applications? 「Tencent」
9. **Evaluating Planning Capabilities** How do you measure planning capabilities? How do you measure planning capabilities versus hallucination rate? 「Alibaba」
10. **Evaluating Long Chain Reasoning Capabilities** How much did the long CoT capability decrease during training? Have you evaluated this? 「Ant Group」

# Reinforcement Learning and Alignment

## Basics of Reinforcement Learning

**L0 Context Insufficiency (Difficulty to be Determined)**

**Context Insufficiency**

1. **Context Insufficiency vs. RL** What is the difference between context insufficiency and RL? 「Pinduoduo」

**L1 Basic Understanding**


1. **Basic Understanding of Reinforcement Learning** 1. Are you familiar with reinforcement learning (RL)? Please share your understanding. 2. Do you have experience training large models or RL models? What frameworks have you used? 3. Have you worked with SFT, RL training, etc.? 4. Would you consider RL algorithms? 5. How well do you understand Agents and RL? 6. What are the application scenarios of RL in game environments? Which problems in projects are suitable for solving with RL? 7. What is the sample size for RL? 「ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Ant Group」
**L2 Principle Understanding**

1. **Action Design** State and action design: Are features directly used as state? How are actions defined? Please explain with specific design methods. 「JD, ByteDance, Baidu」
2. **DQN** Introduce Q-learning and DQN. 「Tencent」
3. **GAE** Do you know GAE? 「Meituan」
4. **MDP** Introduce the Bellman equation; introduce the Markov Decision Process; understand the concept of Markov processes; calculate the discount factor γ threshold for the Markov Decision Process. 「Tencent, Alibaba」
5. **PPO** Ask about reinforcement learning ppo/dpo/GRPO. 「Tencent」
6. **RL vs SFT** What are the differences between reinforcement learning and SFT? 「JD, Meituan」
7. **RL vs Imitation Learning** Characteristics of reinforcement learning and imitation learning, and their pros and cons? 「ByteDance」
8. **RL Basic Concepts** Understanding of reinforcement learning algorithms themselves, and your views on their research and application? What are the limitations of finite state machines in decision-making? What is the loss function in reinforcement learning? What do you think about the future of reinforcement learning? 「Baidu Wenxin, Tencent, Alibaba」
9. **RL Application Scenarios** 1. When to use reinforcement learning? Understanding of AI bots in games. 2. What are the closed-loop conditions? 「ByteDance, Tencent, Ant Group」
10. **RL Algorithm Overview** Do you understand reinforcement learning in LLMs? What are the current mainstream reinforcement learning algorithms? Besides PPO, DPO, and GRPO, what other classic reinforcement learning algorithms are there? Which one does DeepSeek use? 「ByteDance Seed, Baidu, Tencent, Tencent Hunyuan, Ant Group, Alibaba Tongyi」
11. **RL Algorithm Comparison** Please compare the advantages and disadvantages of value-based methods (such as Q-learning) and policy-based methods (such as policy gradients), and briefly describe their main differences. Provide an example of each in the financial domain. 「Tencent, Ant Group」
12. **RL Training Techniques** What are some common techniques used in reinforcement learning? 「Baidu」
13. **Multi-Agent RL** What are the forms of multi-agent systems? 「Ant Group」
14. **Reward Function Design** How does the reward function work in reinforcement training? 「Tencent」
15. **Policy Gradient** What is the formula for the policy gradient algorithm? 「Alibaba Tongyi」
16. **Sampling Methods** What does the rollout engine do in RL? How is the training data for reinforcement learning constructed? Is the number of real samples always equal to the number of rollouts? 「Ant Group, Alibaba」

**L3 Implementation and Application**

**RL Application Scenarios**

1. Introduce scenario generation in reinforcement learning. 「Baidu」
2. Discussed generalization in coding tasks. If a small model is trained with RL for coding tasks, will it be replaced by Claude Code? 「ByteDance Seed」

1. **Agentic RL** Do you understand Agentic RL? What are the differences and challenges between your Agent RL project and ordinary SFT? 「ByteDance, Alibaba」
2. **DQN** DQN-related questions: 1. Write the pseudocode for DQN. 2. How is the Q-value learned in reinforcement learning, and explain the TD loss. 「ByteDance, Tencent Hunyuan」
3. **GAE** What is the principle of GAE? What are its parameters (such as λ)? How do you generally tune these parameters? Why is λ often set to 0.95? 「ByteDance Seed, Tencent, Alibaba」
4. **On-policy vs Off-policy** Please explain the differences between on-policy and off-policy, their respective advantages and disadvantages, and applicable scenarios. Can on-policy and off-policy be combined? 「Tencent, Ant Group, Alibaba, Alibaba Tongyi」
5. **PPO** Why is a large policy update magnitude bad? And why is clip more practical than trust region? 「JD, Baidu」
6. **RL vs Imitation Learning** Why are imitation learning and reinforcement learning divided into two stages? 「ByteDance」
7. **RL Algorithm Overview** Do you understand reinforcement learning algorithms related to AGI (such as RLHF/PPO)? How much do you know about traditional reinforcement learning? Have you heard of reinforce++? It was mentioned that the Transformer is used as an encoder in reinforcement learning. What role does the Transformer play, and how does it compare to LSTM? 「ByteDance, Ant Group」
8. **RL Algorithm Selection** What factors should be considered when selecting an RL algorithm? 「ByteDance」
9. **RL Training Experience** RL training experience-related questions: 1. To what extent can RL be applied? 2. The cost of synchronous RL? 3. Inconsistent policy versions along the same trajectory? 4. How to understand the state where rewards initially decrease and then gradually increase during the early stages of RL training? 5. The problem of gradient propagation in reinforcement learning, have you used detach? 6. The problem of catastrophic forgetting in reinforcement learning. 7. What to do if RL doesn't learn well in the early stages? 8. Why does using reinforcement learning lead to unstable training? 9. How to handle similar samples within the same group during RL training? 「JD, ByteDance, Meituan, Tencent, Ant Group, Alibaba」
10. **Advantage Function** Why is the advantage function used in RL instead of the raw reward? How do you understand ratio, advantage, and returns? Where does V_target come from? Why is multi-step temporal difference estimation used for the advantage? 「ByteDance, Tencent, Alibaba」
11. **Credit Assignment** How is credit assignment done in RL? 「Tencent」
12. **Hierarchical RL** Why is a hierarchical reinforcement learning framework designed? Are the reward dimensions consistent between the upper and lower layers? 「Baidu」
13. **Reward Function Design** Reward function design-related questions: 1. Have you encountered reward hacking in RL? How did you solve it? 2. Can the reward be directly used as the loss? 3. For the xxx project you worked on, why didn't you use RL, and if you did, how would you design the reward? 「ByteDance Seed, ByteDance, Tencent」
14. **Entropy Collapse** What is entropy collapse, how do you detect it, and how do you solve it in RL training? 「Baidu, Meituan, Alibaba」
15. **Sampling Methods** Sampling method-related questions: 1. Does the choice of sample size affect the convergence speed of the model in reinforcement learning training? If so, how do you address it? 2. How do you perform reject sampling? 3. Are the trajectories generated by the model directly executed or used as inspiration? 4. How do you get higher quality trajectories for the model's anchor? 「ByteDance, Baidu, Tencent」
16. **Importance Sampling** Off-policy strategies require that the sampling policy (old policy) and the training policy (new policy) should not differ too much, otherwise it will lead to inaccurate sampling data and affect training performance. Why is importance sampling needed? 「Baidu」

**L4 Optimization and Diagnosis**

1. **Agentic RL** Agentic RL-related questions: 1. Why does multi-round Agentic RL have a credit assignment problem? 2. What issues need to be addressed when training Agentic models with RL? 3. Compare Agentic RL with traditional RL. 4. Given a query, describe the complete training process of Agentic RL, including how the Agent loop runs: model output, tool invocation, tool return, context concatenation, and continuation of generation. 5. In asynchronous Agentic RL, how do you compensate for policy lag or off-policy issues? 「ByteDance, Pinduoduo, Alibaba」
2. **DeepSeek-R1** Do you understand DeepSeek-R1? Please introduce its training stages. 「ByteDance, Ant Group」
3. **RL Application Scenarios** RL application scenario-related questions: 1. If you use RL for grounding tasks, what should you pay attention to? (Specific grounding rewards, such as IOU)? 2. In papers, how do you consider deploying reinforcement learning algorithms to real-world scenarios, and how do you bridge this gap? 3. Open-ended questions, where the key points are not clear, and you need to extract them from a large amount of data. How do you design reinforcement learning in practical business scenarios? 4. Share your thoughts on end-to-end planning or decision-making based on reinforcement learning. Can it completely replace rule-based planning at this stage? 「ByteDance, Baidu, Tencent, Ant Group」
4. **RL Algorithm Overview** What are the core characteristics and working principles of the RLEP algorithm? 「Meituan」
5. **RL Algorithm Selection** Which RL algorithm do you use for MoE, and explain its principle? 「Baidu」
6. **RL Training Experience** Compared to training large models with reinforcement learning, what changes are needed when training small models with reinforcement learning? 「Tencent」
7. **Multi-Agent RL** Multi-agent RL-related questions: 1. Introduce the local game algorithm. 2. Ask about QMIX, specifically how it is implemented, and introduce the RiskQ paper. In the RiskQ paper, how is the risk strategy adjusted for scenarios that require changing risk strategies? 「Baidu」
8. **Reward Function Design** How is the reward gradient propagated to the vehicle's displacement? Write the reward model and policy gradient update by hand. 「ByteDance」
9. **Sampling Methods** If some trajectories are particularly long during rollout, should they be discarded, truncated, processed asynchronously, or reused? What are the costs of each approach? 「ByteDance」
10. **Importance Sampling** Derive: sequence importance sampling and token importance sampling. 「Baidu」
## RLHF

**L1 Basic Understanding**


1. **[Understanding of RLHF]** How familiar are you with RLHF? I didn't see RLHF mentioned in your resume. Have you used RLHF before? Have you done any work related to SFT or reinforcement learning? Have you worked on human preference alignment? **[Baidu, Tencent, Tencent Huiyuan, Ant Group]**

**L2 Principle Understanding**


1. **[Agentic RL]** Do you understand Agentic RL? **[Meituan]**
2. **[RLHF]** Overall process and principles of RLHF: including the role of the Reference model, preference data collection and reward model training, comparison of SFT and RL objectives, conditions for introducing RLHF, cost and improvement compared to SFT, non-technical explanation, overall alignment strategy and differences from SFT. Specific variants: 1. What is the role of the Reference model? 2. Explain the basic process of RLHF and whether you have used RLHF for model alignment before. 3. How much higher is the training cost of RLHF compared to SFT? 4. How much improvement is there in the RL phase? 5. As a core member of the project, how would you clearly explain the principles of RLHF to a product manager or business stakeholder with a non-technical background? 6. How do you collect preference datasets and train the reward model? 7. What are the differences in objectives between SFT and RL in post-training? 8. Under what circumstances is RLHF or DPO introduced? 9. Why do we need to do RLHF after SFT? Can we just use SFT? Please explain the training process of RLHF. 10. What is the overall alignment strategy (RLHF/DPO, etc.): why do we need preference pairs/reward signals? What are the main differences compared to pure SFT? **[ByteDance Seed, ByteDance, Baidu, Baidu Wenxin, Meituan, Tencent, Tencent Huiyuan, Ant Group, Alibaba, Alibaba Tongyi]**

**L3 Implementation and Application**


1. **[Advantage Calculation]** How is the advantage calculated in large models? **[ByteDance]**
2. **[Stopping Condition for Agentic RL Rollout]** When do you stop the rollout in multi-round Agentic RL? **[ByteDance]**
3. **[Critic Model]** What is the role of the Critic model? How is it trained? Why do we need a Critic model in addition to a reward model? **[ByteDance, Ant Group]**
4. **[Role of KL Divergence in RLHF]** What role does KL divergence play in the training objective of RLHF? How can we intuitively understand the differences measured by its formula? What is the meaning of the coefficient before KL divergence, and how should it be set? **[Tencent, Tencent Huiyuan, Alibaba]**
5. **[Impact of KL Coefficient β]** What phenomena occur in actual training when the KL coefficient β is too large or too small? **[Tencent]**
6. **[Cold Start of R1 in SFT]** What is the purpose of the cold start of R1 during SFT? **[Meituan, Alibaba]**
7. **[RLHF Process and Principles]** Please fully describe the implementation process of RLHF (Reinforcement Learning from Human Feedback), including pre-training models, SFT (Supervised Fine-Tuning), reward model construction (training objectives and methods), and reinforcement learning optimization (such as the principles of the PPO algorithm). Explain how the value model and reward model are trained in PPO, and the three main stages of RLHF. Additionally, provide a detailed explanation of RLHF, including the principles of the PPO algorithm and the differences between DPO and PPO. **[ByteDance Seed, ByteDance, Baidu, Baidu Wenxin, Tencent Huiyuan, Alibaba]**
8. **[Principle of RLHF Aligning with Human Preferences]** Why does RLHF make the model more aligned with human preferences? **[ByteDance]**
9. **[Comparison of RLHF Algorithms]** Explain the process of RLHF, write the LOSS expressions for PPO and DPO. What are the mainstream reinforcement learning algorithms in RLHF, and what are their loss function expressions? **[Tencent, Tencent Huiyuan, Alibaba Tongyi]**
10. **[Design of RLVR Rewards]** In the RLVR method, how are rewards designed and calculated? Is it just binary? **[ByteDance]**
11. **[Design of RL Data]** How is RL data designed? Can SFT data be reused? **[Meituan]**
12. **[Reasons for Format Collapse in RL]** What are the reasons for format collapse during RL? **[Tencent]**
13. **[RL Monitoring Metrics]** What metrics need to be monitored during the RL process? **[Meituan]**
14. **[Benefits of RL over SFT]** Where does RL show benefits over SFT? **[ByteDance]**
15. **[Data and Environment for RL Stage]** What kind of data and environment is needed during the RL stage? **[ByteDance Seed]**
16. **[Probability Distribution Bias in RL Stage]** Is the probability distribution biased during the RL stage? **[ByteDance Seed]**
17. **[Ensuring Task Completion in Rollout Sampling]** How do you ensure that the model successfully completes the expected task during Rollout sampling? **[Alibaba]**
18. **[Relationship Between SFT and RL]** What is the relationship between the cold start of SFT and subsequent RL? Why do many RL tasks require a cold start with SFT? Is there any proof that models trained with a cold start SFT followed by RL perform better than models trained only with RL? Why do we need to do SFT, and what are its benefits? What performance metrics or stages should SFT training reach before it is suitable to enter the RL optimization phase? Why do we need to integrate RL training after constructing reasoning training data? Can we just use SFT? Why do we do RL instead of SFT? Explain the relationship between SFT and RL (such as GRPO, PPO), and why we need to perform RLHF/DPO alignment training after SFT. What are the limitations of using only SFT? **[ByteDance Seed, ByteDance, Meituan, Tencent, Tencent Huiyuan, Alibaba]**
19. **[Differences Between SFT and RL]** What are the biggest differences between SFT and RL (including RLHF)? What scenarios are they each best suited for? If you want to change a model's persona (e.g., its self-awareness), which training method should you use? **[ByteDance, Baidu, Alibaba]**
20. **[Implementation of SFT and RL]** Follow-up 1: How do you implement the above idea using SFT and RL? **[ByteDance Seed]**
21. **[Necessity of Value Model]** Can we do without a Value Model? **[Meituan]**
22. **[Role of Verifier]** Why do we need a verifier? **[Baidu]**
23. **[Technical Paths for Value Alignment]** Besides RLHF, what other technical paths are there for aligning large models with human values? **[Ant Group]**
24. **[Differences Between Forward and Reverse KL]** What are the differences between forward KL and reverse KL in large model RL? **[Tencent]**
25. **[Determining Negative Reward Weight Coefficient]** When introducing negative rewards in RLHF, how do you determine the weight coefficient of the penalty term? **[ByteDance]**
26. **[Truncation Penalty in Long CoT Tasks]** In long CoT tasks, samples exceeding the maximum length are often truncated and assigned a penalty reward. This practice may mispenalize reasonable samples due to length rather than reasoning quality, introducing reward noise. **[Baidu]**
27. **[Preventing Length Padding for Reward Boosting]** How do you prevent the model from boosting reward scores by simply increasing output length (padding) during RLHF training? **[Tencent, Tencent Huiyuan]**

**L4 Optimization and Diagnosis**


1. **[Training Efficiency and Long-Tail Trajectory Optimization in Agentic RL]** What factors affect training efficiency in Agentic RL? When tool calls, API requests, and sandbox executions become bottlenecks, how can you optimize them? Have you encountered inference latency and long-tail trajectories in multi-round Agentic RL? What optimization methods are there? **[ByteDance]**
2. **[Alignment of Agent Evaluation Metrics and RL Objectives]** How do you align the automated evaluation metrics of large model Agents with the training objectives of RL? **[Meituan]**
3. **[DAPO Training Framework]** During my presentation on how to train the reward model and perform credit assignment in RL at Kuaishou, I was asked about the training framework and to introduce DAPO. **[Tencent]**
4. **[GRPO Reward Function Design]** How do you evaluate the effectiveness of SFT? Why do we need to do GRPO? What is the design of the GRPO reward function, and why is it designed this way? Why not just use SFT? **[JD]**
5. **[Choice of Reference Model in R1]** In the R1 process, why do you use V3 as the reference model after the cold start + RL, instead of the model after the cold start + RL? **[Meituan]**
6. **[Reward Hacking and Solutions]** Reward hacking is common in RLHF training. Please explain its causes, and specifically why using only user clicks as reward signals can lead to distribution shifts. How do you detect and solve reward hacking problems? What are other potential risks (such as overfitting)? **[ByteDance, Meituan, Tencent, Ant Group, Alibaba]**
7. **[RLHF Process and Algorithm Comparison]** Please provide a detailed explanation of the RLHF process and compare the principles, loss forms, advantages and disadvantages, applicable scenarios, and implementation scenarios of post-training methods like PPO, DPO, GRPO, and KTO. Specifically, explain the differences between PPO and DPO, PPO and GRPO, the data construction method and advantage function of DPO, and how to balance exploration and exploitation in PPO. Also, introduce innovations such as NF4 quantization, double quantization, and paged optimizers. Please provide a detailed explanation of the reinforcement learning from human feedback frameworks you have used, and discuss the key technical points in data collection, reward model training, and policy optimization. **[JD, Baidu, Tencent, Ant Group, Alibaba Tongyi]**
8. **[Deficiencies of RLVR]** Are you familiar with the deficiencies of RLVR? **[ByteDance]**
9. **[Abnormal Reward Localization in RL Training]** Can you identify the causes when encountering abnormal rewards, entropy collapse, insufficient GPU memory, or reduced throughput? **[ByteDance Seed]**
10. **[Application of Reverse KL in Alignment]** Why is reverse KL almost always used in alignment? **[Tencent]**
11. **[Reward Shaping in Multi-Round Dialogues]** In the RL training of multi-round dialogues, how do you design reward shaping to balance the quality of single-round responses and the overall task success rate? **[ByteDance]**
## PPO and GRPO

**L0 Context Insufficiency (Difficulty Level to be Determined)**

**Context Insufficiency**

1. What are the differences compared to GRPO? 「Tencent」
2. What are the differences compared to PPO? 「Meituan」
3. What improvements does it have over PPO? 「Meituan」
4. What are its advantages and disadvantages compared to PPO? 「Meituan」
5. What are its advantages compared to PPO? 「Baidu Wenxin」
6. What is the process principle of GRPO if implemented in code? 「ByteDance」
7. How is it better than GRPO? 「Alibaba Tongyi」

**L1 Basic Understanding**


1. **Basic Understanding of GRPO** Have you heard of GRPO? What is GRPO? Have you used GRPO? 「Meituan, Alibaba」

**L2 Principle Understanding**


1. **Reinforcement Learning Method in DeepSeek-V3** What reinforcement learning method does DeepSeek-V3 use? 「Baidu」
2. **On-policy or Off-policy for GRPO/DAPO** Is GRPO/DAPO an on-policy or off-policy approach? 「ByteDance」
3. **Comparison with PPO** Which step is omitted compared to PPO? 「ByteDance」
4. **Relationship between GRPO and SFT** What is the relationship between GRPO and SFT? 「Baidu Wenxin」
5. **Motivation for GRPO** Why does the paper use GRPO? Can GRPO be used directly? 「ByteDance」
6. **Reward Design in GRPO** Is the reward in GRPO calculated for each sequence or each token? 「JD」
7. **Definition of Returns in PPO** In large models, what are the returns in PPO? 「ByteDance」
8. **Components of PPO Loss** Apart from practical applications, what components does the PPO algorithm's loss include? 「Tencent」
9. **PPO Clip Coefficient** You mentioned using PPO, what is the specific clip coefficient setting? 「Meituan」

**L3 Implementation and Application**


1. **KL Divergence in DAPO** How does DAPO handle KL divergence penalties? 「ByteDance」
2. **Dynamic Sampling in DAPO** Why does dynamic sampling in DAPO improve training efficiency? 「ByteDance」
3. **DecoupledPPO** What is DecoupledPPO? 「Ant Group」
4. **GRPO** Explain the principles, formula derivation, advantage calculation, loss function, reward design, entropy and sample understanding, impact of group size, improvement points, details, reason for initial loss being 0, impact of batch size, sampling and relative advantage of GRPO. Provide a detailed explanation of the formula, principles, and training process of GRPO, including the method for calculating KL divergence. 「JD, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba」
5. **Handling All Correct or All Incorrect Groups in GRPO/DAPO** How does DAPO/GRPO handle groups that are all correct (all 1s) or all incorrect (all 0s)? 「ByteDance Seed, ByteDance」
6. **Comparison of GRPO, DPO, and PPO** What are the differences between GRPO, DPO, and DAPO? What are the advantages and disadvantages of GRPO compared to DPO and PPO? Do you have any training experience with GRPO? What are the core differences between GRPO and PPO in RLHF? What improvements and advantages does GRPO have over PPO? Why can GRPO not use a Critic separately? What are the differences in stability or sample efficiency? In what scenarios would using GRPO be less effective? What are the advantages of GRPO over PPO and DPO? What are the core improvements of DAPO over GRPO? What are the advantages of GRPO over traditional RL or SFT? 「JD, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Alibaba」
7. **Stability Comparison of GRPO and PPO** Which one is more stable in training, GRPO or PPO? 「Alibaba」
8. **Baseline Selection in GRPO** How is the Baseline selected when calculating the Advantage in GRPO? 「ByteDance」
9. **GRPO Formula** What is the formula for GRPO? 「ByteDance」
10. **Cold Start in GRPO** Is there a cold start process before GRPO? 「JD」
11. **Implementation of GRPO in DeepSeek** How is GRPO (Group Relative Policy Optimization) implemented in DeepSeek? Why can it perform group optimization? What models does GRPO use? 「Baidu」
12. **Mean Calculation in GRPO** How is the mean calculated in GRPO? 「Tencent」
13. **No Value Model in GRPO** Why does GRPO not require a value model (value model) and a separately trained reward model (reward model)? 「ByteDance, Tencent, Alibaba」
14. **Weight Granularity in GRPO** Do you understand GRPO? Is the current function weight in GRPO token-level or sequence-level? 「Tencent」
15. **Model Roles in GRPO** What are the roles of the old policy, reference model, and policy model in GRPO? 「ByteDance」
16. **Clip and KL Divergence Constraints in GRPO** What are the roles and differences of clip and KL divergence constraints in GRPO? What is the role of KL or reference penalty in GRPO? 「ByteDance, Alibaba Tongyi」
17. **GRPO Suitability for Math/Code Tasks** Why is GRPO more suitable for math and code tasks? 「Tencent」
18. **PPO** PPO formula, clip mechanism and KL constraint differences, reason for clipping, epsilon decay, advantage calculation and Critic update, role of importance sampling, algorithm process and training practice. Follow-up: What are the specific advantages of PPO compared to other reinforcement learning algorithms? 「JD, ByteDance, Baidu, Baidu Wenxin, Tencent, Alibaba」
19. **Comparison of PPO, DPO, and GRPO** What are the differences between PPO, DPO, and GRPO algorithms, their principles and formulas? 「JD, ByteDance, Baidu, Alibaba Tongyi」
20. **Comparison and Details of PPO and GRPO** What are the core differences between GRPO and PPO in RLHF, their optimization ideas, reward transfer, advantage calculation, importance sampling, technical selection, framework changes, asynchronous rollout, sample efficiency, GRPO issues, monitoring metrics, reward sources, and hyperparameter tuning? How is the data constructed, and what is the algorithm ablation? 「ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
21. **PPO Process and Calculation** Analyze the position of each part of the PPO algorithm in the process and the specific calculation method. 「Tencent」
22. **Clip Mechanism in PPO** How does the clip mechanism achieve the Trust Region constraint effect? 「ByteDance」
23. **Loss Function Calculation** How to calculate MSE loss, GAE loss, and loss in large models. 「ByteDance」

**L4 Optimization and Diagnosis**

**Details of PPO and GRPO**

1. How are tokens calculated in PPO and GRPO? 「JD」
2. How does VAPO (Value-based Alignment PPO) prevent model collapse after removing the Reference Model? 「ByteDance」
3. In the verl framework, what metrics of GRPO do you pay attention to? 「Baidu」
4. How are two metrics combined into a weighted modulation token advantage value, and where does the modification occur in GRPO? 「ByteDance」
5. Why was DAPO removed? 「ByteDance」
6. Why is PPO not an offline algorithm? 「Tencent」
7. Why does the PPO formula need to calculate the mean again besides the clip? 「ByteDance」
8. Why is PPO called PPO? 「JD」
9. In what scenarios would PPO be used as a fallback? 「ByteDance」
10. What is staleness? How does Staleness-Aware Decoupled PPO handle it? 「Ant Group」
11. Introduce the objective functions of DAPO and GRPO. 「Alibaba」
12. Introduce the Monte Carlo Tree used during the internship and compare it with GRPO. Can the model itself think? How is the CoT data constructed, and where does the initial data come from? Is the data generated by the model itself, and why not use a higher-dimensional model to generate data? The original model has a fixed way of thinking, which can affect the results. Is this idea self-conceived or improved? 「Baidu」
13. Write the algorithm formula for PPO, explain each part of the loss function (such as clip, ratio, advantage, returns), and what is the core idea? Compare TRPO and PPO. Explain the application principle of PPO in RLHF, discuss training stability issues and solutions. Provide a detailed introduction to the development history of reinforcement learning, the various processes of PPO, and the loss function. What is the main problem that GAE solves? 「ByteDance, Baidu, Meituan, Tencent, Ant Group」
1. **GRPO-Related Questions**: 
   1. Should the mllm in the rollout be updated during GRPO training?
   2. What issues might GRPO encounter in multi-turn, long-trajectory scenarios?
   3. How can we determine if GRPO training has converged normally, and whether there is any reward hacking?
   4. How can we improve the explainability of GRPO outputs?
   5. If GRPO is forced to be used, how should the reward function be designed?
   6. How to implement the entire GRPO process in code: how to organize rollout, reward, logprob, advantage, loss, and update?
   7. Derive the GRPO formula, focusing on the calculation method of the advantage; why does GRPO not require a critic model?
   8. How to reduce the high variance and instability issues in the GRPO algorithm.
   9. What are the typical or difficult problems encountered during post-training with GRPO?
   10. Why does training MoE models with GRPO often yield poor results?
   11. Based on DAPO: Why does adding more weight to long CoT sequences help?
   12. What are the differences between modifying GRPO and OPD?
   13. How to create high-quality data? How to modify GRPO? 
      - **Companies**: JD, Byte Seed, ByteDance, Baidu, Meituan, Tencent

2. **Comparison and Improvement of GRPO, DAPO, and GSPO**:
   1. What improvements did DAPO make compared to GRPO? List the innovations and explain the defects of GRPO and how DAPO addresses them.
   2. After DAPO removes zero-reward samples, will it limit the model's ability to learn difficult samples? What are the solutions?
   3. What optimizations did GRPO and GSPO make? What are the differences?
   4. How to understand the gap between GSPO and GRPO? Why does GSPO perform better in actual training? How do their memory usage compare?
   5. How does GSPO alleviate the high variance issue in long-sequence reasoning tasks (mathematical proofs, code generation) compared to GRPO?
   6. Understand the detailed improvements of GRPO, DAPO, and GSPO.
      - **Companies**: Byte Seed, ByteDance, Pinduoduo, Meituan, Tencent, Ant Group, Alibaba, Alitongyi

3. **Derivation of GRPO Formulas**:
   Write out each computational step of GRPO (approximate formulas) on the shared screen, and explain how the KL divergence is calculated, how the advantage function is calculated, and how the token-level loss is calculated.
      - **Companies**: JD

4. **Comparison and Tuning of GRPO and DPO**:
   Discuss the advantages and disadvantages of GRPO compared to DPO, and under what circumstances they are almost equivalent. (Follow-up) What do you think are the limitations of GRPO? How can they be overcome? (Follow-up) How can you tune the hyperparameters of GRPO to improve training performance?
      - **Companies**: Tencent

5. **GRPO Loss Calculation and Tensor Shapes**:
   1. Manually derive the GRPO loss and explain the shapes of each tensor.
   2. Why is the mean calculation still needed in the GRPO formula despite having a clip? How is the mean calculated, and how can it be improved?
   3. What are the differences in KL divergence calculation between GRPO and PPO? What are the various methods to estimate KL divergence, and what are the differences when placed in the reward or loss?
   4. Why is the importance sampling ratio in GRPO p1/p0? Why not other forms?
      - **Companies**: JD, ByteDance, Ant Group, Alibaba

6. **Improvements to GRPO**:
   How did you modify GRPO, and what effects were you hoping to achieve?
      - **Companies**: Baidu

7. **Improvements to GRPO and Reward Hacking**:
   From the transformer template to agentic RL, and then to the improved GRPO algorithm and reward hacking.
      - **Companies**: ByteDance

8. **GRPO Training Issues and Phenomena**:
   1. In GRPO, when all samples for a certain problem are correct or incorrect, the advantage is 0, leading to gradient vanishing and reduced sample efficiency.
   2. Credit assignment issues in GRPO.
   3. Token-level loss calculation in GRPO, where the contribution of tokens in long CoT sequences is uneven, leading to insufficient learning of high-quality samples and insufficient punishment of low-quality samples.
   4. What problems arise when GRPO always uses the best action in the group?
   5. How to handle the lack of diversity in GRPO rollouts?
   6. Why does the loss in GRPO training first increase and then decrease?
   7. Why does the model trained with GRPO tend to generate long responses?
   8. How to handle entropy collapse during GRPO training? Have you encountered entropy collapse while doing GRPO?
   9. How does the algorithm update if all samples within a group have very low rewards, i.e., all negative samples?
      - **Companies**: ByteDance, Baidu, Meituan, Tencent, Alibaba

9. **Solving Reward All-Zero Issues in GRPO Training**:
   How do you solve the issue of all-zero rewards in GRPO training?
      - **Companies**: Baidu Wenxin

10. **Long Text Generation Tendency in GRPO**:
    From the perspective of the GRPO formula, why does it tend to generate long texts?
      - **Companies**: Alibaba

11. **PPO Clip Mechanism**:
    How does the clip mechanism in PPO work? What problem does it solve? Discuss which tokens contribute to the gradient in actual training under different scenarios.
      - **Companies**: Baidu, Tencent, Alibaba

12. **PPO KL Divergence Replacement**:
    Can the KL divergence in PPO be replaced with cross-entropy?
      - **Companies**: Ant Group

13. **Implementing PPO and DPO**:
    Manually derive PPO and DPO.
      - **Companies**: Byte Seed

14. **Comparison and Improvement of PPO, DPO, GRPO, and DAPO**:
    What are the improvements and differences between PPO, DPO, GRPO, and DAPO? What are the core differences between PPO and GRPO? What type of KL (biased/unbiased) do PPO and GRPO use, and what are the essential differences between using KL for reward shaping and trust region constraints? Explain the PPO and GRPO calculation processes, and what is the value? How is GAE estimated in PPO, and how does it differ from MC? How to set the number of rollout samples in RL? What is the loss in RL, and how is the reward designed? Is the reward calculated uniformly at the end or distributed to each step token? Can a batch of data be updated multiple times when rollouts are expensive? Off-policy issues? Token-Level Policy Gradient Loss (optimizing token-level loss for long CoT sequences, directly averaging the loss of all tokens to ensure more balanced contributions from each token). When is distillation more appropriate compared to on-policy distillation and GRPO? Differences and use cases of SFT, RL, and OPD? What is entropy collapse, and how can it be improved? What improvements did GRPO make compared to PPO? What is the GRPO training process? What are the issues with GRPO and how can they be addressed? Why choose GRPO over PPO? Introduce the principles of GRPO.
      - **Companies**: JD, ByteDance, Baidu, Baidu Wenxin, Tencent, Tencent Hunyuan, Ant Group, Alibaba

15. **PPO Principles and Details**:
    Introduce the principles of PPO in detail, including the overall training process, data, how to train the reward model, the loss function of each model, and the number of GPUs used for training. Explain the importance sampling and clip function in PPO, and what optimizations did DAPO make to the clip function? What are the inputs and outputs? How is the loss integrated into the PPO training process? Why is this data organization method commonly used in papers? What are the advantages compared to online search? How to handle mixed old and new trajectories? (Follow-up) What impact does the reward function design in PPO have on the final model performance?
      - **Companies**: Byte Seed, ByteDance, Tencent, Tencent Hunyuan, Ant Group, Alibaba

16. **PPO Models and Value Functions**:
    How is the advantage function (advantage) calculated in PPO? How does the value function perform value estimation? In the overall PPO training process, what are the differences between the critic model and the reward model? How is the critic model trained in PPO, and what is its role? Which models are needed during PPO training (Actor, Reward, Critic, Ref)? What are their respective roles? Which models can be shared, and which remain unchanged and which need to be updated during training?
      - **Companies**: JD, Byte Seed, ByteDance, Baidu, Meituan, Tencent, Alibaba, Alitongyi

17. **PPO Importance Sampling Clipping Issue**:
    Symmetric importance sampling ratio clipping limits the exploration space of low-probability tokens, making it easy to shrink.
      - **Companies**: Baidu

18. **Comparison of PPO, DPO, GRPO, DAPO, and GSPO in RLHF**:
    Compare the five RLHF algorithms: PPO, DPO, GRPO, DAPO, and GSPO, including their basic principles, objective functions/loss functions, advantage function formulas, development processes (such as the number of models needed), main differences, their respective advantages and disadvantages, why PPO has a higher upper limit than DPO, why GRPO is used, and what scenarios they are suitable for in actual engineering.
      - **Companies**: ByteDance, Baidu, Baidu Wenxin, Tencent, Tencent Hunyuan, Alibaba

19. **Adapting VERL Framework to DAPO**:
    What changes do you think are necessary if the VERL framework is to be adapted to DAPO?
      - **Companies**: Byte Seed
**L5 Comprehensive and Cutting-Edge**

1. **[CoT Length Control] Follow-up 3:** Adding a penalty term will indiscriminately shorten the average CoT length, but in complex scenarios, a longer CoT is needed to ensure inference effectiveness. What should be done? **[Byte Seed]**
2. **[Complete DAPO Implementation]** Manually derive the entire DAPO process, including the reward function, group mean, advantage function, and loss, with an outer layer of dynamic sampling; the original record does not specify whether it includes Soft IoU calculation. Some sessions require manually deriving DAPO, and if not written, the candidate needs to open the paper and explain the formulas in detail, including the role of clip. **[JD, ByteDance]**
3. **[GRPO Training Workflow Design]** For BadCases in the inference chain, if you want to use GRPO to solve them, how should the complete training workflow be designed? **[ByteDance]**

## DPO and Preference Optimization

**L2 Principle Understanding**

1. **[Principle and Application of DPO]** Introduce the principle of DPO (Direct Preference Optimization), its applicable tasks, and its relationship with SFT. Variants: 1. Why use DPO, can't we just do SFT? 2. What tasks are suitable for DPO? 3. Introduce DPO. 4. Have you used DPO in your projects? **[JD, ByteDance, Meituan]**
2. **[Comparison of Reinforcement Learning Algorithms]** Introduce and compare DPO, PPO, GRPO, and REINFORCE reinforcement learning algorithms. Variants: 1. Introduce DPO, PPO, and GRPO algorithms. 2. Reinforcement learning algorithms you know besides DPO: such as PPO, GRPO, REINFORCE, etc. **[Baidu, Meituan, Ant Group]**

**L3 Implementation and Application**

1. **[Bradley-Terry Model]** How is the Bradley-Terry model derived? **[Baidu]**
2. **[Comparison of DPO with Other Algorithms]** Comparison of DPO with other algorithms: What are the advantages and disadvantages of DPO compared to SFT? What scenarios are they suitable for, and what problems do they solve? What are the core differences between DPO, GRPO, and SFT? Is DPO a form of contrastive learning? What are the differences between GRPO and DPO? Which module does GRPO lack compared to DPO? What are the main differences between PPO and DPO in large model alignment? What are the key points to note during DPO training? Why do some teams switch from PPO to DPO? Why not use GRPO for training, but DPO instead? Why use GRPO instead of DPO? How is DPO used in business? Why is it designed this way? What are the differences in applying DPO in different projects? Why not use some classic reinforcement learning methods like PPO? **[JD, ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi]**
3. **[Principle of DPO]** Principle of DPO: Why does DPO not require a separate reward model to be trained? How does DPO work? How is DPO trained? Does DPO have KL divergence? How does it eliminate the reward function? What is the process of DPO, what is its role, and why can't the distribution of the reference model be too different? How is the DPO algorithm implemented, and what are the differences from other reinforcement learning methods? Please introduce the principle of the DPO (Direct Preference Optimization) algorithm. Do you know other reinforcement learning methods? Introduce the process and details of the loss function of DPO. Please describe the process of DPO. **[JD, Byte Seed, ByteDance, Baidu, Baidu Wenxin, Meituan, Ant Group, Alibaba]**
4. **[Online Sampling in DPO]** Why does DPO not use online sampling? **[Alibaba]**
5. **[Reward Type in DPO]** Does DPO-reward use pointwise or pairwise? **[Tencent]**
6. **[Limitations of DPO]** What are the limitations of DPO? **[Ant Group]**
7. **[Derivation of DPO Loss Function]** What is the formula for the DPO loss function? How is the π/π_ref ratio specifically written? How are preference pairs constructed? What are the differences with RLHF based on real human feedback? How is the principle of DPO and the loss function calculated? What are the advantages, disadvantages, and related variants? Please manually derive the implementation of the DPO loss function: `dpo_loss(policy_chosen_logps, policy_rejected_logps, ref_chosen_logps, ref_rejected_logps, beta=0.1) -> Tensor`, where the parameters are the log probabilities of the chosen/rejected responses from the policy model and reference model (B,), beta is the temperature scaling factor, and the scalar loss is returned, with the constraint `L = -log(sigmoid(beta * ((pi_c - ref_c) - (pi_r - ref_r)))).mean()`. **[JD, Byte Seed, ByteDance, Baidu, Tencent]**
8. **[Construction of DPO Data]** How are positive and negative samples (preference pairs) constructed in DPO? What methods can be used if there is not enough data? Please introduce the process of constructing your actual dataset. **[ByteDance, Baidu, Meituan, Ant Group]**
9. **[Training Tricks for DPO]** Training tricks for DPO: What are the tricks involved in DPO training? What are the differences between DPO and SFT in training? How many models were trained? What metrics are typically checked during and after DPO training to determine if the model is well-trained? What are the roles of the models involved in DPO training? What are the usual precautions in DPO training? **[Baidu, Meituan, Alibaba]**
10. **[Hyperparameter β in DPO]** In the DPO formula, the beta parameter controls the deviation from the ReferenceModel: when beta approaches 0, the model is close to the ReferenceModel, and when it approaches infinity, the ReferenceModel is ignored; increasing beta increases deviation, which needs to be adjusted according to the task. **[ByteDance, Alibaba]**
11. **[GDPO]** Problems solved by GDPO: such as gradient alignment, preference noise, etc. **[Tencent]**
12. **[GSPO Algorithm]** Introduce the GSPO algorithm. **[ByteDance, Alibaba Tongyi]**

**L4 Optimization and Diagnosis**

1. **[ATPO Algorithm]** What are the core characteristics and working principles of the ATPO algorithm? What are the differences with RLEP? **[Meituan]**
2. **[Improvements in DAPO and GSPO]** What are the improvements in DAPO and GSPO? **[Baidu]**
3. **[Comparison of DPO with Other Algorithms]** Please compare in detail the principles, loss functions, advantage function designs, differences, strengths, and weaknesses of DPO, PPO, GRPO, DAPO, and GSPO, and explain how exploration is embodied in DPO; why PPO might be more effective than DPO, and why multiple rounds of DPO can improve performance; the reasons for using both DPO and GRPO and the rationality of experimental validation; theoretically derive the objective function of DPO; introduce the differences between tag level and DAPO; why not use DPO but GRPO in the project? **[JD, ByteDance, Baidu, Baidu Wenxin, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi]**
4. **[Variants of DPO and KL Divergence]** Do you know the variants of DPO? How is the KL divergence of DPO defined? How does DPO choose and reject? **[Tencent]**
5. **[Limitations of DPO]** What are the limitations or bottlenecks of DPO offline updates, SFT, and the DPO process itself? **[Baidu, Meituan, Tencent]**
6. **[Application and Design of DPO]** In DPO preference alignment, how do you choose different rewards or other levels of preference alignment criteria? Why choose DPO over PPO, and why choose Qwen over other models? How is the data constructed, and how are experiments compared? **[Baidu, Alibaba]**
7. **[Derivation of DPO Loss Function]** Derive the DPO loss: How is it derived from the Bradley-Terry model? What are the differences between DPO loss and GRPO loss? **[ByteDance, Alibaba]**
8. **[Improvement Methods for DPO]** How can DPO be improved? **[Meituan]**
9. **[Construction of DPO Data for Multi-Classification]** How are preference pairs constructed for multi-classification in DPO? **[Tencent]**
10. **[Training Tricks for DPO]** Training tricks for DPO: Why does DPO sometimes reduce the reward of positive samples? Is it possible that after DPO training, the probabilities of both chosen and rejected responses increase? What should be done? Why did you use a 0.2 weight SFT loss in DPO to prevent certain issues? **[JD, ByteDance, Alibaba]**
11. **[DSPO Algorithm]** DSPO algorithm: Understand its innovations (such as dynamic sampling, preference ranking, etc.). **[Meituan, Tencent]**
12. **[Differences Between GSPO and GRPO]** What are the differences between GSPO and GRPO? Why is GSPO more effective in actual training? **[ByteDance, Tencent]**
13. **[Choice of KL Divergence]** Why use reversed KL rather than forward KL: reverse KL mode-seeking, avoiding low probability samples; forward KL mass-covering, potentially producing invalid outputs. **[Ant Group]**
14. **[SAPO]** SAPO optimizes on the basis of GSPO: introducing adaptive sampling or reward normalization, etc. **[ByteDance]**
## Reward Model

**L0 Context Insufficiency (Difficulty Undetermined)**


1. Can a context-insufficient model serve as a reward model? 「Ant Group」

**L1 Basic Understanding**


1. What exactly do you mean by "Reward"? 「ByteDance Seed」

**L2 Principle Comprehension**


1. What role does the Reward Model play in training? 「Baidu Wenxin」

**L3 Implementation and Application**

**Reward Model**

1. Design, training, evaluation, and iteration of reward functions: including GRPO reward design; definition and mathematical reward calculation of Reward Model and RLVR; whether the Reward Model needs continuous iteration; training methods, loss functions (such as RankLoss), and training experiences for the Reward Model; construction of training data; design dimensions and logic of reward functions in RLHF/RL; issues with fixed GT data for reward calculation; evaluation of the accuracy of the Reward Model training set; strategies for adjusting reward design; setting and regular adjustment of reward functions in SFT/RL; differences, rule details, and scenario selection between rule-based and model-based reward design; setting diversity reward windows; methods for detecting and solving reward hacking; dynamic adjustment methods for rewards; definition of reinforcement learning reward functions (including pricing algorithms and promotional strategies); definition of adversarial and reasonable rewards in lane change scenarios and the proportion of safety-critical scenarios; fine-grained scoring of trajectory rewards; how to train reward models. 「JD, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
2. Design and training of reward models: including the construction of the judge model (reward model), solving scoring preferences (such as input order preferences), designing a general reward model, the latest paradigms (such as scoring based on large models vs rules), reward design for different tasks (math, code, field extraction, long conversations, agent RL), training processes, expansion and optimization, avoiding padding to boost rewards, reward calculation in GSPO, introducing static analysis metrics (such as Pass@k) in code generation, business dimensions for field extraction, model size selection, etc. 「ByteDance Seed, ByteDance, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」

**L4 Optimization and Diagnosis**


1. What should be done if the reward does not increase? 「Tencent」
2. What are the methods for designing reward functions in RL? What problems can rule-based rewards bring? Does the model have any output preferences after training? Are there any bad cases? Has reward hacking occurred? How are these issues actually resolved? How can subjective issues be judged? What other improvements can be made in the design of reward models? For example, adding weights to rewards, how to consider not deleting difficult examples in data? When doing RL, the model tends to be general, and different reward functions need to be designed for different dimensions. How should this process be designed? How should the coefficients of multiple reward functions be adjusted? In multi-objective optimization, if different reward functions conflict, for example, one reward keeps increasing while others fluctuate, how should this be resolved? What are the principles and methods for designing reward models? Why use a 72b model? If some rule information is to be introduced, how should the model be modified? How to evaluate the role of the reward model? 「JD, ByteDance, Pinduoduo, Meituan, Tencent, Ant Group」
3. What is reward hacking? Please provide examples of its causes and solutions. From the perspective of reward design or the reward model, how can reward hacking be mitigated? How can reward collapse and entropy collapse/explosion be avoided? If the RewardModel scores show reward cheating (such as generating repetitive or meaningless but high-scoring content), how should this be diagnosed and resolved? Additionally, how can reward conflicts and sparse reward issues be addressed? 「ByteDance, Alibaba」
4. How can rewards be obtained in RL without training a reward model? 「Tencent」
5. What are the advantages of process rewards? From which dimensions can they be designed? 「ByteDance」

**L5 Comprehensive and Advanced**


1. How to design a reward system (reward system)? What are the differences compared to the reward systems of general LLMs? How to design a specialized reward system? Consider the design of the reward system for large model Agent automated evaluation. 「ByteDance, Meituan, Tencent」

## Exploration and Strategy Optimization

**L2 Principle Comprehension**


1. Is your MCTS implemented from scratch or using an existing framework? 「Meituan」

**L3 Implementation and Application**


1. If MCTS is not used, how effective is rejection sampling? 「Meituan」
2. How is the C parameter of UCB tuned? 「Meituan」
3. How can the exploration of reinforcement learning models be enhanced? 「Tencent Hunyuan」

**L4 Optimization and Diagnosis**


1. **Enhancing Exploration and Balancing Tasks** 1. CLIP-Higher: Decoupling the lower and upper clipping ranges (e_low and e_high), increasing the value of e_high to allow low-probability tokens more room for growth, thereby enhancing policy diversity and preventing premature determinism. 2. How to balance easy and difficult tasks to enhance the model's exploration of difficult tasks? 「Baidu, Meituan」

## Other Alignment

**L3 Implementation and Application**

**Other Alignment**

1. What are the differences and connections between on-policy distillation, soft distillation, and the method I used? 「Baidu」
2. Besides Openrlhf, have you used Swift in reinforcement learning? 「Ant Group」
3. Compared to single-agent systems, do multi-agent systems improve project efficiency? Please provide an example. Does the collaboration in multi-agent systems depend on a shared environment? If so, how are conflicts between different agents handled? 「Baidu」
4. What are the criteria for evaluating alignment optimization? 「ByteDance」
5. Are there any issues with offline inconsistency? 「ByteDance」
6. Besides DAPO used in your project, what other Agentic RL algorithms are there? 「Ant Group」

# Multimodal and Computer Vision

## Image Classification, Detection, and Segmentation

**L1 Basic Understanding**


1. How is IoU calculated? 「Baidu」

**L2 Principle Comprehension**


1. Introduce the Segment Anything model, including its architecture, training data, segmentation capabilities (such as zero-shot segmentation, prompt-based segmentation), and main applications. 「Ant Group」
2. What are the standout advantages and highlights of U-Net compared to other Encoder-Decoder models? 「Baidu」
3. What are the characteristics of common computer vision models (such as YOLO series, Faster R-CNN, U-Net, Vision Transformer)? Please explain their architectures, advantages, applicable scenarios, and limitations. 「JD」
4. What data augmentation methods are used during training? Please list common image data augmentation techniques, such as flipping, rotation, scaling, cropping, color jittering, Cutout, Mixup, CutMix, Mosaic, and explain their roles. 「Baidu」
5. Introduce the development history of object detection, including the evolution from traditional methods to deep learning-based methods (such as R-CNN series, YOLO series, SSD), and key milestones. 「Ant Group」
6. What are the common loss optimizations in object detection? Please list and explain commonly used loss functions, such as classification loss (cross-entropy, Focal Loss), regression loss (Smooth L1, IoU Loss, GIoU Loss, DIoU Loss, CIoU Loss), etc. 「Baidu」
**L3 Implementation and Application**

1. 【Artifact Removal Model Selection】Have you tried using traditional small models like ResNet for artifact removal? 「JD.com」
2. 【IoU Loss Implementation】Hand-write the IoU loss function, requiring it to run successfully. 「Baidu」
3. 【NMS Implementation】Hand-code NMS (Non-Maximum Suppression), requiring it to be correct on the first try, and describe the process. 「ByteDance, Pinduoduo, Alibaba」
4. 【U-Net vs. Random Forest Comparison】The U-Net model is a classic in the image segmentation field and definitely performs better, so why use Random Forest? 「Baidu」
5. 【YOLO Selection and Comparison】Why does the current performance still lag behind small models like YOLO? Why choose YOLO over others? 「JD.com, Ant Group」
6. 【Segmentation Deviation Optimization】When images exhibit segmentation deviation, how did you resolve it, and what optimization ideas do you have? 「Baidu」
7. 【Complex Scene Optimization】When a vision model's accuracy drops in complex scenes (e.g., backlighting, occlusion), how would you optimize it? 「JD.com」
8. 【Detection Head Optimization】You mentioned optimizing the detection head improved performance by 16 points. Please elaborate. 「ByteDance」
9. 【Model Generalization and Population Differences】Have you considered adapting for different races (e.g., distinguishing between Asian and Caucasian) and different regions? 「ByteDance」
10. 【Object Detection Model Architecture】Compare the model architectures of DETR, RT-DETR, and YOLOv5; recall the details of YOLOv1/v2/v3. 「Baidu」
11. 【Fine-Grained Recognition SOTA Comparison】The model achieves SOTA on 6 FGVR datasets. What are the advantages in the paper's metrics? 「ByteDance」

**L4 Optimization and Diagnosis**

1. 【Logo Generation】How to generate some product/merchant logo images? 「ByteDance」
2. 【Anti-Interference Scheme for Illumination Changes】A computer vision model in actual deployment experiences performance fluctuations due to "illumination changes." How would you design an anti-interference scheme across the three dimensions of "preprocessing → model adaptation → post-processing"? 「JD.com」
3. 【Background Interference in Packaging Defect Detection】For the "retail product packaging defect detection" scenario, how to solve the "complex background interference" problem? 「JD.com」
4. 【Medical Image Lesion Segmentation Optimization】JD Health's "medical image lesion segmentation" model suffers from insufficient segmentation accuracy (especially for small lesions). How would you break down the causes and propose an optimization plan from the three levels of "data quality → model architecture → loss function"? 「JD.com」
5. 【Image Search for Location】Given an image from a user, how to perform image search to locate the real-world coordinates of the picture? 「Baidu」
6. 【Balancing Video Review Speed and Accuracy】For video content review scenarios, how to balance detection speed (FPS) and classification accuracy? 「Tencent」
7. 【Long-Tail Problem】How to address the "long-tail problem" in vision models (e.g., low accuracy for rare object recognition)? 「JD.com」

**L5 Synthesis and Frontier**

1. 【Smart Shelf Inspection Solution for Retail】Please design a "Smart Shelf Inspection" computer vision solution for JD Retail, explaining the core tasks, model selection, data processing, evaluation metrics, and implementation steps. 「JD.com」

## Vision Fundamentals and CNN

**L0 Insufficient Context (Difficulty TBD)**

**Insufficient Context**

1. What is the resolution? 「ByteDance Seed」
2. What about loss of detail after compression? 「ByteDance Seed」

**L1 Foundational Knowledge**

1. 【CV Resources and Captioning Direction】What computer vision resources do you usually follow (e.g., CVPR/ICCV papers, open-source projects, JD.com vision technology cases)? What are the main directions for captioning in the team, and what direction might you be assigned if you join? 「JD.com, Alibaba Tongyi」

**L2 Principle Understanding**

1. 【Differences between CV and NLP/LLM】What do you think are the core differences between a "Computer Vision Algorithm Engineer" and other algorithm engineers (e.g., NLP, LLM)? 「JD.com」
2. 【Core Competencies of a CV Engineer】What do you think will be the core competencies of a computer vision engineer in the future? 「JD.com」
3. 【SegFormer】Your resume mentions using SegFormer. What is it? 「Meituan」
4. 【U-Net】The design philosophy of the U-Net network. 「Alibaba」
5. 【Image Denoising】How to handle noise in image data (e.g., blur, salt-and-pepper noise)? 「JD.com」
6. 【Image Feature Engineering】What do you think is the specific manifestation of "image feature engineering" in vision algorithms? 「JD.com」
7. 【Image Detail Processing】What detailed image processing operations are you familiar with? 「Tencent」
8. 【History of Machine Vision】Tell me about the development history of machine vision. 「Ant Group」
9. 【Vision Model Engineering】Do you have experience with engineering and deploying vision models? 「JD.com」
10. 【Vision Encoder】Are you familiar with vision encoders? 「Alibaba」

**L3 Implementation and Application**

1. 【CV Technology Trends】What are your observations on technology trends in the computer vision field? Please list the main current trends (e.g., Transformer, self-supervised learning, multimodal, etc.) and briefly explain. 「JD.com」
2. 【DINO】Are you familiar with DINO? Please introduce DINO's core ideas, training methods, and its role in self-supervised visual representation learning. 「Ant Group」
3. 【Vision Encoder Loss】Explain the loss for a vision encoder. Please describe common vision encoder loss functions (e.g., contrastive loss, reconstruction loss) and their design motivations. 「Meituan」
4. 【ViT vs. CNN】What are the respective advantages and disadvantages of choosing ViT versus CNN for image encoding? Please compare in terms of global receptive field, computational efficiency, data requirements, transfer ability, etc. 「Tencent」
5. 【VQVAE Loss and VQ Layer】Explain the three losses of VQVAE, and how the VQ layer maps vectors from the encoder to the codebook. What is the role of the beta parameter in the commitment loss, and what is its typical initialization value? 「Alibaba」
6. 【Optimization Focus for Different Vision Tasks】For different vision tasks (e.g., object detection, image segmentation, video tracking), how do the focuses of algorithm optimization differ? Please explain the key optimization objectives for each task (e.g., localization and classification for detection, pixel accuracy for segmentation, temporal consistency for tracking). 「JD.com」
7. 【Multi-Resolution Input】How is multi-resolution input implemented? What advantages does it have over fixed resolution? Please explain the implementation methods (e.g., image pyramid, multi-scale training) and advantages (e.g., scale robustness, performance improvement). 「ByteDance」
8. 【Interpolation Algorithm】Hand-code an interpolation algorithm. Implement an interpolation algorithm (e.g., nearest neighbor, bilinear, bicubic) and explain its principle and applicable scenarios. 「Pinduoduo」
9. 【Attention Regions and Image Recognition】Attention regions, are they used to optimize image recognition capability? Explain how the attention mechanism helps models focus on important regions, and give examples of its application in image recognition. 「Baidu」
10. 【Algorithm Selection for Edge Devices】Why are traditional image algorithms generally not used on AI edge devices? Analyze from the perspectives of computational resources, real-time requirements, accuracy, etc. 「Tencent Hunyuan」
11. 【Visual Retrieval vs. Trajectory Distance】Why use visual retrieval instead of directly using Euclidean distance between trajectories as the retrieval method? Analyze the advantages of visual retrieval over trajectory distance. 「Baidu」

**L4 Optimization and Diagnosis**

1. 【BiasNet and PPNet】Where is the increment in BiasNet? Do you know what effect the gate in PPNet brings? 「Tencent」
2. 【Grounding DINO】Introduce Grounding DINO, its several ways of fusing text and image. For example, is text used as query, and image as key and value? 「Ant Group」
3. 【RQ-VAE】Please introduce the principles of RQ-VAE (including differences from VQ-VAE, relationship and trade-offs with RQ-Kmeans, input acquisition method, codebook design, loss functions, solutions for codebook collapse, importance of hyperparameters, why residual quantization is used instead of distribution reconstruction). 「ByteDance Seed, ByteDance, Baidu, Meituan, Alibaba」
4. 【ScalingUp】How is scaling up done? Explain in detail. 「Meituan」
5. 【ViT vs. VAE for Generation/Reconstruction】What are the pros and cons of using ViT and VAE for visual generation and reconstruction? 「Tencent Hunyuan」
6. 【Deformable Attention】Introduce the Deformable Attention mechanism. Why is it more popular than the native Transformer in BEV perception? 「ByteDance」
7. 【Code from Image Processing to Attention】Hand-code the specific process from image processing to attention. 「Alibaba」
8. 【Expression and ID Decoupling】How to decouple expression and ID? 「Tencent Hunyuan」
9. 【Data Representation for Expression Driving】Guess the data representation form for expression driving at miHoYo? 「Tencent」
10. 【Vision Foundation Models】What are your thoughts on vision Foundation Models? What are the current problems with vision foundation models? 「Ant Group」
11. 【Light Lidar Fusion】How to better fuse light lidar data? 「Tencent」
12. 【Boundary Energy Loss】How is the boundary energy loss function designed in the paper? 「JD.com」
13. 【Backbone Selection for Edge Devices】If you need to run a multimodal classification model on an edge computing device, which Backbone would you choose? 「Tencent」
14. 【Domain Adaptation】How to solve the "domain adaptation" problem in computer vision? 「JD.com」
**L5 Synthesis and Frontiers**

1. 【Grid Sampler】Given a BEV feature map, handwrite a Grid Sampler to project features from surrounding views. 「ByteDance」

## Vision Transformer

**L2 Principle Understanding**

1. 【ViT and LLM Loss Functions】What are the loss functions for ViT and LLMs respectively? Please explain the commonly used loss functions for ViT (e.g., for image classification tasks) and LLMs (e.g., for language modeling). 「Baidu」
2. 【Differences between ViT and Original Transformer】What are the differences between the Vision Transformer and the original Transformer? Please explain in detail from aspects such as architecture, input processing, positional encoding, and attention mechanism. 「Baidu」
3. 【ViT Image Patching and Tokenization】How does ViT split an image into patches and convert them into a token sequence? Please describe its image processing mechanism. What parameter controls the token length of the image? Specifically explain the relationship between patch size, image dimensions, and the number of tokens. 「ByteDance, Baidu, Alibaba」
4. 【Advantages of ViT over CNN】What are the advantages of ViT compared to CNN-based models in image tasks? Please analyze from aspects such as global receptive field, self-attention mechanism, long-range dependency modeling, and scalability. 「Baidu」

**L3 Implementation and Application**

1. 【BEVFormer Attention Mechanisms】BEVFormer's two attentions: including spatial cross-attention and temporal self-attention. Please explain their principles, roles, and implementation details in detail. 「Tencent」
2. 【BEV Temporal Fusion】BEV feature temporal fusion: Explain how BEVFormer fuses historical BEV features through temporal self-attention to achieve temporal information aggregation. 「Tencent」
3. 【DiT Transformer Implementation】DiT's Transformer implementation: Please explain in detail the structure of the Transformer in DiT (Diffusion Transformer), including how image patches are used as input and how it integrates with the diffusion process. 「Ant Group」
4. 【Patch Merging】Patch Merging: Explain the specific operations of the Patch Merging layer in Swin Transformer, including how adjacent patches are merged and the dimensional changes. 「Ant Group」
5. 【Swin Transformer Principles and Comparison】What are the principles of Swin Transformer? What are its differences from ViT? Please compare the two in detail regarding architecture, window attention, shifted window, hierarchical design, etc. 「ByteDance, Baidu, Meituan」
6. 【Difference between ViT [CLS] Token and CNN Loss Calculation】What is the biggest difference between the output of the [CLS] token in ViT and CNN's loss calculation? Please analyze from perspectives like global feature extraction and loss calculation methods. 「Baidu」
7. 【ViT and DiT Principles】ViT, DiT principles: Please explain the principles of Vision Transformer (ViT) and Diffusion Transformer (DiT) respectively, including architecture, input processing, attention mechanism, etc. 「Alibaba」
8. 【ViT and LoRA】Does ViT need LoRA? Please discuss the feasibility, scenarios, advantages, and disadvantages of applying LoRA (Low-Rank Adaptation) on ViT. 「Ant Group」
9. 【ViT Positional Encoding Types】ViT positional encoding types: Please explain in detail the various positional encodings used in ViT, including the principles and differences of 1D positional encoding, 2D positional encoding, relative positional encoding, and multimodal positional encoding. 「ByteDance」
10. 【ViT Loss Function Implementation】Handwrite the ViT loss function: Implement the `ViTCrossEntropyLoss` class, inheriting from `nn.Module`, using `import torch` and `import torch.nn`. It is required to implement cross-entropy loss, considering the output of the [CLS] token in ViT. 「Baidu」
11. 【ViT Architecture and Principles】Please explain the model architecture and principles of ViT (Vision Transformer) in detail, including how images are split into patches, flattened, and mapped into sequences input to the Transformer, as well as the specific structure of the Transformer (e.g., self-attention, multi-head attention, MLP, LayerNorm, etc.), and explain the advantages of ViT compared to traditional CNNs. 「ByteDance, Pinduoduo, Meituan, Tencent, Alibaba」
12. 【ViT Structure and Patch Embedding】Explain the specific structure of ViT. Is positional information lost when images are converted into patch inputs? Is the same linear projection layer used for all patches or different ones? Please explain the patch embedding process of ViT in detail, including how images are split into patches, flattened, linearly projected, and how positional encoding is added. 「Tencent」
13. 【ViT Computation Process and Alignment Strategies】Explain the image computation process of ViT. What are the commonly used alignment strategies now? Please describe the forward computation flow of ViT in detail and explain common alignment strategies (e.g., patch alignment, feature alignment). 「Baidu」
14. 【ViT Training Methods】What are the current training methods for ViT? Please list and explain common ViT training strategies, such as pre-training + fine-tuning, knowledge distillation, self-supervised learning, etc. 「Baidu ERNIE」
15. 【Dynamic Resolution】What is Dynamic Resolution processing? Please explain how dynamic resolution is implemented in ViT or multimodal models, as well as its purpose and challenges. 「ByteDance」

**L4 Optimization and Diagnostics**

1. 【AR vs. DiT Comparison】What exactly are the advantages of AR+DiT? 「Tencent Hunyuan」
2. 【RoPE Video Processing Method】Before RoPE was upgraded to M-RoPE, how did it process videos? Specifically, for each frame or each patch, how was it handled? 「JD.com」
3. 【RT-DETR vs. DETR Optimization】RT-DETR and DETR optimization. 「Baidu」
4. 【ViT vs. Qwen2 Attention Comparison】Is the attention used in ViT the same as in Qwen2? Why is it designed this way? 「Alibaba」
5. 【ViT Fine-Grained Feature Extraction】Can Vision Transformer extract fine-grained features well? If you want ViT to extract both semantic features and fine-grained features, how should the network structure be improved? 「ByteDance」
6. 【Multimodal ViT Principles and Training】Multimodal LLM's ViT, explain the principles and how it is trained? 「Alibaba Tongyi」

**L5 Synthesis and Frontiers**

1. 【ViT vs. CNN in Product Classification and Hybrid Model Design】Analyze the strengths and weaknesses of Vision Transformer (ViT) and traditional CNNs (e.g., ResNet) in "JD.com Retail Product Classification," design a hybrid model scheme (e.g., CNN extracts local features + Transformer captures global dependencies), and explain the applicable scenarios and expected effects. 「JD.com」

## Image-Text Alignment and CLIP

**L1 Foundational Knowledge**

1. 【Image-Text Alignment and CLIP】1. Do you have experience in image and text fusion development? Please explain with a specific project. 2. How to measure the similarity between image embeddings and text embeddings? Common methods include cosine similarity, dot product, etc. 3. What is your understanding of multimodal data? Please introduce the characteristics of multimodal data, common alignment methods (e.g., CLIP), and application scenarios. 「JD.com, Baidu, Alibaba」

**L2 Principle Understanding**

1. 【CLIP Model】Please comprehensively explain the CLIP model, including: 1) Model structure: How the dual-tower structure (image encoder like ViT/ResNet, text encoder like Transformer) extracts features separately; 2) Training method: How contrastive learning (InfoNCE loss) maps images and text to the same vector space to achieve image-text alignment; 3) Zero-shot capability: How to achieve zero-shot classification, retrieval, etc., through prompt engineering; 4) Application scenarios: Cross-modal tasks like image-text retrieval, product recommendation, and advantages over single-modal models; 5) Other contrastive learning methods (e.g., ALIGN, SigLIP). 「JD.com, ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
**L3 Implementation and Application**

1.  **【ALBEF and BLIP Models】** Briefly introduce the core designs of the ALBEF and BLIP models, and elaborate on the ALBEF model. 「ByteDance」
2.  **【ALIGN vs. CLIP Comparison】** What are the main differences between ALIGN and CLIP? Why did CLIP gain more dominance in the later open-source ecosystem? 「Tencent」
3.  **【BLIP vs. BLIP2 Text Generation】** What are the differences in text generation between BLIP and BLIP2? 「Meituan」
4.  **【BLIP Innovations vs. CLIP】** What innovative mechanisms does the BLIP model introduce for image-text understanding? What are the core differences in training objectives and architecture compared to CLIP? 「Tencent」
5.  **【BLIP Loss Functions and Data Cleaning】** What are the three loss functions of BLIP, and how is the data cleaned? 「Alibaba Tongyi」
6.  **【BridgeTower Model】** Briefly explain how models like BridgeTower address the loss of visual and textual information in deep layers through cross-modal connection layers. 「Tencent」
7.  **【Caption vs. Interleaved Image-Text Data】** From a model perspective, what are the main differences between caption data and interleaved image-text data? 「Meituan」
8.  **【CLIP vs. QwenVL Comparison】** Differences between CLIP and QwenVL: Applicability for image classification? 「Alibaba Tongyi」
9.  **【CLIP and T5 Text Encoders】** What are the roles of the CLIP and T5 text encoders, and how are they injected into the input process? 「Alibaba」
10. **【CLIP and ViT Code Implementation】** Hands-on coding part: LeetCode Hot 100 Multimodal LLM: CLIP + ViT. 「ByteDance」
11. **【CLIP Parameter Settings】** How do you set your parameters? Do the upper and lower clip settings work? 「Tencent」
12. **【CLIP Subsequent Developments】** What are the new developments after CLIP? 「Meituan」
13. **【CLIP Loss Function and InfoNCE Loss Implementation】** What is the loss function of CLIP? Please explain in detail the loss calculation process for both the image-to-text and text-to-image directions. Implement the InfoNCE Loss (CLIP). Why is KL divergence/CLIP needed? Q-Former principle. 「Baidu, Tencent, Alibaba, Alibaba Tongyi」
14. **【CLIP Shortcomings】** What are the shortcomings or deficiencies of the CLIP model? 「Tencent」
15. **【CLIP Training Techniques】** How are the limitations (CLIP higher bound, small learning rate) resolved? 「Meituan」
16. **【CLIP Domain Adaptability】** What is your view on CLIP's adaptability and performance when handling data from different domains? 「Tencent」
17. **【Q-Former Motivation and Model】** Why use Q-Former? Please introduce the Q-Former model, including the role of its alignment layer, what Q-Former is, and what are the common vision-language Adapters and their specific functions? Also, what other variants of Q-Former exist? 「ByteDance, Baidu, Ant Group」
18. **【Q-Former Limitations】** Why isn't Q-Former used much now? 「Tencent」
19. **【ViT and LM Training Strategy】** Are ViT and LM trained together or separately? 「Baidu」
20. **【Image-Text Contrastive Learning Improvements】** Besides CLIP, what other image-text contrastive learning methods exist? And what are the improved models of CLIP? 「JD.com, Meituan」
21. **【Image-Text Alignment Implementation】** Project details: How did you align text and image? Introduce the implementation of alignment. 「Meituan」
22. **【Common Issues in Image-Text Alignment】** What common issues are encountered in multimodal image-text feature alignment? 「Tencent」
23. **【Image-Text Alignment Training and Evaluation】** How is image-text alignment typically trained and evaluated? 「ByteDance」
24. **【Multimodal Alignment Methods】** What are the common methods for aligning different modal data at the embedding layer? What are the common structures of vision-language Adapters? 「ByteDance, Baidu, Meituan」
25. **【Multimodal Feature Fusion Methods】** Besides generating SID, are there other ways to incorporate multimodal features into the model? 「Meituan」
26. **【Fine-tuning the Vision Encoder】** Why don't you directly fine-tune the entire large model, but only fine-tune the vision encoder part of the large model? 「ByteDance」
27. **【Visual Token Projection and Alignment】** Why do visual tokens need to be projected before entering the LLM? What operations are performed when vision tokens are input to the alignment layer? Why can't we directly use multimodal embeddings (like QWEN-VL's embedding) for training? 「ByteDance, Meituan, Alibaba」
28. **【Vision Encoder Loss】** How is the loss for the Vision Encoder designed? 「Meituan」
29. **【Vision Encoder Bridging】** Have you tried bridging vision encoders? 「Tencent」
30. **【Cross-modal Alignment Visualization】** How to analyze the cross-modal alignment effect of a model through visualization? 「JD.com」
31. **【Cross-modal Attention Mechanism】** For example, how to understand the role of the "cross-modal attention mechanism" in fusion? 「JD.com」

**L4 Optimization and Diagnosis**

1.  **【CLIP and ConvNext Feature Interaction】** How do CLIP features interact with ConvNext features? 「Ant Group」
2.  **【CLIP Dual-Tower Retrieval and Cold Start】** Multimodal retrieval: How to fuse content vectors in a CLIP-style dual-tower + cold start setup? 「ByteDance」
3.  **【CLIP Contrastive Learning Sampling and Computation】** Explain in detail the positive/negative sampling strategy for Contrastive Learning in the CLIP architecture. How to handle computational overhead under million-level Batch Size? 「Tencent」
4.  **【CLIP Contrastive Loss and DPO】** The connection between the contrastive loss in CLIP and the DPO loss. 「Baidu」
5.  **【CoCa Model】** How do you evaluate the CoCa model's trade-off between Generative and Contrastive tasks? 「Tencent」
6.  **【Q-Former vs. MLP Comparison】** What is the difference between Q-Former and a two-layer MLP? Why is a two-layer MLP preferred over Q-Former in certain scenarios? Please explain the principle of Q-Former, the design motivation of a two-layer MLP, and the selection preference in different application scenarios (e.g., image-text alignment, multimodal understanding). 「Alibaba, Alibaba Tongyi」
7.  **【Single-Stream/Dual-Stream Implementation】** How are single-stream and dual-stream implemented at the code level? Have you trained related model plugins? 「Tencent Hunyuan」
8.  **【Product Image Description Generation】** For example, using a model to "generate descriptions for product images", how to ensure content accuracy? 「JD.com」
9.  **【Product Search Matching Optimization】** For example, optimizing a multimodal model for product search during 618, how to improve matching accuracy in a short time? 「JD.com」
10. **【Multimodal Embedding Noise Handling】** If using a multimodal model for Embedding, and the images introduce noise, how should it be resolved? 「Alibaba」
11. **【Multimodal Ranking】** Given a query, how to decide whether to rank an image first or a text first during sorting? 「Baidu Wenxin」
12. **【Contrastive Learning vs. Masked Prediction】** In multimodal pre-training, what are the respective advantages and disadvantages of cross-modal contrastive learning (Contrastive) and masked prediction (MIM/MLM)? 「Tencent」
13. **【Contrastive Learning Weak Semantics Issue】** If the semantic relevance between images and text is extremely weak, what problems will arise with the contrastive learning Loss? How to optimize? 「Tencent」
14. **【Open VQA】** What if the VQA is an open-ended question? 「Alibaba Tongyi」
15. **【Weak Alignment and Domain Adaptation】** What is weak alignment (only having the same class label)? Model structure, training methods (open question). If dealing with image data, the representation effect is good for natural images but poor for cartoon images, how should this be handled? 「ByteDance」
16. **【Codebook Sequence and Reconstruction Loss】** How to ensure that signals from two modalities are mapped to the same codebook sequence while also ensuring their respective reconstruction losses? 「Alibaba」
17. **【Visual Dependency KL Divergence】** The complete process of calculating visual dependency using KL divergence, and the operational logic of masking local feature boxes in the original image? 「ByteDance」
18. **【Visual Prompt Engineering】** How to improve model performance solely through visual Prompt Engineering without changing the LLM weights? 「Tencent」
19. **【Vision Encoder and LLM Connection】** When connecting the vision encoder and LLM, is it better to use a complex Adapter like Q-Former in BLIP2 or a simple MLP like in LLaVA? Discuss their respective advantages and disadvantages, and describe in detail the process of how the vision encoder and LLM are connected. 「Ant Group, Alibaba Tongyi」
20. **【Video Moderation Positive/Negative Sample Design】** For video moderation business, if training a CLIP model yourself to extract features, how would you design positive and negative samples? 「ByteDance」
21. **【Video-Text Alignment】** Application problem: What methods do you have for using CLIP for video-text alignment? 「Meituan」
22. **【Cross-modal Fusion Mechanism Comparison】** (e.g., CLIP, ALBEF, FLAVA) What are the differences in their cross-modal fusion mechanisms (e.g., contrastive learning, attention alignment)? 「JD.com」
23. **【Audio Encoding and Multimodal Alignment】** How is audio encoded? How to align multiple modalities? For example, how does ImageBind specifically achieve alignment? 「Tencent」
**L5 Synthesis and Frontier**

1. 【Multimodal Search Semantic Inconsistency Localization and Resolution】Given a multimodal search scenario where a user inputs an image and a text description, but the returned results show semantic inconsistency between the image and text, how would you locate and resolve this problem from both the model and data perspectives? 「Tencent」
2. 【Multimodal Material Quality Assessment and Completion】In Tencent's advertising business, advertisers often provide low-quality materials where images and text are completely mismatched or have extremely low resolution. If you were to design an end-to-end system for automatic quality assessment and completion/optimization of multimodal materials, what would your overall architecture design be? 「Tencent」
3. 【Multimodal Anti-Cheating and Semantic Conflict Detection】In the context of图文资讯 (image-text news) distribution in WeChat's "看一看" (Kan Yi Kan), there are often extremely subtle cases of clickbait (text is misleading, image is completely unrelated). Please design a multimodal anti-cheating identification system, focusing on the core problem of accurately recognizing deep semantic conflicts between images and text. 「Tencent」
4. 【Cross-Modal Generation and Optimization】How can RL be applied to optimize cross-modal generation in product advertising creative generation? 「JD.com」
5. 【Long-Tail Image-Text Retrieval Alignment】Images and short videos in WeChat Moments have extreme long-tail diversity. If you were to implement a natural language-based precise photo album retrieval feature, what kind of image-text representation alignment scheme would you choose to overcome the huge semantic gap between users' colloquial queries and complex visual details in images? 「Tencent」

## Multimodal Large Language Models

**L1 Foundational Understanding**

1. 【Multimodal Definition】What does "multimodal" refer to? (Introduce multimodality) 「Baidu, Meituan」

**L2 Principle Comprehension**

1. 【Qwen3-VL Parameter Count】What are the parameter counts for the image and text components of Qwen3-VL-4B respectively? 「ByteDance Seed」
2. 【Introduction to Multimodal LLMs】Please introduce mainstream multimodal LLMs other than Qwen, including but not limited to: LLaVA, DeepSeek-VL, Apple MM1, Video-LLaMA, GLM, InternVL, models from FaceWall Intelligence, etc. Requirement: Briefly explain the core features or architecture of each model. 「ByteDance, Baidu, Meituan, Ant Group」
3. 【Overview of Multimodal LLMs】Which multimodal LLMs (VLMs) are you familiar with? Please briefly introduce a few. Variants:
   - Are you familiar with multimodal models: blip, blip2, GME?
   - Introduce ALBEF and BLIP.
   - Have you followed open-source multimodal models?
   - What is your understanding of "multimodal vision technology"?
   - How have you used these multimodal LLMs?
   - Are you familiar with visualization tools for multimodal models?
   - What do you think is the core value of multimodal LLMs?
   - What is the difference between multimodal LLMs and pure LLMs?
   - Why do multimodal LLMs need modality alignment?
   - What is the basic architecture of a multimodal LLM? What are the core components typically?
   - What is the vision encoder in a multimodal LLM? Which vision encoders have you used?
   - What is the core role of the multimodal model within it?
   - What is multimodal output?
   - Regarding the LLM algorithm part: Why change from single-modal to multimodal?
   - What are its advantages in multimodal tasks?
   - How to use multimodal models? How to integrate with multimodality?
   - Are you familiar with qwen image, flux?
   - Are you familiar with mainstream VLM model architectures? 「JD.com, ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」

**L3 Implementation and Application**

1. 【BEV, VLM, VLA Concepts】What is your understanding of BEV, VLM, VLA? 「Baidu」
2. 【BLIP Series Architecture and Training】What is the overall structure of BLIP-2? What is its two-stage training process? Which loss functions are used? What improvements does BLIP2 have over BLIP, and what improvements does BLIP3 have? 「ByteDance, Alibaba, Alibaba Tongyi」
3. 【Deepseek-VL Architecture】How is padding handled in the model architecture of Deepseek-VL? 「Ant Group」
4. 【FLUX Model Architecture】How is the text modality condition injected in FLUX? 「Baidu」
5. 【LLaVA Projection Layer】How does the LLaVA model connect the vision encoder with the large language model? Describe the design idea and training stages of its vision-language projection layer. What are the types of projection layers in LLaVA? Discuss your understanding of the role of the Projection Layer, and what are the performance differences between Linear and MLP? 「Baidu, Tencent」
6. 【LLaVA Version Evolution】Briefly describe the specific improvements in input resolution and model architecture of LLaVA-1.5 compared to version 1.0. 「Tencent」
7. 【MLLM Alignment and Training】What would be the result if MLLM does not perform alignment? What are the alignment tasks for MLLM, please introduce them (e.g., grounding, OCR)? During MLLM training, does the vision encoder also have a separate loss? 「Baidu, Ant Group」
8. 【Q-Former Mechanism】Explain the core logic of Q-Former in BLIP-2. How does it solve the problem of dimension mismatch between visual features and the text LLM? 「Tencent」
9. 【Qwen2.5-VL Architecture and Improvements】What does the architecture of Qwen2.5-VL include? How does its Transformer structure differ from a standard Transformer? How does it handle multimodal inputs like images and videos? How are position encodings implemented for text and images respectively? How has the grounding mechanism changed in Qwen2.5-VL? What data was used in the Qwen2.5-VL pretraining stage? What improvements does Qwen2.5 VL have over Qwen 2 VL? What is the max pixels parameter in Qwen? What is the image encoder for Qwen3 VL? How does Qwen's ViT handle absolute temporal alignment? Introduce Qwen2.5-VL and its visual encoder. 「JD.com, Baidu, Meituan, Tencent, Ant Group, Alibaba」
10. 【Qwen3-VL Innovations】Briefly describe the core innovations of qwen3vl. 「Tencent」
11. 【Qwen-Omni Model】What are your thoughts on the newly released Qwen-Omni? Please talk about Qwen-Omni. 「Ant Group」
12. 【Qwen-VL Architecture and Training】Are you familiar with Qwen-VL, how is data processing done? How does Qwen-VL handle dynamic resolution? How does qwen2vl achieve dynamic resolution? How is dynamic resolution implemented in QwenVL? How does Qwen-VL handle high-resolution images? What are the three training processes of Qwen-VL, and what are their purposes? Describe the architecture of qwenvl. How is multimodal alignment done in the Qwen-VL series? 「JD.com, Baidu, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
13. 【Qwen-VL Version Comparison】Please compare the model structures, training processes, and main improvement points of Qwen-VL1, Qwen-VL2, Qwen-VL2.5, and Qwen3-VL (Qwen-VL3). 「JD.com, Meituan, Tencent, Ant Group, Alibaba Tongyi」
14. 【Transformer Multimodal Application】Can Transformer be directly used for multimodal tasks? Please explain the application and advantages of Transformer in audio-visual multimodal tasks. 「ByteDance, Tencent」
15. 【Video-LLaMA Structure】Describe the overall structure of Video-LLaMA: video encoder (e.g., ViT+Temporal Aggregator) → projection layer (aligning to text space) → LLaMA language model. 「ByteDance」
16. 【VLM Vision Encoder】How is the vision encoder in VLM trained? Is it trained in stages? What about computational efficiency? Please explain with specific models. 「Tencent, Alibaba Tongyi」
17. 【VLM Training Stages】What are the training stages of VLM? What are the tasks in each training stage? 「Alibaba Tongyi」
18. 【Image Generation and Cross-Modal Understanding】What are their technological breakthroughs in image generation and cross-modal understanding? 「JD.com」
19. 【Multimodal Ethical Risks】Are you aware of the ethical risks of multimodal models? 「JD.com」
20. 【Multimodal LLM Synthesis】Comprehensive questions on multimodal LLM overall structure, development history, training process, fusion methods, visual input processing, feature processing, mapping layer, document parsing, medical applications, native multimodality vs. alignment, Qwen-VL image-text fusion and multi-image processing, visual token compression, etc. 「JD.com, ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
21. 【Multimodal LLM Trends】What do you think are the future trends of multimodal LLMs? 「JD.com」
22. 【Multimodal LLM Problems】Which multimodal LLMs are you familiar with? What is the biggest problem with current multimodal LLMs? 「Ant Group, Alibaba Tongyi」
23. 【Multimodal Data and Memory】Discussed personal views on multimodal data and the utilization of multimodal memory data 「Pinduoduo」
24. 【Multimodal Data Analysis】Have you had experience using multimodal models for data analysis? 「JD.com」
25. 【Multimodal Data Augmentation】How would you design augmentation strategies for multimodal data? 「Ant Group」
26. 【Multimodal Data Characteristics】What were the characteristics and innovations of the multimodal data in your previous work, and what improvements do you think could be made? 「Baidu」
27. 【Multimodal Data Preprocessing】How should multimodal e-commerce data content be preprocessed on the LLM processing side? 「Pinduoduo」
28. 【Multimodal Model Comparison】Please provide a horizontal comparison of multimodal LLMs LLaVA, BLIP-2, Qwen-VL, InternVL, CLIP, DeepSeek, etc., explaining their principles, structures (including vision encoder, language model, connection method), training methods, features, and differences. Specifically point out the differences between LLaVA and InternVL besides language model, vision encoder, and training method, as well as detailed comparison points between LLaVA and BLIP-2. 「JD.com, ByteDance, Meituan, Ant Group, Alibaba Tongyi」
29. 【Multimodal Model Fine-tuning】Have you fine-tuned multimodal LLMs? 「Baidu」
30. 【Multimodal Model Structure】Describe the main model structures of multimodal models (image encoder + connection layer + LLM); introduce the architecture of LLaVA or Qwen-VL: how is the vision encoder (e.g., ViT) connected to the large language model? Where are the most common pitfalls? 「JD.com, ByteDance, Pinduoduo, Baidu」
31. 【Multimodal Model Training Strategy】How are the learning rates typically set for the ViT, alignment layer, and LLM parts during training? 「ByteDance」
32. 【Multimodal Model Roadmap】Are you familiar with models like Nano, Image 2.0, Seedream? What are their underlying model roadmaps roughly? 「Baidu」
33. 【Multimodal Poster Generation】How is end-to-end Chinese/English poster generation done? 「Tencent Hunyuan」
34. 【Multimodal Energy Consumption】Are you aware of the energy consumption issues of multimodal models? 「JD.com」
35. 【Multimodal Transfer Learning】Are you familiar with transfer learning for multimodal models? 「JD.com」
36. 【Real-time Multimodal Features】How are real-time multimodal features used in live streaming, and what are they? 「ByteDance」
37. 【Control Signal Representation】For control signals (Action) like "brake, throttle, steering", how are they generally represented in the model? 「ByteDance」
38. 【Digital Human Development】Have you had development experience related to digital humans? 「JD.com」
39. 【Model Scale Selection】Why use qwen0.5B for multimodal representation, why not a larger one? Please discuss model scale selection. 「Meituan」
40. 【Video Frame Redundancy Handling】In Video-Text Retrieval, how to address computational waste caused by video frame redundancy? 「Tencent」
41. 【Video-Text Fusion】What challenges does video-text fusion face (e.g., temporal alignment, information redundancy)? 「JD.com」
42. 【Speech-Text Fusion】Have you followed speech-text fusion technology? 「JD.com」
43. 【Long Multimodal Data】How to obtain long multimodal data? 「Tencent」
44. 【Audio-Visual Alignment】What are the common challenges in practical deployment for audio-visual alignment? 「Tencent」
**L4 Optimization and Diagnostics**

1.  **【Flamingo Model Architecture】** Explain the Perceiver Resampler structure and the GATED XATTN-DENSE mechanism in the Flamingo model. 「Tencent」
2.  **【FLUX Model Architecture】** Describe the model architecture of FLUX-Fill, its input dimensions, specific shapes, how they are concatenated, and why a dual-stream then single-stream approach is used. 「Alibaba」
3.  **【MLLM Safety Alignment】** How would you handle data (filtering, screening, deduplication, removing simple data) for safety alignment in MLLMs? 「Ant Group」
4.  **【MLLM Grounding Capability】** Do you think MLLMs can perform well on grounding tasks? 「Ant Group」
5.  **【MLLM Reinforcement Learning】** Do you think it is necessary to apply reinforcement learning to MLLMs? 「Ant Group」
6.  **【MLLM Pre-training】** Based on your paper's scenario description, since MLLMs perform poorly on edited images, why not consider pre-training for your scenario? 「Tencent」
7.  **【Qwen3-VL Performance Optimization】** In the application scenarios of Qwen3-VL, what are the main performance bottlenecks? How did you optimize them? 「Baidu」
8.  **【Qwen-VL Architecture】** Provide a detailed analysis of the Qwen-VL series architecture. What improvements were made across generations? Explain mRoPE in detail. Explain the basic principles of LoRA, how the two matrices are initialized and why. Provide a detailed explanation of the CLIP architecture and its training methods. Introduce the Qwen Image and Qwen Image Edit architectures, and VAE details. 「Baidu, Tencent Hunyuan」
9.  **【VLA Model Real-time Performance】** VLA (Vision-Language-Action) models are extremely popular now. Do you think they can truly run in real-time on vehicles? 「ByteDance」
10. **【VLM Hallucination and Information Completeness】** How do you trade-off between information completeness and hallucination in VLMs? 「Alibaba Tongyi」
11. **【VLM Scaling Laws】** Do scaling laws exist for VLMs? 「Alibaba Tongyi」
12. **【Wan2.1 Model Architecture】** What are the architectural details of the Wan2.1 model? How are image features and text features injected? 「Baidu」
13. **【Native Multimodal Understanding】** Explain your understanding of native multimodal understanding. 「Tencent」
14. **【Online Video Understanding】** Introduce a project, discuss how to do online video understanding, current issues with multimodal models, and potential improvement directions. 「Baidu」
15. **【Multimodal DPO Training】** How is multimodal DPO training conducted? How is the data constructed? 「Baidu」
16. **【Multimodal Token Design】** For complex multimodal scenarios involving video, audio, and text, how do you design tokens and positional encodings? 「Tencent」
17. **【Multimodal Retrieval】** Business scenario question. What other information, besides visual and textual information, can be used to retrieve content/products that do not match the category? 「ByteDance」
18. **【Multimodal Post-training】** In the trend of multimodal large models, what new opportunities and challenges will post-training techniques face? 「Ant Group」
19. **【Multimodal Image-Text Consistency Evaluation】** How to evaluate in multimodal scenarios: How to check "image-text consistency / no fabrication of information"? What automated checks should be prioritized? 「Pinduoduo」
20. **【Multimodal Chart Understanding】** In multimodal scenarios, how can models be made to understand charts (e.g., bar charts, tables)? 「Meituan」
21. **【Multimodal Large Model Industrial Deployment】** For the industrial deployment of multimodal large models (e.g., CLIP, BLIP, LLaVA), what do you think is the biggest bottleneck? In the context of Tencent CSIG's industrial internet scenarios, which direction is most likely to see breakthroughs in multimodal technology? 「Tencent」
22. **【Multimodal Security】** I recall a type of display with a physical external device (seems like GUI agent for image manipulation). Is there specific defense for this part? 「Tencent」
23. **【Multimodal Adversarial Attacks】** Are you familiar with adversarial attacks on multimodal models? 「JD.com」
24. **【Multimodal Reinforcement Learning】** Can RL improve MLLMs? What is the difference between using RL and SFT for MLLMs? Have you paid attention to the combination of multimodal and reinforcement learning? Specifically for multimodal + GRPO, do you have any ideas or thoughts on their combination? 「JD.com, Ant Group, Alibaba」
25. **【Multimodal Extension】** How would you consider adding a new audio modality? 「Tencent」
26. **【Multimodal Technology Progress】** What technological progress in the multimodal field has excited you most in the past two years? What are the opportunities and challenges for Tencent CSIG within this context? 「Tencent」
27. **【Multimodal Instruction Tuning Data】** How to construct high-quality multimodal instruction tuning datasets? 「Tencent」
28. **【Multimodal Temporal Alignment】** In multimodal tasks, how do you handle the temporal alignment problem of data from different modalities? 「Ant Group」
29. **【Multimodal Model Comparison】** Differences in structure and training between LLaVA and Chameleon models, and cognitive issues with different technical solutions. What is the difference between LLaVA and LLaMA? 「ByteDance Seed, Alibaba」
30. **【Multimodal Model Bottlenecks】** What are the current core bottlenecks and defects of such multimodal large models? 「Baidu」
31. **【Multimodal Model Evaluation】** How to evaluate the quality, applicability, and practical application effectiveness of multimodal models / alignment methods / pre-trained models? 「Ant Group」
32. **【Multimodal Feature Fusion】** How do you design fusion strategies for multimodal features? Specifically for the fusion of Lidar and Camera at the feature level, what unresolved pain points still exist? 「ByteDance, Ant Group」
33. **【Multimodal Scaling Laws】** Are there scaling laws for multimodal large models? 「Ant Group」
34. **【Multimodal Representation and Codebook】** Why wasn't RQVAE used? In your project, what constraints map signals from two modalities into the same codebook sequence? 「Alibaba」
35. **【Multimodal Training Data Construction】** Are you familiar with the construction of training data for multimodal models? How are SFT data and RL data handled on the multimodal side? 「JD.com, Baidu」
36. **【Multimodal Long Sequence Data】** How to obtain multimodal long sequence data? 「Baidu」
37. **【Multimodal Pre-training Noise】** In large-scale multimodal data pre-training, how to mitigate the "narrative noise" problem on the text side? 「Tencent」
38. **【Multilingual Multimodal】** What are the technical challenges and solutions when handling multilingual multimodal tasks? 「Ant Group」
39. **【Large Model for Autonomous Driving】** What is your view on the role of large models like GPT-4o or LLaMA in autonomous driving? 「ByteDance」
40. **【Few-shot Multimodal Adaptation】** For vertical industries (e.g., healthcare, industrial), how to adapt multimodal large models using few samples? 「Tencent」
41. **【Modality Missing Handling】** How do you handle modality missing problems in multimodal tasks? 「Ant Group」
42. **【E-commerce Multimodal Semantics】** Business scenario question. In the process of e-commerce governance, how to design multimodal semantics. 「ByteDance」
43. **【End-to-End Architecture】** Are you aware of some cutting-edge end-to-end architectures? 「ByteDance」
44. **【End-to-End Voice Assistant】** What problems might arise when using end-to-end models in actual voice assistant scenarios? 「ByteDance Seed」
45. **【Vision Large Model Multimodal Extension】** For vision large models, can multimodal capabilities be added? With native token fusion processing and visual module processing, if this architecture is added, will it have the effect of pure text? Does vLLM itself perform quantization? Are there issues when migrating to NVIDIA GPUs? Was the first internship descriptive or a classification task, and how was the performance? 「Baidu」
46. **【Visual Projection Layer Design】** Currently, most large models in the industry use a two-layer MLP for visual projection, gradually phasing out Q-Former. Why do you think this is? 「Alibaba Tongyi」
47. **【Visual Encoder Transplantation】** If transplanting the ViT from Qwen2.5-VL to Qwen3 to build Qwen3-VL, besides aligning the tokenizer, what else needs attention? 「Baidu」
48. **【Vision-Language Connector】** Why did the connector change from CrossAttention or Q-Former to MLP? What are the disadvantages of MLP compared to the other two? 「Baidu」
49. **【Negative Sample Construction】** How do you design negative sample construction strategies for multimodal tasks? 「Ant Group」
50. **【Cross-modal Parameter Sharing】** Why is cross-modal parameter sharing better than independent experts? 「Baidu」
51. **【Cross-modal Fusion Innovation】** What cross-modal fusion innovations are reflected in the problem-solving approach? 「JD.com」
52. **【Audio-Visual Alignment】** Followed by a question about audio-visual caption following, asking to think about how to align which character is speaking in the caption, can answer from a data perspective. 「Alibaba Tongyi」
53. **【Audio-Visual Multimodal】** What unique technical considerations do you have when handling audio-visual multimodal tasks? 「Ant Group」
54. **【Pre-training Image Token Impact】** Do you think introducing image tokens during pre-training will cause loss to the overall training? 「Tencent」
**L5 Comprehensive and Frontier**


1. **VLA Model** VLA Multimodal Project 「Baidu」
2. **World Model** Some people say "WorldModel (World Model) is the ultimate form of end-to-end systems," what do you think? 「ByteDance」
3. **Native Multimodal Alignment Bottleneck** GPT-4o has achieved native end-to-end multimodal audio and visual interaction, eliminating the severe intermediate latency of traditional cascaded systems (ASR + LLM + TTS). Do you think the biggest technical bottleneck for achieving this native multimodal strict alignment is at the high-quality dataset level or at the model's underlying modality fusion architecture level? Please detail your reasoning. 「Tencent」
4. **Multi-Image Input Processing** If the existing base large model uses a mainstream visual extension architecture (such as the LLaVA route), but easily confuses image positions and references when processing interleaved multi-image inputs, which specific part of the network architecture would you modify to address this issue? 「Tencent」
5. **Multimodal Content Moderation** Suppose the team needs to launch a multimodal content moderation system within a month, but only has 100,000 image-text pairs for annotation, and the positive and negative sample ratio is severely imbalanced. Please design a complete solution from data augmentation to model selection. 「Tencent」
6. **Evolution of Multimodal Base Models** From CLIP's cross-modal contrastive learning to BLIP's guided alignment, and now to the current generative unified large models. How do you think the core technical paradigm of the next-generation truly general multimodal base models will evolve? What are the driving forces behind this evolution? 「Tencent」
7. **Multimodal Dialogue System** Please design a multimodal dialogue system and explain its core algorithms and processes. 「ByteDance」
8. **Multimodal Workflow** 5G Project: How would you design a multimodal workflow? 「Alibaba」
9. **Multimodal Sentiment Analysis** Please design a multimodal sentiment analysis/identification system and explain its core modules and data flow. 「ByteDance」
10. **Multimodal Digital Human** Suppose you need to develop a multimodal digital human assistant for Tencent Meeting, which can generate corresponding facial expressions and body movements in real-time based on the user's voice emotions and text input commands. Under the constraint that end-to-end latency must be controlled within 50 milliseconds, how would you balance the structure of the model's various modules? 「Tencent」
11. **Multimodal Streaming Attention** Suppose a live streaming room on Video Account needs an automatic commentary generation model that can simultaneously understand the physical details of products in the video and the real-time audio commentary of the host, and generate interactive bullet screen text in sync. How would you design such a multimodal streaming input and strict alignment attention mechanism? 「Tencent」
12. **Multimodal Unification** The differences and connections between CV and NLP, and under the background of Transformers, whether CV, NLP, and speech can achieve a grand unification. Specifically, how can LLMs unify image/video generation and understanding? 「Baidu, Baidu Wenxin, Tencent」
13. **Multimodal Trends and Business** How do you view the trend of multimodal models moving from image-text alignment to video understanding and 3D perception? In Tencent CSIG's smart retail and smart transportation businesses, which scenarios most require this capability upgrade? 「Tencent」
14. **Multimodal Input Security** In an end-to-end framework, without introducing rules, how would you solve security issues caused by "multimodal input anomalies"? 「ByteDance」
15. **Multimodal Pre-training Scheme** If you were to pre-train a multimodal large model from scratch, how would you do it, what problems would you encounter, and how would you solve them? 「Tencent」
16. **Multimodal Highlight Editing** For the MV and lyrics matching scenario in QQ Music, how would you use audio, visual, and text tri-modal data to design an algorithm that can automatically generate highlight clips of music peaks? 「Tencent」
17. **Cross-Cultural Visual Understanding** Many leading open-source multimodal models perform excellently on English-standard image-text Q&A benchmarks but perform poorly in Chinese-specific scenarios (such as Chinese cuisine recognition and complex Chinese homophone pun image-text understanding). Apart from simple and crude data translation and expansion, what mechanisms can fundamentally improve the model's cross-cultural visual understanding capabilities? 「Tencent」

## OCR and Document Understanding

**L1 Basic Cognition**


1. **OCR Basics and Necessity** Do we need to do OCR? 「Ant Group」

**L2 Principle Understanding**


1. **OCR and Document Understanding** 1. There will be some text in the images, how do you plan to handle it? (OCR basics and necessity) 2. Are you familiar with the direction of chartQA? (Understanding charts and structured documents) 「Baidu, Ant Group」

**L3 Implementation and Application**


1. **OCR and Document Understanding** 1. How does OCR handle complex tables? 2. What dimensions are considered for captions related to charts? 3. How is OCR implemented in the project, and why use a large model? 「JD, Meituan」

**L4 Optimization and Diagnosis**


1. **OCR Large Model Application** What improvements and issues need to be addressed when using a multimodal large model for OCR? How do you retain the context association between the text in the image and the surrounding main text when they are strongly semantically related? 「ByteDance, Ant Group」
2. **OCR Technology Trends** Open question: How do you view the future relationship between traditional CV, such as OCR, and deep learning models? 「Tencent」
3. **Understanding Charts and Structured Documents** How do you synthesize data for structured images (such as charts), and what should you focus on? 「Ant Group」

## 3D Vision and NeRF and 3DGS

**L0 Insufficient Context (Difficulty to be Determined)**


1. **Insufficient Context** What are the differences in technical focus (such as image feature extraction, spatial information processing)? 「JD」

**L1 Basic Cognition**


1. **Career Motivation** Why do you want to specialize in 3D vision in the future? Is it due to the research inertia during your graduate studies, or are there other reasons? 「JD」
2. **Autonomous Driving Skills** What professional knowledge and skills related to autonomous driving algorithms are you proficient in? Please explain the application scenarios and outcomes with examples from your studies or research/internship. 「JD」
3. **Waypoint Interval** What is the interval between waypoints in meters? 「Baidu」

**L2 Principle Understanding**


1. **3D Human Model** Are you familiar with FLAME, skeleton-driven, and Yuan3D? 「Tencent」
2. **3D Semantic Segmentation** What are the basic technologies or research related to 3D semantic segmentation that you are familiar with? 「JD」
3. **Frenet Coordinate System** Why use the Frenet coordinate system? 「Tencent」
4. **Reconstruction Foundation Models** What are the basic and commonly used models or technologies in the field of reconstruction? 「JD」
5. **HD Map Scale** What is the approximate file size and scale range of high-definition maps? 「Baidu」

**L3 Implementation and Application**


1. **3DGS vs. NeRF** What are the specific differences and advantages of 3D Gaussian Splatting (3DGS) compared to traditional methods (such as NeRF and Mesh)? Please elaborate on your understanding of the differences between NeRF and 3DGS. 「JD」
2. **3DGS Loss Function** In 3DGS rendering, how do you measure the difference between the rendered image and the real value? How is the loss function designed? 「JD」
3. **3DGS Sparse Point Cloud Modeling** How does 3DGS model using sparse point clouds? 「JD」
4. **BEVFormer** Please introduce BEVFormer. 「Tencent」
5. **PointNet Series** Principles of PointNet and PointNet2, what is MLP, and what is shared-MLP in point clouds? 「Baidu」
6. **S-T Graph** What is an S-T graph? How is it used to solve dynamic obstacle avoidance problems? 「Tencent」
7. **Zero123** What is the principle behind Zero123? 「ByteDance Seed」
8. **Head Reconstruction Models** From the historical development of models, what series of models are there for head reconstruction? 「JD」
9. **Parcel Volume Recognition** If we need to recognize parcel volumes using 3D, how should we approach it? 「JD」
10. **Slope Surface Extraction** How should slope surfaces be extracted? 「Baidu」
11. **Local Planning** How is local planning done? 「Baidu」
12. **Point Cloud Data Issues** What should be done if point cloud data is not collected well due to lighting issues during testing? 「Meituan」
13. **Spherical Projection** How can spherical projection (Spherical Projection) be used to convert point clouds into range images (Range Images)? 「Tencent」
14. **Distance Transformation** Methods for distance transformation in grid maps? How can they be used for path planning? 「Baidu」
15. **Gaussian Point Volume Representation** How are these Gaussian points finally represented as volumes? 「JD」
16. **HD Map Construction** How are the topological and geometric structures of high-definition maps constructed? 「Baidu」
**L4 Optimization and Diagnostics**

1. 【3DGS Digital Human Comparison】Comparison between 3DGS digital humans and miHoYo digital humans, what are the pros and cons? 「Tencent」
2. 【Hybrid A* Algorithm】The principle of Hybrid A* and its drawbacks in practical applications; the principle and usage of Voronoi diagram smoothing, can the resulting trajectory be directly tracked by the control module (if not, explain the gap). 「Baidu」
3. 【ICP Algorithm】The principle of the ICP method, Gauss-Newton solution, Jacobian matrix derivation. 「Baidu」
4. 【iLQR Algorithm】The principle and understanding of iLQR. 「Baidu」
5. 【Foreground Reconstruction Accuracy】If you crop the foreground first and then perform reconstruction, how can you ensure the reconstructed Gaussian points are accurate? 「JD.com」
6. 【Vehicle Model】Vehicle kinematic model and dynamic model, whiteboard derivation of Ackermann geometry, dynamic assumptions, what are the commonly used dynamic models? 「Baidu」
7. 【Risk Prediction】If, in the absence of perception output, a potential pedestrian in a blind spot ahead is predicted via light map/navigation information, how should the planning layer perform risk prediction? 「Tencent」

**L5 Synthesis and Frontier**

1. 【Decision and Planning Algorithms】What is your understanding of autonomous driving decision and planning algorithms? Explain the core principles and applicable scenarios of common decision and planning algorithms (e.g., A*, RRT*, Model Predictive Control MPC, etc.). Combining the requirements of trunk logistics autonomous driving path planning, discuss your algorithm design ideas? 「JD.com」
2. 【Digital Human Expression Driving】Preliminary scheme design for real-time interactive 3D digital human expression driving within games (can focus on any single aspect: data, training, or evaluation). 「Tencent」

## Video Understanding and Generation

**L1 Foundational Knowledge**

1. 【Video Understanding and Generation】Do you have experience processing video data? What text-to-video models are you aware of, and what have you used recently? 「JD.com, Tencent Hunyuan」

**L2 Principle Understanding**

1. 【Wan Series Video Generation Models】Have you followed Wan2.7-Video? 「Alibaba Tongyi」
2. 【Video Analysis vs. Image Analysis】What do you think is the core difference between "video analysis" and "single image analysis"? 「JD.com」
3. 【Video Frame Sampling Methods】Video frame sampling methods: including dynamic frame rate sampling (difference from 3D sampling encoding methods), number of modalities in vt sampling vertically, whether the number of sampled frames is fixed, number of sampled frames, etc. 「ByteDance Seed, ByteDance, Baidu」
4. 【Video Generation vs. Image Generation】Differences between video generation models and image generation models? Personal views on video generation vs. image generation, which do you lean towards? 「Baidu, Alibaba」
5. 【Video Generation Evaluation Benchmark】Introduce VBench (Video Generation Evaluation Benchmark). 「Alibaba」

**L3 Implementation and Application**

1. 【ASR-assisted Keyframe Extraction】In short video summarization tasks, how to use ASR (Automatic Speech Recognition) information to assist visual keyframe extraction? 「Tencent」
2. 【Multimodal LLM Video Processing】How does the Qwen-VL series process videos? Please describe its video processing pipeline. 「Alibaba」
3. 【Multimodal Video Analysis Application】Multimodal video analysis applications: e.g., analyzing sorting error causes through "logistics video + text logs", how effective is it? Please discuss. 「JD.com」
4. 【Multi-Object Tracking Algorithm】Multi-object tracking algorithms: including DeepSORT code analysis, data association code practice, Kalman filter principle. 「Tencent」
5. 【Video Caption Generation】How to use models for video caption generation? Please introduce the methods. 「Alibaba Tongyi」
6. 【Video Frame Sampling Methods】Video frame sampling methods: introduce sparse frame sampling and long video sampling methods, including understanding of sparse frame sampling in Paper C. 「Baidu, Baidu Wenxin」
7. 【Video Spatio-temporal Feature Extraction】Video spatio-temporal feature extraction: introduce the core ideas of TimeSformer or VideoMAE; explain how the SlowFast network simulates the two-stream mechanism of the human visual system. 「Tencent」
8. 【Trajectory Prediction and Planning】Trajectory prediction and planning: using a form like MotionLM? Please introduce its principle. 「ByteDance」
9. 【Audio-Video Noise Processing】How to address noise issues in audio-video data? Please list specific methods. 「ByteDance」

**L4 Optimization and Diagnostics**

1. 【CogVideoX Architecture and Training】What is the model architecture of CogVideoX (including 3DVAE compression rate, advantages of MM-DiT, meaning of +1 in 4f+1)? What plugins have been trained? How much data and how many GPUs were used? 「Tencent Hunyuan, Alibaba」
2. 【Wan Series Video Generation Models】Wan series video generation models: detailed architecture and training details of Wan2.1; how is step distillation designed for the Wan2.2 MoE model? Details of the Wan2.2 model architecture, high-noise and low-noise experts divided based on SNR, specific implementation and switching selection. 「ByteDance, Baidu, Alibaba」
3. 【Multimodal LLM Video Processing】Introduce multimodal long video extension methods, how to modify existing models, e.g., LLaVA? 「Tencent」
4. 【Multimodal Video Analysis Application】How to utilize multimodal information for video emotion recognition (Multimodal Emotion Recognition)? 「Tencent」
5. 【Multi-Object Tracking Algorithm】What constraints need to be added during MOTR paradigm training? 「Tencent」
6. 【Text-to-Video Character ID Preservation】In text-to-video generation, when a character moves too fast, ID is difficult to maintain. What solutions do you have for this problem? 「Tencent Hunyuan」
7. 【Video Large Model Technical Discussion】Video large model technical discussion: dynamic resolution strategy / frame sampling rate setting / maximum context window design. 「ByteDance Seed」
8. 【Video Frame Sampling Methods】When multimodal large models handle video understanding tasks, how to efficiently sample frame sequences to balance computational cost and temporal information? 「ByteDance」
9. 【Video Object Timeline Extraction】For a shopping influencer's video, how to obtain the timeline of important object appearances and corresponding descriptions. 「ByteDance Seed」
10. 【Video Generation Consistency】How to ensure background consistency in long videos? 「Alibaba」
11. 【Video/Audio Pre-training】Explain video/audio pre-training, how to construct the network, how to train? 「Tencent」
12. 【Trajectory Prediction and Planning】Are you aware of integrated trajectory prediction, game theory, and predictive planning? How do you understand it? 「Baidu」
13. 【Long Video Keyframe Extraction and Semantic Coherence】For minute-level long videos, how to design a multimodal model to extract keyframes while maintaining semantic coherence? 「Tencent」
14. 【Key Issues in Long Video Understanding】What are the key issues in long video understanding? 「Baidu」

**L5 Synthesis and Frontier**

1. 【Video Generation Model Resource-Constrained Optimization】If you were to lead the development of a video generation model similar to Sora, applied to automatic NPC cutscene generation in Tencent Interactive Entertainment (IEG) games, with only one-third of the computational resources available to industry leaders, on which network structures or sampling modules would you prioritize making engineering compromises and pruning? 「Tencent」
2. 【Video Generation Model Route Comparison】Currently, Diffusion Transformer has demonstrated huge potential in the video generation field, but autoregressive discrete token models are also showing strong momentum in image and video generation. How do you view the competition between these two underlying routes in the future multimodal generation endgame? 「Tencent」
3. 【Ultra-Long Video Temporal Modeling Optimization】When multimodal large models need to support ultra-long video sequence understanding (e.g., a two-hour complete Tencent long-form movie), the global attention mechanism of the base Transformer leads to instant memory explosion. Propose three architectural-level optimization solutions for long video temporal modeling and compare their pros and cons in detail. 「Tencent」
4. 【Audio-Driven Digital Human Reconstruction】If you were to work on audio-driven digital human reconstruction now, what do you think are the urgent problems to be solved, and what are potential points for publishing papers? 「Baidu」

## Diffusion and Image Generation

**L0 Insufficient Context (Difficulty TBD)**

1. 【Insufficient Context】Flow not canceled at the appropriate time? 「Alibaba」

**L2 Principle Understanding**

1. 【CFG】What happens if the CFG scale is set too high? 「Tencent Hunyuan」
2. 【Image Generation Basics】Are you familiar with image generation, DiT and flow matching, etc.? 「Alibaba」
3. 【Diffusion Model Classification】What types of diffusion models are there? 「Baidu」
4. 【Diffusion Model Overview】Introduce your understanding of diffusion models. 「Alibaba」
5. 【Text-to-Image Architecture】Are you familiar with the architecture of text-to-image models? 「Alibaba」
6. 【Generation Tasks】Understanding of text-to-image, image-to-image, image-to-video. 「Alibaba」
**L3 Implementation and Application**


1. **[AIGC Application]** Common game character illustrations and skin generation using **Tencent HunYuan**
2. **[DDPM Training]** Why does DDPM not first add noise for 1000 steps and then denoise, but instead randomly selects a time step to add noise and then learns the denoising process? **Baidu**
3. **[DiT]** Why is DiT more mainstream? **Tencent HunYuan**
4. **[Flow Matching]** What are the training and inference processes for flow matching? **Tencent HunYuan**
5. **[LoRA]** How does LoRA achieve multi-style generation from a single model in SD (cross-attention layer)? **Alibaba**
6. **[Prompt Handling]** How do you handle ambiguous intents in AIGC drawing projects? **Alibaba**
7. **[Stable Diffusion]** What are the differences between Stable Diffusion and DDPM? Why does Stable Diffusion embed images into latent space, and what are the advantages? **Byte Seed**
8. **[Stable Diffusion Loss]** What is the loss function of Stable Diffusion, and what are its specific components? **Byte Seed**
9. **[Textual Inversion]** Explain Textual Inversion. **ByteDance**
10. **[Diffusion Model Fundamentals]** What is the principle of Diffusion models, and how are training and inference implemented? **Byte Seed**
11. **[Diffusion Model Modules]** What is the specific input for the DM module, and what operations are performed inside? **Byte Seed**
12. **[Data Preparation]** What data is used in AIGC drawing projects, where does it come from, and is any preprocessing done? **Tencent**
13. **[Time Step Sampling]** What distribution is used for timestep sampling when training diffusion models or flow matching models? **Alibaba**
14. **[Model Pathways]** Are you familiar with Nano, Image 2.0, and Seedream image generation models? What are their underlying model pathways? **Baidu**
15. **[Generation Quality]** 1. How is the "aesthetic" of AIGC manifested? 2. How can over-saturation in DT generation be alleviated? **Tencent HunYuan, Alibaba**

**L4 Optimization and Diagnosis**


1. **[FLUX Position Encoding]** What are the differences in model structure between FLUX-Kontext and FLUX-Fill? What are the differences in position encoding between FLUX-Kontext and FLUX-Fill, and what are the differences in the time dimension? Are there any differences in the spatial dimension? How does RoPE work in FLUX? **Tencent HunYuan, Alibaba**
2. **[FLUX Comparison]** Introduce the differences between FLUX and SD1.5, SDXL. **Tencent HunYuan**
3. **[SD3]** The architecture of SD3 and the generation principle of flow matching. **Alibaba**
4. **[Acceleration Methods]** Explain the principles of nunchaku/teacache. Feature cache for text-to-image models. **ByteDance, Baidu**
5. **[Controlled Generation]** How does AIGC achieve controlled image generation? What is the principle of ControlNet? How is control information input, and at which position is it added? What is the structure and principle of ControlNet, has it been trained, and how much data and how many GPUs were used? Why does it have zero convolution layers? **Tencent HunYuan, Ant Group**
6. **[Noise Scheduling]** What do you think are the differences between FLUX's noise scheduling and traditional DDPM? **Tencent HunYuan**
7. **[Diffusion Model Comparison]** What are the differences between DDPM and Flow Matching? What are the advantages of Flow Matching over DDPM? Please explain the principles of DDPM, DDIM, and flow matching, and focus on the differences between DDPM and DDIM. **Baidu, Tencent HunYuan, Ant Group, Alibaba**
8. **[Architecture Comparison]** What are the differences between mmdit and FLUX architectures? Introduce the overall architecture, principles, and structure of FLUX (including dual-stream Block and single-stream Block), explain its advantages as a generative model, and why it starts with dual-stream and then single-stream. Please provide a detailed explanation of DiT's principles and specific implementation, including its architecture (such as AdaLN-Zero), and the architecture of the FLUX diffusion model. **Baidu, Tencent HunYuan, Alibaba**
9. **[Model Comparison]** What are the differences between the implementation of FLUX and WANs? **Baidu**
10. **[Generation Quality]** What do you do if AIGC-generated images do not conform to the objective laws of the physical world? **Alibaba**

## Other Vision and Multimodal

**L1 Basic Knowledge**


1. **[CV Model Overview]** Please introduce models in the CV field, including but not limited to: GUIAgent and game risk control, end-to-end autonomous driving, etc. **Baidu, Tencent, Tencent HunYuan**

**L2 Principle Understanding**


1. **[VLA and Embodied Intelligence]** Understanding of VLA and embodied intelligence. **Alibaba**
2. **[JD Logistics Monitoring Application]** Application in JD Logistics monitoring? **JD**
3. **[Human Driving Data Training]** Was human driving data included in the training? **Meituan**
4. **[Simulation Testing]** Please explain simulation testing in autonomous driving and its importance. **JD**
5. **[Multimodal Technology Trends]** Please share your thoughts on the future trends of multimodal technology. **Ant Group**
6. **[Multimodal Data Pipeline]** Network multimodal data pipeline. **Tencent**
7. **[Multimodal Audio Fusion]** Have you considered audio fusion? **Tencent**
8. **[Agent Trajectory Prediction and Coordinate Reference]** How are the predicted trajectories of other agents obtained, and what is the coordinate reference? **Baidu**
9. **[Parking Abnormal Behavior Data]** During parking, there may be some sudden behaviors (such as parking interruptions due to obstacles). Is such data included in the training data? **ByteDance**
10. **[Kinematic vs. Dynamic Models]** Are kinematic models or dynamic models more commonly used in planning? Why? **Tencent**

**L3 Implementation and Application**


1. **[RSS Model Application]** How can the RSS model be applied to lane change scenarios? **Baidu**
2. **[SLAM Technology and Testing]** Please explain SLAM technology in autonomous driving and its testing challenges. **JD**
3. **[V2X Communication Testing]** Please explain the V2X communication testing methods in autonomous driving. **JD**
4. **[Redundancy System Testing]** Please explain the redundancy system testing methods in autonomous driving. **JD**
5. **[Decision Planning Algorithm Testing]** Please explain the decision planning algorithm testing methods in autonomous driving. **JD**
6. **[Functional Safety Testing]** Please explain the functional safety testing standards in autonomous driving. **JD**
7. **[Image Search Technology and Bad Case Handling]** Details of image search technology, and the ideas and motivations behind it. How are bad cases handled? **Baidu**
8. **[Scenario Generation Testing]** Please explain the scenario generation testing methods in autonomous driving. **JD**
9. **[Scenario Coverage Testing]** Please explain the scenario coverage testing methods in autonomous driving. **JD**
10. **[Multi-Sensor Calibration Testing]** Please explain the multi-sensor calibration testing methods in autonomous driving. **JD**
11. **[Multimodal Data Augmentation]** Please share a practical experience in multimodal data augmentation. **ByteDance**
12. **[Multimodal Data Processing]** Please describe the most complex multimodal data processing workflow you have used. **Ant Group**
13. **[Multimodal Data Alignment]** Please share an optimization case in multimodal data alignment. **ByteDance**
14. **[Multimodal Pretraining Model]** Please share a practical experience in multimodal pretraining models. **ByteDance**
15. **[Multi-Target Tracking Testing]** Please explain the multi-target tracking testing methods in autonomous driving. **JD**
16. **[Multi-Device Image Quality Handling]** The image quality produced by different devices may vary. How do you handle this? **ByteDance**
17. **[Agent Historical Information and Reference Line Masking]** Is the historical information of agents masked from the reference line input information: x, y, heading, boundaries, hard isolation? Please explain. **Baidu**
18. **[Modality Selection and Rule-Based Fallback]** How do you select the best modality? Why can rule-based trajectories serve as a fallback when the model output cannot guarantee safety? **Meituan**
19. **[Deep Learning in Autonomous Driving]** Please briefly describe the core application scenarios of deep learning in autonomous driving (such as object detection, semantic segmentation, trajectory prediction, etc.), and discuss your core ideas for model optimization using specific algorithm models (such as YOLO, Transformer, PointNet, etc.). **JD**
20. **[Generative Model Evaluation]** How do you evaluate the quality of SID generation by RQ-VAE? **Meituan**
21. **[User-Uploaded Image Quality Handling]** In our business scenarios, we often encounter user-uploaded images with varying quality. What are your thoughts on handling this? **ByteDance**
22. **[End-to-End Architecture Comparison]** What are the differences between "one-stage" and "two-stage" (such as separate training for perception and planning) in the industry? Please provide a comparative analysis. **ByteDance**
23. **[End-to-End Imitation Learning Defects]** Most end-to-end models are based on imitation learning. What is their biggest "inherited disease"? Please explain in detail. **ByteDance**
24. **[Background Vehicle Humanization Modeling]** How do you consider the humanization of background vehicles? Should background vehicles have their own goals, such as reaching the destination? **Baidu**
25. **[Brain-Computer Interface and Time Series Data Handling]** How is a brain-computer interface implemented, and how is time series data handled? Please explain. **Ant Group**
26. **[Autonomous Driving Simulation Scenarios and Evaluation Metrics]** Autonomous driving simulation platform: Which scenarios are considered? What are the evaluation metrics? Please list and explain. **Meituan**
27. **[Autonomous Driving Testing Methods]** Please explain the following testing methods in autonomous driving: localization algorithm testing, real-time testing, perception algorithm testing, control algorithm testing, fault injection testing, model-in-the-loop testing, deep learning model testing, hardware-in-the-loop testing, end-to-end testing, system-level testing, behavior prediction algorithm testing, path planning algorithm and its testing, software-in-the-loop testing, high-precision map testing, and the importance of sensor fusion technology in testing. **JD**
28. **[Autonomous Driving Algorithm Compatibility Evaluation]** Please describe how you evaluate the compatibility of an autonomous driving algorithm. **JD**
29. **[Autonomous Driving Algorithm Workflow]** Please briefly describe the core workflow of your preferred autonomous driving algorithm direction (such as perception/decision planning), and explain the key tasks and critical points of attention in each stage. **JD**
30. **[Autonomous Driving Algorithm Evaluation]** Please describe how you evaluate the scalability, maintainability, safety, real-time performance, and robustness of an autonomous driving algorithm. Explain the evaluation methods and key metrics for each. **JD**
31. **[Planning Algorithm Comparison]** What are the core differences between Lattice Planner and EM Planner? **Tencent**
32. **[End-to-End Control and Planning Integration]** How do you understand end-to-end control and planning, and how do you integrate planning? **Meituan**
33. **[Speech Cascade Scheme Without DM Speech Perception]** What problems can arise if DM does not perceive speech in a speech cascade scheme? **Byte Seed**
34. **[Audio-Video Segmentation Practice]** Please share a practical experience in audio-video segmentation technology. **ByteDance**
35. **[Audio-Video Synchronization Practice]** Please share a practical experience in audio-video synchronization technology. **ByteDance**
36. **[Audio-Video Processing Challenges and Solutions]** Please share a challenge you encountered in an audio-video processing project and how you solved it. **ByteDance**
37. **[Audio-Video Object Detection Optimization]** Please share an optimization case in audio-video object detection. **ByteDance**
38. **[Audio-Video Encoding and Decoding Optimization]** Please share an optimization case in audio-video encoding and decoding. **ByteDance**
39. **[Audio-Video Quality Assessment Optimization]** Please share an optimization case in audio-video quality assessment. **ByteDance**
**L4 Optimization and Diagnosis**


1. **Application of Diffusion Models in Trajectory Prediction**  
   Diffusion models have recently gained a lot of attention. Do you think they have genuine capabilities in trajectory prediction/planning, or are they just achieving results through "brute force"? 「ByteDance」
2. **Multi-Sensor Fusion**  
   Please explain the core role of multi-sensor fusion (cameras, LiDAR, radar) in autonomous driving. In the context of JD's autonomous driving business scenarios, discuss the key technical points and implementation ideas of multi-sensor fusion? 「JD」
3. **Multimodal Anomaly Detection**  
   Please describe the most challenging multimodal anomaly detection case you have handled. 「Ant Group」
4. **Innovative Practice in Multimodal Data Fusion**  
   Please share an innovative practice you have implemented in multimodal data fusion? 「ByteDance」
5. **Gradient Stability in Multimodal Pretraining**  
   During large-scale distributed multimodal pretraining, it is common to encounter significant differences in gradient scales and inconsistent convergence speeds between different modalities (e.g., high-dimensional images and discrete text), leading to extremely unstable training or even complete collapse. What loss function design or gradient scaling mechanism would you introduce to stabilize the training process? 「Tencent」
6. **Theoretical Convergence Bounds**  
   What are the differences in theoretical convergence bounds? 「ByteDance」
7. **End-to-End Architecture Comparison**  
   Compare the architecture differences between UniAD and VAD (Visual Autonomous Driving). Would removing many explicit representations in VAD really not lead to a performance drop? 「ByteDance」
8. **Autonomous Driving Perception Algorithm Design**  
   Please explain the core tasks and common methods of autonomous driving perception algorithms. In the context of JD's warehouse logistics autonomous driving scenarios (such as dynamic obstacle recognition, shelf localization, narrow passage obstacle avoidance), how would you design efficient perception algorithms? 「JD」
9. **Autonomous Driving Model Failure Cases**  
   Have you encountered cases where "even a human driver could pass with their eyes closed, but your model just can't pass no matter what"? 「ByteDance」
10. **Handling Overlap in Speech Translation**  
    In the context of speech translation, how would you adjust the model architecture to handle overlap between human and model voices? 「ByteDance Seed」

**L5 Comprehensive and Cutting-Edge**


1. **Real-time Audio-Video Effects System Design**  
    Please design a real-time audio-video effects system (core algorithms and processes); a real-time audio-video noise reduction system (core algorithms and processes); a real-time audio-video style transfer system (core modules and data flow); an audio-video content moderation system (core algorithms and processes); an audio-video content retrieval system (core modules and data flow); an audio-video content generation and editing system (core algorithms and processes); and an audio-video content generation system (core modules and data flow). 「ByteDance」

# Recommendation, Search, and Advertising

## Recall

**L0 Insufficient Context (Difficulty Undetermined)**


1. **Insufficient Context**  
   Specific functional questions about the business. Is the business sample size sparse? Is the independent model used for ranking or recall? 「Tencent」

**L1 Basic Understanding**


1. **Candidate Set Size**  
   The number of candidate items after recall. 「Baidu」
2. **Collaborative Filtering**  
   Please explain the basic principles of collaborative filtering and introduce its concepts. 「Tencent」
3. **Recall Methods and Logic**  
   What are the recall methods? What is the recall logic? How is recall performed? 「JD, Alibaba」
4. **Recall Triggering Method**  
   Does recall happen immediately after user input? 「Tencent」

**L2 Principle Comprehension**


1. **ANN Indexing**  
   Which ANN indexing structure is used? 「Meituan」
2. **FastText Filtering**  
   The content filtered by FastText is only from the top, right? 「ByteDance」
3. **K Estimation**  
   What are the differences between K1, K2, and K3 estimations? 「Ant Group」
4. **PSM**  
   Introduce PSM. 「Pinduoduo」
5. **Collaborative Filtering**  
   Please explain the basic principles of collaborative filtering, the main methods (such as user-based and item-based collaborative filtering), and the differences between user-based and item-based collaborative filtering. 「ByteDance Seed, Baidu, Tencent」
6. **Two-Tower Model**  
   Introduce the two-tower model and its overall process. How is the click probability calculated at the top of the two-tower model? 「ByteDance Seed, Baidu, Ant Group」
7. **Recall Embedding Training**  
   Do you understand recall? How is the recall embedding trained? 「Meituan」
8. **Recall and Ranking Stages**  
   What are the differences between recall and coarse ranking/sorting? What do the recall and ranking stages of a recommendation system do? What benefits do they bring in each stage? 「ByteDance, Baidu, Meituan, Alibaba」
9. **Recall Methods**  
   Introduce the business background, the entire pipeline, recall methods (including the architecture and optimization of recall models), and how videos are surfaced? 「ByteDance, Meituan, Alibaba」
10. **Comparison of Recall Methods**  
    What are the advantages and disadvantages of content recommendation and collaborative filtering? 「Tencent」
11. **Recall Model Architecture**  
    Is it an Encoder or a two-tower model? 「Meituan」
12. **Recall Process and Negative Samples**  
    1. Are negative samples randomly sampled or hard negatives? Please explain with a project.  
    2. Describe the recall process in the project, including the negative sample selection strategy. 「ByteDance, Meituan」
13. **Recall Result Selection**  
    How are recall results selected? 「Alibaba」
14. **Vector Retrieval**  
    How is vector retrieval and recall performed? 「JD」
15. **Common Recall Models**  
    What are the commonly used recall models in recommendation systems? Please briefly describe their logical structure or implementation method. 「ByteDance Seed, ByteDance, Baidu」
16. **Recommendation Algorithm Chain**  
    Do you understand recommendation algorithms? Please introduce the overall chain of a recommendation system (including recall, coarse ranking, fine ranking, mixing, and re-ranking), common recall algorithms (such as DIN, SIN), how samples are distinguished, and whether recall is necessary when there is very little data? 「Baidu, Meituan, Tencent」
17. **Label Recall**  
    How large is the label data for label recall? 「Baidu」
18. **Similarity Metrics**  
    What are the common similarity metrics used in dense retrieval? What is the common similarity retrieval method in ES vector recall? Why do many systems choose Cosine or Inner Product? 「Meituan, Alibaba」
19. **Recall Results After Fine Ranking**  
    What are the recall results after fine ranking? 「ByteDance」
20. **Hard Negative Mining**  
    Have you used HNM (Hard Negative Mining)? 「Tencent Hunyuan」

**L3 Implementation and Application**


1. **ANN Indexing**  
   Do you understand IVF? 「Alibaba」
2. **BPR Loss**  
   Issues with BPRloss. 「Alibaba」
3. **Cross-Encoder Recall**  
   Why is Cross-Encoder not suitable as the first-stage recall in large-scale online systems? 「Meituan」
4. **FM Model**  
   Introduce the implementation method, objective function, and time complexity of FM. 「ByteDance, Baidu」
5. **i2i and u2i Recall**  
   What are the disadvantages of i2i and u2i? How can they be combined? Is i2i strongly personalized or weakly personalized? Why are basic i2i models still used when there are many improved models available? 「Tencent, Alibaba」
6. **i2i Recall**  
   The approach of ranki2i, and why add this path? 「Alibaba」
7. **Query Processing and Rewriting**  
   How to solve the problem of difficult recall due to non-standard queries? How to make query recall more aligned with the answer? What form should the query be rewritten into for recall? 「Baidu, Alibaba」
8. **SID Utility**  
   Is introducing sid useful? 「Tencent」
9. **Word2Vec Recall**  
   Why is skip-gram suitable for recommendation systems? The items trained by w2v are all those clicked by users. How should the recall handle new articles clicked by users? How is Word2Vec recall specifically implemented? What exactly does the center word refer to in the training data? What is the original input data? How do you evaluate the quality of the vectors trained by Word2Vec? 「ByteDance Seed, ByteDance, Baidu」
10. **Personalized Recall**  
    Ideas for personalized recall during an internship. Is vector recall always necessary? 「Baidu」
11. **Hierarchical Recall**  
    What is the structure of hierarchical recall? Do low-activity/silent users go through the two-tower model? 「Tencent」
12. **Collaborative Filtering**  
    How are co-occurrence sample pairs constructed in ItemCF? How is the co-occurrence count specifically calculated? What problems does this construction have? Besides counting co-occurrences, are there other methods to measure item similarity in ItemCF? How is item similarity calculated? Besides the co-occurrence count with a decay coefficient, are there other methods to measure item relevance? How is ItemCF implemented, and what improvements have been made compared to the simple version? 「ByteDance, Baidu」
13. **Two-Tower Model**  
    Related to the two-tower model:  
    1. Explain DAT two-tower.  
    2. What are the differences between YouTubeDNN and DSSM?  
    3. Advantages and disadvantages of two-tower recall, and why cross-features are not used in serving?  
    4. Introduce the feature engineering for continuous features in the two-tower model, and how bucketing is done in your project. 「Pinduoduo, Tencent」
14. **Recall Optimization**  
    What improvements have you made to enhance Recall? Please specifically explain the optimization ideas for the recall pipeline and recall rate. 「Meituan, Ant Group, Alibaba」
15. **Handling Recall Failure**  
    How to handle cases where no data is recalled? 「Meituan」
16. **Recall Methods**  
    Besides vector recall and keyword recall, are there other recall methods? Do you understand full-text recall, and how is it implemented? 「Baidu」
17. **Comparison of Recall Methods**  
    ItemCF and Word2Vec use the same co-occurrence information. Why do you need to separately implement Word2Vec recall? 「Baidu」
18. **Importance of Recall Elements**  
    Which is more important: the recall model, the objective, or the samples? Introduce coarse and fine ranking. 「ByteDance」
19. **Recall Evaluation**  
    1. How do you evaluate recall performance?  
    2. Why can't recall be calculated using the intersection with the next day's interaction data? What issues might arise? 「Tencent, Alibaba」
20. **Recall Pipeline Design**  
    How is the recall pipeline designed? 「Meituan」
21. **Vector Retrieval**  
    How is your FAISS implementation done? 「ByteDance」
22. **Multi-Interest Recall**  
    Explain the specific implementation of MIND. 「Alibaba」
23. **Diversity Ranking**  
    Your project mentioned sample diversity ranking. Could you introduce the diversity algorithm you used? 「ByteDance」
24. **Multi-Path Recall**  
    Issues with merging multi-path recall: How is the proportion of each recall path determined? Specifically, how are the three recall paths implemented in your project? In the news recommendation project, how is the negative sample set expanded using a sliding window? How does DIN handle the user's historical behavior sequence? Why consider multi-path recall, and what are the proportions of different recall methods? 「ByteDance, Baidu, Tencent」
25. **Large-Scale Retrieval Algorithms**  
    What other algorithms do you know that are commonly used in large-scale retrieval scenarios? 「ByteDance」
26. **Product Selection Using Search Data**  
    How to combine user search data for product selection? 「JD」
27. **Update Strategies**  
    Design of full update and incremental update strategies. 「Alibaba」
28. **Sample Usage Methods**  
    How are streaming samples and offline samples used respectively? 「ByteDance」
29. **Sample Training Strategies**  
    Are all scenario samples trained together or separately? 「ByteDance」
30. **Retrieval Optimization**  
    What optimizations have been made in the retrieval phase? 「Baidu」
31. **List Construction**  
    What is the most important aspect of list construction? 「Tencent」
32. **Hot Post Recall**  
    How are hot posts handled? How is the time window for hot recall limited, and how is an appropriate time range determined? What criteria are used to judge this? 「ByteDance」
33. **Semantic Recall**  
    How is semantic recall implemented? 「Baidu」
34. **Negative Sample Optimization**  
    Negative sample related: How are positive and negative samples generated? How is the negative sampling rule designed? Have you experimented with using unexposed samples as negative samples? If effective, where do you think the effectiveness lies? What are the ideas for optimizing negative samples? What are the negative sample selection strategies? What to do if the correct sample cannot be sampled? 「ByteDance, Baidu, Tencent, Alibaba」
35. **Negative Sample Usage**  
    Can negative samples be used in the recall stage? Can they be used in ranking? 「Ant Group」
36. **Negative Sampling in Two-Tower Models**  
    What is the negative sampling strategy for two-tower models, and why not use batch-based sampling? 「Tencent」
37. **Negative Sampling and Bias Correction**  
    How to correct bias within a batch, and provide multiple methods. What is the formula for suppressing popularity? How are hard negative samples updated? How is batch-based negative sample enhancement done? What are the differences between batch-based negative sampling and full sampling? What is the role of in-batch negative sampling? 「Tencent, Alibaba」
38. **Negative Sampling Strategies**  
    What are the sampling methods in the recall stage? Have you done in-batch negative sampling for each objective? How is each sample sampled into a group, and what is the sampling strategy? 「JD, Alibaba」
**L4 Optimization and Diagnosis**


1. **[i2i and u2i Recall]** How to do joint modeling of u2i and i2i? **[Alibaba]**
2. **[i2i Recall]** How to incorporate personalization modeling in i2i? **[Alibaba]**
3. **[RAG in Recommendation]** Why introduce RAG (Retrieval-Augmented Generation) in recommendation systems? What are the main problems it aims to solve? **[Tencent, Tencent Huiyuan]**
4. **[RQ-VAE]** Why introduce RQ-VAE in recommendation systems? **[ByteDance Seed]**
5. **[SIM Model]** What is the implementation logic of the SIM model? How can it be modified? How is the online deployment latency evaluated? **[Ant Group, Alibaba]**
6. **[Expert Death Detection]** If a certain visual expert "dies" (is not selected for a long time), how to detect and recover it? **[Baidu]**
7. **[Dual-Tower Model]** What are the main issues with the dual-tower model? How to optimize it when the data space is very large? Please list the improvement methods for dual-tower recall. What are the differences between recall dual-tower and coarse-ranking dual-tower in terms of data, loss, and model dimensions? **[ByteDance Seed, Baidu, Meituan]**
8. **[Bias Mitigation in Recall]** How to mitigate biases: Position Bias (PAL)/ Exposure Bias (IPS)/ Popularity Bias (Causal Embedding) **[Pinduoduo]**
9. **[Recall Engineering Implementation]** How to perform kv lookups during recall? How is the online Hive table maintained? What are the performance issues? How often is the data updated and scheduled? **[ByteDance]**
10. **[Recall Evaluation]** Recall evaluation HitRate / NDCG / Recall@K: Why can't we directly use ranking AUC? How to align with online metrics? **[ByteDance]**
11. **[Graph Recall]** What do you know about graph models and graph recall? In which directions can subsequent optimizations be made? Do you understand graph models? **[Baidu, Tencent]**
12. **[Vertical Video Recall]** How is the full consumption chain for vertical videos implemented? Introduce recall and ask detailed questions about the scenario. **[ByteDance]**
13. **[Multi-Interest Recall]** Multi-Interest Recall MIND / ComiRec: Capsule Network vs Multi-Head Self-Attention, how to determine the number of interests K? **[ByteDance]**
14. **[Multi-Path Recall]** How to merge the results from different recall paths such as vector recall, keyword recall, and entity recall (including Sparse and Dense)? How to determine the priority of each path? **[Baidu, Meituan]**
15. **[Sequence Model Comparison]** Generative Recommendation HSTU (Meta's paper): What are the core differences compared to SASRec? **[ByteDance]**
16. **[Loss Function Comparison]** Explain the differences between NCELoss and SampledSoftmaxLoss. How does SampledSoftmaxLoss mitigate bias? **[Alibaba]**
17. **[Sample Granularity]** What are the advantages and disadvantages of exposure granularity, request granularity, and user-item separation granularity from a training/inference perspective? **[Alibaba]**
18. **[Model Architecture Selection]** Why choose a decoder-only architecture for recall? Have you considered an encoder-only architecture? **[Alibaba]**
19. **[Attention Mechanism Co-occurrence]** How can the attention mechanism focus on co-occurrence information (e.g., diapers and beer) rather than just similarity information? **[ByteDance]**
20. **[Generative Recall]** Generative recall (such as OneRec) related: 1. Introduce generative recommendation (OneRec, etc.), including OneRec v2; Why use beam search? How to determine the size of the semantic ID codebook? How to evaluate the quality of semantic IDs? 2. Differences between sequence modeling in generative recall and user sequence modeling in fine-ranking; Differences between generative recall and generative fine-ranking. 3. How to evaluate generative recall? 4. What are other methods for generating semantic IDs in generative recommendation? 5. What are other hierarchical degradation strategies besides model distillation for reducing online costs in generative recommendation? 6. What are the differences in modeling objectives between generative retrieval and dual-tower recall? **[ByteDance, Meituan, Tencent]**
21. **[Index Optimization]** Index table optimization for recall **[Baidu]**
22. **[Network Layout Optimization]** Network layout/path optimization solutions: What are the core factors considered? **[JD.com]**
23. **[Negative Sampling and Bias Correction]** Math problem: Negative sampling calibration, how to calibrate the predicted values during training (modify loss)? As well as negative sampling & in-batch negative + logQ correction. **[Pinduoduo, Meituan]**
24. **[Routing and Load Balancing]** How to add load balancing loss for the Router? How is the route obtained? **[Baidu]**
25. **[Long Sequence Modeling Hash Retrieval]** Long sequence modeling ETA / SDIM / TWIN: Hash retrieval + target attention engineering implementation **[ByteDance]**
26. **[Hard Negatives and Momentum Distillation]** What are the details of hard negatives and momentum distillation? **[ByteDance]**

**L5 Comprehensive and Cutting-Edge**


1. **[Multimodal Feature Fusion for Cold Start]** For WeChat Video Channel's information flow recommendation, if you want to introduce a large multimodal model to extract high-level semantic features from short videos to significantly improve cold start performance, how would you design the complete feature extraction and fusion pipeline? **[Tencent]**
2. **[Unified Design of Generative Recall and Fine-Ranking]** Unified design of generative recall and fine-ranking: 1. How to combine recall and coarse-ranking for generative exploration? 2. Which has more scaling space, generative recall or fine-ranking? Why? 3. Solutions to the hallucination problem in generative recommendation? 4. How to unify the design when fine-ranking is mostly discriminative and recall can be generative? **[Meituan, Alibaba]**
3. **[E-commerce Recall Design]** Scenario question: Design a product recall function for an e-commerce system **[ByteDance Seed]**

## Ranking and Re-ranking

**L1 Basic Understanding**


1. **[Ranking and Re-ranking]** 1. How many features does the current fine-ranking main model have? 2. Do strategies and rules still exist? **[JD.com, Meituan]**

**L2 Principle Understanding**


1. **[Context Insufficiency]** Where is Ihuc specifically placed? **[Tencent]**
2. **[Role of Ranking]** What is the role of ranking here? **[Meituan]**
3. **[Ranking Loss Functions]** Explain pointwise and pairwise ranking loss functions. **[Baidu]**
4. **[Data for Ranking Models]** What data is used in ranking models? **[ByteDance]**
5. **[Application of Model Estimation Results]** How are the model estimation results used? **[Alibaba]**
6. **[Fine-Ranking v Score Definition]** How is the fine-ranking v score defined in the business? **[ByteDance]**
7. **[Fine-Ranking Business Features]** Fine-ranking: Introducing business features such as document freshness, authority, and user preferences **[Baidu]**
8. **[Fusion Formula]** What is the fusion formula used in online ranking? **[Alibaba]**
9. **[Output Granularity]** What is the granularity of the output after tuning? **[Baidu]**
10. **[Re-ranking]** Do you perform re-ranking? **[Meituan]**

**L3 Implementation and Application**


1. **[LLM and Fine-Ranking Relationship]** Why do we still need fine-ranking with LLM discrimination? Please analyze the relationship between LLM and fine-ranking. **[Meituan]**
2. **[Context Insufficiency]** How is OT transformation performed? Please explain its principle and implementation steps. **[Tencent]**
3. **[Multi-Objective Modeling and Fusion]** How to perform multi-objective modeling? What are some multi-objective models (such as ESSM)? How to fuse loss functions (what are the methods, and their respective advantages and disadvantages)? What specific goals were fused in the fine-ranking during your internship? Was dynamic weighting used? What should be noted? **[JD.com, ByteDance Seed, ByteDance, Meituan, Alibaba]**
4. **[Multi-Objective Ranking Architecture]** Specific implementation of multi-objective ranking: share-nothing, share-bottom, MMOE, PLE? Please introduce the principle and applicable scenarios of each architecture. **[Tencent]**
5. **[Multi-Path Result Ranking]** How are multiple web search results recalled, ranked, and filtered? What metrics are used when ranking multi-path samples? **[ByteDance]**
6. **[Industrial Fine-Ranking LGBM]** In ranking models, what roles do LightGBM and DIN play? Why is LGBM commonly used in industrial fine-ranking? What are the advantages of LGBM in terms of effectiveness and efficiency compared to XGBoost or deep models? **[JD.com, Baidu, Ant Group]**
7. **[Ranking and Re-ranking]** 1. What is the main focus of fine-ranking scaling? 2. What is the role of re-ranking (Rerank)? Why is re-ranking necessary after vector recall? Which metrics would decline without a Reranker? **[Meituan, Alibaba, Alibaba Tongyi]**
8. **[Ranking Loss Functions]** Introduce pointwise, pairwise, and listwise training methods in Learning to Rank, and compare their advantages and disadvantages. Specifically explain: Why is pointwise better than pairwise in some recommendation scenarios? Is pairwise margin better? What are the characteristics of listwise loss? **[JD.com, Baidu, Baidu Wenxin, Tencent]**
9. **[Calibration]** The role and necessity of Calibration; Common algorithms (such as isotonic regression, Platt scaling, temperature scaling); Data selection strategies; Methods to improve PCOC. **[Baidu, Alibaba]**
10. **[Strategies and Rules]** What are the fallback and post-processing logics? Please introduce common strategies and rules. **[ByteDance]**
11. **[Coarse-Ranking Optimization]** In the coarse-ranking stage, use a Cross-Encoder to rescore the top-100 (more accurate but slower than Bi-Encoder). Besides this, what other optimization points are there after coarse-ranking? **[ByteDance, Baidu]**
12. **[Fine-Ranking Model Optimization Directions]** If given a fine-ranking model that initially is a simple MLP, what aspects should you consider to improve the model's performance? **[Baidu]**
13. **[Fine-Ranking Model Structure]** Introduce the main structures of current fine-ranking models (such as DIN, DIEN, DeepFM). Why use a lite model to supplement fine-ranking results? Is it because fine-ranking is inaccurate? What are the differences between lite models and fine-ranking models? In an ideal scenario, without considering resource issues and diversity learning in fine-ranking, would it be the best result to have all items go through fine-ranking? What is the storage format of the samples? Are you familiar with other fine-ranking models in the industry? **[ByteDance Seed, Meituan, Tencent, Ant Group]**
14. **[Re-ranking]** What is MMR? How is MMR used for diversity filtering in re-ranking? Please compare the working principles of DPP and MMR algorithms. **[JD.com, ByteDance, Baidu]**
**L4 Optimization and Diagnosis**


1. **[Multi-task Gradient Conflict]** How can gradient conflicts in multi-task modeling (such as the seesaw problem in ESMM) be resolved? Besides PCGrad, are there any other methods? «Meituan, Tencent, Alibaba»
2. **[Multi-objective Modeling and Fusion]** Collaborative control: setting of the objective function; how to solve the optimization problem? How is fairness measured? Why is uplift used instead of CTR for intelligent subsidies? How to balance sparse and dense objectives in the ranking model? «Bytedance, Pinduoduo, Meituan»
3. **[Multi-objective Ranking Architecture]** If click-through rate (CTR) and conversion rate (CVR) are correlated, how can PLE be optimized? «Tencent»
4. **[Hierarchical Multi-label Classification]** Scenario question: In the JD e-commerce scenario, how would you design a hierarchical multi-label classification system, considering the coupling and hierarchical inclusion relationships between labels? «JD»
5. **[Sequence Feature Modeling Troubleshooting]** Strengthening the modeling of sequence features, but finding no improvement in performance, how should you troubleshoot? «Alibaba»
6. **[Ranking Without CTR Signal]** How to perform ranking in AI search without click/CTR signals? «Ant Group»
7. **[Calibration]** How to quickly fix significant biases across multiple media, not limited to model or calibration methods? «Alibaba Tongyi»
8. **[Generative Ranking Supervision Signal]** How can OneRec be given ranking capabilities? Is RL effective, and can it replace ranking? Although the ranking model uses a generative approach, its training differs from NTP, with only the target token as the supervision signal, leading to insufficient supervision. How can this issue be addressed? «Alibaba»
9. **[Generative Re-ranking]** How can large models be used for generative re-ranking? «Tencent»
10. **[Knowledge Distillation]** Are you familiar with Online Policy Distillation (OPD)? Please explain its loss function, framework setup, and training data setup, as well as why it is fast to train? What are the differences between logits distillation and feature distillation in knowledge distillation for ranking? «Bytedance, Tencent»
11. **[Bidding Integration]** How can bidding be integrated into the preceding pipeline? Introduce the PDM model, and are there other methods? «Tencent»
12. **[Ranking Model Scaling]** Given a Transformer-based ranking architecture, what are some possible parameter stacking strategies to achieve scaling? «Baidu»
13. **[Ranking Model Structure]** Can HSTU replace the ranking model? Introduce the structure and principles of RankMixer. «Bytedance, Alibaba»
14. **[Reranker Fine-tuning]** If there are only weak labels or no human annotations online, how can the Reranker be fine-tuned or continuously optimized? «Meituan»
15. **[Long Sequence Modeling Simplification]** How can the online complexity of long sequence modeling be simplified? «Meituan»
16. **[Estimation and Scheduling Integration]** How can the estimation model be integrated with the scheduling system? «Meituan»

## CTR and CVR Estimation

**L3 Implementation and Application**

**CTR and CVR Estimation**

1. **[CTR and CVR Correlation]** CTR and CVR are highly correlated, can there be only one gate? «Meituan»
2. **[CTR Model Features]** What features are used in the CTR model? «Bytedance»
3. **[CTR Estimation Task]** What type of task does CTR estimation belong to in machine learning? «JD»
4. **[CVR and CTR Differences]** What are the differences between CVR and CTR, and how to handle label dependencies? How does SSB address sparsity, and how does ESMM solve this problem? «Tencent»
5. **[ESMM Solving CVR SSB]** How does ESMM address the SSB problem in CVR? «Pinduoduo»
6. **[RQ-VAE CTR Estimation Improvement]** Why is the improvement in CTR estimation models by RQ-VAE not as significant? «Bytedance»
7. **[CVR Prediction Without CTR]** Why not predict CVR alone, and what information does CTR bring to CVR? «Tencent»
8. **[CTR and CVR Modeling Choice]** Why choose to model CTR and CVR instead of CTR and CPM? «Baidu»
9. **[Delayed Feedback]** Are you familiar with delayed feedback? «Alibaba»
10. **[Project CTR and CVR Information]** Introduce the CTR and CVR-related information in your project, including the current structures of the CTR and CVR models. «Bytedance, Alibaba Tongyi»
11. **[Inconsistent Offline Performance]** Why is there inconsistency in offline performance, and why are sparse objectives not well learned? «Bytedance»
12. **[Multi-task Modeling Choice]** Why choose CTR and CVR for multi-task modeling instead of CTR and CPM? «Alibaba»
13. **[Model Improvement for CTR and Logistics Efficiency]** How can models improve the click-through rate of products and the efficiency of logistics processing? «JD»
14. **[CTR Model Optimization]** If you were to optimize a recommendation system's CTR model, from which aspects would you start? «Alibaba»
15. **[Frequency Filtering for Feature Sparsity]** How can frequency filtering be used to alleviate the feature sparsity problem in click-through rate estimation? «Alibaba»
16. **[Handling Imbalanced Positive and Negative Samples]** Given a task to predict CTR, the positive and negative samples are often imbalanced. If you were to handle this, how would you select positive and negative samples? Specifically, can exposures that were not clicked be considered negative samples? Why? «Ant Group»
17. **[Important Features for Short Video CTR Prediction]** In the CTR prediction task for short videos, which features do you think are important? «Bytedance»
18. **[Impact of Random Negative Sampling on AUC]** What is the impact of random negative sampling on AUC? «Bytedance Seed»

## Recommendation Models

**L0 Insufficient Context (Difficulty to be Determined)**

**Insufficient Context**

1. **[Interest in Recommendation Systems]** Are you interested in recommendation systems? «Tencent»
2. **[Understanding Baidu's Recommendation System]** Do you have any understanding of Baidu's recommendation system? «Baidu»

**L1 Basic Understanding**


1. **[Basic Recommendation Algorithms]** Which recommendation algorithms have you encountered in your machine learning courses? On what dataset did you implement a simple recommendation system? Which deep recommendation models do you know? Are you interested in recommendation algorithms? «Baidu, Tencent»

**L2 Principle Understanding**


1. **[AdaTT Model]** What is AdaTT? «Baidu»
2. **[DCN Model]** Introduce DCN, and why is DNN used? «Baidu»
3. **[DIN Model]** Introduce DIN, and can sequences be truncated by time? What are the q/k/v in DIN? «Bytedance Seed, Meituan, Alibaba»
4. **[FM Complexity]** What is the computational complexity of the FM model? «Meituan»
5. **[Group Embedding]** Introduce group embedding. «Tencent»
6. **[MMoE Model]** Are you familiar with the MMoE model? «JD»
7. **[Hash Table Application]** What are the applications of hash tables in recommendation systems? Please provide examples. «Tencent»
8. **[Product Recommendation vs. Content Recommendation]** What are the differences between product recommendation and content recommendation? «Meituan»
9. **[Multi-task Learning Approaches]** Have you used other multi-task learning approaches besides MMoE? «Baidu»
10. **[Multi-scenario vs. Multi-task Differences]** What are the differences between multi-scenario and multi-task, and common multi-task modeling methods? What does multi-scenario modeling specifically refer to? «Bytedance, Alibaba Tongyi»
11. **[Sequence Modeling and Multi-objective Optimization Models]** Which sequence modeling and multi-objective optimization models do you know? What sequence modeling methods do you know? «Pinduoduo, Tencent»
12. **[Sequence Attention Types]** What types of sequence attention are used in current models, self-attention or target attention? «Meituan»
13. **[Other Recommendation Models]** Besides DIN and SIM, do you know other recommendation models? «Pinduoduo»
14. **[Recommendation Model Practices]** Introduce practices related to recommendation models. «Tencent»
15. **[Recommendation Pipeline Understanding]** Do you understand the overall recommendation pipeline? «Baidu»
16. **[Attention Mechanism Confusion]** You confused "Attention between candidate ads and historical behaviors" with "Transformer's self-attention" (I don't know how I got confused). «Baidu»
17. **[Common Search and Recommendation Algorithms in Deep Learning]** Are you familiar with commonly used search and recommendation algorithms in deep learning? «Tencent»
18. **[Deep Conversion Models]** Are you familiar with deep conversion models? «Alibaba»
19. **[Feature Interaction Methods]** Besides SENet, DCN, and the feature interaction methods you have used, what other feature selection/interaction methods do you know? «JD, Meituan»
20. **[Feature Interaction Implementation]** How do you implement feature interaction? Why can features be interacted? «Meituan»
21. **[Ultra-long Sequence Length]** What is the length of ultra-long sequences in modeling? «Bytedance»

**L3 Implementation and Application**


1. **[BIN Network]** Talk about the BIN network in recommendation systems. «Baidu»
2. **[DCN-v2 Principle]** What is the principle of DCN-v2? «JD»
3. **[DeepFM and AutoInt]** Introduce the DeepFM structure, the advantages of FM, and the AutoInt structure, further asking about the specific query and whether there are sequence features. «Tencent»
4. **[DIN Sequence Concatenation vs. Fusion]** What are the differences between concatenating sequences and then passing them through DIN, and passing them through DIN and then fusing them? Which one is better? «Meituan»
5. **[DIN Model]** Introduce the DIN model, including its principle, how to perform feature interaction, the target attention mechanism, and the user behavior sequence processing method (whether to compute directly between behaviors). Also, write the implementation or explain the approach. Compare with DIEN and indicate whether you have reproduced DIN, PPNet, MMoE, etc. «JD, Baidu, Meituan, Ant Group, Alibaba»
6. **[DIN Attention Aggregation]** In the DIN module of the ranking model, what are the differences between weighted sum and element-wise multiplication of the embeddings derived from the target item and query for the behavior sequence? «Bytedance»
7. **[DTRN Model Modules]** Introduce the modules of the DTRN model. «JD»
8. **[ESMM and ESMM2]** Introduce the multi-objective modeling problem of ESMM and whether the improvement of ESMM2 can use division. «Alibaba»
9. **[FM vs. LR]** Why did you consider FM but not LR in your scenario? «Bytedance»
10. **[FM Model]** Introduce common feature interaction network structures (such as FM network) and implement FM by hand. «Bytedance, Alibaba Tongyi»
11. **[HSTU Sequence Length and GPU Model]** HSTU sequence length and GPU model. «Meituan»
12. **[HSTU Modeling Cost]** About the cost of HSTU modeling. «Meituan»
13. **[Hyformer and MTGR]** You mentioned Hyformer, are you familiar with models like MTGR? «Alibaba»
14. **[MMoE vs. ESMM]** Explain MMoE and ESMM. «Meituan»
15. **[MMoE Implementation]** Hand-tear code: Implement MMoE. «Alibaba»
16. **[MMoE Model Understanding]** Explain your understanding of the MMoE model and hand-tear MMoE code (initially said you might not, but basically wrote it out). «Baidu»
17. **[PLE and Seesaw Problem]** Do you know PLE, and how does PLE solve the seesaw problem? «Tencent»
18. **[RAG Application]** Project: Why introduce RAG in recommendation systems? «Tencent»
19. **[SDIM Structure]** Explain the structure of SDIM. «Meituan»
20. **[Transformer2Rec]** Have you studied the Transformer2Rec model? «Tencent»
21. **[Wide&Deep Model]** Introduce the design principles of the Wide&Deep model, including its structure, why this combination is used, and its improvements over linear regression/logistic regression. Also, compare the core problems solved by Wide&Deep, DeepFM, DCN, and DIN. «Bytedance, Pinduoduo, Baidu, Ant Group»
22. **[XGBoost Business Scenarios and Project Comparison]** Explain the current business scenarios where XGBoost is used. What are the differences between your internship and laboratory projects in terms of algorithm construction, feature selection, parameter tuning, model selection, and loss function? Alibaba International search and recommendation? «Alibaba»
23. **[Feature Mismatch in Two-stage Models]** How do you handle feature mismatch in the two-stage model you mentioned? «JD»
24. **[Main Model Performance Analysis]** Where does the main model perform well, and have you analyzed it? «Tencent»
25. **[Main Model Modeling Issues]** What are the issues with the main model's modeling? «Tencent»
26. **[JD Retail Recommendation Potential]** Application potential in JD retail product recommendation? «JD»
27. **[Parameter Sharing Strategy]** Independent use or global sharing? «Bytedance»
28. **[Scenario Differentiation]** Have you done scenario differentiation at the feature or network level? «Bytedance»
29. **[Scenario Modeling Strategy]** Are these scenarios modeled separately or uniformly? «Bytedance»
30. **[Multi-task Local Optima]** Methods to solve the problem of multi-task modeling falling into local optima. «Alibaba»
31. **[Motivation for Multi-objective Joint Modeling]** Why perform multi-objective joint modeling (multi-task modeling), and what problems does it solve? «Baidu, Tencent»
32. **[Multi-objective Modeling Bias Correction]** Introduce methods for bias correction in multi-objective modeling. «Alibaba»
33. **[Comparison of Multi-task Models]** Introduce the differences between CGC, PLE, and MMoE. Have you tried CGC or PLE? Introduce MMoE, how to solve the seesaw phenomenon, and why PLE divides shared experts and task-specific experts. Introduce PLE and the motivation for multi-objective modeling. «Baidu, Meituan»
34. **[Multi-task Model Transfer]** Can multi-task models in recommendations be transferred to other tasks? «Alibaba»
35. **[Negative Transfer and Seesaw Problem in Multi-task Learning]** How to solve negative transfer/seesaw problem in multi-task learning? «Tencent»
36. **[Main Scenario Optimization in Multi-scenarios]** In multi-scenarios, how can the model focus more on optimizing the main scenario? «Bytedance»
37. **[Multi-objective Modeling Methods]** How do you model multi-objectives? Introduce the multi-objective structures you know and the multi-objective projects. «JD, Bytedance, Alibaba»
38. **[Problems with Combining All Objectives and Features in the Main Model]** What problems arise when all objectives and features are combined in the main model? «Bytedance»
39. **[Large Model Recommendation Applications]** Have you studied the applications of large models in recommendations? «Meituan»
40. **[Large Model Structure and Feature Input]** What is the structure of the large model you used? How are features fed into the large model? «Bytedance»
41. **[Sequence Modeling Without Softmax]** Why remove softmax in sequence modeling for recommendations? «Alibaba»
42. **[Sequence Fusion]** How to fuse sequence outputs from different time periods? «Bytedance»
43. **[Factors Affecting Recommendation Performance]** Using a video website as an example, analyze the factors you think affect recommendation performance. «Tencent»
44. **[DIN Data Type]** What type of data does DIN handle? «JD»
45. **[News Recommendation Project]** Introduce the news recommendation project. «Meituan»
46. **[Comparison of Independent and Main Model Structures]** What is the current structure of independent models? What is the structure of the main model? «Bytedance»
47. **[Model Selection and Parameter Volume]** What are the model selections and parameter volumes for online, nearline, and offline models here? «Tencent»
48. **[Feature Consistency]** If the context changes at the time of feature landing, will it cause inconsistency between online and offline? «Bytedance»
49. **[Feature Concatenation Method]** Are features directly concatenated as embeddings, or are there independent scenario blocks? «Bytedance»
50. **[Advantages of Generative Recommendations for Diversity]** If aiming for diversity in recommendations, what are the advantages of generative methods? «Tencent»
51. **[Generative Recommendation Papers]** Which generative recommendation papers do you know? «Bytedance Seed»
52. **[Automatic Feature Interaction]** How is automatic feature interaction implemented in the model? «Tencent»
53. **[Motivation and Methods for Long Sequence Modeling]** Why extend sequences in long sequence modeling? How was sequence modeling done originally? «Meituan»
**L4 Optimization and Diagnosis**


1. **[BiasNet]** What is the structure of BiasNet? Where does it stop the gradient? Does it pass through the activation function at the end? If it doesn't, will it cause the distribution of the expert tower outputs to be chaotic? **[Tencent]**
2. **[Comparison between DIN and SIM]** What is the evolutionary relationship between DIN and SIM? What improvements does SIM offer compared to DIN? **[Baidu, Meituan]**
3. **[Comparison between DIN and Tree Models]** Why does the DIN model perform worse than tree models in this project? **[Baidu]**
4. **[Improvements to DIN]** What improvements can be made to DIN? **[Pinduoduo]**
5. **[DIN with Time Decay]** Implement a DIN with time_decay. **[Alibaba]**
6. **[GMV Modeling]** How is GMV modeled, and what optimizations are performed? **[Meituan]**
7. **[GNN Implementation]** How is GNN implemented in the company? **[Alibaba]**
8. **[GNN for User Classification]** Scenario question: How can GNN be applied to user classification in a recommendation system based on user historical behavior sequences? **[Baidu]**
9. **[CTR Estimation in HSTU]** What is the CTR estimation approach in HSTU, and what is the output? **[Meituan]**
10. **[Comparison between HSTU and OneRec]** What are the differences between HSTU and OneRec? **[Meituan]**
11. **[Comparison between HSTU and Transformer]** Your model uses the HSTU structure. Could you explain the differences between HSTU and Transformer, and which one performs better? **[Alibaba]**
12. **[Complexity Reduction in HSTU]** How much time complexity reduction does HSTU achieve by replacing FFN with a gated U(X)? **[Alibaba]**
13. **[Loss Optimization in HSTU]** How is the loss optimized in HSTU for Meituan (in-store/recommendation)? **[Meituan]**
14. **[Long Sequence Construction in HSTU]** How does HSTU construct long sequences? **[Meituan]**
15. **[LLM4Rec]** What are the methods to convert items into tokens in LLM4Rec? What data augmentation techniques are used for fine-tuning LLM4Rec to directly perform recommendation tasks? **[Bytedance, Tencent]**
16. **[Application of LLM in Search, Advertising, and Recommendation]** Currently, search, advertising, and recommendation systems are integrating LLMs. Please share your thoughts on this. **[Meituan]**
17. **[Comparison between LoRA and Full Parameter Fine-Tuning]** What are the advantages and disadvantages of LoRA compared to full parameter fine-tuning in recommendation scenarios? Which one is more suitable for which scenarios? **[Tencent, Tencent Hunyuan]**
18. **[LoRA Fine-Tuning]** If you were to use LoRA for fine-tuning in an e-commerce recommendation scenario, how would you design the data and labels? **[JD]**
19. **[MMCN Model]** How effective is the scaling of the MMCN model? What are the differences between the MMCN network and MLP, and what are the advantages? Have you compared it with other cross-networks? **[Tencent]**
20. **[Introduction to MMCN Network]** Introduce the MMCN network, including its detailed parts, and explain why MMCN does not repeatedly cross other heads. Additionally, introduce the scaling work. **[Bytedance, Tencent]**
21. **[MMoE Model]** MMoE vs PLE, when does negative transfer occur? What parts of the MMoE expert network are independent and what parts are shared? Is the underlying sharing in MMoE and ESMM soft or hard? MMoE: basic logic, how to handle the imbalance of multiple objectives, how to determine the number of experts, how to address polarization? How does MMoE solve the problem of gradient conflicts? What improvements can be made to MMoE? **[JD, Pinduoduo, Meituan, Alibaba]**
22. **[Comparison between OneRec and HSTU]** What are the differences between Kuaishou's OneRec and HSTU? What are the differences in sample organization between OneRec and HSTU? Can you explain OneRec? Is your OneRec paradigm just a story? **[Bytedance, Pinduoduo, Meituan]**
23. **[OneTrans Model]** How does OneTrans organize sequential and non-sequential features together? How are different behavior features organized in OneTrans? How is the pyramid structure of OneTrans implemented? **[Tencent]**
24. **[POSO Algorithm]** How does POSO work? Introduce the POSO algorithm. **[Tencent, Alibaba]**
25. **[PO Model]** Explain the principles and evolution of the PO model, and provide a deeper analysis of why it works in business scenarios. **[Tencent]**
26. **[Comparison between PPNet, POSO, and STAR]** Explain the differences and relationships between PPNet, POSO, and STAR. **[Alibaba]**
27. **[RQ-VAE]** What are the differences between RQ-VAE and VQ-VAE? What problem does RQ-VAE aim to solve in recommendation systems? Please explain from the perspective of discretization. **[Bytedance, Meituan]**
28. **[Negative Transfer in STAR]** Have you studied negative transfer in STAR? **[Alibaba]**
29. **[Comparison between TokenMixer and MMCN]** What are the differences between tokenmixer and MMCN, and why hasn't tokenmixer been promoted? **[Tencent]**
30. **[Feature Cross with Token Mechanism]** Why can the token mechanism achieve automatic deep feature crossing? **[Bytedance]**
31. **[TRM and FiBiNet for Feature Cross]** The TRM you mentioned is actually a soft gating mechanism, right? Have you looked at FiBiNet? How is dynamic importance calculated? If I want to capture fine-grained feature crossing information, which one do you think is more suitable: inner product, outer product, or element-wise product? **[JD]**
32. **[Uplift Model Iteration]** How can the uplift model be further iterated? **[Bytedance]**
33. **[Main Model Features]** Why can't related features be added to the main model? What happens if you add targets or features to the main model? Are there any special posterior mean labels for business videos? **[Bytedance, Tencent]**
34. **[Comparison of Multi-Task Models]** Compare the improvements of MMOE, PLE, and AdaTT. Why were these improvements made? **[Baidu]**
35. **[Multi-Task Seesaw Problem]** How do you handle the seesaw problem in joint training? **[Alibaba]**
36. **[Sequence Conditional Probability Recommendation]** Code: Given a user's historical behavior sequence, calculate the conditional probability of tuple pairs based on the historical behavior sequence, and make user recommendations based on the conditional probability. **[Tencent]**
37. **[Reinforcement Learning in Recommendation]** Please explain the application of reinforcement learning in audio and video recommendation systems. **[Bytedance]**
38. **[Recommendation System Pipeline]** Why is the recommendation system designed with this pipeline? **[Meituan]**
39. **[News Recommendation Algorithm Design]** Regarding news recommendation, you mentioned using the most clicked news as the basis for recommendation. Could you provide more details on how you would design the recommendation algorithm to dynamically adjust the recommended content? **[Meituan]**
40. **[Incremental Feature Training]** How can a new feature be added to the old soup model to quickly catch up with the old soup model's performance? **[Bytedance]**
41. **[Feature Importance Learning]** If you were to learn feature importance through a feature gating mechanism, how would you design it? **[Tencent]**
42. **[Significance and Effect Analysis of Independent Models]** What is the significance of independent models having the same target as the main model? Have independent models outperformed the main model in practice, and if not, why? **[Bytedance]**
43. **[Generative Recommendation]** What approach does tiger and hstu take to achieve generative recommendation? Do you think generative recommendation is just a story or has practical value? **[Meituan]**
44. **[Generative Recommendation and HSTU]** Are you familiar with generative recommendation? What papers have you read, and can you briefly explain the Meta HSTU paper in 5 minutes? **[Baidu]**
45. **[E-commerce Recommendation Process]** Introduce a complete recommendation process in an e-commerce system, for example, when a user request comes in, what happens next? **[Bytedance Seed]**
46. **[Cross-Scenario Feature Transfer]** How can features be transferred from short videos to live streaming, and how can the objectives and features of external short videos and internal live streaming be connected? **[Bytedance]**
47. **[Ensemble Learning]** Why did you choose to ensemble two LightGBMs and DIN? **[JD]**
48. **[Migration to Generative Recommendation]** How can your project framework be migrated to the upstream of generative recommendation? **[Meituan]**
49. **[Combining SOTA with Recommendation]** In this field, what is the current SOTA approach? How can your research in this field be combined with recommendation? **[JD]**

**L5 Comprehensive and Cutting-Edge**


1. **[Transformer + MMoE Recommendation System]** Given Transformer and MMoE, how would you build a recommendation system? Please explain the core modules, data flow, and multi-task learning strategy. **[Alibaba]**
2. **[Multi-Modal Recommendation System Design]** Design a multi-modal recommendation system and explain its core modules and data flow. **[Bytedance]**
3. **[News Recommendation System Design]** Design a news recommendation system. What are the main factors to consider? **[Alibaba]**
4. **[End-to-End Recommendation]** Explore end-to-end modeling methods for recommendation systems, study how to unify recall and ranking, and achieve unified modeling, unified objectives, and unified optimization across stages. Further, for end-to-end generative recommendation, how would you design a multi-objective loss? **[Bytedance, Alibaba]**
## Search and Retrieval

**L3 Implementation and Application**

**Search and Retrieval**

1. What are the most core technologies in AI search positions? 「Tencent」
2. How does Sim search work, specifically? Including how to extract sub-sequences and how to combine the first and second stages? 「Meituan」
3. How are the embeddings generated in soft-search? 「Meituan」
4. What are the basic principles of sparse retrieval and dense retrieval? Why do we need to perform hybrid retrieval in actual systems? How do we combine the results of sparse and dense retrieval for ranking? Are you familiar with RRF? 「ByteDance, Meituan」
5. What is your understanding of the most fundamental difference between AI search and traditional search? 「Ant Group」
6. What is the difference between inverted index and forward index? 「Meituan」
7. What are some cutting-edge search and ranking algorithms? 「Baidu」
8. In your project, what are the core methods for query rewriting? How do you train BERT dual-tower query-doc matching, and where do the hard negative samples come from? 「ByteDance, Meituan」
9. During search, how does the query match with the vocabulary? 「Baidu」
10. In the process of retrieval optimization, how do you perform data preprocessing? Have you used any specific retrieval algorithms? 「Baidu」
11. Scenario Question: Which aspects of your solution can be applied to the WeChat search scenario? 「Tencent」
12. How will the paradigm of search and recommendation change in the era of large models? What is your view on the impact of generative search on traditional search and recommendation? 「ByteDance」
13. How do you retrieve the most similar URL from a billion-level URL set? 「Baidu」
14. In search, the vector retrieval of RAG can be affected by long-tail items. How would you mitigate this? 「JD」
15. What is the pipeline for search? 「Baidu」
16. Baidu's online retrieval architecture for advertisements 「Alibaba Tongyi」
17. Explain the principle of the BM25 algorithm, including its output range. 「Baidu, Meituan, Ant Group」

1. **[ANN Index Design]** For a multimodal retrieval service on Tencent Cloud that needs to handle a billion vectors, how would you design the underlying ANN index? 「Tencent」
2. **[Semantic Ambiguity Modeling]** How is semantic ambiguity (such as "apple" being both a brand and a fruit) typically modeled in the search pipeline? Follow-up: How do the two methods differ in performance on long-tail queries? 「JD, Meituan」

## Advertising Algorithms

**L2 Principle Understanding**

1. **[Advertising Business Metrics and Recommendation Advertising Comparison]**
   1. What is the formula for calculating the take rate (i.e., the commission ratio the advertising platform extracts from transactions)? What is the formula for calculating logistics costs? What are the revenue segments of the advertising business? What are the advantages of the product compared to competitors?
   2. Differences between recommendation systems and advertising systems: Please compare the differences between recommendation systems and advertising systems in terms of objectives, user intent, evaluation metrics, and business models. 「ByteDance, Alibaba Tongyi」

**L3 Implementation and Application**

1. **[External Advertising Features]** What features are used in the prediction model for external advertising? 「Alibaba」
2. **[External Advertising Budget]** How do you influence the budget for external advertising? 「Alibaba」
3. **[Advertising Pricing]** From your understanding, how is advertising priced? 「Baidu」
4. **[Affiliate Advertising Issues]** Typical issues in affiliate advertising 「Alibaba Tongyi」
5. **[Budget Allocation]** In the XX promotion project you mentioned, how are the budget and traffic allocated to different categories? 「JD」

**L4 Optimization and Diagnosis**

1. **[LTV Calculation]** How do you calculate the 365-day LTV of Douyin users to measure the revenue and cost of advertisements? (Considering users who have been registered for less than 365 days) 「ByteDance Seed」
2. **[Coupon Distribution Optimization]** Assuming Meituan's data is fully open, how would you optimize coupon distribution? 「JD」
3. **[Exposure Recovery Issue]** A product was initially normal but suddenly lost exposure due to a competitor's higher bid. After the competitor stopped bidding higher, it still couldn't get exposure. Explain the reason from a model perspective and propose a solution. 「Alibaba」
4. **[Affiliate Advertising Technology]** Advanced technologies in affiliate advertising 「Alibaba Tongyi」
5. **[Budget Smoothing]** Pacing algorithms (PID / LP) for 24-hour budget smoothing. 「Pinduoduo」

**L5 Comprehensive and Cutting-Edge**

1. **[Advertising Bidding and Pricing System]** Design an advertising bidding and pricing system, including the recall → coarse ranking → fine ranking → bidding → pacing process, and design algorithms to encourage DSPs to bid higher to optimize media platform revenue. 「ByteDance, Pinduoduo」

## User and Item Modeling

**L2 Principle Understanding**

1. **[ID Feature Processing]** How are ID features processed? 「Tencent」
2. **[Sequence Length Limitation]** What is the maximum length of a sequence? 「Meituan」
3. **[User Segmentation]** Is the user segmentation a separate path, or do different user segments have these same types? 「Tencent」
4. **[User Similarity Calculation]** How do you calculate user similarity? 「Baidu」
5. **[In-App and Out-of-App Features]** What features are available in-app and out-of-app? 「Alibaba」
6. **[Cross-Scenario User Behavior Differences]** What are the differences in user behavior across different scenarios? 「ByteDance」
7. **[Important Feature Identification]** Which features are more important? 「ByteDance」

**L3 Implementation and Application**

1. **[C-model Modeling Method]** How is the C-model modeled? 「ByteDance Seed」
2. **[Embedding Dimension Setting]** Have you considered how to set the embedding dimensions for important features? 「ByteDance」
3. **[Coupon Redemption Probability Prediction]** What is the business scenario for coupon redemption probability prediction? What is the relationship between coupon redemption probability and the discount amount, and the distribution time? 「JD」
4. **[Interest Weight Balancing]** How do you balance the weights of interests in different periods? 「ByteDance」
5. **[Dual-Tower Model Embedding]** How are embeddings done in a dual-tower model? 「ByteDance Seed」
6. **[Alternative to Item ID]** Why not use the item ID directly? 「Baidu」
7. **[Vertical Video Scoring Construction]** How is the scoring for vertical videos constructed? 「ByteDance」
8. **[Sequence Modeling Methods]** How is sequence modeling performed? What are the main methods for SID sequence modeling? In HSTU modeling, how do you utilize the exposure but not clicked behavior sequence? What other sequences are considered? Are the user behavior sequences deduplicated or not? How do you understand this choice? 「ByteDance, Meituan, Tencent, Ant Group」
9. **[Effectiveness Analysis of Sequence Modeling]** Why consider integrating a certain sequence into sequence modeling, and why is sequence modeling effective? 「Meituan」
10. **[Core Differences in Sequence Modeling for Search and Recommendation]** What are the core differences in user behavior sequence modeling for search and recommendation? 「Meituan」
11. **[Mining Product Trends from Search Data]** Have you ever used user search data to understand product trends? 「JD」
12. **[Feature Usage]** How do you use match-type features? 「ByteDance」
13. **[Feature Usage Restrictions]** Why can't we directly use cspuid as a feature? 「Meituan」
14. **[Feature Engineering Insights]** What are your insights into feature engineering in recommendation algorithms? 「ByteDance」
15. **[User Intent Recognition]** What do you think needs to be recognized in user intent recognition? 「Tencent」
16. **[Feature Extraction from User Behavior Sequence Data]** For user behavior sequence data (such as click streams and transaction sequences), what methods do you typically use for feature extraction and modeling? 「Ant Group」
17. **[Behavior Pattern Recognition]** How do you handle identical behavior patterns? 「Ant Group」
18. **[High-Dimensional Feature Handling]** What do you do if there are too many user features for a month? 「Ant Group」

**L4 Optimization and Diagnosis**

1. **[Dynamic Interest Adaptation]** If a user's interests are dynamically changing (for example, they previously liked a certain type of news, but now their interest has shifted to another type), how would you adjust the recommendation strategy to adapt to this change? 「Meituan」
2. **[Modeling for Initiator and Consumer Sides]** What are the approaches for modeling the initiator and consumer sides? 「ByteDance」
3. **[Graph Network Node Setting]** The construction and node setting of graph networks (specific node settings in business scenarios were discussed in detail). 「Baidu」
4. **[Handling External Domain Information Bias]** Will introducing external domain information lead to significant overestimation in the current scenario? 「Alibaba」
5. **[Handling Large Impulse Phenomena in Sequence Modeling]** How do you handle large impulse phenomena in sequence modeling (e.g., the Fukushima earthquake, which may occur only once)? 「JD」
6. **[Handling Exposure-Click Bias]** How do you consider biases, such as low exposure but high click rate or high exposure and high click rate? 「Ant Group」
7. **[Handling Sample Bias]** In your internship, the samples used for recommendation were all produced by the old model. This can introduce bias when training a new model. How do you solve this? 「Tencent」
8. **[Feature Fusion for Live Streaming and Short Videos]** How do you fuse and interact features from live streaming and short videos? 「ByteDance」
9. **[User Classification Modeling in Insurance Context]** In an insurance context, if you have a user's health status and a series of historical orders, how would you input this into a classification model to determine if the user is healthy? 「Ant Group」
10. **[Designing Long-Term User Memory in E-commerce]**
    - If you were to design long-term memory for user purchase, click, and interest information in an e-commerce scenario, what ideas do you have?
11. **[Handling Noise in User Behavior Sequences]** In i2i, user behavior sequences may not always reflect user interests. How do you handle this? For example, in i2i, each behavior item is used as a trigger for recall, but not every item reflects user interests. How do you address this? 「Alibaba」
12. **[Handling Cross-Scenario Behavior Sequences]** If historical behaviors come from different scenarios, should they be split into different sequences or placed in sideinfo? If placed in sideinfo, how do you handle behaviors from different scenarios? 「ByteDance」
13. **[Cross-Domain Modeling Methods]** What are some methods for cross-domain modeling? 「Alibaba」
14. **[Optimizing Rider Order Allocation]**
    - If there are enough riders in an area but the order allocation is uneven (some riders are idle while others are overloaded), how would you optimize this?
15. **[Estimating Rider Speed Decay in Adverse Weather]**
    - How do you estimate the speed decay of riders in adverse weather conditions?
16. **[Balancing High-Activity User Requests]**
    - Besides weighting by sample size, what other methods can be used to balance excessive requests from high-activity users? 「ByteDance」
**L5 Comprehensive and Frontier**

1. **Cross-Business Joint Modeling** In ecosystems like Ant, how can data from different businesses (such as payments, credit, and wealth management) be used for joint risk control modeling? 「Ant Group」

## Cold Start and Diversity

**L1 Basic Understanding**

1. **Cold Start Concept** Definition and understanding of the cold start problem: 1. How is cold start (cold start) defined? It usually refers to the challenge of a recommendation system being unable to effectively personalize recommendations when new users, new items, or new systems lack historical data. 2. How do you understand the cold start problem? It includes user cold start, item cold start, and system cold start. Common solutions include using demographic information, content features, hybrid recommendations, and exploration and exploitation strategies. 「Tencent, Alibaba」

**L2 Principle Understanding**

1. **Cold Start** Cold start problem: 1. Why can it alleviate the cold start of items? 2. Is it cold start or sliding? 3. How can user registration information be used for initial recommendations? 「ByteDance, Tencent, Alibaba」

**L3 Implementation and Application**

1. **Cold Start** Cold start problem: 1. Does your project have methods to address item cold start? 2. How do you handle cold start on the user and item sides? 3. To quickly attract new users when they first use the app, what recommendation strategies would you design? What points should be considered in model design? 4. In e-commerce scenarios, how can cold start be quickly addressed? 5. How do you iterate when encountering new categories? 6. How do you solve user cold start? 「ByteDance Seed, ByteDance, Pinduoduo, Baidu, Tencent」
2. **High Heat Sample Suppression** How do you suppress high heat samples? 「Alibaba」

**L4 Optimization and Diagnosis**

1. **Cold Start Data Sources and Optimization** Before the system goes live and before it gets labels, where do these data come from? How do you optimize unseen corner cases? 「Alibaba」
2. **Insufficient Diversity Analysis** If users provide feedback after the recommendation system goes live saying "the recommended content is all similar," how would you analyze and improve this? 「Baidu」
3. **Multimodal Cold Start** How do you think the "cold start" problem in e-commerce search can be solved using multimodal models? 「JD」
4. **Exploration and Exploitation Balance** How do you balance exploration and exploitation in recommendation systems? 「Baidu」
5. **New User Cold Start** New user cold start: group profiling + bandit exploration + meta-learning 「Pinduoduo」

## Metrics and Experiments

**L1 Basic Understanding**

1. **IPV Metric** What is the IPV metric? 「Ant Group」

**L2 Principle Understanding**

1. **Bubble Rate** How is bubble rate calculated? 「ByteDance Seed」
2. **Recall Metrics** How are hitrate and recall calculated? What are the numerator and denominator? Why choose Recall@10? 「Baidu, Tencent」
3. **Ranking Model Metrics** What metrics are important for ranking models? What metrics are used online and offline for fine-ranking models? 「ByteDance, Meituan」
4. **Recommendation Optimization Goals** What are the current optimization goals for recommendation systems? 「ByteDance」
5. **Recommendation Correctness** How do you determine the correctness of recommendations (e.g., whether recommended items truly meet user needs)? 「Tencent」
6. **Search and Recommendation Business Metrics** What metrics can be used for search and recommendation business? 「ByteDance」
7. **Model AUC Differences** What are the differences in AUC between these two models during testing (none, AUC is a ranking metric)? 「Baidu」
8. **Offline Metrics** What metrics are typically examined offline? 「Meituan」
9. **Online Metrics and Samples** What metrics are generally examined online, and how are samples identified? 「Meituan」

**L3 Implementation and Application**

1. **AUC and GAUC** Explain the meanings, definitions, calculation methods, and granularities of AUC, GAUC, UAUC, and COPC metrics (AUC is sample-level, GAUC is user-level). Why can AUC be used to evaluate ranking tasks? What does AUC describe in recommendation systems? Why is AUC still used at launch when GAUC performs so well? What is the difference between calculating AUC by requestID and globally? Why should GAUC metrics be monitored? Have you considered GAUC evaluation? What problems can arise with GAUC when positive samples are sparse? When is GAUC less effective than AUC? Explain why recommendation scenarios focus more on GAUC, the significance of AUC in recommendation systems, and the differences between AUC and GAUC. Can AUC at the user level accurately measure recommendation systems? If not, what are better metrics? Explain AUC and UAUC, and whether there is a seesaw effect between AUC and UAUC. How can this be addressed? Is AUC monitored online? Why? How is GAUC designed in your project? Are there more reasonable design methods? Does multiplying the prediction value by a weight change the AUC value? What about GAUC? 「JD, ByteDance, Pinduoduo, Meituan, Ant Group, Alibaba」
2. **CTR and IPV Relationship** Is there a connection between CTR improvement and IPV decline? 「Ant Group」
3. **GAUC Calculation** Code implementation: GAUC calculation at the request level 「ByteDance」
4. **Playback Speed and Completion Rate** In video completion rate tasks, does the user's playback speed affect the completion rate? 「ByteDance」
5. **Recall Metrics** How is recall hit rate calculated, and how do you identify missed items? 「Tencent」
6. **Live Streaming Metrics** What metrics do you pay attention to in live streaming for sales? Besides feedback in the comment section, what other data do you monitor? 「JD」
7. **Lane Change Scenario Metrics** What are the special metrics in lane change scenarios? 「Baidu」
8. **Ranking Metrics Implementation** How do you implement the metrics for ranking results? 「Tencent」
9. **Offline and Online Metrics Correspondence** How much does offline growth correspond to online metrics growth, and which online metrics are monitored? 「Meituan」
10. **Predicting GMV and New Users** Why is the predicted GMV not calculated for new users? 「Baidu」

**L4 Optimization and Diagnosis**

1. **Inconsistency Between AUC and GMV** If online AUC remains stable but GMV drops by 3%, how would you investigate this? 「Pinduoduo」
2. **Onerec Cost** What is the cost of deploying the onerec paradigm? 「ByteDance」
3. **Uplift Model and Randomized Trials** What should be considered when using uplift models, and what should be considered in randomized trials? 「Tencent」
4. **AUC Decline for Specific User Groups** If AUC declines for specific user groups, what should be done? 「ByteDance」
5. **Quantifying Diversity** How is "diversity" quantified in information flow recommendations? 「ByteDance」
6. **Contradiction Between Completion Rate and CTR** In online A/B testing, if the completion rate improves but CTR declines, have you considered the relevant issues? 「ByteDance」
7. **Negative Impact of New Features** What could be the reasons for a negative impact or no impact after adding new features? 「ByteDance」
8. **Retention Curve Correction** Issues related to correcting user retention curves 「Alibaba」
9. **Inconsistency Between Offline and Online** How do you handle inconsistencies between offline and online models? 「Alibaba」
10. **Offline Improvement, Online Negative** What are the reasons for offline improvements but online metrics being flat or negative? 「Meituan」

## Other Search and Recommendation

**L2 Principle Understanding**

1. **Learning Path for Recommendation Systems** As a fresh graduate, how do you plan to learn recommendation system-related technologies? 「Tencent」

**L3 Implementation and Application**

1. **Challenges in Recommendation Algorithm Engineer Work** What do you think are the more difficult aspects of working as a recommendation algorithm engineer? 「Pinduoduo」

**L4 Optimization and Diagnosis**

1. **LLM and Search and Recommendation Integration** With the current integration of LLMs in search and recommendation, please share your thoughts or related experiences. 「Baidu」

# AI Systems and Training Inference Engineering

## Distributed Training

**L0 Context Insufficiency (Difficulty to be Determined)**

**Context Insufficiency**

1. Need to analyze inside, mentioned things like instruction bubbles, how scheduling is done, etc. 「Tencent」
2. What can be frozen? 「Meituan」
3. What is its relationship with Megatron/FSDP? 「Ant Group」

**L1 Basic Understanding**

1. **SFT Training Resource Allocation** How many cards were used for SFT training? How long did it take? How many cards were used for training 20m data? 「JD, Pinduoduo, Meituan, Ant Group」
2. **Overview of Parallelization Methods** Please explain the concepts of DP (data parallelism), TP (tensor parallelism), and PP (pipeline parallelism), and focus on the principles of DP. Additionally, can the three parallelization methods be used together? 「Baidu, Tencent Huyuan」
3. **Mixed Precision Training Concept** What is mixed precision training? 「JD, Alibaba」
4. **Routing Concept** What does routing mean? 「Alibaba」
**L2 Principle Understanding**


1. 【3D Parallel Applicability】Is 3D parallel suitable for ordinary users? 「Tencent Hunyuan」
2. 【AllReduce Algorithm and Application】Explain the AllReduce algorithm and its application in distributed training. 「Ant Group」
3. 【BatchSize Selection】How to choose the BatchSize? 「Baidu Wenxin」
4. 【DDP Principle】What distributed training method do you use, and then introduce DDP. 「Baidu」
5. 【DP and PP Relationship】Are DP and PP mutually exclusive? 「Alibaba Tongyi」
6. 【FSDP and ZeRO】Which stages of ZeRO does FSDP implement? Introduce FSDP and explain ZeRO. 「Tencent, Ant Group, Alibaba」
7. 【GPU Resource Configuration】How is the training GPU resource configuration? 「Tencent」
8. 【LoRA Training Resources】How many cards did you use for LoRA? 「Meituan」
9. 【Megatron Evaluation】Is Megatron good? 「Ant Group」
10. 【Micro-Batch and Global Batch】What are the differences between Micro-Batch (MB) and GlobalBatch (GB)? 「Alibaba Tongyi」
11. 【Offload Attribution】Is Offload used in Megatron or ZeRO? 「Alibaba Tongyi」
12. 【Tensor Parallel vs Data Parallel】Explain the differences between Tensor parallel and Data parallel. 「Ant Group」
13. 【torchrun】What is torchrun used for? 「Alibaba Tongyi」
14. 【TT and TP Concepts】What are TT and TP in large model training? 「JD」
15. 【verl Framework】What is verl? 「Ant Group」
16. 【Large Model Parallelization Methods】What are some large model acceleration methods, such as data parallel, model parallel, sequence parallel? Briefly introduce some large model parallelization methods you know. 「Byte Seed」
17. 【Parallelization Motivation】Why do we need parallelization/parallel strategies? 「Byte Seed, ByteDance」
18. 【Parallel Training Speed】Parallel training speed. 「Tencent Hunyuan」
19. 【Batch Data Characteristics】What characteristics of data can be batch processed? 「Byte Seed」
20. 【Data Parallel Principle and Pros/Cons】Explain the working principle of Data Parallelism and its advantages and disadvantages. 「Ant Group」
21. 【Data Volume Expansion Strategy】What to do if the data volume increases? 「ByteDance」
22. 【Gradient Accumulation Principle】What is the principle of gradient accumulation? 「Alibaba」
23. 【Pipeline Parallel Bubble】What is a bubble in pipeline parallel? 「Byte Seed」
24. 【Pipeline Parallel Communication Content】What is the communication content in pipeline parallel? 「Byte Seed」
25. 【Pipeline Parallel Communication Primitives】Which communication primitives are used in pipeline parallel? 「Byte Seed」
26. 【Mixed Precision Computing】Please explain mixed precision computing in AI-HPC. 「Baidu, Tencent」
27. 【Training Framework Selection】What training framework and method do you use to train models? 「JD」
28. 【Scheduling Methods】What are scheduling methods? 「ByteDance」
29. 【Communication Primitives】What are communication primitives? What are the collective communication primitives? 「Byte Seed」

**L3 Implementation and Application**


1. 【Adapter Weight Merging Gradient Explosion】Did you encounter gradient explosion when merging adapter weights? 「Meituan」
2. 【AllReduce Algorithm Comparison】The bandwidth and latency differences between Ring AllReduce and Tree AllReduce in NCCL/MCCL collective communication. 「Tencent Hunyuan」
3. 【AllReduce Communication Volume Calculation】With 4 cards, the data is divided into 4 parts, each card has one part. If the communication volume for one communication is x, how much communication volume is needed to perform one All Reduce operation? 「Alibaba」
4. 【ColossalAI Parallel Dimensions】ColossalAI has 1D/2D/2.5D/3D, what is the situation? 「Tencent Hunyuan」
5. 【Colossal Design Motivation】Why did Colossal implement these features? 「Byte Seed」
6. 【CPU-GPU Communication Bottleneck and Optimization】How is the communication bottleneck between CPU and GPU generated in distributed AI training? What are some optimization methods (such as NCCL, RDMA) to reduce communication overhead? 「Baidu」
7. 【DDP Communication Optimization】How do gradient buckets and overlap in DDP typically hide communication overhead? 「ByteDance」
8. 【DDP Communication Modes】What are the communication processes for centralized DDP and P2P? Please describe the procedures and differences of the two communication modes in detail. 「Byte Seed」
9. 【DeepSpeed Overview and Troubleshooting】Introduce DeepSpeed, DDP, and FlashAttention. Do you know DeepSpeed and Megatron? Are you familiar with DeepSpeed? Explain the key configuration parameters of DeepSpeed and their meanings. If multi-machine training fails, what are the DeepSpeed configuration issues? 「JD, ByteDance, Tencent Hunyuan, Alibaba, Alibaba Tongyi」
10. 【DP Parallel Load Balancing】In distributed deployment, if DP parallel is used and only rank0 has a high load, how do you handle it? Please analyze the DP parallel load balancing problem and solutions. 「Alibaba」
11. 【EP Parallel Head Splitting】Is the work done on a single card or multiple cards? If multiple cards, have you considered the head splitting problem in EP parallel? 「Tencent」
12. 【EP Communication Operations】EP's dispatch and combine. 「Alibaba」
13. 【Expert Parallel Implementation】How is EP implemented? How is expert parallel done in MoE? 「Meituan, Tencent」
14. 【FSDP Version Comparison】What are the differences between FSDP2 and FSDP1? 「Alibaba」
15. 【Gang Scheduling】The necessity of Gang Scheduling in AI training scenarios. 「Tencent」
16. 【LLM Training Experience】How many resources did you use for LLM training, what parallel method, how long did you train, what parameters did you adjust, and did you encounter any problems during training? 「Tencent」
17. 【LoRA Fine-Tuning vs Full Parameter Fine-Tuning】How do you perform LoRA fine-tuning and full parameter fine-tuning in multi-machine multi-card training? What is the principle of LoRA, common hyperparameters (R, alpha), and which layers are used? 「ByteDance」
18. 【Megatron-LM Model Parallel】The implementation principle of model parallel in Megatron-LM: Explain the Column Parallel and Row Parallel matrix partitioning strategies (horizontal and vertical slicing) and how operator slicing is performed. 「Byte Seed, Tencent, Tencent Hunyuan, Alibaba Tongyi」
19. 【Micro-Batch/Gradient Accumulation/Global Batch Differences】Please distinguish between micro-batch, gradient accumulation, and global batch. What do they each affect? Explain the concepts and impacts of the three in detail. 「ByteDance」
20. 【MMCN vs TokenMixer Training Speed Comparison】With the same parameter volume, are there differences in training speed between MMCN and tokenmixer? How about the sample size and resource quantity? 「Tencent」
21. 【MoE Communication Methods】How is communication performed during MoE parallelization, and what are the different communication methods? 「Tencent」
22. 【NeMoCurator Deduplication】Why does NeMoCurator deduplication require multi-machine multi-card? Explain the reasons for the multi-machine multi-card requirement in NeMoCurator deduplication. 「Tencent」
23. 【PD Separation】Do you understand PD separation? Explain the concept of PD separation and its role in distributed training. 「Baidu」
24. 【PP Micro-Batch Allocation】How should MB be allocated when PP=2? 「Alibaba Tongyi」
25. 【PP Bubble Comparison】Which has more bubbles, PP=4 or PP=2? 「Alibaba Tongyi」
26. 【RL Resources and Parameters Relationship】What is the relationship between the number of rollouts, batch size, and computational resources (number of cards)? 「Ant Group」
27. 【SFT Parameter Size and GPU Utilization Calculation】Calculate the parameter size of the model's SFT and GPU utilization. 「Tencent」
28. 【Swift Parameter Settings】How did you set the swift parameters? With 2 nodes, how did you distribute your training parameters? Explain the swift parameter setting method and multi-node distribution strategy. 「Meituan」
29. 【Work Stealing】What is work stealing? Explain the concept of work stealing and its application in distributed training. 「Baidu」
30. 【ZeRO Optimizer Stages】What are the three stages of DeepSpeed ZeRO (ZeRO-1, ZeRO-2, ZeRO-3)? Explain the memory optimization principles and communication overhead of each stage, and analyze whether the parameter allocation per card is the same in a single machine with 8 cards and two machines with 16 cards, and why. 「JD, Byte Seed, Baidu, Meituan, Tencent, Tencent Hunyuan, Alibaba, Alibaba Tongyi」
31. 【ZeRO Optimization Techniques】ZeRO optimization techniques: What are the core differences between ZeRO-1, ZeRO-2, and ZeRO-3? What parameters are split in each? How to reduce memory usage? Which scheme to choose when memory is limited? What optimizations did ZeRO-2 and ZeRO-3 make? What parallel strategies do they use? What parameters do Stage 1, 2, and 3 optimize in the ZeRO mechanism? What are the stages of ZeRO? Introduce the principles and usage of DeepSpeed, including the differences between ZeRO-1, ZeRO-2, and ZeRO-3, and when FSDP is better? How does ZeRO obtain parameters from other machines during parallel computation? Why not ZeRO-2? How is ZeRO specifically implemented? 「JD, ByteDance, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
32. 【ZeRO Optimization Strategy】Describe the ZeRO optimization strategy of DeepSpeed and the differences between each stage. What does ZeRO-1, ZeRO-2, and ZeRO-3 optimize? What are the use cases and pitfalls of ZeRO-Offload? How to set the zero-stage? 「ByteDance, Meituan, Tencent, Alibaba Tongyi」
33. 【Optimizer Differences in Single-Machine vs Distributed Training】Do you understand the differences in the working principles of optimizers in single-machine and distributed training? Analyze the differences in optimizers between single-machine and distributed training. 「ByteDance」
34. 【Distributed Training Troubleshooting】What to do if distributed training gets stuck? List the steps and methods for troubleshooting distributed training issues. 「Meituan」
35. 【Single-Machine vs Multi-Machine Training Differences】Have you worked with single-machine single-card, single-machine multi-card, and multi-machine multi-card before? Analyze the differences between them in detail. 「Alibaba」
36. 【Parameter Server vs All-Reduce Comparison】What are the characteristics of the parameter server (Parameter Server) and All-Reduce synchronization modes in distributed machine learning? What situations are they suitable for? 「Ant Group」
37. 【Synchronous and Asynchronous Updates】How to handle synchronous and asynchronous updates in distributed training? 「Ant Group」
38. 【Multi-Card Communication Technology】Communication issues and overall understanding in multi-machine multi-card distributed training. Multi-card coordination, inter-card communication, NVLink, RDMA? 「Alibaba」
39. 【Multi-Machine Training Efficiency】Why is multi-machine training less efficient than single-machine training? Analyze the reasons for the low efficiency of multi-machine training. 「Tencent Hunyuan」
40. 【Parallel Strategies and Algorithms】Explain the differences and application scenarios of data parallel (DDP), tensor parallel (TP), pipeline parallel (PP), and sequence parallel (SP). Discuss some parallel training algorithms, such as data parallel, pipeline parallel, tensor parallel, and ZeRO. (Follow-up) How is GPU usage distributed and parallel processing done? Besides 3D parallel, are there other ways to train large models? What additional parallel training methods can be added? 「Byte Seed, ByteDance, Tencent, Tencent Hunyuan」
41. 【Parallel Strategy Differences and Deployment Practices】Differences between data parallel, model parallel, and pipeline parallel in distributed training. How is Alibaba's large model training deployed? Analyze the differences between the three parallel strategies and Alibaba's large model deployment practices. 「Alibaba Tongyi」
42. 【Parallel Strategy Principles and Adjustments】Principles and usage scenarios of DP, PP, and TP. How to adjust each stage? 「Tencent」
43. 【Parallel Strategy Concepts and Implementation】What are DP, TP, PP, and EP, and how are they implemented in vllm? 「Byte Seed」
44. 【Tensor Parallel Node Placement】Why is TP usually placed within a node? Analyze the reasons for placing tensor parallel within a node. 「Alibaba Tongyi」
45. 【Tensor Parallel Communication Overhead】Why might increasing TP lead to slower training? Where does the communication overhead in TP come from? 「ByteDance」
46. 【Tensor Parallel Communication Frequency】How many times does allreduce occur in TP? Analyze the relationship between communication frequency in tensor parallel and model structure. 「Alibaba」
47. 【Naive Parallel to Megatron Pipeline Parallel】Explain the principle of the pipeline parallel strategy from naive parallel to Megatron. Describe the evolution and principles of the pipeline parallel strategy in detail. 「Byte Seed」
48. 【Pipeline Parallel Parameter Adjustment】What parameters in PP can be adjusted, and how do they affect the results? 「Baidu」
49. 【Pipeline Parallel Ideal Time and Bubble Rate Formula】What are the formulas for calculating the ideal training time and bubble rate in pipeline parallel? 「Byte Seed」
50. 【Pipeline Parallel Bubble】Why do bubbles occur in pipeline parallel? Explain the reasons and impacts of bubbles in pipeline parallel. 「Byte Seed」
51. 【Mixed Precision Training】How is mixed precision training implemented, and what are the common precisions? 「Alibaba」
52. 【Automatic Parallelization】What is automatic parallelization? Why use automatic parallelization? Explain the concept and advantages of automatic parallelization. 「Byte Seed」
53. 【Training Optimization Methods】Besides DeepSpeed, have you used any other optimization methods? Besides the ones mentioned, what other model training and inference optimization methods do you know (DeepSpeed, data parallel, tensor parallel, pipeline parallel)? 「ByteDance, Tencent」
54. 【Training Efficiency Optimization】How to improve the training efficiency of large models (from the perspective of time and resources)? How to improve efficiency when the data volume is large; how many computational resources (how many cards) are involved, and if parallel computing is involved, how to improve efficiency; if there are N cards with sufficient memory, how to speed up training? What optimization schemes can you think of for large model training? 「Baidu, Tencent, Tencent Hunyuan, Alibaba」
55. 【Training Time Estimation】How long does it take to iterate a model, how many hours of training data, how many model parameters, and what cards are used? 「Meituan」
56. 【Training Speed Optimization】If you find the training speed is very slow, what aspects should you consider to improve the speed? 「Alibaba」
57. 【Resource Isolation】How do you implement resource isolation? 「Tencent」
58. 【Communication Bottleneck】Communication bottleneck in AI-HPC. 「Baidu」
59. 【Collective Communication and Overhead】What are the communication operations (reduce, gather, overhead considerations) and the communication overhead ratio? How significant is the additional overhead? 「Byte Seed, Tencent」
**L4 Optimization and Diagnostics**


1. **3D Parallel Design**  
   How to design 3D parallelism (DP, PP, TP) for model training? Assuming there are many 8-card A100 nodes (DGX A100), how would you apply the 3D parallel strategy? How do you allocate DP, PP, and TP? 「ByteDance, Tencent Hún Yuán, Alibaba Tongyi」
2. **Comparison of AI Schedulers**  
   What are the differences and applicable scenarios of the Volcano and Kueue schedulers in AI workload queuing and preemption strategies? 「Tencent Hún Yuán」
3. **Comparison of ColossalAI**  
   How does ColossalAI compare with DS/Megatron in terms of details? 「ByteDance Seed」
4. **FSDP vs HSDP Communication Comparison**  
   If training a 70B model on 4 machines with 32 cards H200, switching from FSDP to HSDP, how much would the communication time be reduced? 「ByteDance」
5. **FSDP vs Megatron**  
   FSDP vs Megatron? Why choose FSDP over Megatron? Why choose Megatron over FSDP? 「Ant Group」
6. **Comparison of FSDP and ZeRO-3**  
   If both aim to "break down the memory issue," how would you compare FSDP and ZeRO-3? 「ByteDance」
7. **GPU Affinity and Topology-Aware Scheduling**  
   How is GPU affinity scheduling implemented, and what are the core challenges of topology-aware scheduling? 「Tencent」
8. **GRPO Training Acceleration**  
   When using a framework to train GRPO, have you made any optimizations specifically for training acceleration? 「Alibaba」
9. **K8s Gang Scheduling**  
   When deploying large model training on K8s, how can you use Gang Scheduling to solve Pod scheduling deadlocks or resource fragmentation? 「Tencent Hún Yuán」
10. **MCCL Optimization Sharing Preparation**  
    If you were asked to give a presentation on the optimization of the Moore Threads GPU communication library MCCL, how would you prepare the content? 「Tencent Hún Yuán」
11. **Megatron and DeepSpeed Source Code**  
    Have you read the source code of Megatron and DeepSpeed? 「Tencent」
12. **MoE Expert Death Detection**  
    Expert death detection? 「Baidu」
13. **NCCL Communication Optimization**  
    How to optimize NCCL communication to avoid it becoming a bottleneck between GPUs? 「Tencent」
14. **Pipeline Active Analysis**  
    Why is it important to look at fp32 pipeline active and bf16 pipeline active? 「Alibaba」
15. **Distributed Scheduling in RL**  
    How to distribute scheduling for rollouts and actor updates in RL training? 「ByteDance」
16. **Comparison of RL Training Frameworks**  
    What are the differences between Verl, AReaL, and OpenRLHF? How do frameworks like Verl/Ray organize distributed RL? 「ByteDance, Ant Group」
17. **TP/PP/DP Parallelism**  
    What are the differences and considerations for TP, PP, and DP parallelism? Given 8 nodes, each with 8 cards and 80GB H100, how would you make the first version of the topology division for training a 70B model? 「ByteDance, Tencent Hún Yuán」
18. **Transformer Training Acceleration**  
    What are some works to reduce the time complexity of Transformer training? 「ByteDance」
19. **VeRL Code**  
    Have you read the code implementation of VeRL? What are the core modules? 「ByteDance」
20. **ZeRO-3 Communication Primitives**  
    In ZeRO-3, please provide a detailed introduction to the communication primitives (All-Gather, Reduce-Scatter, All-Reduce). 「Alibaba Tongyi」
21. **ZeRO and 3D Parallelism**  
    With the ZeRO series, why is 3D parallelism still needed? 「Tencent Hún Yuán」
22. **Scaling from Single-Machine to Distributed**  
    If you need to scale a single-machine training model to distributed training, how would you design it? 「JD」
23. **Communication Cost Optimization for Multimodal Large Models**  
    How to handle communication costs between multiple machines and cards when training multimodal large models in a distributed environment? 「Tencent」
24. **Parallel Strategy Design for Large Models**  
    How to design a parallel strategy for training a 70B model on 64 cards? Please provide specific configurations and explain how to answer this question most safely in an interview. 「Alibaba Tongyi」
25. **Cost Optimization for Large Model Training**  
    How to optimize the cost of training large models? How to train large models with limited resources? 「Ant Group」
26. **Large-Scale AI Infrastructure Project**  
    Describe in detail a thousand-card level or large-scale AI training/inference infrastructure project you have been involved in. 「Tencent Hún Yuán」
27. **Experience with Large-Scale Training**  
    Describe the largest training task you have been involved in, and the challenges you encountered. 「Ant Group」
28. **Asynchronous Checkpointing**  
    How to design asynchronous checkpointing to reduce storage I/O blocking during training due to node failures? 「Tencent Hún Yuán」
29. **Asynchronous Training Staleness**  
    Full async staleness? What problems can fully asynchronous training bring? 「ByteDance, Alibaba」
30. **Elastic Fault Tolerance and Automatic Restart**  
    Elastic fault tolerance and automatic restart mechanisms. 「Tencent Hún Yuán」
31. **Resource Utilization for Fine-Tuning Large Models**  
    How to efficiently utilize computing resources when fine-tuning large parameter models? 「Ant Group」
32. **Fault Recovery**  
    Fault recovery strategies for AI workloads, and how to quickly recover from a failed training job? 「Tencent」
33. **Architecture and MFU**  
    Why does this architecture improve MFU? 「Tencent」
34. **Gradient Sharding and Ring Communication Implementation**  
    Implement by hand: In a multi-GPU environment, use gradient sharding and ring communication to optimize transmission efficiency. 「ByteDance」
35. **Comparison and Selection of Model Parallelism, Tensor Parallelism, and Pipeline Parallelism**  
    Please compare the technical principles of "model parallelism," "tensor parallelism," and "pipeline parallelism" as three memory optimization schemes, and explain the selection logic for single-node multi-card and multi-node multi-card scenarios. 「Tencent」
36. **Optimization of PP Bubble**  
    How to optimize PP bubble? Introduce the principle of Pipeline Parallelism (PP) and how to solve the bubble problem. Provide the formula for calculating the bubble (bubble). 「ByteDance Seed, Alibaba Tongyi」
37. **Strategy Transfer**  
    When transferring strategies between a research model and a target model with different parameter sizes, Dense/MoE structures, and training stages, what should you pay attention to? 「ByteDance」
38. **Initial Allocation of Computational Budget**  
    Given a fixed training computational budget, how would you make the first allocation between "model parameter size," "training token count," and "training steps"? 「ByteDance」
39. **Federated Learning**  
    Please explain the application of federated learning in audio and video privacy protection. 「ByteDance」
40. **Training Pipeline Design**  
    How would you design the training pipeline? 「ByteDance Seed」
41. **Training Data Storage Solutions**  
    In terms of storage, how to choose between object storage + Ceph and parallel file systems like Lustre/GPFS for training data loading, and how to implement cache acceleration? 「Tencent Hún Yuán」
42. **Scheduling Strategies**  
    How are scheduling strategies implemented? How to design them, and are there any fallbacks for anomalies? 「Alibaba」
43. **Communication Bandwidth Troubleshooting**  
    When the communication bandwidth between multiple machines and cards is lower than expected, what is the troubleshooting approach from aspects such as NIC binding, NUMA, QP count, and MCCL_DEBUG? 「Tencent Hún Yuán」
44. **Communication Operators and Strategy Selection**  
    In AI training scenarios, distributed training often faces communication bottlenecks. Please explain the differences in the application scenarios of the three core communication operators: AllReduce, Broadcast, and ReduceScatter, and analyze how to choose a communication strategy to reduce latency and increase throughput in the training of a large model with hundreds of billions of parameters? 「Tencent」
45. **Long-Context Training**  
    If the context is extended to 1000K, how would you estimate the computational resources required for training? What aspects need to be addressed to train a model to a 1000K context length, and what are the challenges? 「Tencent」

**L5 Comprehensive and Advanced**


1. **AI-HPC Trends**  
   What are the future trends in AI-HPC? 「Baidu」
2. **AI Infrastructure Development Directions**  
   What do you think are the future development directions of AI Infrastructure? 「Ant Group」
3. **Combining LibTorch Java and Flink**  
   How to develop a training framework using LibTorch Java bindings, leveraging Java's multithreading mechanism and Flink's distributed computing to improve model training efficiency? How to implement incremental model training using LibTorch Java bindings, combining Flink's incremental data processing and Spring AI to speed up training iterations? How to ensure training data consistency through Flink's state management while using LibTorch Java bindings, and leverage Java's reliability advantages? 「Alibaba」
4. **RS Solution Design**  
   Given 3M images and videos, and only 16 cards, design an RS solution. 「Tencent」
5. **Building a Thousand-Card Cluster**  
   We are building a thousand-card cluster from scratch for large model training. What aspects would you consider, and what pitfalls might you encounter? 「Meituan」
6. **Designing a Multi-Tenant ML Training Platform**  
   Design a multi-tenant ML training platform. Based on your project architecture design experience, how would you lead the design of a multi-tenant thousand-card AI training platform? 「Tencent Hún Yuán, Ant Group」
7. **Stability and SLA for Large-Scale AI Clusters**  
   How to ensure the stability and SLA of large-scale AI clusters? 「Tencent」
8. **Bottlenecks and Optimization in Large-Scale RLHF Training**  
   Please explain the technical bottlenecks and optimization strategies that may be encountered in large-scale RLHF training in a distributed training environment. 「Ant Group」
9. **Designing a Large-Scale Distributed Training System**  
   How to design a large-scale distributed training system? If you need to design a distributed training framework that supports large-scale model training, what key factors would you consider? 「JD, Ant Group」
10. **Designing an Efficient AI Training Task Scheduling System**  
    How to design an efficient AI training task scheduling system to maximize resource utilization? 「JD」
11. **Load Balancing Scheduling**  
    Resource scheduling for AI training tasks often faces the "load imbalance" problem (e.g., some GPUs have 90% utilization, while others have only 30%). Please analyze common reasons for load imbalance (e.g., task splitting, data skew, communication waiting), and explain how to design scheduling algorithms (e.g., dynamic task migration, load prediction) for optimization. 「Tencent」
12. **Cross-Region AI Training**  
    How to manage multiple clusters and implement cross-region AI training? Explain the bandwidth latency and data synchronization consistency issues faced. 「Tencent, Tencent Hún Yuán」
## Parallel Strategies

**L2 Principle Understanding**


1. **[Parallel Strategies]** What parallel strategies do you understand? Explain the differences between tensor parallelism and pipeline parallelism. Additionally, how do multi-head and multi-batch parallelism work? Heads and batches are independent, so they can be processed in parallel and then concatenated. Are you familiar with CP? **「ByteDance, Tencent, Alibaba」**

**L3 Implementation and Application**


1. **[Parallel Strategy Selection]** What are the use cases for parallel strategies TP, PP, and SP, and how do you choose them? How do you select distributed strategies like TP/PP during training? **「ByteDance, Alibaba」**

**L4 Optimization and Diagnosis**


1. **[MoE Parallelism]** Implement MoE parallel processing from scratch. **「Alibaba Tongyi」**
2. **[Parallel Strategy Optimization]** What optimization techniques can be used to address the VRAM bottleneck during multimodal inference? **「Tencent」**
3. **[Parallel Communication Primitives]** Write an algorithm to implement a simple model parallel communication primitive. **「Tencent」**
4. **[Pipeline Parallelism Implementation]** Write a pipeline parallel strategy to deploy model layers across multiple devices and overlap computation and communication. **「ByteDance」**
5. **[Hybrid Engine and Auto Mapping]** Explain the principles of `hybridengine` and `auto mapping` in Verl. What is the most innovative aspect? **「Tencent」**

## VRAM and Training Optimization

**L0 Context Insufficiency (Difficulty to be Determined)**

**Context Insufficiency**

1. Is the memory usage high? **「Meituan」**
2. How does VRAM optimization help? **「ByteDance」**
3. VRAM OOM? **「JD.com」**

**L2 Principle Understanding**


1. **[CPU Offloading]** Which part of the computation is primarily offloaded to the CPU? **「Alibaba Tongyi」**
2. **[Parameter Calculation]** Given `bsz`, `seq_len`, `dim`, and `head`, how many parameters are there, and which parameters are they related to? **「JD.com」**
3. **[Batch Size Impact]** What are the effects of increasing the batch size? **「Alibaba」**
4. **[VRAM Monitoring]** Is the VRAM usage shown by `nvidia-smi` reliable? **「Alibaba」**
5. **[Gradient Checkpointing]** What is the essence of activation checkpointing? **「ByteDance」**
6. **[Gradient Accumulation]** What is gradient accumulation (Gradient Accumulation)? When is it used? **「Ant Group」**
7. **[Model VRAM Estimation]** Methods for estimating the VRAM required for training, inference, and full-parameter fine-tuning of models with 8B, 14B, 2B, 7B, 13B, and 70B parameters. Includes: How much VRAM is needed for training an 8B model? How much memory does the Qwen model occupy? How much VRAM is needed for inference and training of a 14B model? How is the VRAM usage estimated for full-parameter training of a 2B model using BF16? How is the VRAM usage for training a 7B model calculated? What is the relationship between model parameter count and VRAM (approximately how many GB of VRAM for 7B, 13B, and 70B parameters)? How much VRAM is used without quantization? Which parts of the model consume VRAM during full-parameter fine-tuning? How much VRAM is needed for full-parameter fine-tuning? How much VRAM is required for fine-tuning? What GPU is used for fine-tuning? How much VRAM does the model occupy? **「JD.com, ByteDance, Kuaishou, Baidu, Meituan, Tencent, Tencent Huiyuan, Ant Group, Alibaba」**
8. **[Mixed Precision Training]** Differences and calculations for mixed precision training: `bf16`, `fp16`, and `fp32`; why are intermediate accumulation results typically stored in a wider bit width? What is mixed precision training (Mixed Precision Training)? **「Tencent, Ant Group, Alibaba」**

**L3 Implementation and Application**


1. **[LoRA VRAM Saving]** How does LoRA save VRAM? **「ByteDance」**
2. **[OOM Handling]** What are common ways to handle OOM? **「Tencent」**
3. **[Optimizer VRAM Usage]** Assuming a model size of 13B and using FP16 precision, how much VRAM will Adam occupy during full-parameter fine-tuning? **「Tencent」**
4. **[Inference VRAM Optimization]** What are the main VRAM optimization techniques for inference? **「Alibaba」**
5. **[VRAM Insufficiency Solutions]** What if the VRAM of the GPU is not enough to fit the entire model? **「Tencent Huiyuan」**
6. **[Comprehensive VRAM Optimization Techniques]** What optimizations have been made (such as optimizing optimizer states, gradients, and parameter slicing) to comprehensively save VRAM? Please explain using concepts like VRAM OOM, ZeRO, vLLM, gradient accumulation, mixed precision, optimizers, and parameters. **「JD.com, ByteDance Seed, ByteDance, Kuaishou, Baidu, Meituan, Tencent, Tencent Huiyuan, Alibaba」**
7. **[VRAM Estimation for Fine-Tuning]** Estimate the VRAM usage for training and inference of large models. Variants: 1) VRAM calculation for LoRA fine-tuning and full-parameter fine-tuning and actual usage in projects; 2) VRAM characteristics for MoE model training and inference; 3) VRAM usage for SFT and GRPO stages of a 1B model; 4) VRAM estimation for training and inference of a ranking model; 5) General estimation: model parameter count X-B, weights in FP16, other assumptions to be filled, estimate the VRAM usage for training and inference on GPU. **「ByteDance, Baidu, Alibaba」**
8. **[Attention Mechanism VRAM Optimization]** Can PagedAttention reduce VRAM? Why? What are the VRAM-saving optimization strategies for computing attention, given that a 2D attention mask matrix is VRAM-intensive? **「Baidu, Alibaba」**
9. **[Long Context VRAM Optimization]** Where does VRAM usage spike during training when the context is extended to 1000K? **「Tencent」**

**L4 Optimization and Diagnosis**

**Comprehensive VRAM Optimization Techniques**

1. What factors are related to VRAM usage? How do you estimate the VRAM requirements for training and inference? Please provide a detailed explanation of the VRAM calculation methods for different parts such as model parameters, optimizer states, gradients, activations, and KV Cache (including byte counts for different precisions like FP16/FP32), and estimate the inference VRAM for a 7B parameter FP16 model with `batch_size=4` and `seq_len=2048`; calculate the VRAM required for Qwen3-8b inference; calculate the VRAM usage for full-parameter and LoRA fine-tuning; estimate the VRAM and time required for training a 7B model, and the computational load; how much VRAM can different ZeRO stages save; how to estimate VRAM usage under 3D parallelism; which is more likely to cause a VRAM bottleneck, prefilling or decoding; how to solve high space occupancy in each version? **「JD.com, ByteDance Seed, ByteDance, Kuaishou, Baidu, Meituan, Tencent, Tencent Huiyuan, Alibaba」**
2. VRAM, latency, and throughput form an impossible triangle. Please explain their relationship. What are the differences in resource and consumption between training and inference? How do issues like gradients, information redundancy, and performance overhead manifest in practical implementation? **「ByteDance, Kuaishou, Baidu Wenxin」**
3. What is the principle of gradient checkpointing (Gradient Checkpoint)? How does it save VRAM? What is the trade-off? **「Alibaba Tongyi」**
4. What is the principle of mixed precision training? Explain the numerical stability differences between FP16 and BF16, the principle of LossScale, considerations for choosing between FP16 and BF16, and which parts of the training use which precision. **「Baidu, Tencent, Tencent Huiyuan」**
5. How do you diagnose training instability (loss NaN, OOM, throughput drop)? Which basic logs/metrics should be checked first? **「Pinduoduo」**
6. What are the mitigation strategies when VRAM is insufficient for training or inference? Please list other VRAM optimization methods besides FlashAttention (such as gradient checkpointing, mixed precision training, ZeRO optimization, model parallelism, activation recomputation, KV Cache optimization), explain their principles, implementation challenges, and solutions, and ask if any of these methods have been used in practice. Additionally, how do you diagnose and resolve OOM during training? How do you ensure training stability under VRAM constraints? If training time and computational power do not match, how can you optimize? What are some time-for-space trade-offs in training? What are some works to reduce the time complexity of Transformer training? **「Kuaishou, Baidu, Tencent, Tencent Huiyuan, Ant Group, Alibaba, Alibaba Tongyi」**

1. **[OOM Handling]** You fixed a VRAM anomaly and long-term stability issue during inference/training. Why did this problem occur originally? What specific actions did you take? Why did it become stable after the fix? **「Alibaba」**
2. **[ZeRO VRAM Optimization]** Estimate the VRAM usage per GPU card when fine-tuning Qwen2-72B using DeepSpeed ZeRO-3, and explain the technical principles of VRAM allocation (such as parameter sharding, gradient accumulation, optimizer state splitting). **「Tencent, Tencent Huiyuan」**
3. **[Performance and Cost Balance]** How do you balance performance and computational cost during training and inference? **「JD.com」**
4. **[Fine-Tuning with Limited Computational Power]** How do you fine-tune large models with limited computational power? **「Meituan」**
5. **[Model VRAM Estimation]** VRAM usage and optimization methods for training models with 10.7B/11.7B parameters using GRPO. **「Meituan」**
6. **[Training Acceleration]** How can you speed up training without reducing effectiveness? **「Baidu」**
7. **[Long Context VRAM Optimization]** In long text training (e.g., agentic scenarios) or generative recommendation, user behavior sequences are getting longer, leading to OOM or continuous VRAM expansion. What are some good optimization methods? **「ByteDance, Meituan」**
**L5 Comprehensive and Frontier**

1. **OOM Handling** How can we use Java's JVM tuning and Flink's memory management to avoid OOM and ensure stable training in a training framework based on LibTorch Java bindings? 「Alibaba」

## Inference Acceleration

**L0 Insufficient Context (Difficulty to be determined)**

**Insufficient Context**

1. What is the `chunk_size` setting? 「Tencent」
2. There were some questions about NTP, such as how to define positional relationships? 「Alibaba」

1. **Inference Performance Optimization** Inference speed verification. 「Tencent Hunyuan」
2. **Inference Bottleneck Diagnosis** Are there any performance bottlenecks? 「Tencent」

**L1 Basic Understanding**

1. **Tail Latency** What is tail latency? 「Tencent」

**L2 Principle Understanding**

1. **KV Cache** What is KV Cache? What is its principle? What does it cache, and why is this caching necessary? Why is it KV Cache instead of Q Cache? How can KV Cache be optimized? How does it help with inference acceleration? What are the optimization methods for KV Cache? 「Baidu, Alibaba Tongyi」
2. **Prefill and Decode Stages** What are the differences between the prefill stage (Prefill) and the decode stage (Decode)? 「Xiaohongshu, Tencent」
3. **vLLM** Are you familiar with the vLLM framework? 「Kuaishou」
4. **Inference Optimization Techniques** Besides msqr, in which scenarios do you use cast? 「ByteDance Seed」
5. **Inference Acceleration** What are the methods for accelerating models, and what are the differences? 「Baidu」
6. **Inference Acceleration Technologies** Have you used continuous batching, KV Cache, vLLM, and other technologies? 「ByteDance」
7. **Inference Framework Comparison** Explain the roles of inference frameworks like TensorRT and ONNXRuntime, and specify which inference acceleration frameworks you would use. 「Baidu, Ant Group」
8. **Inference Bottleneck Diagnosis** Explain: the bottleneck is not in data transmission, but in computation. 「Tencent」
9. **Operator Fusion** What is operator fusion? Why does operator fusion bring performance improvements? 「ByteDance Seed, Baidu」
10. **Dynamic Batching** Have you heard of Dynamic Batching? 「Alibaba」

**L3 Implementation and Application**

**Inference Acceleration**

1. Introduce the core idea of PagedAttention, the principle of vLLM, and how it solves the problem of memory fragmentation; compare it with optimization methods like FlashAttention; explain the core advantages of vLLM, how PagedAttention improves memory utilization, and the innovative design of dynamic batching and memory management. 「JD, ByteDance, Kuaishou, Baidu, Tencent, Tencent Hunyuan, Ant Group」
2. Introduce TensorRT. 「Kuaishou」
3. Introduce a specific inference scenario and provide optimization ideas for this scenario. 「ByteDance」
4. Introduce Text generation inference? 「Tencent Hunyuan」
5. From an engineering perspective, how do you optimize the training and inference efficiency of large models? What methods are used to optimize the inference speed of large models? What are the optimization directions, and what optimization methods are there under each direction? What work have you done in LLM inference optimization? What did you observe, what did you do, and how did you determine which operators are worth optimizing? How did you determine the current peak period? How did you choose the 30% value? What are the differences in computational characteristics of prefill and decode on the GPU? What are some examples of operator fusion in large model inference? 「ByteDance, Baidu, Meituan, Tencent Hunyuan, Alibaba, Alibaba Tongyi」
6. What is the token consumption of your project? 「Alibaba」
7. What are the specific benefits of inverted index and BitSet optimization for CPU and memory? 「Alibaba」
8. If you need to support streaming output but the current service latency exceeds the threshold, how would you design a compromise? 「Baidu」
9. If you find that the model inference latency is too high before the project goes live, how would you quickly diagnose and optimize it? 「JD」
10. Explain inference optimization ideas at different levels, and specify the specific adaptation methods for Alibaba's cross-border scenarios. 「Alibaba」
11. Analyze the advantages and disadvantages of dynamic batching and static batching, and how to design a batching strategy to balance throughput and response time in high-concurrency, low-latency scenarios? How much do you know about dynamic and static detection? 「Tencent, Alibaba」
12. How can you use common prefixes between prompts in the same batch to reduce redundant calculations during the prefill stage? 「ByteDance」
13. What are the challenges in post-processing computation speed, and how can they be addressed? 「Meituan」
14. What is the definition of throughput? 「ByteDance Seed」
15. Which stages are most likely to become performance bottlenecks? 「Alibaba」
16. How is graph optimization specifically selected, and what is the development process? 「Ant Group」
17. What does prefill mean in LLM inference? 「Alibaba」
18. Under the premise of ensuring accuracy, are there ways to reduce the call chain? 「Alibaba」
19. How can high concurrency and low latency be achieved in large model inference services? 「ByteDance」
20. What is the role of KV Cache in the inference stage of large models? 「Meituan」
21. How can memory usage be optimized during large-scale inference? 「Tencent」
22. In the actual local deployment of vLLM services, how do you balance the relationship between context length and memory usage? Have you applied techniques like quantization or dynamic batching? 「Tencent Hunyuan」
23. When deploying a trillion-parameter multimodal large model to the cloud for inference services, you encounter the issue of high first-token generation latency (TTFT) leading to user churn. Without changing the model weights and architecture, what pure system and engineering optimization strategies would you adopt? 「Tencent」
24. How do you balance the requirements of speed and accuracy in inference? 「Tencent」
25. Under the constraint that end-to-end latency must be controlled within 50 milliseconds, how would you balance the structure of the model's various modules? 「Tencent」
26. How can you avoid frequent memory allocations that cause latency spikes in the planning module? 「Tencent」
27. What are the general considerations when choosing between training and inference for large models? 「Alibaba Tongyi」
28. How would you optimize the inference efficiency of these modules in the design phase? 「Tencent」
29. Why can the speed still be increased after adding a serial process? 「JD」
30. What are the differences between multi-context inference and multi-batch inference? 「Baidu」
31. How can the inference efficiency of large multimodal models be optimized? 「JD」
32. What are the differences in running a batch and running a single instance during the decode stage of large models? 「Xiaohongshu」
33. Large model inference optimization techniques: model quantization, distillation, KV caching, and batch inference principles. 「Alibaba Tongyi」
34. Solutions for KV Cache memory explosion when the context length of large language models is very long. 「Ant Group」
35. How is the definition of operator intensity normalized? What is the significance of the signal? 「ByteDance Seed」

1. **Attention Acceleration** What methods can be used to accelerate the computation of attention operators in recommendation systems or NLP fields? Are you familiar with dpattention? 「ByteDance Seed, Baidu, Alibaba」
2. **FlashAttention** Explain the core principles, ideas, and methods of FlashAttention, and what main bottleneck it addresses in large model training/inference. 「ByteDance, Baidu, Meituan」
3. **FLOPs Estimation** How many FLOPs are there during inference? How is the computational volume (FLOPs) estimated? 「Kuaishou, Alibaba」
4. **FP8 Inference** The advantages of FP8 inference, and the differences between E4M3 and E5M2 formats. 「Tencent」
5. **KV Cache Optimization** What does halving the KV Cache save? Analyze the memory bottleneck of KV Cache and discuss optimization methods. KVCache compression techniques (MHA, MQA, GQA, MLA) 「ByteDance Seed, Alibaba」
6. **PagedAttention** Describe in detail the working principle of the KVCache management mechanism in vLLM. Explain the principles, implementation methods, and problems solved by PagedAttention (such as low memory utilization and KV Cache management issues), and its advantages over traditional attention mechanisms. Also, explain the PagedAttention mechanism in vLLM and compare it with FlashAttention. 「ByteDance, Baidu, Baidu Wenxin, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
7. **Prefill and Decode Stages** What are the two stages of large model inference (Prefill and Decode)? What are the characteristics of each stage? Using the Roofline model, explain in detail the differences between the Prefill and Decode stages in Transformer inference, including: whether each stage is compute-bound or memory-bound, why computational efficiency cannot be improved, and whether each stage corresponds to GEMM or GEVM operations. 「ByteDance Seed, ByteDance, Xiaohongshu, Baidu, Alibaba, Alibaba Tongyi」
8. **Prefix Cache** 1. Which operators are fused in prefix cache? 2. Introduce RadixAttention in SGLang and related implementation details in SGLang code. Introduce your understanding of prefix cache. Have you implemented prefix cache in vLLM? 「ByteDance Seed, ByteDance, Baidu, Meituan」
9. **Transformer Inference Optimization** How can Transformer inference be accelerated? List inference acceleration techniques and explain what KV Cache is. What are the differences in parallelism between training and inference? 「JD, ByteDance」
10. **vLLM** Core optimization points, advantages, performance advantages, optimization principles, benefits, functions, and advantages of vLLM compared to traditional large model frameworks. What problems does it solve, and in which scenarios is it effective? What are the core technical points and how does it achieve inference acceleration? Provide a comprehensive explanation of vLLM's optimization measures, purposes, working principles, and applicable scenarios. How does vLLM perform asynchronous scheduling? What is the main problem solved by the KVCache management mechanism proposed by vLLM? Explain the working principle of KVCache management in detail. How does the request scheduling mechanism in vLLM work? What are the disadvantages of vLLM? Offline batch inference in vLLM. Have you optimized the structure inside vLLM during your previous internship? 「Kuaishou, Baidu, Tencent, Tencent Hunyuan, Ant Group, Alibaba」
11. **Latency and Throughput** Which one do you pay more attention to, latency or throughput? How do you balance them in inference services? 「Baidu」
12. **Speculative Decoding** What specific problems does speculative decoding solve? Using an inference framework, explain the technical principles of speculative decoding. 「Baidu, Tencent」
13. **Overall Inference Optimization Strategy** How do you perform performance optimization? If the model inference is too slow, from which dimensions would you optimize? Have you optimized the performance of large models on the GPU during training/inference? What other architectures or acceleration techniques would you use for inference optimization besides traditional operators? For example, optimizing inference speed, solving compatibility issues, and what were the results? Explain some optimization techniques used in the project. 「JD, Baidu, Meituan, Tencent, Alibaba」
14. **Inference Optimization Techniques** Large model inference acceleration: parameter tuning optimization. Specifically, how do you tune parameters in the verl inference acceleration framework? Which parameters can be adjusted during large model inference to improve performance? 「Baidu Wenxin, Tencent」
15. **Inference Acceleration and Quantization Techniques** The role and optimization of quantization techniques (such as INT8/FP8/mixed precision) in inference acceleration: the relationship between quantization and hardware acceleration; quantization optimization in specific scenarios; the impact of quantization on the speed of Prefill and Decode stages; inference acceleration techniques like PD separation, vLLM, and PagedAttention. 「Baidu, Alibaba Tongyi」
16. **Inference Performance Optimization** How can the inference performance of deep learning models be optimized? 「Ant Group」
17. **Inference Latency Optimization** How can you ensure speed while reducing model inference latency? 「Tencent」
18. **Inference Service Design** When does backpressure occur? 「ByteDance Seed」
19. **Inference Framework Comparison** Are you familiar with inference acceleration frameworks? List common inference acceleration frameworks (such as DeepSpeed, vLLM, SGLang, etc.), and explain their respective characteristics and principles. Focus on how DeepSpeed optimizes large model inference, improves inference efficiency, and resource utilization, especially how PagedAttention enhances memory utilization. What are the advantages compared to traditional inference frameworks? Have you used vLLM or SGLang? Explain their principles. 「ByteDance, Baidu, Tencent, Tencent Hunyuan, Ant Group, Alibaba」
20. **Inference Bottleneck Diagnosis** What are the common resource bottlenecks in large model inference? Where is the performance inflection point? Is this slowness due to the model structure or the inference strategy? 「ByteDance, Baidu, Tencent」
21. **Factors Affecting Inference Speed** What factors affect model inference speed? Explain: 1) Why do small models have more average steps than large models during inference; 2) Why are inference models generally slower; 3) How much slower does the underlying model inference become when the input prompt length doubles; 4) How do the computational volume, memory access volume, and computational density of Transformer models change as the sequence length increases? 「ByteDance, Baidu, Tencent, Tencent Hunyuan, Alibaba」
22. **Model Compilation Techniques** The role of model compilation techniques (such as TensorRT, TVM) in inference optimization. Have you used TensorRT or other inference engines? What pitfalls did you encounter during deployment? Explain how TensorRT accelerates inference at the underlying level. 「Kuaishou, Baidu, Tencent」
23. **Operator Granularity** The benefits and drawbacks of fine-grained operators, and the advantages and disadvantages of overly small and overly large operators. 「Baidu」
24. **Operator Fusion** The role of operator fusion (Operator Fusion) in inference optimization, memory access bottleneck analysis, and applicability. Have you had practical experience with operator fusion or KVCache optimization? 「Baidu, Meituan, Tencent Hunyuan」
25. **Computational Volume and Memory Access Volume** The computational volume and memory access volume of the attention layer, and the computational volume of the mlp layer. 「Xiaohongshu」
26. **Training and Inference Consistency** What is training and inference consistency? What are the differences in system optimization between training and inference? 「Ant Group」
27. **Continuous Batching** What is continuous batching (Continuous Batching)? How does it differ from traditional static batching, dynamic batching (Dynamic Batching), steady batching (Steady Batching), and persistent batching (Persistent Batching)? Introduce continuous batching and chunked prefill. 「ByteDance, Xiaohongshu, Baidu, Tencent」
28. **Quantization Techniques** What is the role of Float4 type? Does it always bring performance improvements? In what scenarios is using Float4 more efficient? What are the preferences of LLM tasks and deep learning tasks for different data precision formats? Have you performed quantization or dynamic batching? 「Baidu, Tencent, Alibaba」
**L4 Optimization and Diagnosis**

**Inference Optimization Techniques**

1. What is the meaning and role of each parameter? Are there any models that are not suitable? How to balance the acceleration ratio and quality? How to ensure compatibility with other acceleration methods? 「ByteDance」
2. How to optimize the execution speed of a sandbox? 「ByteDance」

1. 【AdaCache】What are the core highlights of the AdaCache paper? 「ByteDance」
2. 【DeepSeekV3 Acceleration】Why is DeepSeekV3 fast? 「Tencent」
3. 【FlashAttention】What is the principle of FlashAttention? Explain the core principles, optimization methods (such as chunking, Online softmax), and the alignment of flash/paged attention chunks. What are the core differences and issues addressed between FlashAttention V1/V2/V3? What is the principle of FlashDecoding? Please explain the optimization points of each version, including Online softmax and CUDA kernel implementation. What is the mathematical formula for FlashAttention? How does it optimize memory access? Why can it speed up without reducing the computational load? In which stage is FlashAttention mainly used? How does FlashAttention maintain the denominator? Have you tried RankMixer? 「JD, ByteDance Seed, ByteDance, Baidu, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
4. 【FlashDecoding】What is the principle of FlashDecoding, and how does it differ from FlashAttention in terms of application scenarios? 「Alibaba」
5. 【KV Cache Management】During large model inference, "KV Cache" is a core mechanism to reduce computational load and improve response speed. Please explain the storage principle of KV Cache, and how to optimize the storage structure of KV Cache to reduce memory usage in long sequence dialogue scenarios (e.g., context length exceeding 4k). Specifically, how can techniques like PagedAttention be used to optimize KV Cache memory fragmentation? Please explain the core idea of PagedAttention in the vLLM inference framework. If the Decoder uses the BeamSearch algorithm, how does vLLM manage the KV Cache? How to balance the context length and GPU memory usage when deploying locally? 「Baidu, Tencent」
6. 【LoRA Inference Optimization】Loading LoRA can cause latency. How can this be mitigated? During the inference phase, will weight merging be used to eliminate LoRA latency? 「Tencent Yuan, Alibaba」
7. 【MoE Inference Optimization】Optimization of MoE (Mixture of Experts) model inference: 1. Compare the inference latency and speed of a 3B Dense model with a 32B-a3B MoE model. 2. Key points of MoE inference optimization (expert switching cost, load balancing, etc.). 3. Estimate the computational resources required to deploy a 235B MoE model (with a 0.3% activation rate). 「Baidu, Meituan, Tencent」
8. 【OOM Troubleshooting】How do you diagnose and resolve OOM (Out of Memory) issues during inference? 「Baidu」
9. 【Prefill and Decode Stages】A strategy for controlling the quota of prefill and decode stages, reserving 30% of the computational budget for decode during peak load times, reducing P99 latency from 3.2 seconds to 800 milliseconds. Please explain the principle and effect of this strategy. 「Alibaba」
10. 【TensorRT】Briefly describe common tricks used in TensorRT for accelerating multimodal models (such as operator fusion). 「Tencent」
11. 【Transformer Inference Optimization】In the autoregressive inference process of Transformer models, what redundant computations can be eliminated in the forward pass? What optimization techniques would you use? 「Tencent, Ant Group」
12. 【vLLM】What are the differences between vLLM v0 and v1 architectures, such as differences in scheduling? Additionally, please explain core mechanisms like PagedAttention, continuous batching, chunked prefill, and prefix caching. What are the recent new and good features of vLLM? For example, the latest developments in supporting DeepSeek V4 Pro. 「ByteDance Seed, Alibaba」
13. 【Low-Resource Deployment】How to optimize the deployment of large models on low-resource devices? 「Tencent Yuan」
14. 【Multimodal Inference Optimization】Please provide an example of how you optimize the inference speed of a multimodal model. 「Ant Group」
15. 【Speculative Decoding】What is the principle of Speculative Decoding? What is the specific formula for the acceptance strategy? Can the draft model and the teacher model ensure the same distribution? In which scenarios does it perform best? How can it be combined with quantization technology, and what engineering challenges arise during this combination? What type of speculative decoding does vLLM support? Does it optimize total GPU memory usage or inference speed, and does it accelerate the generation of the first token? 「ByteDance, Baidu, Tencent, Tencent Yuan, Alibaba」
16. 【Overall Inference Optimization Strategy】How to optimize the inference performance of large models? Please explain from the basic ideas, specific methods (including training and inference acceleration), and software optimization (given hardware). Additionally, if the performance does not meet expectations after the optimization plan is implemented, how do you continue to optimize? Please also describe a case where you optimized the inference performance of a model, including the specific technical methods and results. 「JD, ByteDance, Baidu, Meituan, Tencent, Tencent Yuan, Alibaba」
17. 【Inference Latency Diagnosis】Methodology for diagnosing high AI inference latency and optimization strategies, what technical aspects might be involved? If latency issues occur during model inference or if the inference speed does not meet the requirements before the project goes live, how would you optimize? 「ByteDance, Tencent」
18. 【Inference Cost Optimization】How to reduce the cost of model inference while ensuring performance? Please compare the priority of techniques such as quantization, batching, caching, and distillation/small model fallback, and explain the reasons. 「JD, Pinduoduo」
19. 【Inference Service Design】Modality-aware load balancing? 「Baidu」
20. 【Inference Framework Comparison】Compare the advantages and disadvantages of LLM inference frameworks and their use cases: 1. LLMGenerator vs vLLM (advantages and disadvantages); 2. TensorRT-LLM vs vLLM (typical use cases); 3. vLLM vs SGLang (including PagedAttention technology, the advantage of SGLang's PagedAttention in inference latency, and how to choose between vLLM and SGLang). 「ByteDance, Baidu, Ant Group, Alibaba, Alibaba Tongyi」
21. 【Inference Bottleneck Diagnosis】How to determine the bottleneck in the LLM inference process? 「Alibaba」
22. 【Model Compilation Techniques】Why is it often necessary to convert dynamic graphs to static graphs before performing fusion optimization, and how to handle the overhead of dynamic to static graph conversion? 「Ant Group」
23. 【Pipeline Parallelism】During PP (Pipeline Parallelism) inference, it is a serial process where 1 GPU computes and the others are idle. Are there other ways to handle this? 「Tencent Yuan」
24. 【Operator Optimization】How to determine if an operator has been optimized to the limit? Can it be further optimized? How to evaluate the memory access efficiency and computational utilization of an operator? 「Baidu」
25. 【Operator Fusion】How is FusedAttention optimization performed? 「Baidu」
26. 【Caching Mechanism】How to design an efficient AI model caching mechanism to reduce redundant computations? 「JD」
27. 【Visual Inference Optimization】If the inference speed of a vision model does not meet business requirements (e.g., real-time video analysis latency > 100ms), how would you optimize it? 「JD」
28. 【Training and Inference Consistency】Issues related to training and inference consistency: 1. How to solve distribution inconsistency between training and inference? 2. What benefits and risks are associated with separating training and inference, and asynchronous rollout? 「ByteDance, Tencent Yuan」
29. 【Memory Access Optimization】How to optimize memory access to improve performance? 「ByteDance Seed」
30. 【Runtime Memory Management】Runtime memory management (tiered design, memory reuse, in-place inference). 「Baidu」
31. 【Long Sequence Handling】During inference, if a large amount of memory is provided to the large model in the form of tokens, how should you handle token sequences that are too long? 「Baidu」

**L5 Comprehensive and Cutting-Edge**

1. 【AI Compilation Optimization】Please explain the core workflow of "AI compilation optimization" (such as TVM, TensorRT), compare the advantages and disadvantages of "template-based compilation" and "auto-search compilation" approaches, and discuss the compilation strategy design for heterogeneous hardware (CPU+GPU+NPU). 「Tencent」
2. 【MoE Inference Optimization】How to address the GPU memory bandwidth bottleneck during MoE inference? 「ByteDance」
3. 【Prefix Cache】If you need to implement a prefix cache, how should you choose between trie, hash, and block table, and why? 「ByteDance」
4. 【vLLM】How to perform auto-tuning for vLLM, and what are the solutions? Please provide a detailed explanation of vLLM. 「Alibaba, Alibaba Tongyi」
5. 【Speculative Decoding】What is the formula for analyzing the speedup ratio of speculative sampling? What performance issues might arise with speculative sampling in MoE models? 「Alibaba」
6. 【Overall Inference Optimization Strategy】LLM inference efficiency issues: How to solve when deploying to an online system? What stages does the entire chain from user request to model response go through? How to optimize to reduce TTFT and increase throughput? How to optimize the Agent inference API for low-latency responses? Scenario simulation: Evaluate the real-time bottleneck of autonomous driving algorithms, outline optimization directions, design an initial plan, estimate the effect, and report. 「JD, Meituan, Alibaba」
7. 【Inference Optimization Techniques】When using LibTorch Java bindings for inference, how can you leverage Flink's window functions and Java's efficient computation to process time-series data and reduce inference latency? 「Alibaba」
8. 【Inference Service Design】Please design an AI inference service that supports elastic scaling to handle traffic peaks. 「JD」
9. 【Visual Inference Optimization】Design a computer vision inference optimization plan to improve the real-time performance of the "JD Technology Industrial Inspection System". Explain: model compression methods (such as INT8 quantization), inference engine selection (such as TensorRT), batching strategies, and precision loss control (such as quantization accuracy drop < 1%). 「JD」
10. 【Computational Load and Memory Access】Manually calculate the memory access volume for each inference of DeepSeek V3. 「ByteDance」
## Quantization, Pruning, and Distillation

**L0 Context Insufficient (Difficulty Undetermined)**

1. **[Context Insufficient]** Will these methods lead to other issues? 「Alibaba Tongyi」

**L1 Basic Understanding**

1. **[Basic Concepts of Quantization]** What is model quantization, and why can it speed up inference? What are the common quantization methods? Please share your understanding of model quantization. 「ByteDance, Baidu, Tencent Hunyuan, Alibaba」

**L2 Principle Understanding**

1. **[LoRA]** Introduce LoRA. 「ByteDance」
2. **[Pruning]** Have you tried model pruning? 「Meituan」
3. **[Dynamic Quantization vs Static Quantization]** Dynamic quantization and static quantization. 「Baidu」
4. **[Comparison of Data Types]** Compare the differences between FP32, FP16, BF16, and INT8 data formats, including their representation methods according to the IEEE754 standard, advantages and disadvantages (such as precision, range, memory usage, and computation speed), and explain how to choose the precision for AI training and inference, and why BF16 is gradually becoming one of the mainstream choices for large model training? Also compare int and fp data types. 「ByteDance Seed, Baidu, Meituan, Tencent Hunyuan, Alibaba Tongyi」
5. **[Overview of Model Compression Techniques]** The necessity and feasibility of model compression? Methods to reduce model memory usage? Model compression acceleration methods? Besides quantization, do you understand techniques such as sparsity, pruning, and model distillation? 「Tencent Hunyuan, Alibaba」
6. **[Knowledge Distillation]** Please introduce common models, improvement methods, distillation processes, and their effects in knowledge distillation, and whether you have considered distillation or self-training methods? 「ByteDance, Baidu, Meituan, Tencent Hunyuan」
7. **[Quantization and Pruning]** Follow-up 1: How do you perform model quantization and pruning? 「Baidu」
8. **[Principle of Quantization]** What is the principle behind LLM quantization? 「Baidu, Tencent」
9. **[Basic Concepts of Quantization]** What is model quantization? What are the differences between INT8 and INT4 quantization? How much precision will be lost? 「Baidu」
10. **[Overview of Quantization Techniques]** What quantization methods and acceleration techniques do you know for models? Please introduce model quantization and Flash Attention. What are the compression quantization methods? What are the advantages of quantization? What are the benefits of weight quantization, activation quantization, and KV cache quantization? Do you understand quantization techniques in large model inference? What are the characteristics of large model quantization? Have you considered quantization? Large model quantization? 「ByteDance, Kuaishou, Baidu, Tencent, Alibaba」
11. **[Quantization Frameworks and Tools]** Quantization frameworks and tools. 「Baidu」
12. **[Quantization Strategy Selection]** Selection of quantization strategies. 「Baidu」
13. **[Comparison of Quantization Algorithms]** What are the differences between symmetric and asymmetric quantization? What quantization algorithm do you use? 「ByteDance, Alibaba Tongyi」
14. **[Quantization Precision Loss Evaluation]** How do you evaluate precision loss after quantization? Please explain the precision issues caused by quantization. 「ByteDance, Baidu」
15. **[Determination of Quantization Range]** Why is the range determined by the maximum absolute value? 「Baidu」
16. **[Quantization Training]** You only did SFT, no subsequent training, right? Did you finally quantize the model? 「Tencent Hunyuan」
17. **[Quantization Deployment]** Do you understand model quantization deployment? Have you applied quantization or dynamic batching techniques? 「JD, Tencent Hunyuan」

**L3 Implementation and Application**

1. **[AWQ Principle]** The core idea and principle of AWQ. 「Xiaohongshu, Baidu」
2. **[INT8 Quantization Implementation]** Handwritten algorithm: Implement INT8 Per-Tensor quantization and dequantization functions. 「Tencent」
3. **[INT8 Quantization of KVCache]** How do you perform INT8 quantization of KVCache? 「ByteDance」
4. **[Comparison of LoRA and QLoRA]** Explain the differences between LoRA and QLoRA, and the specific differences. 「Alibaba Tongyi」
5. **[Comparison of PTQ and QAT]** What are the differences between post-training quantization (PTQ) and quantization-aware training (QAT)? 「Baidu」
6. **[QLoRA]** What improvements does QLoRA make over standard LoRA? How does QLoRA reduce resource costs? Why does QLoRA choose the NF4 and FP16 combination? What are the specific memory optimization techniques in QLoRA? Layer to QLoRA quantization. 「JD, Baidu, Meituan」
7. **[Pruning]** Explain structured pruning and unstructured pruning in detail. 「Alibaba」
8. **[Comparison of Data Types]** Compare the advantages and disadvantages, precision, dynamic range, and overflow risks of INT8, FP8, BF16, FP16, and FP32 data formats, as well as their performance and applicable scenarios in quantization. Specifically, include the advantages and disadvantages of INT8 and FP8 and their respective applicable scenarios; the differences between BF16, FP16, and FP32, and the differences between FP16 and BF16 (FP16 has higher precision but is prone to overflow, BF16 has a larger dynamic range); how to choose when training large models (commonly using BF16 mixed precision for training and INT8 quantization for inference); and your understanding of common quantization schemes in the industry, such as W4A16, INT8, and FP8. 「Baidu, Ant Group, Alibaba, Alibaba Tongyi」
9. **[Activation Quantization]** How are activations quantized in quantization schemes like W4A16 and W8A8? Please explain the handling of activations in weight-only quantization (such as W8A16). 「ByteDance, Alibaba Tongyi」
10. **[Knowledge Distillation in Large Model Compression]** Application of knowledge distillation in large model compression: How do you distill a large model into a smaller one? What are the differences between black-box distillation (using only API) and white-box distillation (accessing parameters)? 「ByteDance, Tencent, Alibaba」
11. **[Principle of Quantization]** Model quantization principle: Introduce how quantization operators work; if a FP16 weight is quantized to INT8 + FP32 scaling, how do you understand the quantization process? 「Baidu」
12. **[Quantization Practice]** Are there significant differences when deploying and quantizing different models locally? What redundant weights were removed, and how was the INT8 quantization of Embedding performed? If you were given a model that has not been quantized, how would you proceed with quantization? Based on which indicators would you judge whether the codebook has converged? 「Baidu, Ant Group, Alibaba」
13. **[Overview of Quantization Techniques for LLMs]** Talk about the quantization techniques you know for LLMs, including LLM.int8(), SmoothQuant, AWQ, GPTQ, etc., and explain the benefits of quantization. 「JD, ByteDance Seed」
14. **[Quantization Frameworks and Tools]** TensorRT quantization. 「Baidu」
15. **[Quantization Hardware]** What hardware is needed for quantization? Finding the maximum value, division (reciprocal and multiplication), and rounding. 「Tencent」
16. **[Quantization Strategy Selection]** Why do weights and activations often use different precision strategies in many scenarios? What criteria do you use to select a quantization scheme (such as INT8, INT4, GPTQ, AWQ)? 「Baidu, Alibaba」
17. **[Quantization Operators]** What are the target operators for large model quantization? Please explain large model quantization in detail, including quantization operators. Specifically, if the matrix multiplication block size is 32, the left matrix is m/32, k, and the right matrix is k, n/32. 「Baidu, Meituan, Tencent」
18. **[Comparison of Quantization Algorithms]** What are the common quantization methods, and explain the trade-offs of different quantization methods? Why does QLoRA choose the NF4 and FP16 combination instead of others? 「Meituan, Ant Group」
19. **[Quantization Granularity]** What are the differences between Per-Tensor, Per-Channel, and Per-Row quantization? Why is Per-Channel quantization commonly used for weights? 「Tencent, Alibaba」
20. **[Precision Recovery Techniques]** Techniques for precision recovery: Explain the core role of the "calibration" step in the model quantization process, and what technical means (such as mixed precision, quantization-aware training) can be used to optimize when precision drops after quantization? 「Baidu, Tencent」
21. **[Quantization Precision Loss Evaluation]** You say you can quantize, and he asks whether it is model quantization or vector quantization, what method you use, and how much precision will be lost. 「ByteDance」
22. **[Quantization Training]** Strategies for FP16 quantization training. 「Alibaba」

**L4 Optimization and Diagnosis**

1. **[Design of 8-bit Quantization Algorithm]** Design an 8-bit quantization algorithm, and write the weight training calibration and pseudo-quantization process. 「ByteDance」
2. **[AWQ Principle]** AWQ quantization seems to add many steps to the model, such as compressing BF16 to lower bits, and then doing some dequantization during computation. Why is there still an overall speedup in the end? 「Ant Group」
3. **[NF4 Quantization]** Can you explain the distribution fitting logic of NF4? 「Meituan」
4. **[QLoRA Quantization]** Will QLoRA's NF4 quantization disrupt the initialization advantage? 「Baidu」
5. **[SmoothQuant]** What is the core idea of SmoothQuant? How does it ensure the precision of INT8 LLMs by solving the problem of difficult activation quantization? 「JD, ByteDance, Tencent」
6. **[Low-bit Quantization]** First asked about FP4, mentioned mxfp4 and nvfp4, but not very clear about nvfp4, only knew it involved two layers of scaling and forgot the block size. 「Tencent」
7. **[Model Compression Experience]** Have you had experience with LLM model compression or model lightweighting? Please share a practical experience in model compression and acceleration. 「JD, ByteDance」
8. **[Model Compression and Distillation]** How do you efficiently compress and distill a large model after post-training to adapt to edge-side or low-resource deployment? 「Ant Group」
9. **[Model Compression Deployment]** What are the common quantization (Quantization) and pruning strategies for multimodal models deployed on mobile devices? 「Tencent」
10. **[Knowledge Distillation]** Please share your practical experience in model distillation. How do you avoid limiting the upper bound of the new model during distillation? Have you thought about how to do OPD when the teacher model's logits are not available? Please explain the application of knowledge distillation in audio-visual model compression. 「ByteDance, Baidu, Ant Group」
11. **[Future Directions of Quantization]** Future development directions of quantization. 「Baidu」
12. **[Quantization Inference Implementation]** Elaborate on the quantization inference runtime you implemented: What changes did you make, which part was quantized, how much precision was lost, and what dataset did you use for testing; how did you modify the Linear layer, how did you design the data structure, how did you handle memory layout, and how did you verify correctness? 「Ant Group, Alibaba」
13. **[Quantization Hardware]** First asked about how hardware performs quantization. The arithmetic unit dequantizes after computing a tile, and then quantizes and sends it back to the storage unit after the entire inner product is computed. 「Tencent」
14. **[Quantization Strategy Selection]** LLM quantization techniques INT8, W4A16 process, if the data distribution is extremely uneven (minimum value -10000, others in [-1,1]), which quantization strategy should be chosen? 「Tencent Hunyuan」
15. **[Comparison of Quantization Algorithms]** Compare the core differences, applicable scenarios, and mathematical/engineering techniques of GPTQ, AWQ, and TurboQuant quantization algorithms. Also ask: What are the differences between W8A8, FP8, and AWQ/W4A16 schemes? 「Baidu, Tencent, Alibaba」
16. **[Quantization Precision Recovery]** Quantization: How can INT4 be saved? 「Baidu Wenxin」
## CUDA and Triton Operators

**L0 Insufficient Context (Difficulty Undetermined)**

1. **Insufficient Context** Design to focus the response on key points. Also asked if I have written CUDA content (indicating a focus on development skills rather than research skills). "Tencent Hunyuan"

**L1 Basic Understanding**

1. **Basic CUDA Programming Model** Please explain the CUDA programming model, including how to calculate the CUDA thread ID and whether .cu code can be compiled and executed directly. Additionally, list the Kernels you have written. "ByteDance, Kuaishou, Tencent, Alibaba Tongyi"

**L2 Conceptual Understanding**

1. **Block and Thread Allocation** Block and Thread allocation in CUDA Kernels. "Baidu"
2. **Block and Warp Relationship** What is the relationship between block=256 and warp? "Baidu"
3. **Constant Memory** What is the role of Constant Memory? Please provide examples of scenarios where Constant Memory is suitable. "Baidu"
4. **CUDA Context** Brief introduction to CUDA Context. "Baidu"
5. **CUDA Keywords** What are the meanings and invocation relationships of the CUDA keywords _shared_, _device_, and _global_? "Alibaba Tongyi"
6. **CUDA Programming Techniques** What are the different techniques for CUDA programming? "Baidu"
7. **Data Transfer from Global Memory to Shared Memory** The process of transferring data from global memory to shared memory. "Baidu"
8. **NVIDIA Hardware Basics** NVIDIA basics (grid, block, thread, warp, L0 cache/L1 cache (shared memory)/L2 cache/global memory, SRAM/HBM, Tensor Core, TMA, etc.). "ByteDance Seed"
9. **Performance Analysis Tools** What tools are used for performance analysis when developing operators? "Baidu"

**L3 Implementation and Application**

1. **Bank Conflict** Definition of Shared Memory Bank Conflict; please explain what a shared memory bank conflict is and describe methods to resolve Shared Memory Bank Conflict. "Baidu, Alibaba, Alibaba Tongyi"
2. **Vectorization of CPU Operators** Optimization of CPU operators using vectorized instruction sets. "Baidu"
3. **Overview of CUDA Optimization Techniques** Explain common optimization techniques in CUDA programming. "Ant Group"
4. **Introduction to DeepEP** Introduce DeepEP. "Baidu"
5. **Understanding DeepGEMM** Have you heard of DeepGEMM? "Alibaba"
6. **GEMM AI Infrastructure** GEMM AI Infrastructure. "ByteDance"
7. **Efficient Global Memory Access** How to access Global Memory efficiently? "Baidu"
8. **CUDA Kernel Launch Overhead** Sources of CUDA Kernel Launch overhead. "Baidu"
9. **Kernel Optimization Skills** In which part are your kernel optimization skills mainly focused? At the upper level for specific scenarios, the kernel itself, or the lower level using hardware characteristics? "ByteDance"
10. **Register Spill** What is Register Spill? Is it good or bad? Why? How can it be avoided or reduced? "Baidu"
11. **Shared Memory vs HBM** Why is loading data into shared memory faster than directly fetching from HBM (the number of elements fetched from the array is the same)? "Alibaba"
12. **Shared Memory Usage** Why is shared memory not used here? "Baidu"
13. **Warp Shuffle Instructions** What are the use cases for warp shuffle instructions up, down, and XOR? "Baidu"
14. **Vector Addition Kernel** Write a CUDA Kernel to implement vector addition and explain the optimization ideas (core content). Do I need to write CUDA? Write a CUDA programming question. "ByteDance Seed, Baidu, Tencent, Alibaba Tongyi"
15. **Loop Unrolling Optimization** Why does loop unrolling speed up performance? "Alibaba"
16. **Performance Analysis Tools** What tools (such as ncu) do you have to observe kernel performance bottlenecks? How detailed can the observation be? How do you use these tools to check memory access counts and identify bottlenecks? "Baidu, Ant Group, Alibaba"
17. **Explicit Copy Mechanism** How does explicit copying from Host to Device and Device to Host occur in today's frameworks? "Alibaba"
18. **Common Operator Optimization Techniques** What are the common techniques for operator optimization? "Baidu"
19. **Organization at the Operator Level** How is the organization at the operator level? "Alibaba"

**L4 Optimization and Diagnosis**

1. **CUDA Operator Fusion** Have you done kernel-level optimization? For example, using CUDA for operator fusion? "Baidu"
2. **CUDA Resource Scheduling** How does the underlying training framework schedule CUDA resources? "Alibaba"
3. **FlashAttention Kernel** What is the core logic of the FlashAttention CUDA kernel? "Alibaba"
4. **Fused Norm Operator** The coding question is to implement a fused norm operator using CUDA or Triton. "ByteDance"
5. **GEMM Optimization** Why can GEMM achieve 95+% of cuBLAS performance? What are the mainstream optimization ideas for GEMM operators, and have I implemented any? Write a CUDA GEMM operator: implement a base version and explain optimization methods (including multiple calculations per thread, data reuse, memory access merging, double buffering for simultaneous read and compute, avoiding bank conflicts), and discuss evaluation metrics. "ByteDance, Meituan, Tencent Hunyuan, Ant Group"
6. **Independent Thread Scheduling** What is Independent Thread Scheduling? How is it implemented? How can this mechanism be used in CUDA to optimize performance? "Baidu"
7. **Kernel Performance Analysis** How do you analyze the performance of an operator within a kernel (excluding memcpy and pre-allocated memory allocation times)? "Baidu"
8. **Marlin Operator** Have you heard of the Marlin operator for fast dequantization? "Alibaba"
9. **Reduce Implementation and Optimization** Write a CUDA reduce from scratch, requiring block reduce and using warp shuffle for optimization. Can it be further optimized? Variations: reduce each row of a 2D tensor; input is [N, C, H, W] = [128, 16, 256, 256], output is [N, H, W]; input is a (1000000, 128) matrix, reduce to (1, 128). "ByteDance, Baidu, Alibaba"
10. **CUDA Softmax Optimization** CUDA softmax optimization. "Baidu"
11. **SRAM and HBM Bandwidth Optimization** How do they optimize the bandwidth bottleneck between GPU SRAM and HBM? "ByteDance"
12. **Tiled MatMul** Write a code question: tiled matmul. "ByteDance Seed"
13. **Tilelang vs Triton** What are the performance differences between Tilelang and Triton, and why? Have I verified these differences myself? "Tencent Hunyuan"
14. **Tiling Block Size Selection** How do you choose your tiling block size? Why did you choose this size? "Alibaba"
15. **Timing Plugin Implementation** A timing plugin I wrote during my internship: why did I write it, how is it implemented at the lower level, what problem does it solve, and why not use profiling tools like Nsight or NCU directly? "Ant Group"
16. **Transpose Kernel Design** How to design a transpose kernel for multi-dimensional tensors, and whether different kernels need to be designed based on the positions of i and j. "ByteDance"
17. **Prefix Sum Implementation** Write a CUDA operator: prefix sum. Implement a base version and discuss optimization methods. "Meituan"
18. **Convolution IM2COL + GEMM** Implementation of convolution using IM2COL + GEMM. "Baidu"
19. **Judging Operator Optimization Extremes** How do you determine if an operator has been optimized to the extreme? "Baidu"
**L5 Comprehensive and Frontier**


1. 【MMA and ldmatrix Layout】Explain the thread value layout of mma and ldmatrix in cutlass CuTE. 「Alibaba」
2. 【Triton Implementation of Online Softmax Attention】Implement a tiling and online softmax Attention kernel using Triton, complete local computations on SRAM to avoid writing intermediate matrices to HBM, and compare it with the standard PyTorch implementation. Under the setting where `seq_len` equals 2048, the HBM read/write volume is reduced by 60%. 「Alibaba」
3. 【Matrix Multiplication + ReLU Fusion】From the perspectives of hardware adaptation, data layout, and instruction scheduling, explain the key optimization ideas for the matrix multiplication + ReLU fusion operator. 「Tencent」
4. 【Custom CUDA Memory Allocator】Design a more flexible and effective memory allocation method `cudaAllocator` on the spot. 「Baidu」
5. 【Cross-Architecture Operator Design】In the low-level hardware adaptation of AI Infra, the instruction set differences of different chip architectures (such as x86, ARM, RISC-V) need to be considered. Using the "convolution operator" as an example, explain how to design a cross-architecture compatible operator implementation while leveraging the performance advantages of different hardware. 「Tencent」
6. 【Quantized GEMM Operator Implementation】Implement a quantized GEMM operator using CUDA/Triton/Tilelang/any language I can use. 「Tencent Hunyuan」

## Model Deployment and Serving

**L0 Insufficient Context (Difficulty to be Determined)**

**Insufficient Context**

1. What happens if a queue of P is empty? 「Baidu」
2. How does it balance the priority and resource allocation of different requests? 「Baidu」
3. What engineering-side restrictions should be applied? 「ByteDance」
4. What are the details of inference deployment? 「Meituan」
5. Does the client side need to call the API of this large model? 「Meituan」
6. What is the deployment device configuration? 「Baidu」

**L2 Principle Understanding**


1. 【K8s Monitoring Plugins】What are the cAdvisor and DCGM exporter monitoring plugins in k8s? 「Alibaba」
2. 【llama.cpp】Do you know about llama.cpp? 「ByteDance」
3. 【PD Separation Concept】What is PD separation (not asked in detail, just a brief explanation)? 「ByteDance Seed」
4. 【Sandbox】Have you heard of sandbox? 「Alibaba」
5. 【Vector Storage Location】Are vectors stored locally? 「Meituan」
6. 【Inference Framework Usage Experience】Which model inference frameworks have you used in your projects? Please list the mainstream frameworks for large model inference deployment. Have you used vLLM? vLLM API Server? What is used for online inference? 「ByteDance, Tencent Hunyuan, Alibaba」
7. 【Log Structuring】How do you structure logs? 「Meituan」
8. 【Local AI Coding】Can you do AI coding locally? 「Alibaba Tongyi」
9. 【Online Peak Throughput】What is the approximate online peak throughput? 「ByteDance」
10. 【Training vs Inference Differences】What are the differences between large model training and inference? 「ByteDance」

**L3 Implementation and Application**


1. 【Agent Deployment Issues】What issues did you encounter when deploying Agents? 「Meituan」
2. 【Complete AI Service Workflow】Can you describe the complete workflow from user requests, model training to online serving? 「ByteDance」
3. 【API Timeout and Error Handling】How do you handle API timeouts and errors? 「ByteDance」
4. 【DCGM Monitoring and Alerts】How do you set up DCGM monitoring and alerts? 「Meituan」
5. 【K8s Configuration and Metric Injection】How do you modify the regular expressions in k8s configurations to inject metrics? 「Alibaba」
6. 【PD Separation Inference Framework】PD separation inference framework: vLLM / TensorRT (not much knowledge about Sglang) nano-vLLM. 「Baidu」
7. 【Pod Auto-Recovery】How do you automatically recover a Pod if it fails? 「Meituan」
8. 【Text Generation Inference】What are the advantages, disadvantages, and features of text generation inference? How do you run a web server using Docker? 「Tencent Hunyuan」
9. 【Token Cost Control】How do you control the token cost in AI services? Explain from multiple dimensions such as chunking, prompts, caching, and model selection. 「Alibaba Tongyi」
10. 【vLLM Startup Parameters】What common parameters are passed when starting the vLLM service? 「Baidu」
11. 【vLLM Request Scheduling】What problems does the request scheduling mechanism proposed by vLLM as a service framework mainly solve? 「Baidu」
12. 【Code Sandbox Execution】How is code (sandbox) executed, is it locally? How do you ensure the execution environment exists? 「Ant Group」
13. 【Observability Dimensions】Which dimensions do logs, trace, and metric monitoring cover? 「Meituan」
14. 【Vectorization Service Requirements】Vectorization service is a critical part of the entire process. What performance or quality requirements do you think vectorization service should meet? 「Meituan」
15. 【Vector Database Selection】Why choose Milvus? Have you looked into other vector databases? 「JD」
16. 【Multimodal Model Deployment Experience】Have you ever deployed a multimodal model to a production environment? 「JD」
17. 【Engineering Challenges in Large Models】What do you think is the biggest engineering challenge in developing large model applications? 「Meituan」
18. 【Exception Fallback Strategy】Do you have an exception fallback strategy? 「Alibaba」
19. 【Inference Framework Comparison】Inference framework comparison: What scenarios are SGLang and vLLM suitable for in inference services? What are the differences between Ollama and vLLM? Why choose vLLM? 「ByteDance, Baidu, Tencent Hunyuan」
20. 【Inference Framework Characteristics and Design Philosophy】What are the characteristics and design philosophies of inference frameworks, and how do they differ from traditional frameworks? 「Baidu」
21. 【Consistency Between Training and Inference】Consistency between training and inference? 「Ant Group」
22. 【Resource Consumption Assessment for Model Deployment】How much resource consumption is there when deploying a model? 「Tencent」
23. 【Relationship Between Model Parameters and Hardware Requirements】In relation to model deployment, explain the relationship between the number of model parameters and hardware requirements. 「Meituan」
24. 【Model Size Selection】How do you choose the size of a model? 「Tencent Hunyuan」
25. 【Model Tool Layer Optimization】How do you optimize a model with additional tool layer optimizations? 「ByteDance Seed」
26. 【Model Deployment and Tuning Experience】Have you ever deployed and tuned a model? 「Alibaba」
27. 【Lessons Learned from Model Deployment】Please share your lessons learned from the model deployment process. 「Ant Group」
28. 【Offline and Online Pipeline Architecture】Are the offline and online pipelines separated or unified? 「ByteDance」
29. 【Relationship Between Operators and Inference Framework】Do you understand the relationship between operators and inference frameworks? 「Baidu」
30. 【System Layered Design】Why do you design your system in layers instead of letting the large model generate the final business output result directly? 「Ant Group」
31. 【Online Inference Workflow】Introduce the online inference workflow. 「Baidu」
32. 【Performance Issues in Online Deployment】Did you encounter any performance issues during online deployment? 「JD」
33. 【Automatic Rollback and Recovery】How do you automatically detect and perform rollback and recovery? 「ByteDance」
34. 【Benefits of Separating Training and Inference】What are the benefits of separating training and inference? 「ByteDance」
35. 【Configuration Management Module Implementation】Implement a configuration management module, with the backend model service using Mock. 「Ant Group」

**L4 Optimization and Diagnosis**


1. 【AI Platform Security】Please describe a case of an AI platform security issue you handled and your solution. 「JD」
2. 【K8s Compute Scheduling and Data Adaptation】If different business departments have different data format dependencies, how do you handle compute scheduling support in k8s? 「Alibaba」
3. 【Challenges in Deploying Large Models on Kubernetes】What is the biggest challenge you faced when deploying large AI models on Kubernetes, and how did you solve it? 「Tencent」
4. 【PD Separation and Hybrid Deployment】Explain PD separation in detail. What are the issues at the inference framework level, and how do you implement PD hybrid deployment? 「Meituan, Alibaba」
5. 【Router Mechanism】In what form does the router exist? What is its startup method and the specific processing flow when data arrives (including function names)? What is the router's strategy? 「ByteDance Seed」
6. 【Stability and Efficiency of vLLM in Large-Scale Training】How do you ensure the stability and efficiency of vLLM in large-scale training? 「Tencent」
7. 【Deployment and Tuning with vLLM】How do you deploy and tune an inference service using vLLM? 「Meituan」
8. 【Comparison of Cloud and Self-Built Platforms】What is your view on the trade-offs between cloud vendors' AI platforms (such as SageMaker, VertexAI) and self-built platforms (Build vs. Buy)? 「Meituan」
9. 【Technical Selection for Low Latency and High Throughput】If a client requires both low latency and high throughput, how do you select the technical solution? 「Tencent」
10. 【Vector Index System Transformation】If you need to introduce a vector index system, what modifications are required for the online serving service? 「Tencent」
11. 【Compute Power Allocation and Load Balancing for Large Model Inference】How do you allocate compute power and balance the load when performing inference on the DeepSeek 671B model? 「ByteDance」
12. 【Engineering Optimization vs Model Fine-Tuning】How do you determine whether a problem can be solved through engineering pipeline optimization or requires model fine-tuning and training? 「ByteDance Seed」
13. 【Automatic Scaling Strategy for AI Inference Services】How do you design an automatic scaling strategy for AI inference services? 「Tencent」
14. 【Inference Framework Construction】How is the inference framework constructed? 「Alibaba Tongyi」
15. 【Plugins and Low-Level Profiling】Why make it a patch in a plugin rather than directly integrating it into a lower-level profiling tool? 「Baidu」
16. 【Model Serving Design】What is model serving, and how do you design a high-performance model serving system? 「Ant Group」
17. 【Efficient AI Model Version Rollback Mechanism】How do you design an efficient AI model version rollback mechanism to ensure rapid recovery? 「JD」
18. 【Balancing Model Accuracy and Deployment Efficiency】In computer vision development, how do you balance "model accuracy" and "deployment efficiency"? 「JD」
19. 【Case of Solving AI Model Deployment Compatibility Issues】Please describe a case of an AI model deployment compatibility issue you solved. 「JD」
20. 【Performance Bottleneck Diagnosis in Model Deployment】If a performance bottleneck occurs during model deployment, how do you resolve it? 「ByteDance」
21. 【Sandbox and Monitoring Implementation】How do you implement sandbox and monitoring? 「Meituan」
22. 【Feature Production and Snapshot Flow】What is the complete architecture for feature production and snapshot flow? 「Tencent」
23. 【Online AI System Fault Diagnosis and Repair】Common online AI system faults include timeouts, errors, context overflows, and frequent hallucinations. How do you diagnose and repair these issues? 「Alibaba Tongyi」
24. 【Online Inference System Fault Diagnosis】Describe an experience of diagnosing a fault in an online inference system. 「Ant Group」
25. 【Online Fault Localization】How do you distinguish between retrieval faults, model generation faults, and business data faults in online issues? 「Meituan」
26. 【Engineering and Testing of Autonomous Driving Algorithms】As a campus-recruited autonomous driving algorithm engineer, how do you assist in the engineering implementation and testing validation of algorithms? Please explain the core assistance directions (such as algorithm code optimization, data collection and processing, simulation test scenario setup, real-vehicle test data analysis), common methods, and precautions. 「JD」
27. 【Optimization Measures for Large Model Deployment on Edge Devices】When deploying large models to edge devices, vehicles, endpoints, mobile devices (such as the JD app), or resource-constrained environments, what optimization measures would you take? Please explain the deployment methods, considerations, and specific optimization solutions for each. 「JD, ByteDance, Baidu, Ant Group」
28. 【Handling High Concurrency in Model Services】How do you handle high concurrency in model services? 「Baidu」
**L5 Comprehensive and Frontier**


1. **[Agent Sandbox Design]** If you want to design a sandbox environment for an Agent that can start up in seconds, how would you design it, specifically discussing concurrent elastic scheduling, session-level state maintenance, and strong security isolation? **[Alibaba]**
2. **[LibTorch Java and Flink Integration]** How can a training/inference framework built on LibTorch Java bindings adapt to Flink's dynamic scaling and fault tolerance mechanisms, leveraging Java's ecosystem advantages to ensure uninterrupted training/inference and improve overall system availability? You need to explain how to use Java's advantages to enhance the stability of the framework. Additionally, how can you optimize the resource consumption of LibTorch Java bindings in a Flink cluster, combining Spring AI's configuration management to achieve high-performance inference? How can you ensure seamless integration between Spring AI's invocation of LibTorch Java bindings for inference and Flink's stream data processing to reduce data transmission latency? How can you encapsulate the inference interface of LibTorch Java bindings in Spring AI, in conjunction with Flink's Checkpoint mechanism, to ensure traceability of inference results? Furthermore, when integrating LibTorch Java bindings with Spring AI, how can you optimize the efficiency of model parameter passing to enhance inference performance in high-concurrency scenarios with Flink? How can you solve the coordination problem between model loading and Flink task scheduling to accelerate inference response? **[Alibaba]**
3. **[LoRA Weight Rapid Switching]** If you want to provide a highly customizable fine-tuning (such as LoRA) multi-modal API cluster service on Tencent Cloud, how would you design the underlying model loading architecture to support millisecond-level rapid switching of LoRA weights for tens of thousands of different clients without causing a server VRAM bottleneck? **[Tencent]**
4. **[Real-time Inference System for Tens of Millions of Users]** Design a real-time AI inference system that supports tens of millions of users. **[Ant Group]**
5. **[Unified Multi-modal Service Platform]** How would you design a unified service platform that supports multi-modal models, both real-time and offline? **[JD.com]**
6. **[Multi-tenant AI Platform Architecture]** Please design a multi-tenant AI platform architecture to ensure resource isolation and fair scheduling. **[JD.com]**
7. **[HTTP Gateway for Large Models]** Implement an HTTP gateway for large model inference scenarios, supporting: intelligent routing, load balancing, and KVCache-aware scheduling. **[Ant Group]**
8. **[Deployment Scheme for Large Models]** Using two 8-card H100 servers for a 700B model deployment with FP8 precision, how can you achieve TTFT < 2 seconds and TPOT within 50ms without adjusting parameters like max-num-seqs? **[Alibaba]**
9. **[SLA and Stability of Large-scale AI Clusters]** How can you ensure the SLA and stability of large-scale AI clusters, including mechanisms for gray release, circuit breaking, and fault drills? **[Tencent Huiyuan]**
10. **[Collaborative Optimization for Model Accuracy Degradation]** For extremely lightweight visual-linguistic models deployed on the client side (such as within WeChat on mobile devices), if you find a significant drop in accuracy in specific vertical scenarios (such as invoice OCR understanding), how would you allocate the retraining or fine-tuning load path between the cloud and the client side? **[Tencent]**
11. **[High-availability Large Model Inference Service]** Design a high-availability large model inference service; how would you design a highly available model service platform to ensure 99.99% SLA? **[JD.com, ByteDance]**
12. **[High-concurrency Service Optimization]** During peak hours, user consultations are lagging, Agent responses are timing out, and LLM inference times are fluctuating greatly. How can you optimize the entire chain from service architecture, queue strategy, caching, and degradation? Additionally, in high-concurrency scenarios, how can you implement rate limiting, degradation, circuit breaking, and caching optimization for Agent services? **[Meituan]**

## GPU and Hardware Architecture

**L0 Insufficient Context (Difficulty to be Determined)**


1. **[Insufficient Context]** How do you calculate the context on the CPU side and the GPU side? **[Baidu]**

**L1 Basic Understanding**


1. **[GPU Resource Allocation and Scheduling]** How many cards are in the group, and how many can each person use on average? Is there a dedicated card pool here, and what is the approximate queue time? **[Tencent, Alibaba Tongyi]**
2. **[PPU Definition]** What is a PPU card? **[Tencent]**
3. **[Training GPU and Framework]** What GPU is used for actual training, and how much VRAM does a single card have? Have you used chips from other manufacturers? What cards are used for deployment? What training framework and resources are used? **[ByteDance, Baidu, Alibaba, Alibaba Tongyi]**

**L2 Principle Understanding**


1. **[AIPC Chip]** Have you specifically looked into some AIPC chips? **[Baidu]**
2. **[CPU and GPU Architecture Comparison]** What are the main differences in the architectural design between CPUs and GPUs? Why are GPUs better suited for large-scale parallel computing and AI training, while CPUs are better for low-latency tasks? **[JD.com, Baidu]**
3. **[CPU Memory Hierarchy]** What is the memory hierarchy of a CPU (such as registers, L1/L2/L3 caches, main memory)? What are the characteristics of their speed, capacity, and access latency? **[Baidu]**
4. **[CPU Peak Computational Power Calculation]** How do you calculate the peak computational power of a CPU? For example, for a 4-core CPU with a clock speed of 3.0GHz, where each cycle can execute 4 floating-point instructions, what is its peak computational power? **[Baidu]**
5. **[CPU Parallel Strategies]** Parallel strategies of a CPU. **[Baidu]**
6. **[CPU Cache Structure]** The organization structure of CPU Cache. **[Baidu]**
7. **[cspuid]** What is the meaning of cspuid? **[Meituan]**
8. **[GPU Basic Execution Units and Thread Scheduling]** 1. Have you conducted performance tests and comparisons with other cards? Please explain the test results. 2. What is the basic execution unit of a GPU? 3. What is the relationship between thread blocks and warps? **[Kuaishou, Tencent]**
9. **[GPU Memory Hierarchy]** What is the memory hierarchy of a GPU (such as registers, Shared Memory, Local Memory, Global Memory)? What are the characteristics of their speed, capacity, and access latency? **[Baidu]**
10. **[GPU High Throughput Design]** In what ways does a GPU demonstrate its focus on improving throughput? Please elaborate on its high-throughput design. **[Baidu]**
11. **[Nsight Tool]** Are you familiar with Nsight? **[Alibaba]**
12. **[PCIe and NVLink]** What are PCIe and NVLink, and how do they impact training performance? **[Ant Group]**
13. **[Tensor Core and CUDA Core]** The difference between Tensor core and CUDA core. **[Baidu]**
14. **[Memory and VRAM Differences]** The differences between memory and VRAM? **[Alibaba]**
15. **[Base Model Hardware Selection]** What card is used for the base model here? **[Baidu]**
16. **[Biren Card CUDA Compatibility]** Is the Biren card compatible with CUDA? **[Alibaba Tongyi]**
17. **[Operation Types and Computational Limits]** Which category of limitation (memory bound or compute bound) do large matrix multiplication and summation operations belong to? **[ByteDance Seed]**
18. **[Model Training Resource Requirements]** How many GPUs were used to train a 32B model? **[Tencent]**
19. **[Floating Point Number Formats Comparison]** Comparison of floating point number formats: the differences between FP32, FP16, and BF16? **[Baidu]**
20. **[Power Efficiency Ratio]** Power efficiency ratio in AI-HPC. **[Baidu]**
21. **[Chip Peak Computational Power]** What is the peak computational power of BR166? **[Alibaba Tongyi]**

**L3 Implementation and Application**


1. **[Key Metrics for AI Cluster Monitoring]** What key metrics should be monitored for an AI cluster? **[Tencent]**
2. **[Burst Transmission Alignment]** If burst length = 5 and the first transfer is not aligned, how many transfers does the downstream need to make? **[ByteDance Seed]**
3. **[CPU Cache Line vs. GPU Sector]** The CPU's Cache Line is 64 Bytes, how many bytes is a GPU sector typically? What are the design differences between them? **[Baidu]**
4. **[CPU Parallel Strategies]** What are the three major parallel strategies on a CPU (such as instruction-level parallelism, data-level parallelism, thread-level parallelism)? Please provide examples of their application scenarios and implementation methods. **[Baidu]**
5. **[CPU Latency Optimization Design]** In what ways does a CPU demonstrate its focus on reducing latency? For example, how do techniques like branch prediction, cache design, and pipelining reduce latency? **[Baidu]**
6. **[Impact of CPU Pipeline Stages]** The impact of the number of CPU pipeline stages: is more always better? What are the advantages (such as increased clock speed) and disadvantages (such as increased penalty for branch prediction errors) of increasing the number of pipeline stages? **[Baidu]**
7. **[CPU Memory Access Optimization]** Methods for optimizing CPU memory access. **[Baidu]**
8. **[GPU Warp Scheduling]** When launching many threads, how does a GPU schedule which Warp to execute? **[Baidu]**
9. **[GPU Model Comparison and Selection]** Trends in AI chip development (ASIC, FPGA, etc.); characteristics of different generations of GPU architectures (Volta, Ampere, Hopper, etc.); how to choose an accelerator card? Compare the computational power and communication performance of A100 and H20, as well as their differences from NVIDIA cards. **[Tencent Huiyuan, Ant Group, Alibaba, Alibaba Tongyi]**
10. **[GPU Memory Hierarchy]** Data from global memory to local memory passes through L1 and L2 caches. **[Baidu]**
11. **[GPU and CPU Collaboration and Parallelism]** Optimization of GPU and CPU collaboration; advantages of GPU parallel computing. **[Baidu]**
12. **[GPU Asynchronous and Synchronous]** Asynchronous and synchronous operations on a GPU. **[Baidu]**
13. **[GPU Performance and Power Efficiency Optimization]** Methods for optimizing GPU performance; optimizing GPU power efficiency. **[Baidu]**
14. **[GPU Stream Multiprocessors and Warps]** Please explain in detail the stream multiprocessors inside a GPU and the concept of warps. **[Alibaba]**
15. **[Comparison of GPU Ecosystems]** What are the differences between different GPU ecosystems? **[Alibaba]**
16. **[Hopper Architecture Precision Support]** The Hopper architecture of H20 is better optimized for which data precision formats? **[Alibaba]**
17. **[IndependentThreadScheduling]** The concept of IndependentThreadScheduling. **[Baidu]**
18. **[GPU Resource Management in K8s]** How do you manage GPU resources in K8s? **[Meituan]**
19. **[Memory-bound Determination Metrics]** How do you determine if a task is memory-bound? What metrics are used for this determination? **[Alibaba]**
20. **[RegisterSpill]** Definition and impact of RegisterSpill. **[Baidu]**
21. **[Roofline Model]** Roofline analysis? **[Alibaba]**
22. **[Difference Between SIMD and SIMT]** What are the main differences between SIMD (Single Instruction Multiple Data) and SIMT (Single Instruction Multiple Threads)? How does SIMT better adapt to the CUDA programming model? **[Baidu, Tencent]**
23. **[Relationship Between Warp and SM Occupancy]** The relationship between Warp and SM activity/SM active/SM occupancy? **[Alibaba]**
24. **[Comparison of X86 and ARM Architectures]** Differences between X86 and ARM architectures in the context of deep learning? **[Tencent Huiyuan]**
25. **[Memory Channel Design]** Why are there three write channels and two read channels? **[ByteDance Seed]**
26. **[Single-card LLM Training Requirements]** If you want to train an LLM using only one GPU, what are the requirements for the GPU? **[Tencent Huiyuan]**
27. **[Inter-card Communication]** Communication between GPUs. **[Baidu]**
28. **[Adaptation of Domestic Chips]** What issues were encountered during the adaptation of the 910B chip? **[JD.com]**
29. **[Processor Performance Evaluation]** How do you evaluate processor performance? **[ByteDance Seed]**
30. **[Device Profile in Heterogeneous Clusters]** What should be included in the device profile of a heterogeneous cluster? **[Alibaba Tongyi]**
31. **[Unified Address Space vs. Explicit Address Space]** What are the differences between unified address space and explicit address space? **[Alibaba]**
**L4 Optimization and Diagnostics**


1. **AI Infrastructure Evaluation** Do you think JD's current AI infrastructure is sufficient to support its future LLM strategy? 「JD」
2. **AI Infrastructure Trends** Technical trends in the AI Infra field, and the development directions of edge computing and Serverless AI platforms. 「Tencent」
3. **AI Chip Architecture Comparison and Adaptation** Architectural differences and optimization strategies for AI chips (such as NVIDIA H100, domestic chips); what are the similarities and differences between Huawei's cards and N cards in terms of architecture, scenarios, and strengths? What are the differences and pitfalls in operator migration (MUSA/CUDA) and communication library adaptation for domestic GPUs (e.g., Moore Threads) compared to NVIDIA? What are the challenges in memory isolation (MIG/cGPU-like), driver compatibility, and ecosystem adaptation for domestic AI chips in cluster deployment? How do you validate the adaptation of heterogeneous acceleration cards? What dimensions should be considered when choosing between MUSA's new features and the stable CUDA ecosystem? If you encounter hardware compatibility issues during model deployment, how would you handle them? Have you encountered any problems using Huawei's framework and cards for SFT? 「JD, ByteDance, Tencent, Tencent HMI, Alibaba Tongyi」
4. **GPU Monitoring and Performance Optimization** Key metrics for monitoring GPU utilization, memory, IB network packet loss, and PCIe jitter in AI Infra, and the implementation of Prometheus + DCGM; if DCGM and NVML are insufficient, how can Nsight System and Nsight Compute be used for performance optimization analysis in multi-card clusters? What if you need to check lower-level hardware metrics? How do you design GPU metric monitoring for multi-card clusters? How do you identify and optimize low GPU utilization issues? What are the challenges and cache affinity scenarios in implementing GPU topology-aware scheduling (NVLink/PCIe) in K8s, and how is MIG slicing configured? 「Baidu, Baidu Wenxin, Meituan, Tencent HMI, Ant Group, Alibaba」
5. **RDMA Network and Selection** The advantages of RDMA in AI clusters, the comparison and packet loss impact of RoCE and InfiniBand, and how to optimize them? 「Tencent, Tencent HMI」
6. **Tensor Core and CUDA Core Activity and Degradation Judgment** Explain in detail the concepts of tensor core active and cuda core active, and how to determine if LLM inference has degraded due to precision or dimension mismatch based on these pipeline metrics? 「Alibaba」
7. **Model Parameter Calculation** Manually calculate the parameter count of DeepSeek V3. 「ByteDance」

**L5 Comprehensive and Cutting-Edge**


1. **GPU Resource Scheduling and Quota System Design** How would you design a GPU resource scheduling system? How would you design a GPU resource quota system that supports multi-tenancy? 「Tencent, Ant Group」
2. **Next-Generation Infra Hardware Collaboration** Next-generation Infra hardware collaboration design: what should the next-generation "building blocks" look like, i.e., more focused on next-generation Infra and hardware collaboration design? If you were to design the next-generation AI chip or server, what characteristics would you focus on? 「Meituan, Alibaba」
3. **Challenges and Opportunities of LLM Infra** From an Infra perspective, what new challenges and opportunities will future LLM technologies (such as MoE architecture, multimodal models) bring? 「Meituan」
4. **End-to-End Model Adaptation for Low Compute Power** If you cannot use NVIDIA GPUs or can only use Horizon's J6 (Journey 6), how would you design your end-to-end model to adapt to this "sparse" compute power? 「ByteDance」

## Engineering Framework

**L1 Basic Understanding**


1. **AI Coding Tools** What AI coding tools do you usually use? 「Tencent」
2. **PaddlePaddle Framework** Do you know PaddlePaddle? 「Baidu」
3. **PyTorch Core Functions** Are you familiar with PyTorch? What are the core basic functions of PyTorch? 「Kuaishou, Baidu」
4. **Career Direction Preference** Do you prefer to work on operators or frameworks in the future? 「Baidu」

**L2 Principle Understanding**


1. **CC Usage Experience** What are your habits and insights when using cc? 「ByteDance Seed」
2. **CC Compression Threshold** What is the default compression threshold in cc? 「ByteDance Seed」
3. **Harness and Loop Engineering** Explain the terms harness and loop engineering. 「Baidu Wenxin」
4. **Differences Between Dynamic Graph and Static Graph** Briefly describe the fundamental differences between PyTorch's dynamic graph and TensorFlow's static graph. 「JD」
5. **Open-Source Framework Usage Experience** Have you truly used verl, vLLM, Ray, DeepSpeed? Which open-source frameworks have you used, such as DeepSeed, PyTorch, etc.? 「ByteDance Seed」
6. **Fine-Tuning Framework Selection** Do you use the PEFT library directly, or do you use LLama Factory? 「Ant Group」
7. **Data Loader and Sampler Differences** What are the differences between torch dataloader and data sampler? What functions does the dataloader have? 「Tencent, Tencent HMI」
8. **Computation Graph Working Principle** How does a computation graph work? 「Kuaishou」

**L3 Implementation and Application**


1. **New AI Infrastructure Technologies** What new AI Infra technologies (such as Serverless inference, heterogeneous scheduling, FP8 training, dspark architecture) have you been learning recently? Have you been following the latest developments in Infra? 「Tencent HMI, Alibaba」
2. **PyTorch GPU Resource Management** (Follow-up) Have you tried managing GPU resources using PyTorch? 「Kuaishou」
3. **TensorFlow Plugin vs. PyTorch Extension** Why does TensorFlow's plugin mechanism seem cumbersome compared to PyTorch's extension? What are the differences? 「Alibaba」
4. **Intermediate Result Dependency Handling** If there are intermediate results in a series of operators that are dependent on other branches, what do you do? 「Alibaba」
5. **Variable-Length Sequence Handling** How do you handle variable-length inputs (such as different trajectory lengths) in PyTorch? Specifically, explain the usage pitfalls of `pack_padded_sequence` and `pad_packed_sequence`. 「ByteDance」
6. **Data Loading Pipeline Optimization** How do you pre-load data for large models or deep learning? How do you optimize the data loading pipeline? 「Ant Group, Alibaba」
7. **Model Version Management** Describe an AI model version management problem you have handled and your solution. 「JD」
8. **MOE Architecture Implementation in Frameworks** How is the MOE architecture implemented in frameworks? 「Baidu」
9. **Operator Handling After Batching** How do you handle operators at the layer level after batching? 「Baidu」
10. **Automatic Differentiation Implementation** How is automatic differentiation implemented in PyTorch? 「Baidu」
11. **Automated Machine Learning Training** Have you explored using AI to automatically train models? Please share what you know. 「ByteDance」
12. **Training Framework Usage and Selection** What training frameworks do you commonly use? How do you select a training framework? 「ByteDance, Tencent HMI」

**L4 Optimization and Diagnostics**


1. **AI Infrastructure Team Management** How do you manage the technical direction and technical debt of an AI Infra team? 「Tencent」
2. **AI Infrastructure Performance Bottleneck** Describe a performance bottleneck issue you encountered in an AI infrastructure project and how you analyzed and resolved it. 「JD」
3. **AI System Architecture Concepts** In designing a complex AI system, how do you understand and divide the concepts of engine, sub-engine, and skill? 「ByteDance」
4. **AI Training Storage System Selection** How do you choose an appropriate storage system for AI training? 「Ant Group」
5. **Gang Scheduler Implementation** Write an algorithm: implement a simple Gang Scheduler scheduling algorithm. 「Tencent」
6. **Kubernetes Operator and CRD** Kubernetes Operator development experience, how to design CRD to manage the lifecycle and elastic scaling of training tasks? 「Tencent HMI」
7. **Platform Engineering and Development Efficiency** Practices of platform engineering in AI Infra, and how to improve development efficiency? 「Tencent」
8. **Data Loading Performance Optimization Case** Describe a case where you optimized the data loading performance for AI training, including specific technical methods and results. 「JD」
9. **Machine Learning CI/CD Process** How do you implement the CI/CD process for ML models? 「Ant Group」
10. **Pipeline Parallelism Performance Analysis** How do you profile when writing pp? 「ByteDance Seed」
11. **Feature Store System Design** How do you design an efficient feature store system? 「Ant Group」
12. **Training Workflow Setup** Can you set up data, training, rollout, and evaluation workflows? 「ByteDance Seed」
13. **Training Framework Source Code Analysis** Explain the implementation of algorithms by analyzing the source code of training frameworks. 「Tencent」
14. **Training Pipeline Evaluation and Optimization** How do you evaluate and optimize the end-to-end training pipeline? 「Ant Group」
**L5 Comprehensive and Cutting-Edge**

1. **MLOps Platform Design** How to design an efficient MLOps platform to manage the entire lifecycle of large models (from data preparation, model training, to deployment)? 「Meituan」

## Other AI Systems

**L2 Principle Understanding**

1. **AI Infrastructure Internship Contributions** Introduce the technical work and core contributions related to the AI Infra internship. 「Alibaba」

**L3 Implementation and Application**

1. **Challenges in Handling Large-Scale Multimodal Data** What storage and computational challenges have you encountered when handling large-scale multimodal data? 「Ant Group」

**L4 Optimization and Diagnosis**

1. **Model Performance Optimization** Algorithm design: how to optimize model performance for a given scenario. 「Tencent Hunyuan」

# Data and Evaluation

## Data Collection and Cleaning

**L0 Insufficient Context (Difficulty to be Determined)**

**Insufficient Context**

1. Training data? 「Alibaba」
2. After this question, what data and training methods would you use to filter and evaluate the value of online user log data? 「ByteSeed」
3. After this question, what data and training methods would you use to improve this capability? 「ByteSeed」

**L1 Basic Knowledge**

1. **Use of Synthetic Data** Do you have synthetic data? 「Tencent」
2. **Experience in Handling Large-Scale Data** Have you handled large-scale data before? 「Tencent」
3. **Types of Numerical Data** What types of numerical data are you referring to? 「ByteDance」
4. **Data Distribution Description** What is the data distribution like? 「Baidu」
5. **Data Source** Data source-related questions: 1. What dataset is used? Where does the dataset come from? 2. What is the data source? 「JD, Baidu, Ant Group, Alibaba」
6. **Data Scale** Data scale-related questions: 1. How many human annotators will be involved, and what is the final scale? 2. How much data do you generate in a day? 3. What is the scale of post-training data? 4. How much data is in the database? 5. What is the data scale? 6. How large is the dataset? 7. How much data is generated online each day? 8. How much data is used approximately? 「JD, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group」
7. **Dataset Composition** What is the composition of the dataset? 「Baidu」
8. **Label Source** Are the labels manually annotated? Who annotates them? 「Alibaba」

**L2 Principle Understanding**

1. **Types of Data by Different Signals** Can you explain the data types under different signals? Please describe the characteristics of each type. 「ByteSeed」
2. **Image and Video Data Filtering Tools** What tools have you used for filtering image and video data? Please list and briefly describe them. 「Ant Group」
3. **Necessity of Data Shuffling** What is the necessity of data shuffling? Please explain its role. 「Alibaba Tongyi」
4. **Data Augmentation Methods** Have you considered data augmentation? What are the common methods? Please list them. 「Baidu」
5. **Understanding of Data Layer Position** This position mainly focuses on the data layer. What is your understanding of the position's direction? Please share your thoughts. 「ByteDance」
6. **Purpose of Data Cleaning and Balanced Sampling** Why is data cleaning and balanced sampling necessary? Please explain the purpose and necessity. 「Alibaba」
7. **Data Filtering and Cleaning Logic** What is the filtering logic? What is the cleaning logic? Please explain the logic for data filtering and cleaning. 「JD, Baidu」
8. **Sample Selection Bias** What is sample selection bias? Please explain the concept and its impact. 「Alibaba Tongyi」
9. **Sources of Positive and Negative Samples** Where do positive and negative samples come from? Please explain the sources and acquisition methods. 「Meituan」
10. **User Research Object Selection** What kind of users would you specifically target for user research? Please explain the selection criteria for user research. 「ByteSeed」
11. **Online Data Sampling Methods** How is online data sampled? Please explain the methods for online data sampling. 「Meituan」
12. **Training Data Preparation** How is training data prepared? Please explain the process of training data preparation. 「Baidu Wenxin」
13. **Training Data Cleaning** How is training data cleaned? Please explain the steps and methods for training data cleaning. 「Meituan」
14. **Training Corpus Acquisition and Scale** How is the training corpus acquired, and how large is it? Please explain the acquisition methods and scale of the training corpus. 「JD」

**L3 Implementation and Application**

1. **Flexibility of ETL Logic** Why not use fixed ETL logic? 「Alibaba」
2. **Views on Data Processing for LLM Training** What are your views on data processing for LLM training? 「Tencent」
3. **Minhash Principle and Bucket Definition** What is the principle of minhash? What does a bucket refer to in minhash, and how is it defined? 「Tencent」
4. **Channels for Acquiring Prompts** What channels can be used to scale the acquisition of prompts? 「ByteSeed」
5. **SFT Data Cleaning and Quality Filtering** What is the process for SFT data cleaning, and how is quality filtering performed? 「ByteDance, Meituan」
6. **Impact of Instrumentation on Execution Flow** Does instrumentation itself affect the original execution flow, and could it introduce bias in the results? 「Baidu」
7. **Handling Data Imbalance** How do you handle data imbalance? 「Meituan」
8. **Ensuring Data Distribution Diversity** How do you ensure the diversity of data distribution? 「ByteSeed」
9. **Post-Data Collection Analysis and Processing** How should data be analyzed and processed after collection? 「ByteDance」
10. **Data Cleaning Strategies and Filtering** How do you perform data cleaning? What strategies are used? Is there any data filtering or cleaning? 「JD, ByteDance, Tencent, Ant Group」
11. **Data Filtering and Training Value Assessment** How would you filter logs to ensure the selected data has training value? 「ByteSeed」
12. **Data Processing and Cleaning Workflow** Full workflow for data processing and cleaning: including AI implementation methods, data collection and distribution impact, data cleaning and validation, noise cleaning, dataset processing and cleaning, label cleaning process and effect, consistency between samples and features, sample landing mechanism, detailed process from data crawling to model training, data source and construction process for knowledge bases, persona conflict cleaning rules, extracting training dialogues from user behavior logs, and pre-training data selection. Please provide a detailed explanation of the specific practices, rules, effects, and impact on success rate for each step. 「JD, ByteSeed, ByteDance, Baidu, Tencent」
13. **Ensuring Dataset Accuracy** How do you ensure the accuracy of the constructed dataset? 「Baidu」
14. **Splitting Time-Series Datasets** How do you split a time-series dataset into training and testing sets? 「Ant Group」
15. **Methods for Collecting Spatiotemporal Data** How do you collect spatiotemporal data? 「ByteDance」
16. **Data Augmentation Techniques in Testing** Please share a data augmentation technique you used in testing. 「JD」
17. **Ensuring Diversity and Representativeness of Test Data** How do you ensure the diversity and representativeness of test data? 「JD」
18. **Ensuring Realism and Controllability of Test Environment** How do you ensure the realism and controllability of the test environment? 「JD」
19. **Handling Inconsistent Click Definitions** How do you handle inconsistent click definitions in different scenarios? 「ByteDance」
20. **Extracting User Dissatisfaction Samples** How do you extract samples of user dissatisfaction responses? 「ByteSeed」
21. **Training Set Sampling Methods** How do you sample the training set? 「ByteDance」

**L4 Optimization and Diagnosis**

1. **Scaling Up and Parameter Estimation** Introduce scaling up: how do you evaluate the data scale needed for the current scenario and determine the required dense parameter quantity? 「ByteDance」
2. **Most Complex Data Cleaning Case** Please share the most complex data cleaning case you have handled (describe the most complex dataset and the challenges encountered). 「Ant Group, Alibaba」
3. **Data Cleaning and Balancing for Large Models** In large model training, how do you perform data cleaning, processing, and balancing? What operations can make it easier for the model to achieve better performance? 「Baidu, Baidu Wenxin」
4. **Data Cleaning and Verification for Inference Chains** After constructing prompts and inputting them into GPT to generate inference chains, what data cleaning and quality verification work was done? 「Baidu」
5. **Data Synthesis and Cleaning Pipeline** Data synthesis pipeline, data cleaning. 「Ant Group」
6. **Data Reinfusion Testing and Simulation Scenario Generation** What is data reinfusion testing? How do you use road-collected data to generate simulation scenarios to validate updates to planning algorithms? 「Tencent」
7. **Data Exploration and Feature Construction** Data exploration, feature construction, and insights from significant features for three tables. 「JD」
8. **Judging New Users in Fraud Rings** If there is a table containing some fraud rings, with transactions using a shared IP, and various attributes such as time, amount, delivery address, etc., how would you determine how many users are new within three days? 「Ant Group」
9. **Handling Sensitive Words in Massive Data** How do you handle data in massive datasets, such as removing sensitive words, and what issues might arise and how would you address them? 「Tencent」
10. **Low-Quality Filtering and Deduplication for E-commerce Pre-training Data** If you are to preprocess e-commerce domain pre-training data, how would you perform low-quality filtering and deduplication? What simple metrics can quickly assess data quality? 「Pinduoduo」
11. **Sample Collection for Speech Recognition LLM** For a speech recognition LLM project, how would you collect samples? 「Tencent」
12. **Data Selection for Domain Model Continual Pre-training** How do you select data for domain model continual pre-training? 「ByteDance, Baidu」
**L5 Comprehensive and Cutting-Edge**

1. **Massive Multimodal Data Auto-Cleaning Pipeline** Design a fully automated data cleaning, threshold filtering, and curriculum learning pipeline to obtain high-quality samples from massive multibillion-scale multimodal internet data (containing a large amount of watermarks and vulgar content), supporting rapid pre-training iteration and avoiding data pollution. It should cover the entire process from initial collection to final sample output, including data source selection, cleaning strategies, quality assessment, and curriculum learning arrangements. 「JD, ByteSeed, Tencent」

## Data Construction and Annotation

**L1 Basic Understanding**

1. **Dataset Sources and Construction** What are the specific details of the dataset? Including its form, data examples, data format, types of text data, and whether it is a Q&A dataset or another type? Is the dataset a public dataset or constructed in-house? Is the construction logic automated or manual? Is it labeled by the operations team? 「JD, ByteSeed, ByteDance, Baidu, Meituan, Tencent Hunyuan, Ant Group, Alibaba」

**L2 Principle Understanding**

1. **Fine-Tuning Dataset Size** How large is the fine-tuning dataset? 「Tencent」
2. **Data Construction and Synthesis** How is the data constructed? Please describe the data construction plan. What model is used to synthesize the data? Will the synthesized web data also be filtered using fastText? What are the algorithmic tasks (data synthesis, pre-training of small models)? How is training data generally handled, and what is emphasized? Project details: Does the training data cover various fields or is it biased towards a specific vertical field? 「JD, ByteDance, Baidu Wenxin, Meituan, Tencent, Tencent Hunyuan, Alibaba, Alibaba Tongyi」
3. **Data Annotation** How are labels designed? Labeling, label selectors? What makes a label qualified? 「Meituan, Ant Group, Alibaba」
4. **Data Format and Structure** What does the data structure and data format look like? 「ByteSeed, Meituan, Alibaba」
5. **Data Category Division** Do you consider dividing data into more categories when categorizing data? 「Tencent」
6. **Dataset Splitting** How is the dataset split? 「Meituan」
7. **Handling Imbalanced Samples** What is the ratio of positive to negative samples in the dataset? 「JD」

**L3 Implementation and Application**

1. **CoT Manual Annotation Method** Follow-up 2: How do you manually annotate the above CoT? Describe the manual annotation process for CoT (chain-of-thought) data, including annotation norms and quality control. 「ByteSeed」
2. **Dynamic Sampling Strategy** DynamicSampling: Introduce dynamic sampling strategies to improve sample efficiency by filtering out samples with accuracy of 0 or 1, ensuring that each batch retains samples with effective gradients, thus enhancing training stability and efficiency. 「Baidu」
3. **Feedback Data for Training** How is the feedback data specifically used for training? Discuss how feedback data (such as human feedback) is used for model training, such as reinforcement learning, fine-tuning, etc. 「ByteSeed」
4. **Quality Assurance of Synthetic Data** How is the quality of synthetic data ensured? 「Meituan」
5. **High-Value Hard Example Selection** How are high-value hard examples selected? Describe methods for selecting hard examples, such as based on model uncertainty, loss values, diversity, etc. 「Ant Group」
6. **Hard Negative Sample Construction** How are hard negative samples constructed? 「Tencent」
7. **Handling Severe Imbalance in Multimodal Data** How do you handle severe imbalance in the ratio of images to text in training data (e.g., 1:100)? 「Tencent」
8. **SFT Data Construction** How is the SFT data constructed? Given a scenario, how do you construct the data? What considerations are involved? When fine-tuning Qwen, how is the data constructed? What data cleaning methods are used (such as deduplication, noise reduction, format standardization)? How is the data ratio handled (such as the ratio of general data to domain-specific data)? 「Tencent, Tencent Hunyuan, Ant Group」
9. **Fine-Tuning Dataset Construction and Cleaning** How is the fine-tuning dataset constructed, cleaned, deduplicated, and annotated? What problems can low-quality data cause? Please provide a detailed introduction combining the structure, scale, and data cleaning and quality verification steps of the fine-tuning dataset in the project. How is the instruction dataset constructed? How is the data constructed? How do you construct a high-quality training set? How do you demonstrate the high quality of the training set? How do you do it through the core component Dataset? What is the process of constructing data and prompts? How is the dataset constructed: data crawling, high-quality data filtering process? How are samples constructed? How is the training data constructed? What is the output format of the training samples in the project? 「JD, ByteDance, Tencent, Tencent Hunyuan, Alibaba, Alibaba Tongyi」
10. **Teacher Model Temperature Setting** How is the temperature set when the teacher model labels answers? 「Tencent」
11. **Data Synthesis Method** How is data synthesis done? 「Meituan」
12. **Data Augmentation Method** How do you specifically perform data augmentation? Why did you choose these three data augmentation methods? 「ByteDance」
13. **Data Construction Method** How is your data constructed, and what is the special form? 「Tencent Hunyuan」
14. **Data Annotation Process** Questions related to the data annotation process: 1. Is labeling a system process or a manual process? What are the labels? What is the basis for judgment? Is there any special handling in the labeling step? 2. Manual annotation vs. model annotation, what problems might you encounter if using a model to label? How do you label a teaching-level code? (Refer to data classification on platforms like LeetCode, using public data as a base, then labeling) If it's manual annotation, isn't the cosine similarity redundant? 「Baidu, Tencent, Alibaba」
15. **Data Mixing Strategy** How is data mixed? 「Meituan」
16. **Data Distillation** What are the characteristics of data distillation? 「Tencent」
17. **Data Quality and Diversity** How do you ensure data quality and diversity during data construction? 「Alibaba」
18. **Data Filtering** How are perfunctory responses filtered out? 「Tencent」
19. **Data Ratio Strategy** What is the data ratio for fine-tuning? Data construction, data ratio, why do it this way, is there any significance to this ratio? How is the data ratio handled? How is the data ratio adjusted? Is there a mechanism for dynamically adjusting the plan? How is the data ratio considered? Why use 6 times the general data? What are the ratios in the experiments you mentioned? How do you do data ratio? Dynamic data ratio for training: Explain the concept of data ratio and discuss how to dynamically adjust the ratio of data from different sources or types to optimize model training. 「JD, ByteSeed, ByteDance, Pinduoduo, Baidu Wenxin, Meituan, Ant Group, Alibaba」
20. **Metadata Preprocessing** Is metadata such as formula editing specially processed? 「Tencent」
21. **Handling Imbalanced Samples** Handling imbalanced samples: Including imbalances in positive and negative sample ratios and difficulty levels. Specific methods: 1) Imbalance in positive and negative samples: oversampling, undersampling, SMOTE, adjusting loss function weights, Focal Loss, etc.; 2) Imbalance in difficulty levels: hard example mining (OHEM), resampling, Focal Loss, curriculum learning, etc. 「Meituan, Alibaba Tongyi」
22. **Sample Control Strategy** How do you control new and old samples in AReal? 「Tencent Hunyuan」
23. **Feature Engineering** What are the challenges encountered during feature engineering, and how are they solved? 「Meituan」
24. **Evaluation Dataset Construction** How should the evaluation dataset be constructed to be reliable? Discuss the principles of constructing an evaluation dataset, including representativeness, diversity, and avoiding data leakage. 「Alibaba」
25. **Zero-Shot Utilization** It's a waste to discard all-zero cases, how can they be utilized? 「Baidu Wenxin」

**L4 Optimization and Diagnosis**

1. **Hard Example Selection** If 100 million pieces of data are crawled, how do you select the data that the model is not good at? 「ByteDance」
2. **Image Data Cleaning and Annotation** The computer vision training data includes a large number of JD product images. How do you design a data cleaning and annotation strategy to improve the performance of the "fine-grained product category" model? 「JD」
3. **Multimodal Data Construction** Scenario question: In a multimodal scenario, the input is an image containing handwritten data and answer formulas, and the output is to score these answers. The details will involve considering mathematical logic, mathematical symbols, etc. What do you think needs to be considered in the data construction? 「ByteDance」
4. **High-Quality Instruction Data Cleaning** How do you design an automatic cleaning pipeline for high-quality instruction data? 「ByteDance」
5. **Data Filtering and Long Video Processing** Dataset construction techniques + filtering methods, image and video data filtering methods, how to avoid OOM in long videos? 「Tencent」
6. **Data Ratio Strategy** Introduce a data ratio strategy you are familiar with: How to balance the ratio of code, math, general text, and multilingual data? 「ByteDance」
7. **Merging Datasets for Training** How should it be done to achieve the effect of almost merging training (datasets 1&2)? 「JD」
8. **Test Data Construction** Construct various test data to identify at least 10 different types of issues, and output a detailed report. 「Ant Group」
9. **Self-Correction Data Construction** How is the data for model self-correction constructed? 「Tencent」
10. **Training Result Analysis and Data Improvement** How do you analyze training results and improve the way training data is constructed? 「Baidu」
**L5 Comprehensive and Frontier**


1. **Agent Log Classification and Metrics System** How can ultra-long, multi-segment, and structurally complex agent log data be classified and labeled according to the type of code task? For production code, teaching code, and testing/maintenance code, how can a metrics system be built that is comparable and quantifiable across six dimensions such as thinking input/output, tool invocation execution efficiency, etc.? 「Baidu」
2. **Data Distillation** Design a trapezoidal encoding data distillation algorithm to extract key frequency response features from high-dimensional S11 curves, reducing data storage and model training costs, and shortening model training time by 40%. 「ByteDance Seed」

## Data Quality and Deduplication

**L1 Basic Knowledge**


1. **Noise Handling** What is data noise? 「Alibaba」
2. **Data Deduplication Methods** Is there any deduplication? 「Tencent」
3. **Data Readability** What is readability? 「Alibaba」
4. **Data Naming Conventions** Is the naming clear? 「Alibaba」
5. **Label Distribution** What is the scale of each label? 「Alibaba」

**L2 Principle Understanding**


1. **Data Skew Judgment** How do you determine if there is data skew? 「Pinduoduo」
2. **Data Timeliness** What is data staleness? 「Ant Group」
3. **Data Quality Dimensions and Evaluation** 1. What dimensions should be considered when judging data quality? Does it include correctness and fluency? 2. What characteristics make data high-quality? 3. How do you evaluate data quality? 「ByteDance Seed, Baidu Wenxin, Tencent」
4. **Negative Sample Definition and Positive/Negative Sample Ratio** 1. Does "unlike" count as a negative event? 2. Have you paid attention to the ratio of positive and negative samples in the data? 「ByteDance, Baidu」

**L3 Implementation and Application**

**Comprehensive Data Quality and Deduplication**

1. What do you do with noisy samples? 「Meituan」
2. Can samples be shared? 「Tencent」
3. Have you encountered slow data retrieval, and what could be the reason (data skew)? 「Pinduoduo」
4. Have you encountered any bad cases? 「Meituan」
5. Do you have any automated methods to judge the quality of prompts? 「ByteDance Seed」
6. Have you considered a dual-model mutual grading scheme to verify data, and why wasn't it implemented? 「Baidu」
7. How do you coordinate between machine evaluation and human evaluation, and what do you do if there are inconsistencies? 「Tencent」
8. What are the possible reasons for significant differences in sample distribution? 「JD」
9. How do you inspect the training data for models? 「Ant Group」
10. How do you handle noise in image-text pairs (e.g., mismatched descriptions and images) to ensure data quality? 「JD」
11. Does the training data produced have an imbalance in samples? 「Baidu」
12. What does it mean for training data to be effective and accurate? 「Meituan」
13. Please describe in detail the pipeline from data processing to training, focusing on: 1. The complete process of deduplication (text and image deduplication), filtering, and decontamination; 2. Key noise to filter out (e.g., logical contradictions, factual errors); 3. Dimensions for evaluating caption data; 4. Strategies for mixing high-quality and low-quality data; 5. How to batch-screen high-complexity data; 6. The lr schedule when using a trained model to verify data quality; 7. How to ensure the accuracy of automated scoring, and whether there is a manual review process. 「ByteDance Seed, ByteDance, Meituan, Tencent, Alibaba Tongyi」


1. **AI-Generated Mask Verification** How do you manually verify AI-generated masks, and what are some tricks? 「Tencent」
2. **Synthetic Data Quality Assurance** How do you ensure and evaluate the quality of synthetic data? 「JD, Meituan」
3. **Incremental Update Issues** What issues can arise with incremental updates? 「Alibaba」
4. **Data Discard and Sampling Strategies** How do you handle discarding or sampling? 「Tencent」
5. **Data Deduplication Methods** If deduplicating Xiaohongshu notes, how do you deduplicate between notes and within notes? How is large-scale data deduplication handled? 「Baidu Wenxin, Tencent」
6. **Data Usability Judgment** How do you determine if data can be sent to model training, and what are the criteria? 「Tencent」
7. **Data Difference Impact** If 10% of the data is different, do you think this would be beneficial or detrimental to training? 「Tencent」
8. **Data Effectiveness Verification** How do you ensure that SFT data is useful? 「Tencent」
9. **Dynamic Data Ratio Adjustment** Instead of simply saying that high-quality data accounts for a certain percentage and low-quality data accounts for another percentage, and keeping it unchanged throughout, how do you dynamically adjust the ratio? 「ByteDance」
10. **Data Mixing Issues** Mixing data can help solve this problem to some extent, but what new issues can it bring? 「Meituan」
11. **Data Cleaning Strategies** Do you clean the data or adjust the strategy? 「ByteDance Seed」
12. **Data Quality Determination and Annotation SOP** How do you determine data quality, and what is the SOP for manual annotation? 「Tencent」
13. **Data Quality Standards Definition** How do you define "good data" and "bad data" in specific business scenarios? 「ByteDance Seed」
14. **Data Quality Evaluation** What is the purpose of the CPT data we construct, and what is the final quality of the data? 「Tencent」
15. **Data Quality Issue Handling** Have you encountered poor data quality in data analysis, and how did you handle it? 「Ant Group」
16. **Data Volume and Quality Control** How do you control data volume and data quality? 「Ant Group」
17. **Data Loop Screening Criteria** In model iteration and optimization, what kind of data can enter the data loop, and what are the screening criteria? 「Tencent」
18. **Sampling Without User Feedback** How do you perform effective sampling without user feedback? 「ByteDance」
19. **Time Distribution Verification** Have you tried using last year's customer data to train the model and this year's data to validate it, as in our business? 「ByteDance」
20. **Annotation Quality Evaluation** How do you evaluate the quality of annotated data? Define the standards for qualified annotated data, the dimensions for determining the effectiveness of annotations, and explain how to quantitatively evaluate the quality of the annotated dataset in actual business. 「Meituan」
21. **Annotation Quality Issue Handling** What solutions do you have when encountering data annotation quality issues? 「Ant Group」
22. **Impact of Sample Quality** Have you observed any significant impacts of training sample quality issues on model behavior? 「Baidu」
23. **Feature Leakage** How do you consider feature leakage issues? 「Ant Group」
24. **User-Generated Data Screening Criteria** What quality screening criteria would you use to judge user-generated data? 「ByteDance Seed」
25. **Cross-Department Communication** How do you use more accessible language to convince quality inspection or data department personnel to accept your metrics or label grading? 「Baidu」
26. **Impact of Process Errors** What are the consequences of using data with correct final answers but incorrect processes? 「ByteDance」
27. **Threshold Determination** How do you determine the threshold for screening samples using similarity? 「Meituan」
28. **Handling Difficult Data** What do you do if difficult data is filtered out in automated data generation? 「Ant Group」

**L4 Optimization and Diagnosis**


1. **Low-Quality Data Strategies** How can you optimize at the strategy level to ensure model performance when data quality is poor and manual individual checks are not used? Variant 1: In e-commerce data, there is a large amount of homogeneous low-quality data; how can you optimize the strategy? Variant 2: How can you improve data quality without using manual checks? 「Pinduoduo, Baidu, Ant Group」
2. **Noise and Bias Handling** How do you handle noise or system bias in the data? Variant 1: If you find that data provided by a collaborating team has serious annotation noise or system bias, directly affecting model training performance, how do you handle it? Variant 2: If the original training data contains a lot of noise, how do you remove the noise's impact on the model? Variant 3: If you find that the data quality is extremely poor during model training, how do you handle it? 「ByteDance, Baidu, Ant Group」
3. **LLM-Assisted Data Quality** How can large models assist in data quality-related work? Variant 1: How do you use large models for data inspection? Variant 2: How do you use large models to analyze annotation quality and iterate? 「Tencent, Ant Group」
4. **Data Consistency** Using data consistency with three combined methods actually incurs some loss; how do you ensure consistency among the three? How is it done in projects? 「JD」
5. **Handling Data Imbalance** Have you had experience dealing with multimodal data imbalance? 「JD」
6. **Handling Data Bias and Toxicity** How do you handle data bias and toxicity in large model training? 「Tencent Hunyuan, Ant Group」
7. **Data Poisoning Defense** If you need to intercept poisoning at the data entry point, which stages should the defense be placed in? 「ByteDance」
8. **Data Leakage Handling** If data leakage occurs during model training, how would you handle it? 「ByteDance」
9. **Annotation Quality Evaluation** Assuming multiple annotators, annotators will evaluate Model A and Model B based on questions, but the quality of annotators varies; how do you determine if the annotation results can be used, and if there are any annotation quality issues, how do you judge? 「Baidu」
10. **Feature Importance and Offline Consistency** How do you analyze feature importance, and how do you analyze feature inconsistency in the offline environment? 「Meituan」
**L5 Comprehensive and Frontier**

1. **Handling Annotation Bias** When you find that the crowdsourced annotation data used to train the reward model has obvious annotator subjective bias, and it has already affected the model's behavior, but re-annotation is extremely costly and time is tight, how would you handle it? "Ant Group"

## Evaluation Metrics

**L0 Insufficient Context (Difficulty Undetermined)**

**Insufficient Context**

1. How are the 180 questions distributed? "ByteSeed"
2. How do you view these two metrics? "Baidu"

**L1 Basic Understanding**

1. **Test Sample Size** How many test samples were used? "Meituan"
2. **Evaluation Metrics** What evaluation metrics are used? Including common metrics such as accuracy and recall. Follow-up: What is the AI accuracy? There has been a lot of skepticism about accuracy and recall. What metrics do you look at? "JD, ByteDance, Baidu, Meituan, Tencent, Tencent Huiyuan, Alibaba"

**L2 Principle Understanding**

1. **AUC Metric** Define AUC, its physical meaning, range of values (worst case is 0.5, corresponding to random guessing), several calculation methods (including GAUC calculation), and the differences between AUC and GAUC. Did you only use AUC? Did you use any other metrics for evaluation? "Baidu, Tencent, Alibaba"
2. **BLEU Metric** BLEU metric "Alibaba"
3. **F1-macro Metric** How is the F1-macro metric calculated? "Tencent"
4. **Pass@k Metric** What are pass@k and pass@1? "Baidu"
5. **Classification Task Evaluation Metrics** What are the common evaluation metrics used in the RAG project for classification tasks? What are the common evaluation metrics for classification tasks? "Ant Group"
6. **Recall and Precision Calculation** How are recall and precision calculated? What is the recall rate detected? "Baidu, Ant Group"
7. **Chain of Thought Evaluation Metrics** Are there any metrics to evaluate whether the model's output contains a chain of thought? "Baidu"
8. **Retrieval Evaluation Metrics and Benchmarks** Retrieval evaluation metrics, benchmarks "Alibaba"
9. **Model Evaluation Metrics Selection** How do you usually evaluate the quality of a model, and what metrics do you use? How do you evaluate the model after training? Has your project undergone effectiveness validation or system evaluation? If so, what was the evaluation method and how was it implemented? What other metrics do you know? Please share a machine learning model testing method you used in testing. List the key evaluation dimensions and methods. Including: What metrics were used in data analysis? After each iteration, did you check related metrics to determine if the model learned better? How is the generalization performance? "JD, ByteDance, Meituan, Tencent, Ant Group, Alibaba"
10. **Retention Rate Calculation** How is the retention rate calculated? "Baidu"
11. **Evaluation Metrics** Questions related to evaluation metrics: 1. What metrics are used to evaluate retrieval results? 2. Besides the final accuracy, what other metrics are considered during training? 3. Explain the ROUGE, BLEU, and Sim metrics and why they are effective. 4. Methods for evaluating the quality of generated text. 5. How is accuracy calculated in the test set? 6. After the feature goes live, what metrics do you use to evaluate its performance? "JD, ByteDance, Tencent, Ant Group, Alibaba"
12. **Cost Evaluation** Have you evaluated the costs? "Meituan"

**L3 Implementation and Application**

**Evaluation Metrics**

1. **Test Scheme Design** How to design a test scheme? Including: 1) Improving the test scheme when the autonomous driving algorithm performs poorly in complex lighting, dynamic scenes, vehicle interactions, night, bad weather, and extreme weather; 2) Designing a test scheme for performance optimization and performance testing of autonomous driving algorithms/systems. "JD"
2. **Model Effectiveness Evaluation** How to evaluate the model's performance? Including: 1) Automatic and manual evaluation metrics (such as AUC, F1, coverage F1, and discriminability); 2) Evaluation methods for different domains (CV, NLP, LLM, autonomous driving, financial chatbots); 3) Weighting methods (such as weighting by high-traffic users) to make the evaluation fairer; 4) Evaluation dimensions for LLM as Judge; 5) Test scheme design (complex lighting, dynamic scenes, bad weather, autonomous driving performance tests, large-scale tests in a short time); 6) Process and result evaluation (whether the process was followed but the goal was achieved); 7) Whether the inconsistency between training and evaluation reward models is unfair; 8) AUC calculation (how to calculate AUC for a sample with a predicted value of 0.1, the numerator and denominator of an offline AUC of 0.85); 9) F1 score calculation; 10) How to split the training and test sets (by time or randomly); 11) How to prove the model has discriminability; 12) How to evaluate the improvement of a fine-tuned model. "JD, ByteDance, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi"
3. **Evaluation Metrics Questions** What are the metrics? How are they formulated? How are they calculated? Why are these values set (are they tuned)? Are they inflated? Are they global or per-scenario? Numerical evaluation methods; the impact of data imbalance on F1, Acc, etc.; whether the explainability of the inference process is evaluated (or just Acc/mIoU); whether an automated evaluation process is designed; how to measure the quality of the model; how to evaluate the final performance. "JD, ByteDance, Meituan, Tencent, Ant Group, Alibaba"
4. **Comprehensive Evaluation Metrics** Core evaluation metrics for multi-modal models, large language models, RAG, AIGC, retrieval, vision models, post-training models, etc.; accuracy optimization strategies; F1 Score calculation and evaluation in generative tasks; how R@K, BLEU, CIDEr are used in e-commerce scenarios (such as product matching); how to determine whether the model optimization effect is positive or negative; how to evaluate the transferability of post-training strategies; how to define success metrics; how to measure the actual business impact of the model; how to design an evaluation system for computer vision models and robustness in dynamic scenes; how to evaluate the improvement of a fine-tuned model, hallucination rate, and changes in general capabilities; how to evaluate retrieval performance and metric improvements; how to assess the quality of AIGC-generated content; how to evaluate the performance of RAG models and common metrics; how to evaluate the performance of post-training models in terms of safety, usefulness, and harmlessness; how to evaluate the improvement of different data augmentation methods (rotation, cropping, color jitter) on vision models; how to use ablation experiments to locate issues when effects diverge after multiple iterations; share an experience of evaluating a large model and the metrics you focused on. "JD, ByteSeed, ByteDance, Pinduoduo, Baidu, Baidu Wenxin, Meituan, Tencent, Ant Group"

1. **AIGC Drawing Evaluation** How is the quality of AIGC-generated drawings evaluated? "Alibaba"
2. **AUC and Related Metrics** Introduce the concepts, calculations, and differences between AUC, GAUC, and UAUC. Implement AUC/GAUC calculation in code. "Baidu, Meituan, Tencent, Alibaba"
3. **AUC Metric** Explain the definition, physical meaning, and calculation method of AUC, and implement AUC calculation in Python. Discuss the impact of random data sampling on AUC, and how to determine if the performance improvement is significant when the AUC metric is high. "ByteSeed, Pinduoduo, Tencent"
4. **LLM as Judge** How is GPT used as a judge in evaluations? "Tencent"
5. **MRR vs. NDCG and Precision** Introduce MRR and explain its differences from NDCG and Precision in terms of evaluation objectives. "Baidu"
6. **NLP2SQL Evaluation** How is the performance of NLP2SQL evaluated? Use recall, precision, and F1-Score to construct correct SQL statements and verify the results of the large model. "Baidu"
7. **PPL Metric** How is the PPL threshold set? "Tencent"
8. **RAG Evaluation** What are the evaluation methods for RAG? "Tencent Huiyuan"
9. **Decision Evaluation** How do you determine if AI's decision-making aligns with expectations? "Tencent"
10. **Hierarchical Verification** How is each layer verified separately? "ByteSeed"
11. **Branch Coverage Statistics** How is branch coverage in unit tests calculated? "ByteDance"
12. **Automated Safety Evaluation** Introduce an automated method or tool for evaluating the safety of model outputs. "Ant Group"
13. **Safety Filtering Effect Evaluation** How is the effectiveness of safety filtering evaluated? "ByteDance"
14. **Effectiveness of Alignment Metrics** Can this metric really evaluate the degree of alignment? "Tencent Huiyuan"
15. **Weighted Scoring of Metrics** How are these metrics finally weighted and scored? "ByteDance"
16. **Model vs. Rule-Based Upper Limits** Will the upper limit of the model be higher than rule-based methods, and how do you explain this? "Meituan"
17. **Quality Assurance of Test Results** Describe how you ensure the accuracy, repeatability, reliability, and consistency of test results, as well as the transparency and traceability of the testing process. "JD"
18. **Ablation Experiments** Have you conducted ablation experiments? How much did each module contribute? "JD, Tencent Huiyuan, Ant Group"
19. **Quantitative Metrics for Generation** Can you think of a quantitative metric to measure the quality of generated content? "Meituan"
20. **Similarity Evaluation** What is used for similarity evaluation (such as BERT)? "Ant Group"
21. **Statistical Significance Testing** Have you performed statistical significance testing? "Meituan"
22. **Stability of Judge Model Scores** How do you determine if the scores from the judge model are stable? "Meituan"
23. **Setting and Reasonableness of Evaluation Metrics** How are task evaluation metrics set? How do you judge the reasonableness of the metrics? What are the limitations of traditional metrics? How do you quantitatively evaluate the quality of the output? What metrics are used to validate insights afterward? "JD, ByteDance, Baidu, Baidu Wenxin, Meituan"
24. **Answer Extraction for Logical Reasoning** When evaluating logical reasoning, pre-training is unlikely to follow instructions to output answers. How do you extract answers for evaluation? "Pinduoduo"
**L4 Optimization and Diagnosis**


1. **Agent Evaluation** How do you evaluate the overall effectiveness of an Agent system? 「ByteDance, Meituan」
2. **Generalization of AI Generation Detection** How effective is your method for detecting AI-generated content when applied to newly emerging generators? 「Ant Group」
3. **AUC for Regression** How can AUC be applied to regression problems? 「Pinduoduo」
4. **Analysis of Code Evaluation Set Performance** Suppose a GitHub objective evaluation set where the model's performance is poor. How can you analyze the reasons for this issue from the perspective of long and short code segments? 「Baidu」
5. **LLM as Judge for Financial Metrics** What evaluation criteria should be used when using llm-as-judge to assess the correctness of financial metric calculations? 「ByteDance」
6. **Code Evaluation Set Effect Analysis** If the model performs poorly on a GitHub objective evaluation set, how can you analyze the reasons for this issue from the perspective of long and short code segments? 「Baidu」
7. **Model Evaluation on Simulation Platforms** How does a simulation platform evaluate the quality of a model? 「Meituan」
8. **Internal Evaluation Metrics Design** Can you introduce the internal evaluation metrics and how they are designed? How do you prove their reasonableness? 「Tencent」
9. **Explainable Generation Evaluation** How do you evaluate explainable generation? 「Ant Group」
10. **Determining Performance Improvement from Incremental Pre-training** (Follow-up) How do you determine whether incremental pre-training has truly improved model performance? 「Tencent」
11. **Design of Complex Multimodal Evaluation Metrics** Please describe the most complex multimodal evaluation metric you have designed. 「Ant Group」
12. **Analysis of Multi-turn Dialogue Scores** Follow-up 1: If the multi-turn dialogue scores on a benchmark are low, how would you further analyze the issue? 「ByteDance Seed」
13. **Evaluation Methodology for LLMs** Evaluation Methodology: How can the performance of large language models (LLMs) be scientifically evaluated? 「Alibaba」
14. **Comprehensive Evaluation Considerations** In a project, considering the background, challenges, difficulties, and evaluation of a trained model, what aspects should be considered for a comprehensive evaluation? How should business scenarios be tested? 「Baidu」
15. **Model Evaluation Reliability** How can the reliability of model evaluation be ensured when using a model like Qwen-VL-2.5? 「Tencent Hunyuan」
16. **Evaluation System Design** Design an evaluation system that includes: dynamic fuzziness level classification, motion speed range, and recognition accuracy decay curve. 「JD.com」
17. **Validation of Model Accuracy** During training optimization, have you ever validated the accuracy of the model used for automatic evaluation? 「Alibaba」
18. **Analysis of Evaluation Results and COT** Follow-up 2: If you have obtained the evaluation results and COT from an authoritative benchmark, how would you further analyze them? 「ByteDance Seed」
19. **Trajectory Evaluation** How does AReal evaluate the mix of new and old trajectories? 「Tencent Hunyuan」
20. **Evaluation of a Risk Control Model Post-Deployment** How do you evaluate the actual performance of a risk control model after it has been deployed? Besides AUC, what other metrics do you consider? 「Ant Group」

**L5 Comprehensive and Advanced**


1. **Evaluation System Design for Pre-Deployment** How would you design an evaluation system to be standardized as a pre-deployment assessment criterion? 「ByteDance Seed」

## Evaluation Sets and Benchmarks

**L3 Implementation and Application**

**Evaluation Sets and Benchmarks**

1. Why is it necessary to evaluate RAG? 「Tencent Hunyuan」
2. What do you think makes a good benchmark? 「Tencent」
3. Suppose you have a subjective task, such as classifying the sentiment of a text, which is a multi-class classification task, and even the best closed-source large models cannot achieve an accuracy of over 80%. How would you construct a correct evaluation set? 「Tencent」
4. In a paper, there is a benchmark (with an unusually low baseline) where qwen3vl performs very well. What could be the reason? 「Alibaba Tongyi」
5. How do you evaluate a base model? 「Meituan」
6. How do you evaluate in a multilingual scenario: How do you create a simple and executable offline evaluation set? How do you cover different languages and categories? 「Pinduoduo」
7. If you find that a test case has insufficient coverage, how would you improve it? 「JD.com」
8. If you were responsible for a new autonomous driving project, how would you formulate the testing strategy? (Including reliability testing, regression testing, safety testing, end-to-end testing, integration testing, acceptance testing, and validation testing from different dimensions) 「JD.com」
9. How is tool invocation accuracy defined, and how is the evaluation set constructed? Where are the bad cases? 「Ant Group」
10. How do you verify data quality, and what base model and evaluation set do you use? 「Tencent」
11. Techniques for constructing a math leaderboard 「Tencent」
12. Besides accuracy (acc), what other rewards are there for a math leaderboard? 「Tencent」
13. Have you considered building a benchmark for the business-specific CPT phase? 「Tencent」
14. What dataset is used for validation after training? 「Ant Group」
15. When evaluating large multimodal models, besides traditional metrics like CIDEr and BLEU, what other scientific benchmarks are there? 「Tencent」
16. How do you build an evaluation system? 「Tencent Hunyuan」
17. How do you construct an evaluation set to cover real business scenarios? 「Meituan」
18. Where do you find the evaluation sets? 「ByteDance」
19. Please describe how you would design an efficient testing framework for an autonomous driving algorithm? 「JD.com」
20. How do you construct a domain-specific evaluation set for domain model fine-tuning? 「ByteDance, Baidu, Tencent Hunyuan」

## AB Testing and Experimental Design

**L1 Basic Understanding**


1. **Basic Principles of AB Testing** Please introduce the basic principles of AB testing. 「JD.com, Pinduoduo」

**L2 Principle Understanding**


1. **AB Testing Design** AB testing design process: How do you design an AB test? What are the specific steps? Have you done it before? Control group model setup: What model is used in the control group? Is it the same architecture and parameter size as the experimental group? Strategy effectiveness validation: How do you validate the effectiveness of a strategy? Grouping method discussion: Have you tried not grouping or random grouping? 「JD.com, Baidu, Meituan, Tencent」

**L3 Implementation and Application**


1. **Comprehensive AB Testing** AB experiment design, operation, and anomaly handling: 1. How do you understand bucketing, cycles, and significance? How do you interpret the experimental results during a major promotion? 2. How would you design an experiment to evaluate the effectiveness of sending tender emails? 3. How do you implement traffic diversion barriers? 4. How do you handle A/B testing for models? 5. What issues might arise from running a long-term experiment to accumulate more sample size, and how do you solve them? 6. How do you conduct a small-traffic AB test? 7. Describe an A/B test you have conducted, and how you designed the experiment. 8. How do you specifically operate an AB test? Synthetic control method? What if the AA period indicators fluctuate significantly? 9. How do you slice the data to analyze the experimental effects under different attributes? 「JD.com, Pinduoduo, Baidu, Meituan, Tencent, Ant Group, Alibaba」

**L4 Optimization and Diagnosis**


1. **Reasons for Inconsistent AB Test Results** What are the possible reasons for significant positive results in an AB test experiment that disappear or are not significant after full-scale deployment? Please analyze from the perspectives of network effects/SUTVA violations, selection bias, and distribution drift between the experimental period and the full-scale period. 「JD.com, Pinduoduo, Meituan」
2. **Parallel Trends Test in DID** The premise of DID is parallel trends. What data can you use to prove parallel trends? If you cannot prove it, would you dare to conclude that it is a model issue? What if the parallel trends test fails? 「Baidu, Ant Group」
3. **Solving Interference in Switchback Experiments** How can you address the issue of traffic interference in switchback experiments? 「Tencent」
4. **Designing a Feedback Loop** In model iteration, how do you design an effective feedback loop to quickly guide offline model optimization based on online performance? 「Ant Group」
5. **Locating Issues in Combined Offline Optimizations** When different offline optimizations are combined and deployed online, and issues arise, how do you identify which part is underperforming? 「Meituan」
6. **Multi-Metric Trade-off Decision in AB Testing** AB testing multi-metric trade-off decision: When launching a chatbot, if Model A has a higher next-day user retention rate and Model B has a longer conversation duration, how do you decide which model to deploy? 「Baidu」
7. **Experimental Design for Data Ratio Evaluation** Please design an experiment to evaluate the impact of different data ratios (e.g., SFT data, preference data, safety data) on the final model performance. 「Ant Group」
8. **Analysis of Inconsistent Offline and Online Performance** When an algorithm improvement performs excellently in offline evaluation but shows no significant or even negative results in online A/B testing, what is your analysis approach and subsequent actions? How do you conduct a post-mortem analysis? What is the priority for the next steps? 「Pinduoduo, Baidu, Ant Group」
**L5 Comprehensive and Frontier**

1. **Policy Evaluation and Causal Inference Framework** Design an A/B testing or causal inference framework to evaluate the long-term impact of policies (such as risk control, new models, new tools) on business metrics (such as approval rate, bad debt rate, DAU), and handle scenarios like negative impact on subpopulations and natural traffic without A/B testing. Variations: 1) Overall DAU is stable but high-value subpopulations show significant negative impact, should it be rolled out fully? How to build the decision framework? 2) How to design an A/B test to evaluate the long-term impact of new and old risk control strategies on approval rate and bad debt rate? 3) How to perform causal inference for natural traffic entry points without A/B testing? 4) Design an online evaluation and gray release mechanism for Agents to ensure that new models and tools do not fail in batches, and quantify their performance. 「ByteDance, Meituan, Ant Group」

## Monitoring and Error Analysis

**L0 Insufficient Context (Difficulty Undetermined)**

1. **Insufficient Context** What could be the reasons for this phenomenon? 「JD.com」

**L2 Principle Understanding**

1. **Key Metrics in Logs** Which key metrics in logs are you most concerned about? 「Baidu」

**L3 Implementation and Application**

1. **Bad Case Analysis** How do you analyze bad cases? This includes how to find bad cases, how to determine their proportion, how to find the cause, and how to determine the specific cause leading to the bad case? 「JD.com, Meituan」
2. **Bad Case Feedback and Iteration** Which bad cases have been fed back? How do you perform bad case feedback? What are the next steps for iterating on these bad cases? 「ByteDance Seed, Baidu」
3. **Experimental Result Analysis Approach** When experimental results do not match expectations, what is your analysis approach? 「Ant Group」
4. **Best Practices for Experiment Tracking and Model Management** Explain the best practices for experiment tracking and model management. 「Ant Group」
5. **Model Consistency Check** What checking work do you do to ensure it aligns with your judgment? 「ByteDance Seed」
6. **Pre-Deployment Model Check** What issues should be considered before deploying a model? How can you prevent a biased model from being deployed? 「Alibaba」
7. **Model Performance Attribution Analysis** After model evaluation, if the performance is poor, how do you perform attribution analysis? 「ByteDance Seed」
8. **Monitoring and Localization Methods** How would you monitor and localize issues? 「Baidu」
9. **Online Issue Localization Experience** Have you ever localized online issues? 「Alibaba Tongyi」
10. **Training Log Printing Content** During training, what content should be printed to help localize the above issues? 「Ant Group」

**L4 Optimization and Diagnosis**

1. **Intermediate Metrics and Scaling Problem Investigation** Besides the final results, have you observed model convergence based on other intermediate metrics? Can you provide a specific case for investigating model scaling issues? 「ByteDance」
2. **Algorithm Issue Localization in Complex Scenarios** If you find that an algorithm performs poorly in complex traffic signals, traffic, pedestrian, intersection, or road topology scenarios during testing, how would you localize the problem? 「JD.com」
3. **Anomaly Pattern Discovery and Early Warning** Describe an experience where you discovered an anomaly pattern through data analysis and successfully issued a warning. 「Ant Group」
4. **Attribution Analysis for Metric Decline** The click-through rate of a certain page in Alipay dropped by 2 percentage points. The business side says it's due to the algorithm model, while the data team says it's due to delayed event reporting. As a data analyst, how do you make both sides shut up and find the real cause? 「Ant Group」
5. **Post-Deployment Monitoring and Iteration** After a model is deployed, how do you perform monitoring and continuous optimization? Describe the methods for monitoring model performance, the design of a monitoring system to ensure timely detection and resolution of issues, and the continuous iteration process. 「JD.com, Ant Group, Alibaba」
6. **Offline-Online Inconsistency Investigation** When a model performs well on the test set but poorly online, how do you investigate and resolve offline-online inconsistency issues? Provide an investigation approach and solution. 「Ant Group, Alibaba」
7. **Online Fault Localization and Mitigation** Provide an example of a common online fault (such as timeout, empty output, quality degradation): How do you quickly locate the cause and mitigate the issue? 「Pinduoduo」
8. **Online Issue Investigation** If you find that the online model's prediction results are biased, the performance is unsatisfactory, or there is a sudden decline, how do you investigate which part of the process is at fault? From which aspects do you analyze the situation? 「Baidu, Meituan, Alibaba」
9. **Analysis of Correct Scores but Incorrect Grounding** How do you analyze cases where the model scores are correct but the grounding is problematic? 「Tencent」
10. **Long-Term Project Monitoring System** In a long-term post-training project, how do you establish an effective monitoring system to promptly detect model performance degradation or new security risks? 「Ant Group」

## Other Data Evaluation

**L3 Implementation and Application**

1. **Other Data Evaluation** What is the specific implementation principle of code instrumentation? 「ByteDance」

# System Design and Backend Fundamentals

## Operating System

**L0 Insufficient Context (Difficulty Undetermined)**

1. **Insufficient Context** Do you understand operating systems, etc.? 「ByteDance」

**L1 Basic Knowledge**

1. **Linux Commands** Linux commands: 1. View the number of files in a directory (including subdirectories?); 2. Command to recursively copy directory `./aaa` to `./bbb`. 「Baidu, Alibaba Tongyi」
2. **Byte Order** Little-endian and big-endian storage. 「Baidu」
3. **Disk Structure** Introduce the concepts of the read/write head and tracks. 「Baidu」
4. **Process Management** What is the command to run a process in the background? 「Baidu」

**L2 Principle Understanding**

**Processes and Threads**

1. Understanding of processes and coroutines in asynchronous contexts? 「Tencent Hunyuan」
2. What are the differences between threads and processes? Differences between processes/threads; process communication and shared memory APIs? 「JD.com, ByteDance, Tencent, Alibaba, Alibaba Tongyi」

1. **Activity Launch Modes** Introduce the launch modes of Android (standard, singleTop, singleTask, singleInstance) and their usage scenarios in projects. 「Baidu」
2. **Common Linux Commands** Common Linux commands: 1. Query CPU, memory, and disk status (e.g., `df`, `du`, `free`, `top`); 2. View disk information and mount status (e.g., `lsblk`, `mount`, `df -h`); 3. Query port usage (e.g., `netstat -tuln`, `ss -tuln`, `lsof -i:port`); 4. View currently running tasks (e.g., `ps`, `top`, `jobs`) and terminate tasks (`kill`, `killall`, `pkill`); 5. Search for strings in files (e.g., `grep 'road_graph' data.txt`); 6. Add parentheses around uppercase letters in a string (e.g., `sed 's/[A-Z]/(&)/g'`); 7. Investigate system lag (e.g., `top`, `htop`, `iostat`, `vmstat`, `dmesg`); 8. Common commands (e.g., `ls`, `cd`, `cp`, `mv`, `rm`, `chmod`, `ps`, `kill`, `grep`, `sed`, `awk`, `find`, `tar`, `git`). 「Baidu, Meituan, Tencent」
3. **Linux File System** What is the role of the `proc` folder in Linux? 「Alibaba Tongyi」
4. **ROS** What are the differences between Service and Topic in ROS? Introduce `param` and `broadcast`? 「Baidu, Tencent」
5. **Memory Management** Introduce memory layout and explain how to detect and prevent memory leaks. What are the differences between physical memory and virtual memory? What are the differences between physical addresses and virtual addresses? What problems does virtual memory solve? Why do we need virtual addresses? Explain the differences between memory/VRAM, physical/virtual, heap/stack memory, with a focus on the differences between heap and stack? 「ByteDance, Baidu, Alibaba, Alibaba Tongyi」
6. **Atomicity** How do you understand atomicity? 「Alibaba」
7. **Container Isolation** Explain the Namespace and Cgroups mechanisms and the role of cgroupv2. 「Tencent, Alibaba」
8. **Registers** Types and functions of registers? 「Alibaba」
9. **Instruction Execution** The process of executing an instruction, such as a `load` instruction? 「Alibaba」
10. **Deadlock** What are the four necessary conditions for a deadlock? 「ByteDance, Baidu」
11. **Process Management** How do you kill a process? What if `kill` doesn't work? What is the principle behind a forced `kill`? 「Baidu」
12. **Locks** How do you understand the core concept of "locks" in computer operating systems? 「Alibaba」
**L3 Implementation and Application**

**GMP Model**

1. How many queues does each P have? 「Baidu」
2. Explain what G, M, and P stand for in the GMP model? 「Baidu」


1. 【Activity Stack】Can the four activities in a stack belong to different processes? Can they belong to different applications? 「Baidu」
2. 【Handler Mechanism】What is the relationship between Handler, Looper, and MessageQueue? Is the relationship between Handler and Looper one-to-one or one-to-many? Where is the Handler mechanism used in projects, and how is it used? What is the purpose of IdleHandler? What strategy does Looper use to delay the execution of a task? 「Baidu」
3. 【Kubernetes Scheduling】What are Taints and Tolerations? 「Alibaba」
4. 【Pod】Explain the concept of a Pod, its lifecycle, and the entire process from submission to startup. 「Tencent, Alibaba」
5. 【Token Bucket Algorithm】Explain how the token bucket algorithm prioritizes high-priority requests to get tokens first. 「Baidu」
6. 【Semaphore】How is a semaphore implemented at the lower level? 「ByteDance」
7. 【Memory Leak】Memory leak: How to detect it? How to prevent it? How to determine if a view has a memory leak? What are the causes of memory leaks, and how to resolve them? 「Baidu, Alibaba」
8. 【Memory Management】Please explain what mmap is and under what circumstances mmap might be slower. Also, discuss the relevant content of operating system memory management. 「ByteDance, Alibaba」
9. 【Function Call Mechanism】Explain the principle of method invocation (stack, assembly). 「Baidu」
10. 【Containers and Virtual Machines】What are the fundamental differences between VMware and Docker/K8S virtual containers? Please explain the principle of containerization and the differences between containers and virtual machines. 「Alibaba, Alibaba Tongyi」
11. 【Container Storage and Networking】Explain the container network model and volume mounting, and describe the issues that might arise when a Pod is rescheduled to a different Node with `emptyDir` and `hostPath` mounts. 「Alibaba」
12. 【Container Technology】Can you write a Dockerfile? Please explain the principle of Docker's sandbox mechanism and whether you have used containers before. 「Meituan, Alibaba Tongyi」
13. 【Container Runtime】In higher versions of k8s, Docker has been deprecated. What should be used for lightweight containers? 「Alibaba」
14. 【Online Issue Troubleshooting】Have you ever checked the status of online programs? 「Alibaba Tongyi」
15. 【Virtual Memory】If the main memory is 256Mb, the secondary memory is 100GB, and the register is 25 bits, what is the maximum size of virtual memory? Since the virtual address space is much larger than the physical address space, won't the physical address space eventually run out? What can be done in such a situation? 「Baidu」
16. 【Scheduling Algorithm】How does the actual scheduling algorithm work? 「Baidu」
17. 【Process and Thread Scheduling】Explain the process of process scheduling and the differences with thread scheduling. 「ByteDance」
18. 【Inter-Process Communication】Methods of inter-process communication; how do processes share memory, and what are the APIs used? 「Alibaba」
19. 【Zero Copy】Explain zero copy. 「Alibaba」

**L4 Optimization and Diagnosis**


1. 【CPU Memory Access Optimization】What methods do you know to optimize CPU memory access efficiency? For example, how do techniques like data alignment, cache prefetching, and loop unrolling improve performance? 「Baidu」
2. 【Garbage Collection】In practical applications, what kind of impact might the garbage collection mechanism have on system performance? How would you optimize garbage collection to reduce its impact on performance? 「Meituan」
3. 【Performance Optimization】The app is severely lagging on low-end devices, and there are many user complaints. What do you plan to do? 「Alibaba」
4. 【Processes and Threads】Explain the differences between processes, threads, and coroutines, and in the context of backend development, how to choose between processes and threads. Provide examples. 「Tencent」

## Computer Network

**L0 Insufficient Context (Difficulty to be determined)**

**Insufficient Context**

1. What is the cpp protocol? 「Baidu」
2. Do you understand network, container, and database knowledge? 「Tencent」
3. How is it converted into a routing map? Do you understand the underlying implementation? 「Baidu」

**L1 Basic Knowledge**


1. 【DNS Protocol】What is the purpose of the DNS protocol in computer networks? 「Alibaba」
2. 【Network Layering Model】Explain the layered structure of computer networks, including the OSI seven-layer model and the TCP/IP four-layer architecture, and specify which layers TCP, IP, and HTTP belong to. 「JD, Baidu, Meituan」

**L2 Principle Understanding**


1. 【DNS Resolution Process】Can you explain the process of DNS resolution? 「Tencent」
2. 【HTTP Message】What is the format of an HTTP message? 「Tencent」
3. 【HTTP Status Codes】Network request error codes (HTTP status codes) 「Baidu」
4. 【HTTP Persistent Connection】How is an HTTP persistent connection established? 「Alibaba Tongyi」
5. 【PCIe Protocol Layers】How many layers does the PCIe protocol have? 「ByteDance Seed」
6. 【TCP/UDP Comparison】Which layer do TCP and UDP belong to? What are their differences? What are their application scenarios? 「JD, Tencent」
7. 【TCP States】What is the difference between CLOSE_WAIT and TIME_WAIT? 「Tencent」
8. 【Encryption Algorithms】What are some encryption algorithms? 「ByteDance Seed」
9. 【Bidirectional Communication】Methods for bidirectional communication between client and server. 「Alibaba Tongyi」
10. 【Authentication Mechanism】How to maintain login state using Cookies/Token? 「ByteDance」
11. 【Router vs Switch】What are the differences between a router and a switch? 「ByteDance」

**L3 Implementation and Application**


1. 【HTTPS and Encryption】What is the encryption process in HTTPS? How are symmetric and asymmetric encryption used in HTTPS? What are the differences between HTTP and HTTPS? What is a man-in-the-middle attack, and how does HTTPS address it? 「Baidu」
2. 【HTTP Version Comparison】What are the differences between HTTP/1.0, HTTP/2.0, and HTTP/3.0? Focus on the optimizations in HTTP/2 compared to previous protocols, and the differences between HTTP/2 and HTTP/3. 「Baidu, Tencent, Alibaba Tongyi」
3. 【TCP Half-Open Queue】What is the TCP half-open queue? 「Tencent」
4. 【TCP Data Transmission】If two computers, a and b, need to perform TCP data transmission, describe the entire process in as much detail as possible. 「Tencent」
5. 【TCP Connection Establishment】What information is exchanged during TCP connection establishment? 「ByteDance」
6. 【TCP Connection Management】Why does TCP require a three-way handshake and a four-way wave? Besides verifying availability, what other problems can the three-way handshake solve? Why would a two-way handshake result in a false connection? Please detail the state changes during each wave of the four-way wave. 「ByteDance, Tencent」
7. 【TCP Connection Issues】What problems can arise if the peer is not initialized? 「ByteDance Seed」
8. 【URL Input to Page Display】The entire process from entering a URL in a browser to displaying the page. 「ByteDance」
9. 【WebSocket】Why use WebSocket instead of HTTP or SSE? Specific applications of WebSocket in projects. 「Baidu, Tencent」
10. 【Out-of-Order Detection】How to detect out-of-order transmission (out-of-order)? 「ByteDance Seed」
11. 【Topic Communication Underlying】In the topic communication mechanism, how is data transmitted at the lower level, and what is the underlying mechanism? 「Baidu」

**L4 Optimization and Diagnosis**


1. 【HTTPS Key Management】What should be done if the pre-master key is stolen? What if the private key is also stolen (regular key rotation)? 「Baidu」
2. 【WebRTC Connection Establishment】In the WebRTC connection establishment process, what are ICE, STUN, TURN, and SDP? 「Tencent」
3. 【Transmission Correctness Verification】If the upstream is 64B and the downstream is 32B, how can the correctness of transmission be verified? 「ByteDance Seed」
4. 【Large File Transfer Optimization】How should large file uploads be handled to mitigate the impact of network fluctuations? What specific optimizations are used for large file transfers? 「Baidu, Ant Group」
5. 【Connection Management Comparison】Why can Nginx maintain hundreds of thousands of connections, but a database cannot? 「Tencent」
## Database

**L0 Context Insufficiency (Difficulty Level Undetermined)**

**Context Insufficiency**

1. How many records are in the database? 「Ant Group」
2. Table design. 「Tencent」
3. What to consider when designing database tables. 「Tencent」
4. Follow-up: Why not use a cursor? 「Meituan」

**L1 Basic Knowledge**


1. **[MySQL and Redis]** Do you know MySQL and Redis? 「Tencent」
2. **[MySQL Indexes]** What types of indexes does MySQL have? What data structures are used under the hood for indexes? Will an index be created by default if no index is explicitly created? 「ByteDance, Baidu」
3. **[SQL Usage Experience]** Have you used SQL before? 「JD.com」
4. **[SQL Joins]** What is the difference between left join and right join in SQL? What is the difference between inner join and outer join? 「JD.com」
5. **[ACID and Isolation Levels]** What are the characteristics of transactions in MySQL? What are the four transaction isolation levels? 「Baidu, Tencent」
6. **[Database Knowledge Breadth]** How familiar are you with big data technologies? Which databases do you know? 「Baidu」
7. **[Database Scale]** Do you know the current scale of this database? 「Baidu」

**L2 Principle Understanding**


1. **[Buffer Pool]** Where does the data come from to be read into the Buffer Pool? 「ByteDance」
2. **[B-Tree vs B+Tree Comparison]** What are the differences between B-Tree and B+Tree? What are the advantages of B+Tree over B-Tree? Why do databases use B+Tree instead of B-Tree? 「ByteDance, Baidu」
3. **[B+Tree Characteristics]** What are the characteristics of B+Tree? Why is data only stored in the leaf nodes? 「Baidu」
4. **[E-R Diagram]** Database logical E-R diagram 「Baidu」
5. **[ElasticSearch Inverted Index]** The principle of ElasticSearch (inverted index + TF/IDF) 「Meituan, Alibaba」
6. **[GROUP BY vs PARTITION BY]** What is the difference between GROUP BY and PARTITION BY in SQL? 「JD.com」
7. **[INSERT ON DUPLICATE]** How is `INSERT ... ON DUPLICATE KEY UPDATE` used in MySQL? 「Baidu」
8. **[PostgreSQL vs MySQL Comparison]** What are the differences between PostgreSQL and MySQL? Why do you think PostgreSQL's connection and JSON support is better? 「Tencent」
9. **[Transaction Failure Handling]** What happens if the second SQL statement in a transaction fails? 「Baidu」
10. **[Transaction Isolation Levels]** What is the difference between read committed and repeatable read? 「Tencent」
11. **[Phantom Read vs Non-Repeatable Read]** What is the difference between a phantom read and a non-repeatable read? 「Tencent」
12. **[Phantom Read Example]** Can you give an example of a phantom read? 「Tencent」
13. **[Data Storage Method]** Ask about the method of data storage. 「Baidu」
14. **[Database Connection Cost]** Why is establishing a database connection expensive? 「Tencent」
15. **[Traffic Data Storage]** What is used to store traffic data? 「Alibaba」
16. **[Window Functions]** What is the difference between `ROW_NUMBER`, `RANK`, and `DENSE_RANK` in SQL? 「JD.com」
17. **[Index Usage Confirmation]** How do you confirm that an SQL query is using an index? 「Tencent」
18. **[Clustered vs Non-Clustered Indexes]** What are clustered and non-clustered indexes? What are the differences? How is a clustered index implemented? 「ByteDance, Baidu」
19. **[Normalization and SQL]** The second and third normal forms of databases, and CRUD statements. 「Baidu」
20. **[Read-Write Splitting]** Do you understand read-write splitting? 「Baidu」
21. **[Connection Pool]** Why do we need a connection pool? What does a connection pool really solve? Is a larger connection pool always better? 「Tencent」

**L3 Implementation and Application**


1. **[B+Tree Data Page Query]** After finding the leaf node in MySQL, how do you query the specific data in the data page? 「Baidu」
2. **[config_db virtual]** Why is `virtual` added in `config_db`? 「ByteDance Seed」
3. **[ES Application Scenarios]** In the project, what scenarios is ES used for? What problems does it solve? 「JD.com」
4. **[Key Query Optimization]** How do you optimize a slow key query? 「ByteDance」
5. **[LSM-Tree]** Do you know about LSM-Tree? What problems can LSM-Tree cause? 「Tencent」
6. **[MongoDB Selection]** Why not use MongoDB? 「Tencent」
7. **[MySQL Optimization]** How is MySQL optimized, and how much data is there? 「Meituan, Alibaba」
8. **[MySQL Logs]** What are the differences between MySQL's undolog, redolog, and binlog, and in what scenarios are they used? 「ByteDance」
9. **[MySQL Indexes]** Discuss the role of MySQL indexes, and consider under what scenarios indexes should be created. What factors should be considered when creating indexes? 「JD.com」
10. **[RDB Write-Ahead Logging]** Explain the principle of RDB's bgsave write-ahead logging. 「ByteDance」
11. **[RocksDB]** Do you know RocksDB? 「Tencent」
12. **[SQL Query Design]** Design multiple SQL query texts. 「Tencent」
13. **[SQL Skills]** How are your SQL skills? What is the most complex statement you have written? 「Alibaba」
14. **[Consistent Reads from Slave]** If the slave database has not yet updated the data, what happens when you read it and don't get the latest data? 「Baidu」
15. **[Master-Slave Delay]** Do you understand the delay in master-slave synchronization? 「Baidu」
16. **[Transaction Recovery]** If a database transaction is halfway through and the server crashes, will the original records change after it restarts? 「Alibaba Tongyi」
17. **[Pagination and Key Distribution]** If only the first 1000 items are displayed, will the data still be in one key? 「Tencent」
18. **[Historical Version Recording]** How do you record historical versions? 「Tencent」
19. **[Field Compatibility]** How do you ensure compatibility when changing fields? 「Alibaba」
20. **[Data Consistency]** How do you ensure data consistency when modifying data? 「Tencent」
21. **[Database Comparison]** Discuss the differences between Elasticsearch and MySQL databases, and the scenarios they are suitable for. Do you know MongoDB? 「Tencent」
22. **[Database Performance Metrics]** If you are evaluating database performance, what metrics would you measure? 「Tencent」
23. **[Database Recovery]** How do you handle record changes for recovery? 「Tencent」
24. **[Database Selection Comparison]** When selecting a database, why choose PostgreSQL over MySQL? 「Tencent」
25. **[Forward and Inverted Indexes]** If you were to use forward and inverted indexes in your scenario, do you know how to implement them? 「ByteDance」
26. **[Million-Level Retrieval Optimization]** If the data volume reaches millions, how would you solve the retrieval efficiency problem? 「Tencent」
27. **[Index Design]** How do you design indexes? 「Tencent」

**L4 Optimization and Diagnosis**


1. **[ES Performance Tuning]** Experience using Elasticsearch for AI cluster log retrieval and anomaly localization; performance bottlenecks of inverted indexes in large-scale training log aggregation and segment merging optimization. 「Tencent Hunyuan」
2. **[SQL Retention Rate Calculation]** Write an SQL query to calculate the 7-day retention rate for a table with three columns: `user_id`, `action_time`, `action_type` (pay/click/leave). Use window functions, no nested subqueries. 「Ant Group」
3. **[Large Table Optimization]** The SQL single table has 1 billion records and is not running smoothly. What can be done? Including: considerations for sharding and partitioning design; partition key selection (business requirement is to query by day but the underlying partition is hourly); cross-database queries; data sharding strategies (user data may not fall into a fixed table); dual-write consistency (issues with dual-write failures); data migration plans. 「Baidu, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
4. **[Inventory Table Design]** 12306 train ticket booking: a train with 100 seats and three stations (Beijing, Tianjin, Shanghai). How would you design the inventory table using MySQL to manage train ticket inventory? 「Ant Group」
5. **[Isolation Levels and Consistency]** MySQL isolation levels and consistency guarantees in distributed training task status management. 「Tencent Hunyuan」
## Caching and Redis

**L0 Context Insufficiency (Difficulty Undetermined)**


1. **[Context Insufficiency]** How do you solve the problem of low-priority tasks not being dispatched? Is Redis centralized or shared? 「Baidu」

**L1 Basic Understanding**


1. **[Cache Capacity]** How large is the cache used? 「Alibaba」

**L2 Principle Understanding**


1. **[LRU Eviction Policy]** Introduce LRU. Please explain the principle of the LRU eviction policy, its implementation methods (such as a doubly linked list + hash table), and the approximate LRU implementation in Redis. 「Baidu, Tencent」
2. **[Redis vs. Memcached]** Why use Redis as a cache instead of Memcached? Please compare the differences between Redis and Memcached in terms of data structures, persistence, clustering, and features. 「JD.com」
3. **[Redis Advantages]** If querying MySQL is also fast, why use Redis as a cache? Please explain the advantages of Redis over MySQL as a cache (such as memory speed, data structures, concurrency capabilities, etc.). 「JD.com, Tencent」
4. **[Redis Application Scenarios]** What else can Redis do? In what scenarios have you used Redis? Please list typical application scenarios for Redis (such as caching, distributed locks, counters, message queues, etc.) and explain specific usage. 「JD.com, Alibaba」
5. **[String Type Usage]** What is the key and value when using String storage? Please explain the usage scenarios, common commands, and key design guidelines for Redis String type. 「Alibaba」
6. **[TTL Setting]** How is TTL determined? Please explain the methods for setting TTL in Redis, expiration strategies (periodic deletion, lazy deletion), and how to reasonably set TTL. 「Tencent」
7. **[Master-Slave Replication and Sentinel]** Do you understand master-slave replication and sentinel mode? Please explain the principles of master-slave replication, the functions of sentinel mode (monitoring, automatic failover), and how they work together. 「Alibaba」
8. **[Distributed Locks]** What are the use cases for distributed locks? Please explain the principles of implementing distributed locks in Redis (SETNX, Redlock), precautions (deadlocks, lock timeouts), and typical application scenarios. 「JD.com」
9. **[Persistence]** What are the persistence methods in Redis? Please provide a detailed explanation of the principles, advantages, disadvantages, and applicable scenarios of RDB and AOF. 「ByteDance, Alibaba」
10. **[Data Structure Comparison]** What are the data structures in Caffeine and Redis? Please compare the data structures of both. 「Alibaba」
11. **[Eviction Policies]** Which eviction policy do you choose? Please explain the eviction policies supported by Redis (such as LRU, LFU, TTL, random, etc.), their applicable scenarios, and provide recommendations. 「JD.com」
12. **[Cache Break and Cache Snowball]** What is the difference between cache break and cache snowball? Please explain the definitions, causes, and solutions for cache break, cache penetration, and cache snowball. 「JD.com」
13. **[Cache Patterns]** What cache patterns are used? Please explain common cache patterns (Cache Aside, Read/Write Through, Write Behind) and their pros and cons. 「Tencent」
14. **[Connection Pool]** Why does Redis also have a connection pool? Please explain the role, principles, and usage precautions of the Redis connection pool. 「Tencent」
15. **[Deployment Mode]** Where is Redis deployed? Is it in sentinel mode or master-slave mode? Please explain the differences, working principles, and applicable scenarios of master-slave replication and sentinel mode. 「Alibaba」

**L3 Implementation and Application**

**Caching and Redis**

1. What storage is used for memory? What is stored in Redis in the project? 「Tencent, Alibaba」
2. Use batch commands to replace full commands, such as HSCAN instead of HGETALL. 「JD.com」
3. Discuss the usage scenarios of MySQL, Redis, and local cache. 「JD.com」

1. **[LRU Eviction Policy]** LRU eviction policy: 1. LRU eviction does not consider whether a key has a TTL; it evicts keys when memory is full. So, is the solution not to set keys to never expire? 2. If you choose the least recently used, what happens if a key that was just evicted is queried again? 「JD.com」
2. **[Redis Transactions]** Redis transactions: 1. (Hash + ZSet solution) How do you ensure the atomicity of Hash and ZSet during writes? 2. What is the execution mechanism of transactions in Redis? Does a transaction failure roll back? Can other commands be inserted during execution? 「ByteDance, Baidu」
3. **[Redis Application Scenarios]** Introduction to Redis and its applicable scenarios in AI training task metadata caching. 「Tencent Hunsuan」
4. **[Redis Underlying Optimization]** What optimizations have been made to the underlying Redis? 「Baidu」
5. **[Redis Necessity]** Can the database handle the load without Redis? 「Tencent」
6. **[ZSet Underlying Implementation]** Redis ZSet: 1. How is it implemented at the bottom? What are the use cases for skip lists and ziplists? Is a ZSet query similar to a B+ tree query? 2. What is the time complexity for querying by score range? 3. Why is ZSet not designed as a Hash + linked list? 4. What is the time complexity for checking if a key is in a ZSet? 「ByteDance, Baidu」
7. **[Handling Memory Insufficiency]** If there are many products and Redis memory is insufficient, what do you do? 「JD.com」
8. **[Large Key Splitting]** Large Hash Key: Split by user ID modulo or time slicing into N small Hashes. 「JD.com」
9. **[Bloom Filter]** How do you use a Bloom filter? Why not use a ZSet directly, but instead use the Bloom filter's bit array? 「Baidu」
10. **[Expansion Strategy]** Why is the expansion 1.5 times (space reusable)? Why is it doubled? 「Baidu」
11. **[Database Pressure Measurement]** You mentioned using Redis to reduce MySQL database pressure. How do you measure the size of MySQL database pressure? 「JD.com」
12. **[Hot Key Issue]** Is a single Redis key feasible when the query volume is high? 「Tencent」
13. **[Cache Consistency]** Cache database consistency. 「Meituan」
14. **[Cache Fallback Strategy]** How to handle cache eviction: Use a mutex lock to allow only one request to query the database and rebuild the cache, while others wait; or add a local cache layer to handle queries when Redis cannot. 「JD.com」
15. **[Cache Break]** Introduce cache break. Besides distributed locks, are there other methods to solve it? In the project, you mentioned solving the cache snowball problem. How should cache break be protected against? 「JD.com, Baidu」
16. **[Cache Update Order]** Update the database first or update Redis first? 「Tencent」
17. **[Cache Mechanism]** The cache mechanism of RecyclerView. 「Baidu」
18. **[Cache Isolation and Cleanup]** Have you implemented cache isolation or cleanup mechanisms? 「Tencent」
19. **[Cache Warm-up]** How is cache warm-up done in a three-level cache? 「Baidu」
20. **[Rate Limiting Algorithms]** What are the advantages and disadvantages of fixed window, sliding window, leaky bucket, and token bucket algorithms? 「Baidu」

**L4 Optimization and Diagnosis**


1. **[Distributed Locks]** Redission distributed lock + watchdog (why use it, how to renew/release). 「Meituan」
2. **[Large Key and Hot Key]** What are the issues with large keys and hot keys in Redis, and how do they manifest in AI task queues? What are the solutions for splitting, local caching, and rate limiting at the proxy layer, and how can they be optimized? 「JD.com, Tencent Hunsuan」
3. **[Leaderboard Design]** In practical applications, if we need to implement a real-time leaderboard feature, how would you use SortedSet to design this feature? Please include client reporting, MQ buffering, real-time aggregation, batch writing to the database, and using Redis ZSet for the leaderboard, and explain how to handle duplicates. If the score of a data point in the leaderboard changes (e.g., the click count increases), how would you update the data in the Sorted Set to ensure the accuracy of the leaderboard? 「Meituan, Tencent」
4. **[Cache Consistency]** How to ensure data consistency between Redis and the database? In a multi-node deployment, if one node updates the Redis cache first and then its local cache, how do other nodes know to update their local caches? 「JD.com, ByteDance」
5. **[Cache Layer Design]** Cache layer design and optimization. Why separate the black/white list logic from the online service to an independent offline cache layer? 「Alibaba」
6. **[Cluster Expansion]** Redis cluster expansion mechanism. 「Alibaba」
## Message Queue

**L1 Basic Knowledge**


1. **[Basic Concepts of Kafka]** Please introduce the role and basic concepts of Kafka. What does the message queue do in a project? 「Tencent, Ant Group, Alibaba」

**L2 Principle Understanding**


1. **[Basic Message Queue]** Message queue related questions: 1. Can scheduled tasks be used instead of a message queue? Compare the pros and cons. 2. What happens if the local queue is full? What are the handling strategies? 3. How is message pushing done? What triggers the messages? What is the triggering mechanism? 「Baidu, Tencent」

**L3 Implementation and Application**


1. **[Delayed Messages]** How are delayed messages handled? Please explain the implementation principle of delayed messages in RocketMQ (such as delay levels, ScheduleMessageService), and how to customize the delay time. 「Baidu」
2. **[Message Reliability Guarantee]** How to ensure that messages are not lost, not duplicated, and sent successfully? What should be done if a message is lost? Please analyze from the producer, Broker, and consumer levels, including ACK mechanisms, persistence, retries, idempotence, etc. 「Tencent, Ant Group」
3. **[Message Backlog Handling]** How to handle message backlog in a message queue? Please analyze the reasons for the backlog (such as insufficient consumption capacity, too fast production), and provide solutions (such as scaling consumers, adjusting batch size, optimizing consumption logic, using dead-letter queues, etc.). 「Baidu, Ant Group」
4. **[Message Queue Selection Comparison]** Why not use Redis's message queue but choose RocketMQ? Compare the applicable scenarios, reliability, and functional features (such as delayed messages, transactional messages) of Redis's message queue and RocketMQ. 「JD」

**L4 Optimization and Diagnosis**


1. **[Comprehensive Application of Message Queue]** Questions about using Kafka in an AI training pipeline to decouple data preprocessing and training nodes; the causes of Kafka message backlog in feature flow scenarios and how to troubleshoot from partition scaling, consumer concurrency, and downstream computing power; the principle of RocketMQ transactional messages and how to ensure the eventual consistency of training task issuance and resource reservation; how to design more reliable message delivery? 「Tencent, Tencent Huiyuan」

## Concurrency and Multithreading

**L2 Principle Understanding**


1. **[Channel]** Please explain the concept of Channel, the differences between Channel and message queues, and how to use Channel. 「Tencent」
2. **[Comparison of goroutine and Threads]** What are the differences between goroutines and threads? 「Baidu」
3. **[volatile]** Does volatile require a lock? 「Alibaba」
4. **[Global Lock]** Will multithreaded processing be affected by a global lock? 「Alibaba」
5. **[Scenarios for Multithreading]** What are the use cases for multithreading? 「JD」
6. **[Concurrent Upload]** Does it support concurrent uploads? 「Ant Group」
7. **[Concurrency Issues]** Are there any concurrency issues? 「Alibaba」
8. **[Producer-Consumer Pattern]** What problem does the producer-consumer pattern solve? 「Baidu」
9. **[Thread Creation]** Parent thread and child thread, how to create a child thread? 「Baidu」
10. **[Thread Synchronization]** What are the mechanisms for thread synchronization? 「Baidu」
11. **[Core Parameters of Thread Pool]** Talk about the core parameters of a thread pool. 「JD」
12. **[Inter-thread Communication in Java]** What are the ways for inter-thread communication in Java? 「Alibaba」
13. **[Types of Locks]** What are the types of locks in multithreading? What are the differences between lock and Rlock? 「ByteDance」

**L3 Implementation and Application**


1. **[CAS Spin]** Will CAS spin lead to increased latency? 「Alibaba Tongyi」
2. **[goroutine Scheduling]** Where are goroutines placed after creation? How are goroutines scheduled for execution? Please explain the scheduling mechanism in detail. 「Baidu, Tencent」
3. **[Handler Message Dispatching]** If multiple handlers are created by a looper, how does the messageQueue determine which handler should execute the task? 「Baidu」
4. **[ThreadLocal]** Talk about ThreadLocal (including its role, why it can cause memory leaks, and what type of data it is used to store). 「JD」
5. **[Optimistic Lock]** What is the logic for implementing an optimistic lock? 「ByteDance」
6. **[Thread-Safe Singleton Pattern]** Algorithm: Implement a thread-safe singleton pattern (the constructor needs to be declared as private). 「Alibaba Tongyi」
7. **[Concurrent Map in Go]** Can Go's map support concurrent read and write? What are the differences between sync.Map and a regular map? If concurrent read and write are needed, how should it be done? 「Baidu」
8. **[Concurrency Safety]** How to ensure concurrency safety? 「Tencent」
9. **[Asynchronous to Synchronous]** Doubt: If asynchronous is changed to synchronous, will there be no performance degradation? 「Tencent」
10. **[Pessimistic Lock Code]** How to write pessimistic lock code? 「ByteDance」
11. **[Lock-Free Solutions]** Are there any lock-free solutions? 「Tencent」
12. **[Deadlock]** Write a deadlock in multithreading. 「ByteDance」
13. **[Data Handling When Threads Are Insufficient]** Data handling when threads are insufficient. 「Baidu」
14. **[Thread or Process Selection]** How to choose between using threads or processes? How do parent threads and child threads create child threads? How do they communicate? What are the mechanisms for thread synchronization? 「Baidu」
15. **[Alternating Print by Two Threads]** Code: Two threads alternating print 0-100. 「Pinduoduo」
16. **[Thread Safety]** How do you ensure thread safety? 「Baidu」
17. **[Java Thread Pool]** Talk about the Java thread pool. 「ByteDance」
18. **[Read-Write Lock]** How does a read-write lock work specifically? 「Tencent」
19. **[Lock Performance Comparison]** Is it always faster than a mutex lock? 「Alibaba Tongyi」
20. **[Lock Selection]** Should an optimistic lock or a pessimistic lock be used for deduction? 「Ant Group」
21. **[Lock Release]** If a thread exits abnormally during execution, what happens if the lock is not released? 「Baidu」

**L4 Optimization and Diagnosis**


1. **[Semaphore]** Producer and consumer model: 10 threads need to execute taskA first, then taskB. Design a semaphore. 「Baidu」
2. **[Inter-process Communication]** How to handle high-frequency planning data publication in inter-process communication? 「Tencent」
3. **[Concurrency Control]** How to optimize performance and control concurrency? 「Meituan」
4. **[Concurrent Data Migration]** If two threads migrate the same row of data in the worst case, how to avoid duplicate insertion? 「Baidu」
5. **[Lock-Free Queue]** What methods are usually used to achieve thread safety? Based on the delay optimization part in my resume, explain the implementation of a lock-free queue and the concept of atomic order (usually not tested, don't worry). 「ByteDance」
6. **[Deadlock Resolution]** How to use a behavior tree (Behavior Tree) or state machine to solve the "deadlock" problem? 「Tencent」
7. **[Thread Pool Parameters]** What are the bases for setting the core thread count and maximum thread count after creating a thread pool? How should they be set to be friendly? 「JD」
8. **[Read-Write Lock Based on Mutex Lock]** Implement a read-write lock based on a mutex lock. 「Tencent Huiyuan」
9. **[Lock Expiration Issue]** If a thread does not exit abnormally but the task is too slow, causing the lock to expire and be taken by another thread, what problems will arise? 「Baidu」
10. **[High-Concurrency Solution for Agent Application]** An Agent application needs to handle hundreds of high-concurrency requests. How should it be done? Should it be at the Python virtual machine level, using multithreading or multiprocessing? 「Alibaba」
11. **[High-Concurrency Counter]** Algorithm: Implement a counter that supports high concurrency (read-write lock/LongAdder/CAS spin). 「Alibaba Tongyi」

**L5 Comprehensive and Advanced**


1. **[Thread Pool Design]** If you were to redesign a thread pool, how would you do it? 「ByteDance」

## Distributed Systems

**L0 Context Insufficiency (Difficulty to be Determined)**

**Context Insufficiency**

1. How to handle consistency guarantees when it fails? 「Tencent」
2. This doesn't solve the overselling problem, does it? 「Tencent」
3. What kinds of isolation have been implemented? 「Tencent」
4. Besides using distributed locks, do you have other methods to handle this scenario? 「JD」

**L1 Basic Knowledge**


1. **[Inter-node Communication]** For example, if there are three computers, can nodes perform data transmission between each other? 「Baidu」

**L2 Principle Understanding**


1. **[Kubernetes Storage]** How is data persistence achieved in Kubernetes? Please explain what PV and PVC are. 「Alibaba」
2. **[Kubernetes Architecture and Principles]** What are the components of the Master and Node nodes in the K8s architecture? What are the principles of K8S? 「Alibaba, Alibaba Tongyi」
3. **[MapReduce]** Introduction to MapReduce. 「Pinduoduo」
4. **[Context Insufficiency]** What is outstanding? 「ByteDance Seed」
5. **[Cloud Computing Basics]** Please introduce cloud infrastructure services, including a comprehensive understanding of cloud computing, such as the status of technology iteration and the main players. 「Baidu」
6. **[Distributed Transactions]** What is two-phase commit? 「ByteDance」
7. **[Distributed Databases]** Introduction to distributed databases. 「Baidu」
8. **[Sharding Strategies]** Can sharding be considered based on user ID or node? For example, using the modulus of user ID, all service instances use the same sharding rule, and read and write operations are directed to the appropriate small key based on the rule. 「JD, Tencent」
9. **[Container Usage Scenarios]** Why not start a Docker container each time? 「Tencent」
10. **[Container Orchestration and Scheduling]** Have you done container orchestration/scheduling? 「Alibaba Tongyi」
11. **[Traffic and Aggregation]** Traffic scale? Aggregation strategy? 「Alibaba」
12. **[Message Pushing]** How is synchronous message pushing done? How are messages pushed between users? 「Tencent」
13. **[Window Types]** Sliding or tumbling? 「ByteDance」
14. **[Load Balancing]** Talk about load balancing and the types of load balancing. 「Meituan」
15. **[Rate Limiting Algorithms]** What are the common rate limiting algorithms? 「Baidu」
**L3 Implementation and Application**


1. **Kubernetes Scalability** Kubernetes's horizontal scaling capabilities, custom resources. **Alibaba**
2. **Kubernetes Controllers and Informers** Kubernetes controller pattern, Informer mechanism principles. **Tencent**
3. **Kubernetes Networking** Load balancing mechanism of `kube-proxy`. Network model of `Service`. **Alibaba**
4. **Kubernetes Scheduler** Node affinity scheduling? **Alibaba**
5. **Data Skew in Spark** What to do if data skew occurs in Spark? **JD**
6. **Conflict Resolution** How to merge when two people write different content to the same location? How to resolve conflicts in multi-user online editing? **Tencent**
7. **Distributed ID Generation** Detailed introduction to the generation of `sid`. **Meituan**
8. **Distributed Transactions** Transaction layer: four types of requests, the difference between non-post and post? **ByteDance Seed**
9. **Distributed Storage** Detailed explanation of OSS, NAS, and Longhorn, and their similarities and differences? **Alibaba**
10. **Distributed Data Sharding and Routing** How to hash KV in a distributed system? How to decide which node it should be on? **Alibaba**
11. **Distributed System Principles** How to implement distributed systems? **Ant Group**
12. **Distributed Locks** Why use distributed locks? Please discuss the use cases, lock objects, and scope in your project, as well as the implementation plan. How do you use distributed locks? How do you determine the maximum hold time of 5s and 10s? What if the first request keeps occupying this distributed lock? **JD, Baidu**
13. **Chunked Uploads** How to ensure file integrity after chunked uploads? Will the file be reassembled after chunked uploads? **Baidu, Ant Group**
14. **Sharding Strategy** When sharding by room ID, the messages from the host, moderator, and administrator cannot be processed in a single shard, and all users having the same `room_id` leads to sharding failure; if sharding by user sub-rooms, what problems might arise? **Tencent**
15. **Container Runtime** Detailed explanation of container runtime, discussing `docker`, `containerd`, and `rkt`. **Alibaba**
16. **Idempotency** How to ensure idempotency of interfaces? For example, in a repeated like scenario, deduplication by `user+post` to ensure idempotency. **ByteDance, Baidu**
17. **Serialization** Risks of downstream serialization/deserialization? In microservices architecture, serialization and deserialization are inevitable in client-server communication. Discuss the serialization method used in your project, other serialization methods you know, and their differences and application scenarios. **JD, Alibaba**
18. **Exception Fallback Design** How to design exception fallback? Why can't scheduled tasks be used for fallback? **Tencent, Alibaba**
19. **Interface Compatibility** If the return value of an RPC interface is changed from `Map` to `DTO`, will downstream services fail? **Alibaba**
20. **Message Pushing** In a message pushing scenario, if one million users, with one in a thousand speaking per second (i.e., 1,000 messages/second), can users see all the messages? If messages are pushed once per second, how do you handle pushing to one million users? **Tencent**
21. **Window Snapshot Correction** How to correct snapshots after a window ends? **ByteDance**
22. **Network Address Management** Have you encountered more advanced address management or interconnectivity in your current work? **Alibaba**
23. **Retry and Circuit Breaker** Retry and circuit breaker mechanisms (fixed number of retries/exponential backoff)? **Meituan**
24. **Tracing** What structure can better trace the entire Trace? **Meituan**
25. **High Concurrency Handling** How to ensure response speed in high concurrency scenarios during large promotions? **JD**

## System Design

**L2 Principle Understanding**


1. **Global Reference Line Map** Introduce the map used for the global reference line. **Baidu**

**L3 Implementation and Application**


1. **Impact of DTO Change** If an object is changed to a DTO, will downstream services crash? **Alibaba**
2. **Feed Stream Architecture** Rough architecture of Baidu's feed stream? **Baidu**
3. **Separation of Task Database and Query Database** As data volume increases, have you considered separating the task database and the online query database? **Baidu**
4. **Chunked Upload Design** Why choose 50MB for chunked uploads, and what is the rationale? **Ant Group**
5. **Platform System Architecture** Overall system architecture of the platform **Ant Group**
6. **Comparison of Pull and Push** In high traffic scenarios, what are the advantages and disadvantages of client pull and server push? **Tencent**
7. **Search Request Handling Process** Suppose you enter a word on Baidu's webpage and click search. From the click to the result display, what processes are involved? **Baidu**
8. **Remote Database Backup System** Remote database backup system **Baidu**
9. **Module Placement** In the online chain, where should this module be placed? **Tencent**
10. **Inter-Module Protocol Design** How are the protocols between modules designed? **Alibaba**
11. **System Construction Method** With the "building blocks" already available, how should the system be constructed? **Alibaba**
12. **System Module Implementation** Start implementing core modules such as type definitions, configuration management, backend management, and routing strategies. **Ant Group**
13. **System Bottleneck Analysis** How to analyze system bottlenecks? **Tencent**
14. **Reasons for Design Choice** Which design do you prefer, and why? **Tencent**
15. **Cross-Session Log Recording** Is it necessary to record logs across sessions? **Meituan**

**L4 Optimization and Diagnosis**

**Like Statistics and Top-K System**

1. Design a system that supports precise queries (e.g., the number of likes on a specified post in the past minute) and approximate hot lists (e.g., global Top-K, regional Top-K). Requirement: precise queries must be accurate, hot lists can be approximate. **ByteDance**
2. Design a system to support: the number of likes on a specified post in the past minute, global Top-K, and regional Top-K. Requirement: precise queries must be accurate, hot lists can be approximate. Provide the data model, storage solution, computation logic, and interface design. **ByteDance**

1. **TUI Video Editing Tool Layered Architecture** If you were to develop an interactive video editing tool with a TUI interface (MVP version), how would you design the layered architecture? Describe the responsibilities of each layer (e.g., UI layer, business logic layer, data layer), module division, and interaction flow. **ByteDance**
2. **Segment Design Issue Analysis** If the route from Beijing to Xinjiang is divided into 100 segments, what problems might arise according to your design (e.g., video editing or chat system)? Analyze issues such as latency, consistency, and context loss brought by segmentation, and propose solutions. **Ant Group**
3. **Large Model API Retry and Degradation** Have you encountered issues with large model API calls timing out or being rate-limited in your project? How do you design retry and degradation mechanisms? Please detail the retry strategy (e.g., exponential backoff, maximum retry count), degradation plan (e.g., returning cached results, default values, prompting the user), and how to ensure user experience. **ByteDance**
4. **Sub-Rooms and Context Sharding** In a chat system or video editing tool, can sub-rooms be designed? How can sharding control the context each user sees? Design a sharding strategy for sub-rooms to ensure users only see relevant context. **Tencent**
5. **Real-Time Ranking Design** Scenario question: design a real-time song play count ranking service. Consider real-time performance, accuracy, and scalability, including data collection, storage, computation, and display solutions. **Tencent**
6. **Balancing Performance, Cost, and Maintainability** How to balance the performance, cost, and maintainability of a system? Discuss from aspects such as architecture design, technology selection, and operation strategies, and provide specific examples. **Ant Group**
7. **Point-to-Point Chat System Architecture** Design a point-to-point chat system architecture, including modules for user registration, login, friend management, message sending and receiving, offline message handling, and message storage. Requirements: support high concurrency, low latency, and reliable transmission. **ByteDance**
8. **Automatic Weekly Report System Design** Design an automatic weekly report system that automatically consolidates and sends work reports to the boss's email every week. Requirements: 1) divide into at least 5 sub-tasks; 2) indicate which sub-tasks require human intervention and which are fully automated; 3) how to handle the exception if the user did not record anything this week? **Meituan**
9. **User Experience Assurance in Rate Limiting and Circuit Breaking** During rate limiting and circuit breaking, how do you ensure that user experience is not overly affected? For example, when users trigger rate limits or circuit breakers, have you designed fallback plans or degradation strategies? If so, can you explain how they are implemented? Detail the degradation strategies (e.g., returning cached data, simplifying functions, queuing) and user experience assurance measures. **Meituan**
10. **High Concurrency Service Capabilities** In a high-concurrency to C business scenario, what capabilities should your service have? Discuss from aspects such as high concurrency, high availability, scalability, and security. **Alibaba**
**L5 Comprehensive and Cutting-Edge**


1. **[AI Coding System Design]** Design an AI Coding system. **[Alibaba]**
2. **[Multi-Platform App Demo Design]** Design a demo for a Qwen App that supports Web, Android, and iOS platforms. **[Alibaba]**
3. **[Real-Time Multimodal Data Stream Architecture]** What is your architectural design approach when handling real-time multimodal data streams? **[Ant Group]**
4. **[Real-Time Audio-Video Transmission System]** Design a real-time audio-video transmission system and explain its key technologies and challenges. **[ByteDance]**
5. **[Intelligent Customer Service System Architecture]** Design an intelligent customer service system for internal enterprise use, supporting isolated knowledge bases for multiple product lines, multi-tenant permission control, and observable monitoring of answer quality. Describe the overall architecture. **[ByteDance]**
6. **[Million-User Live Streaming Comment System]** Design a comment system for a live streaming room that supports millions of users online simultaneously. How do you handle message push? **[Tencent]**
7. **[Massive Group Chat System Design]** Design a group chat system for tens of thousands of users. **[ByteDance]**
8. **[High-Concurrency LLM Inference Service Architecture]** Design a high-concurrency LLM inference service (with a daily active user base of millions) and draw an architecture diagram. **[Baidu]**

## Programming Languages

**L0 Insufficient Context (Difficulty to be Determined)**

**Insufficient Context**

1. What is the role of `amend`? **[Baidu]**
2. What is the role of `contiguous`? **[Tencent]**
3. What is the role of a function in C++? **[ByteDance]**
4. What is G0 program programming? **[Baidu]**
5. Do you write a lot of Golang code? **[Alibaba]**
6. What is a Go program? **[Baidu]**
7. What is your level of proficiency in Java? **[Alibaba]**
8. Which commands do you mainly use in Lua? **[Baidu]**
9. How do you adjust the rendering style of code blocks or other sections? **[Alibaba]**
10. Have you used any advanced features (such as shortcuts, command line, etc.)? **[Tencent]**
11. What language is the system written in? **[Tencent]**
12. How do you perform encoding? **[Meituan]**

**L1 Basic Understanding**


1. **[C++ const]** The `const` keyword. **[Baidu]**
2. **[C++ STL Containers]** What are the commonly used containers in the C++ STL library? How familiar are you with STL? **[Baidu, Tencent]**
3. **[C++ Proficiency]** Do you understand C++? Can you quickly review and re-master it? **[Baidu]**
4. **[Java Arrays]** Java basics, arrays... **[Tencent]**
5. **[Java Collections]** Java collections basics. **[Meituan]**
6. **[Python Tuples and Lists]** What are the differences and similarities between Python tuples and lists? **[Alibaba]**
7. **[Naming Conventions]** Which naming convention is better for boolean variables? **[Meituan]**
8. **[Programming Language Proficiency]** What is the optimization method in terms of programming language? Do you know Java? Do you know both C++ and Java? Have you written C++ code? What programming language do you usually use? Is Python your primary language? Which language are you most familiar with? **[ByteDance Seed, Pinduoduo, Baidu, Meituan, Tencent, Alibaba]**

**L2 Principle Understanding**


1. **[Activity Launch Modes]** The four launch modes of Activity: standard, singleTop, singleTask, singleInstance. Please explain their characteristics and application scenarios. **[Baidu]**
2. **[Android Context]** The differences and application scenarios between `ApplicationContext` and `ActivityContext`. `ApplicationContext` has the same lifecycle as the application process and is suitable for global operations; `ActivityContext` is bound to the Activity and is suitable for UI-related operations. **[Baidu]**
3. **[C++11 New Features]** What are the new features in C++11? They include `auto`, `decltype`, `nullptr`, range-based for loops, lambda expressions, rvalue references, move semantics, smart pointers, unordered containers, regular expressions, etc. **[Baidu]**
4. **[C++ const vs constexpr]** The differences between `const` and `constexpr`. `const` indicates that a variable cannot be modified, but initialization can occur at runtime; `constexpr` indicates a constant expression that must be evaluated at compile time, used for optimization and template metaprogramming. **[Baidu]**
5. **[C++ static]** The usage of the `static` keyword in C++: static local variables (extended lifetime), static global variables/functions (file scope), static member variables (declared in class, defined outside class, shared by all objects), static member functions (no `this` pointer, can only access static members). **[Baidu]**
6. **[C++ vs Java]** What are the differences between C++ and Java? In terms of polymorphism: C++ supports compile-time polymorphism (function overloading, templates) and runtime polymorphism (virtual functions), while Java supports overloading and overriding (virtual methods by default). Other differences include memory management, pointers, inheritance mechanisms, etc. **[Meituan]**
7. **[C++ vs Python]** What are the differences between C++ and Python? Please explain from the aspects of memory management and smart pointers. C++ manually manages memory, Python automatically garbage collects; C++ has smart pointers (`shared_ptr`, `unique_ptr`, `weak_ptr`), Python has no pointer concept; C++ is compiled, Python is interpreted; C++ has high performance, Python is fast to develop. **[Meituan, Alibaba Tongyi]**
8. **[C++ Temporary Objects]** When are temporary objects created in C++? They are created when passing by value, returning objects from functions, type conversion, and expression evaluation (e.g., `a + b` returns a temporary object). **[Baidu]**
9. **[C++ Keywords]** The roles of C++ keywords `volatile`, `const`, `mutable`, `explicit`. `volatile` prevents compiler optimization, always reads from memory; `const` defines constants; `mutable` allows modification in `const` member functions; `explicit` prevents implicit conversion. **[Baidu]**
10. **[C++ Memory Segments]** C++ memory segments: stack (local variables), heap (dynamic allocation), global/static area (global variables, static variables), constant area (string constants), code area (function code). **[Baidu]**
11. **[C++ Polymorphism]** How is polymorphism implemented in C++? C++ polymorphism is divided into compile-time polymorphism (function overloading, templates) and runtime polymorphism (virtual functions). Runtime polymorphism is achieved through the virtual function table (vtable): when a virtual function is called via a base class pointer or reference, it is dynamically bound based on the actual object type. **[Baidu, Tencent]**
12. **[C String Functions]** What are the differences between `strcpy` and `strncpy` functions? Which function is safer? **[Baidu]**
13. **[C++ References vs Pointers]** What are the differences between references and pointers? **[Baidu]**
14. **[C++ Performance]** Why is C++ considered low-level, and why do you think C++ is fast? C++ directly manipulates memory, has no runtime overhead (such as garbage collection), zero-cost abstractions, and compiler optimizations, making it suitable for system programming. **[Baidu]**
15. **[C++ Pointers vs Constants]** What are the differences between constant pointers and pointer constants? Please explain the concepts of pointer constants, constant pointers, and constant pointer constants. **[ByteDance, Baidu]**
16. **[C++ Pointers vs Smart Pointers]** What are the differences between pointers and smart pointers in C++? Raw pointers require manual memory management and are prone to leaks; smart pointers automatically manage the lifecycle: `unique_ptr` owns the resource exclusively, `shared_ptr` shares ownership (reference counting), and `weak_ptr` provides a weak reference to avoid circular references. **[ByteDance]**
17. **[C++ Smart Pointers]** C++ smart pointers: `shared_ptr` (reference counting), `unique_ptr` (exclusive ownership), `weak_ptr` (weak reference, avoids circular references). Created using `make_shared`/`make_unique`. **[Baidu]**
18. **[C++ Templates]** C++ templates: function templates and class templates, supporting generic programming. Template specialization, partial specialization, and template metaprogramming. **[Baidu]**
19. **[C++ Type Casting]** What are the four types of type casting in C++ (`static_cast`, `dynamic_cast`, `const_cast`, `reinterpret_cast`)? How do they differ from C language type casting? Why use `static_cast` instead of C-style casting? `static_cast` is used for related type conversions and is checked at compile time; `dynamic_cast` is used for polymorphic type downcasting and is checked at runtime; `const_cast` removes the `const` attribute; `reinterpret_cast` is used for unrelated type conversions. C-style casting is too powerful and prone to errors. `static_cast` is safer and more explicit. **[Baidu]**
20. **[C++ Compilation and Linking]** The C++ compilation and linking process: preprocessing (macro expansion, header inclusion), compilation (generating assembly), assembly (generating object files), linking (merging object files and libraries, generating executable files). **[ByteDance]**
21. **[C++ Virtual Destructors]** What is a virtual destructor in C++? When a base class pointer points to a derived class object and the object is deleted via the base class pointer, if the destructor is not virtual, only the base class destructor is called, leading to resource leaks in the derived class. A virtual destructor ensures that the derived class destructor is correctly called. **[Tencent]**
22. **[Git rebase]** The role of `git rebase`. **[Baidu]**
23. **[Go defer]** When does `defer` execute in Go? What is the execution order of multiple `defer` statements? **[Baidu]**
24. **[Go GC]** What is the garbage collection mechanism in Go? **[Baidu]**
25. **[Java equals and hashCode]** When overriding the `equals` method in String, which other method is usually overridden, and why override `hashCode()`? **[Baidu]**
26. **[Java String Objects]** How many objects are created with `String a = new String("abc")`? For `String a = new String("abc")` and `String b = new String("abc")`, is `a == b`? Is `a.equals(b)`? **[Baidu]**
27. **[JVM GC]** The garbage collection mechanism in JVM. **[Baidu]**
28. **[JVM Monitoring]** How do you check the memory usage of a JVM process? **[Alibaba Tongyi]**
29. **[JVM Cross-Platform]** The principle of JVM cross-platform capability? **[ByteDance]**
30. **[MyBatis vs MyBatis-Plus]** The differences between MyBatis and MyBatis-Plus. **[Tencent]**
31. **[new vs malloc]** The differences between `new` and `malloc`. **[Baidu]**
32. **[Python GIL]** What is the Python Global Interpreter Lock (GIL)? Please explain its role and impact on multithreading. Why is the GIL necessary? Do you understand Python multithreading? Why is Python's multithreading considered less effective? **[ByteDance, Baidu, Alibaba]**
33. **[Python Decorators]** The role of Python decorators. **[Alibaba]**
34. **[RAII]** The RAII principle and its applications. **[Baidu]**
35. **[ROS]** What are the differences between ROS1 and ROS2? What are nodes and topics in ROS? **[Baidu]**
36. **[static Keyword]** What is the usage of the `static` keyword? What are the differences in meaning when `static` modifies local variables and global variables? **[Baidu]**
37. **[std::vector Resizing]** What is the resizing mechanism of `std::vector` in C++? When `size() == capacity()`, new memory is allocated (usually 1.5 or 2 times the original capacity), elements are moved or copied to the new memory, and the old memory is released. **[Tencent]**
38. **[this Pointer]** Introduce the `this` pointer. **[Baidu]**
39. **[Memory Management]** What are the differences between heap memory and stack memory? When defining a type A with a pointer, is it placed on the heap or the stack? **[Baidu, Alibaba]**
40. **[Singleton Pattern]** When to use eager initialization and when to use lazy initialization? **[JD.com]**
41. **[Polymorphism]** What is polymorphism? How is it implemented? **[Baidu]**
42. **[Macro Timing]** What is the timing principle of the `timing` macro? **[Baidu]**
43. **[Smart Pointers]** Introduce smart pointers. **[Baidu]**
44. **[Architecture Patterns Comparison]** Understanding the differences between MVP, MVVM, and MVC. **[Baidu]**
45. **[Compilation Process]** Introduce the compilation process, including the steps involved in compilation. **[ByteDance, Baidu]**
46. **[Virtual Functions]** The concepts and usage scenarios of virtual functions, pure virtual functions, and virtual destructors. When to declare a pure virtual function? When to use a regular virtual function instead of a pure virtual function? **[Baidu, Tencent]**
47. **[Design Patterns Classification]** Have you used design patterns? What are the three main categories of design patterns? **[Baidu]**
48. **[Language Comparison]** Compare the differences between C++ and Python. The advantages and disadvantages of each language? **[Baidu, Alibaba]**
**L3 Implementation and Application**


1. 【C++ atomic】How is C++ atomic implemented? 「Baidu」
2. 【C++ vector memory management】Can you briefly explain the memory management logic of Vector? 「Tencent」
3. 【C++ value categories and move semantics】Left value & right value & left value reference & right value reference & move. 「Baidu」
4. 【C++ coroutines】Are C++20 coroutines stackful or stackless? What are the characteristics of C++ coroutines (Coroutine)? What are the differences between stackful and stackless coroutines? 「ByteDance」
5. 【C++ polymorphism】C++ polymorphism is divided into static polymorphism and dynamic polymorphism. Static polymorphism generally refers to function overloading, and CRTP (Curiously Recurring Template Pattern) can also be seen as a form of static polymorphism. Dynamic polymorphism is achieved through virtual functions. 「Baidu」
6. 【C++ standard library】What are the roles of `std::forward`, `std::move`, and `std::enable_if`? 「Baidu」
7. 【C++ template specialization】Concepts of template instantiation, specialization, and partial specialization. 「Baidu」
8. 【C++ overriding and C language calls】Can you explain overriding? Is there overriding in C? In other words, do you know what declaration is used to call C language in C++? How is overriding handled during compilation? 「Baidu」
9. 【Go empty struct usage】What are the uses of an empty struct `struct{}`? 「Baidu」
10. 【Java GC principle】Can you explain the basic principle of the garbage collection mechanism (GC) and its role in Java? 「Meituan」
11. 【JVM parameter tuning】Have you ever tuned JVM parameters? 「Alibaba Tongyi」
12. 【JVM class loading mechanism】How do you load class files into the JVM? 「ByteDance」
13. 【MFC message handling】How is MFC message handling encapsulated? 「Baidu」
14. 【Python GIL】What was the original intention behind the GIL design, and do you understand the source code? 「Alibaba」
15. 【Python concurrent programming】What is your experience with Python engineering (asynchronous/multithreading/multiprocessing)? 「Alibaba」
16. 【ThreadLocal】ThreadLocal memory leak 「JD」
17. 【volatile keyword】Usage of the `volatile` keyword in embedded systems and why it is necessary to add the `volatile` keyword? 「ByteDance, Baidu」
18. 【Event dispatching】Do you understand the event dispatching mechanism? How do you write nested event interception (for example, after a child component consumes a 100px scroll, the parent component continues to consume)? 「Baidu」
19. 【Code quality】How do you ensure code quality and maintainability? 「Ant Group」
20. 【Write barrier】What problem does a write barrier solve? 「Baidu」
21. 【Singleton pattern】Implementation of the Singleton pattern: 1. Lazy initialization (Lazy Han). 2. Double-checked locking (DCL). 3. Static inner class. Write the code. Follow-up questions: Can a `synchronized` lock be used on a static variable? What does the `getInstance` method lock when it is marked as `static`? Can the first `if` be removed? Can the second `if` be removed? Why is the Singleton variable marked with `volatile`? 「Baidu」
22. 【Unit testing Mock】How is mocking implemented in unit testing? 「ByteDance」
23. 【Lvalues and Rvalues】Introduce lvalues, rvalues, universal references, and perfect forwarding. 「Baidu」
24. 【Exception safety】If a business exception causes `remove` to not be executed, how can you ensure that a business exception does not prevent `remove` from being executed? If the business logic throws an exception, will it prevent the final `remove` from being executed? 「JD」
25. 【Smart pointers】Smart pointers: 1. What data structure is used to implement the reference count in `shared_ptr`? Can a `static` variable be used? Can an `int` type be used? When is `shared_ptr` destructed? 2. Are smart pointers thread-safe? What is the principle of `vector`? 3. What are the types of smart pointers? Usage scenarios for `shared_ptr` and `unique_ptr`, how to avoid circular references (role of `weak_ptr`), how to call `shared_ptr` in `weak_ptr`? What is the situation called when the reference count of two pointers never drops to 0? 4. Can the reference count in `shared_ptr` be implemented with an `int` type? 「ByteDance, Baidu, Tencent」

**L4 Optimization and Diagnosis**


1. 【C++ memory operation risks】What happens when `memset(this, 0, sizeof(*this))` is used in a member function? 「Baidu」
2. 【GC troubleshooting】How do you troubleshoot severe GC issues? 「Alibaba」
3. 【Java concurrency】Questions from hashmap to concurrentHashMap, to red-black tree, to locks, to CAS, to volatile, to memory barriers. 「Baidu」
4. 【Python GIL】Explain the GIL mechanism in Python and its impact on I/O-intensive and CPU-intensive large model tasks. 「ByteDance」
5. 【Garbage collector】How do you understand the impact of garbage collector selection on performance? For example, under what circumstances would you choose to use the G1 collector instead of the CMS collector? 「Meituan」

## Other Backend Fundamentals

**L1 Basic Knowledge**


1. 【Operations experience】Do you have operations experience? 「Alibaba」

**L2 Principle Understanding**


1. 【API compatibility】API compatibility? 「Alibaba」
2. 【Docker Compose】docker-compose? 「Alibaba」
3. 【Document system comparison】Why did you choose Notion? Compared to other document systems, what do you think are its advantages? 「Ant Group」

**L3 Implementation and Application**


1. 【Docker and push strategy】1. Docker container flush strategy: Please explain the flush strategy of Docker containers (such as fsync, data persistence, and the impact of storage drivers on flushing). 2. Push strategy: In data transmission or log pushing, should you use per-character pushing or block pushing? Compare the advantages and disadvantages of both methods and their applicable scenarios. 「Tencent, Alibaba」

# Mathematics, Statistics, and Logic

## Probability Theory

**L1 Basic Knowledge**


1. 【Probability distribution and geometric distribution expectation】1. What is a probability distribution? 2. What is the expected number of coin flips to get heads? (Expectation of geometric distribution) 「ByteDance, Pinduoduo」

**L2 Principle Understanding**


1. 【Binomial distribution and Poisson distribution】The relationship between binomial distribution and Poisson distribution. 「Pinduoduo」
2. 【Expected distance within a unit circle】Calculation of the expected distance from a random point within a unit circle to the center. 「Baidu」
3. 【Permutations and combinations probability】A probability problem involving permutations and combinations. 「Tencent, Tencent Hunyuan」
4. 【Expected number of rolls to get all six faces】A probability problem: How many dice rolls are needed to get all six different faces, and what is the expectation? 「Meituan」
5. 【Conditional probability and Bayes' theorem】A conditional probability calculation problem. 「Pinduoduo」
6. 【Variance of sample mean】X1, X2, ..., Xn are independent and identically distributed random variables, following a normal distribution. Derive the variance of the sample mean X. 「ByteDance Seed」
7. 【Model output difference】How much difference (0.5, random guess) is there between two models, where one model's output is twice that of the other? 「Baidu」
8. 【Entropy and KL divergence】Please explain the definitions, relationships, and differences between entropy, cross-entropy, and KL divergence, and intuitively understand what the KL divergence formula measures. Also, calculate the KL divergence. 「JD, Tencent Hunyuan, Alibaba, Alibaba Tongyi」
9. 【Ball and basket distribution】A probability problem: How many ways can you distribute 6 different balls into 5 different baskets so that each basket has at least one ball? 「ByteDance」
10. 【Coin probability events】A probability problem: Given a coin with a probability p of landing heads and a probability 1-p of landing tails, define a set of events and calculate the probability of each event occurring. 「Alibaba Tongyi」
11. 【First player win probability in coin flipping】Two people take turns flipping a coin, and the first to get heads wins. Calculate the probability of the first player winning. 「Baidu」
12. 【Expected number of consecutive heads】What is the mathematical expectation for getting two consecutive heads when flipping a coin? 「ByteDance, Ant Group」
13. 【Expected value of order statistics】A and B are independent and identically distributed [0,1] uniform random variables. Find the expected value of max(A, B). 「ByteDance Seed」
14. 【Dice roll distribution】The distribution of the sum of n dice rolls. 「Baidu」
15. 【Gaussian distribution and zero mean】Why is A Gaussian and B zero? Can it be the other way around, A zero and B Gaussian? 「Baidu」
**L3 Implementation and Application**

1. 【Unfair Coin Fair Toss】There is a coin of uneven quality; the probability of landing heads when tossed is 0.3, and tails is 0.7. How can two people use this coin to achieve a fair outcome? 「ByteDance」
2. 【Probability of Acute Triangle from Three Points on a Circle】Math problem: Derive the probability that three points randomly chosen on a circle form an acute triangle. 「ByteDance Seed」
3. 【Reward Sequence Probability】There are M actions and N rewards, each with probabilities. Find the probability of a specified reward sequence. 「ByteDance」
4. 【Conditional Probability and Bayes】Probability problem: The accuracy rates for persons A and B solving problems are 0.9 and 0.5 respectively. There are three options A, B, C. If they both choose A, what is the probability that A is the correct answer? 「Tencent」
5. 【Expected Number of Rolls for Consecutive Sixes】Probability problem: Given a die, keep rolling until two consecutive sixes appear. Find the expected number of rolls. 「Alibaba」
6. 【Importance Sampling and Rejection Sampling】Explain importance sampling and rejection sampling? 「Alibaba」

**L4 Optimization and Diagnostics**

1. 【Kalman Filter】Briefly derive the five equations of the Kalman filter and explain how it is used for state prediction in planning. 「Tencent」
2. 【Differential Privacy】Explain the basic concept and core mechanisms (e.g., Laplace noise) of Differential Privacy, and discuss its potential applications in financial data modeling. 「Ant Group」
3. 【Monte Carlo and TreeSHAP】Monte Carlo algorithm, TreeSHAP. 「Meituan」

## Mathematical Statistics

**L1 Foundational Knowledge**

1. 【Definitions of p-value and Confidence Interval】1. What is a p-value? 2. What is a confidence interval? 「JD.com, Pinduoduo」

**L2 Principle Understanding**

1. 【Relationship Between p-value and Sample Size】Does a larger sample size always lead to a smaller p-value? 「JD.com」

**L3 Implementation and Application**

1. 【Assumptions of Difference-in-Differences】What assumptions must be satisfied for DID? 「Baidu」
2. 【Large-Sample Sampling Methods】When log volume is large, what statistical methods can be used to minimize information loss while using as few samples as possible? 「Baidu」

**L4 Optimization and Diagnostics**

1. 【Time Series Change Point Analysis】When a time series is non-stationary, sharp spikes or change points may occur. How can statistical analysis distinguish between systematic changes and random events? Discuss detection methods (e.g., CUSUM, Bayesian change point detection), hypothesis testing, model selection, and subsequent modeling strategies. 「JD.com」
2. 【Relationship Between Least Squares and Maximum Likelihood】The relationship between least squares and maximum likelihood, why are they equivalent? Please derive by hand: In a linear regression model where errors follow a normal distribution, the least squares estimate is equivalent to the maximum likelihood estimate. 「ByteDance Seed」

## Linear Algebra

**L2 Principle Understanding**

1. 【Matrix Operations and Eigenvalues】Matrix calculations: including calculation of matrix rank and eigenvalues. 「Baidu, Alibaba Tongyi」

**L3 Implementation and Application**

1. 【Linear Algebra Comprehensive】1. The difference between PCA and SVD? 2. Find the gradient of y=Wx+b 「ByteDance, Meituan」

## Calculus

**L3 Implementation and Application**

**Calculus**

1. Infinite series? The original record did not specify the exact problem. 「Tencent」
2. Calculate the natural logarithm e. 「Alibaba」
3. Derive the mathematical relationship for converting quantities from Cartesian coordinates to Frenet coordinates (e.g., lateral error, lateral rate of change). 「Tencent」
4. How to ensure the steering angle is continuous in trajectory interpolation? 「Meituan」
5. How to handle boundary conditions? The original record did not specify the context. 「Meituan」

## Optimization Theory

**L3 Implementation and Application**

1. 【Optimization Theory】Optimization theory comprehensive: including the impact of Max_x on results, scaling and Hessian matrix principles, reasons for choosing fifth-degree polynomial fitting, OSQP for solving nonlinear optimization, least squares fitting of cubic curves, constraints and objective functions, differences and connections between line search and trust region, derivation of trajectory optimization functions, operations research, Bayesian optimization, linearization of nonlinear constraints (including KKT conditions). 「JD.com, Baidu, Meituan, Tencent, Alibaba, Alibaba Tongyi」

## Logic and Brainteasers

**L0 Insufficient Context (Difficulty TBD)**

**Insufficient Context**

1. 5 minutes 3 yuan 3 kilometers passing 3 traffic lights ED segment walking (5 minutes) ED segment cycling (2.5 minutes) DB segment taking bus 88 (16 minutes) to combination scheme 「Ant Group」
2. Hand-on, a brainteaser was tested. 「Ant Group」
3. Brainteaser plus hand-on. 「Alibaba」
4. Please guess these two numbers a and b. 「Alibaba」

**L2 Principle Understanding**

1. 【Stone-Picking Game】Logic problem: 100 circles to be colored, each player can color one or two circles. Who can color the last one? 「ByteDance」
2. 【Finding the Heavy Ball with a Balance】Nine balls, one is heavier, the rest are equal. You have a balance. What is the minimum number of weighings to find the heaviest ball? 「ByteDance」
3. 【Point and Triangle Position】Given a triangle and a point, determine if the point is outside the triangle? 「Meituan」
4. 【Trailing Zeros in Factorial】For the number 1×2×3×...×100, how many zeros are at the end of the result? 「JD.com」

**L3 Implementation and Application**

1. 【Finding the Odd Ball with a Balance】There are 12 identical-looking balls (or chips), one of which has a different weight (but it's unknown if it's lighter or heavier). Using a balance, what is the minimum number of weighings to find the ball with the different weight? 「Baidu, Alibaba」
2. 【Symmetry Strategy】A circular board with no grid, pieces can be placed freely. Where is a suitable first move for the first player? What placement strategy can the second player adopt to ensure they always have a move? Why does the central symmetry placement strategy guarantee there is always a move? 「Baidu」
3. 【Minimum Enclosing Rectangle】Given points and a heading, calculate the minimum enclosing rectangle. 「Meituan」
4. 【Poison and Mice】There are ten bottles of liquid and several mice. A mouse dies 24 hours after drinking the poison. What is the minimum number of mice needed to determine which bottle is poisoned within 24 hours? 「Baidu」
5. 【Water Jug Problem】Thought problem: Three jugs: 3L, 7L, 10L. Only the 10L jug is full of water. How can you obtain exactly 5L of water without wasting any? 「Baidu」
6. 【Fermi Estimation】Another question was about estimating how many golf balls can fit in a room, roughly that type. 「Baidu」

**L4 Optimization and Diagnostics**

1. 【Fermi Estimation】Please estimate the numerical values for the following scenarios and explain your estimation logic: 1. JD.com's daily AI inference request volume; 2. Douyin's daily generated audio-video data volume; 3. Douyin Live's peak traffic; 4. Douyin Live's bandwidth requirements; 5. Douyin Live's concurrent user count; 6. Douyin short video storage requirements; 7. Douyin short video daily active users; 8. How many test miles are needed for autonomous vehicles on city roads to achieve sufficient reliability. 「JD.com, ByteDance」
2. 【Coal Transportation Problem】A coal boss needs to transport 3000 tons of coal to a market 1000 km away. Each train has a maximum load of 1000 tons and consumes 1 ton of coal per km. How should the coal be transported to maximize the amount that finally arrives? How much coal can arrive? 「Tencent」

## Other Mathematics

**L3 Implementation and Application**

1. 【PID Control】What do P, I, D in PID stand for, what parameters are adjusted, and how are they tuned? 「Baidu」
2. 【Shapley Value】Where does the complexity of Shapley values lie, and how are they calculated for high-dimensional features? 「Meituan」
3. 【Sinkhorn Algorithm】What is the principle of Sinkhorn? 「Alibaba」
4. 【Pareto Optimality】Introduce Pareto optimality? 「ByteDance」
5. 【Mathematical Explanation and Equivalence】Can you briefly explain this from a mathematical perspective? How much do you know about the formulas? Are they mathematically equivalent? 「ByteDance Seed, Baidu, Alibaba」

# Projects, Papers, and Experience

## Project Introduction

**L0 Insufficient Context (Difficulty TBD)**

**Insufficient Context**

1. Introduce it, it was discussed at the time. 「Tencent Hunyuan」
2. Introduce it, Qwen and... were discussed at the time. 「Tencent」
3. Your agent project involves many things, like MCP, SKIL, etc. Then during the New Year, the small... 「JD.com」
4. How to understand the gap between the two? 「ByteDance」
5. Talk about your understanding. 「Meituan」

**L1 Foundational Knowledge**

**Project Introduction**

1. Please introduce your internship project, including: project background, data format, business scenario, team size and division of labor, personal contribution and involvement, project source and collaboration methods, models and AI tools used (e.g., programming language, code volume, commonly used models, AI-assisted development tools and usage experience), research direction and work content (e.g., lab direction, code vs. AI ratio), competition contributions, learning path for quantization methods, personal background and project fit (e.g., infrastructure or model compression direction), knowledge of related work (e.g., Xiaomi's work), project presentation (e.g., PPT). 「ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
2. Please introduce your project experience (choose one), explaining your role (e.g., were you the lead in the Agent collaboration platform?), personal responsibilities (part responsible for, work content, boundaries, role and work proportion), team division of labor and basis, project team size (how many people participated in each of the two projects?), project base (where was it based?), project overview (give a general idea, no details), main business (what business), examples of business tasks, main models/models used, fine-tuning experience (have you done fine-tuning in your previous experience?), familiarity with technical directions (which are you more familiar with: CV/LLM/multimodal?), Python skills (proficient?), reasons for not doing something (why didn't you do it?), project contributions and outcomes, project takeaways, overall experience and performance (QA and other school experience, current performance level, etc.), self-introduction and resume (introduce yourself and discuss your resume), PPT + paper presentation. 「JD.com, ByteDance Seed, ByteDance, Pinduoduo, Baidu, Tencent, Ant Group, Alibaba」
3. Please introduce your project experience, focusing on: 1. Self-introduction, focusing on Agent-related project experience. 2. What work did you do? 3. Talk about the content you worked on, with interspersed questions. 4. First, explain in one or two sentences what problem this project solves. 5. Specifically introduce the project, project scale, whether it was launched, specific applications? 6. What is its specific purpose? 7. What specific steps are involved? 8. How exactly was it used? 9. How were all these done? 10. Analyze your own resume. 11. In-depth resume questions. 12. Was there a benchmark product for this project? 13. What engineering-oriented projects have you done? 14. Talk about what modules it includes? 15. Including but not limited to, the datasets used, under what circumstances? 16. You mentioned earlier that there is noise in the context, right? 17. Did you gain anything from doing the frontend? 18. Where did the remaining 10% come from? 19. Did you do logging or auditing? 20. Post-employment work content, for data or training or evaluation. 「JD.com, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba」
4. Project Introduction Comprehensive Question: Please introduce your favorite/most accomplished project, including project background and motivation, team size and personal role (any leadership experience?), workload and personal contribution, whether it was deployed, pre-training experience, etc. 「ByteDance, Baidu, Meituan, Ant Group」
1. 【Agent Project Source】Is this agent project you worked on based on secondary development of an open-source project? 「JD.com」
2. 【AI Product Development Experience】Have you participated in or independently developed AI products or features? 「Meituan」
3. 【AI Usage Method】How do you make AI do things? 「Alibaba」
4. 【AI Programming】Have you ever done AI coding? 「Alibaba」
5. 【AI Programming Usage Experience】Do you use AI programming in your daily learning or when working on the projects listed on your resume? 「JD.com」
6. 【Thoughts on AI Programming】Inquire about thoughts on AI coding 「Ant Group」
7. 【Relationship with KSM】Relationship with KSM? 「Alibaba」
8. 【Business Introduction】What are the main business areas/tasks within the team? 「Baidu, Tencent」
9. 【Personal Background Inquiry】Routine inquiry: school, thesis. 「Meituan」
10. 【Code Documentation】Are there necessary comments/documentation? 「Alibaba」
11. 【Task Output Description】Can you briefly describe and give an example of the output from a school project task? 「Baidu」
12. 【Optimization Direction Preference】Which area of optimization are you more inclined towards? 「Alibaba」
13. 【Understanding of Key Algorithms】Your resume mentions key algorithms in several directions. Are you familiar with all of them? 「JD.com」
14. 【Other Project Work】What work did I do in my other project? 「Ant Group」
15. 【Team Division and Collaboration】How many people are working on this direction? What is the relationship between the model group and the strategy group? 「Tencent」
16. 【Team Changes】Was the team responsible for this at the client's side later laid off? 「Alibaba」
17. 【Team Size and Division】What is the size and division of labor in your team? 「ByteDance」
18. 【Academic Experience】Academic experience: grades, competitions, research, etc. 「Alibaba」
19. 【Base Model Selection】Did you use a large model as the base? 「Baidu」
20. 【Baseline Work】At OPPO, did you mainly do baseline work? 「Tencent」
21. 【Multi-Agent Quantity】How many agents were included in the multi-agent system during your internship? 「Baidu」
22. 【LLM Practice】What other LLM practices have you done? 「ByteDance」
23. 【LLM Experience】Do you have any LLM experience? 「Pinduoduo」
24. 【LLM Running Experience】Which of these LLMs you mentioned have you personally run? 「Meituan」
25. 【Academic Background】Inquire about school major direction, talk about school research topics. 「Baidu」
26. 【Internship Work】Talk about the work you did during your internship. 「Tencent」
27. 【Internship Responsibilities】Responsibilities and tasks as an intern. 「Baidu」
28. 【Implementation Stage】At which stage was it done? 「Baidu」
29. 【Lab Projects】What horizontal projects has your lab undertaken? Specifically, have you done directory parsing? 「Meituan」
30. 【Client Business】What was the business of your past client partners? 「Meituan」
31. 【Mentor Responsibilities】What do your several mentors do? 「Ant Group」
32. 【Job Fit】Based on your academic background and research experience, why do you think you are suitable for the position of Fundamental Algorithm Researcher at Ant Group? 「Ant Group」
33. 【Application Scenarios】What are the respective usage scenarios? 「JD.com」
34. 【Open Source Contribution】Do you have major contributions to the open-source community? Talk about your contribution to which NIPS repository? 「Tencent, Alibaba」
35. 【Technical Solution Sense of Achievement】Please describe the technical solution you are most proud of. 「Ant Group」
36. 【Tech Stack】Which programming language did you use? What is the approximate tech stack involved? 「Baidu, Tencent」
37. 【Data Type】Did your internship handle text data or numerical data? 「Baidu」
38. 【Most Familiar/Best Model】Which model are you most familiar with? In your usual projects, which model do you think is the best? 「ByteDance, Alibaba」
39. 【Biggest Takeaway】What was your biggest takeaway from your last internship/project experience? 「Ant Group」
40. 【Most Applied Value Project】What is the algorithm project with the most practical application value you did during university? 「Meituan」
41. 【Most Rewarding Project】Which project experience was the most rewarding? 「Alibaba Tongyi」
42. 【Model Parameter Count】How many B parameters was the Qwen3VL model in your internship? 「Baidu」
43. 【Model Architecture】What model was trained? 「ByteDance」
44. 【Model Research】Which models have you researched? 「Meituan」
45. 【Model Debugging Experience】Do you have experience debugging models? 「ByteDance」
46. 【Research Direction】Research direction? Briefly introduce your research direction. 「ByteDance, Alibaba」
47. 【Graduate Student Experience】Experience during graduate studies. 「Alibaba」
48. 【Research Project Overview】Overview of research projects. 「Tencent」
49. 【Resume Introduction】Resume introduction (30 minutes). Talk about the experiences on your resume. 「JD.com, Tencent」
50. 【Resume Narrative Framework】Lightly dig into resume. Narrate using "role undertaken - what was done - results achieved"? Please use the STAR method to introduce project experiences. 「ByteDance Seed, Baidu」
51. 【System Attribution】Why is your name in this system? 「Baidu」
52. 【Career Direction】Your resume is all about recommendation content, do you want to work on search? 「Meituan」
53. 【Self-Introduction】Self-introduction, focusing on tech stack, LLM-related projects, internship experiences, core outputs and implementation results. Can prepare a PPT presentation. Must cover papers and recent work, select one well-done paper or internship for detailed explanation, with in-depth examination of project details (including launch status, data, optimization points, evaluation, and related fundamentals), no fundamentals, no coding. Also explain reasons for seeking opportunities, deep dive into resume, projects asked in great detail, time approx. 5-35 minutes. 「JD.com, ByteDance Seed, ByteDance, Pinduoduo, Tencent, Tencent Hunyuan, Ant Group, Alibaba Tongyi」
54. 【Training Base】What was used as the training base? 「Ant Group」
55. 【Training Duration】How long was the training duration? 「Meituan」
56. 【Training Framework】What framework did you use for training? 「Ant Group」
57. 【Cross-Department Collaboration】Which inter-department collaborations did you participate in? 「ByteDance」
58. 【Career Change Motivation】Research experience is far from implementation, why did you switch from a mathematics major to AI? 「Baidu」
59. 【Input Features】What do the input features include? 「Tencent」
60. 【Iteration Cycle】How long is one iteration cycle? 「Pinduoduo」
61. 【Logic Clarity】Is the logic focused and easy to understand? 「Alibaba」
62. 【Interview Focus】Overall, more emphasis on thinking and fundamentals, didn't test much on fundamentals? 「Tencent, Tencent Hunyuan」
63. 【Project Owner】Was there a clear owner for the direction? 「Tencent」
64. 【Project Highlights】What are the highlights of the project you worked on? Can you mention any other highlights? 「Ant Group, Alibaba」
65. 【Project Division】In the offline multi-agent project, what was the project background? How was the division of labor, including your own responsibilities and what other modules were responsible for? 「Baidu」
66. 【Project Reflection】What are your personal feelings and thoughts after running it? 「Meituan」
67. 【Project Significance】What is the significance of this project? 「ByteDance Seed」
68. 【Project or Internship】Talk about a project or an internship; talk about internship, talk about paper, talk about research project; talk about your graduate thesis design? 「JD.com, ByteDance, Ant Group, Alibaba」
69. 【Project Familiarity】Can you recite your resume projects fluently from memory? 「Pinduoduo」
70. 【Project Characteristics】Talk about its characteristics in detail. 「ByteDance」
71. 【Project Goal and Improvement】What specific improvement were you hoping to achieve? 「Baidu」
72. 【Project Type】Were these two projects from-scratch projects? Have you done any iterative projects? 「Alibaba」
73. 【Project Selection and Detail】You can pick one internship, paper, or research project you find most interesting and talk about it in detail. 「Alibaba」

**L2 Principle Understanding**

**Project Introduction**

1.  Introduce the project. Introduce the project. I first introduced the business base model and data-related work at Xiaohongshu, was asked: when doing PPL filtering, did you test the effects of different thresholds? What is the framework, logic, and value-contributing actions of the optimization solution? What core problem did your previous autonomous driving-related project solve? What is the connection between your previous project and Baidu Apollo's autonomous driving business? Have you written relatively complex Skills for others to use? What is the most complex Skill flow you have written? What projects related to operations research optimization and reinforcement learning have you done at school? What specific development work did you do in supporting the Skill mechanism? Introduce the business you worked on at that time. Did you consider the pipeline at that time? What Infra have you built? You wrote that you fixed 30+ bugs, what were those specific issues? Introduce your first project, what specific work did you do? What is the background of your algorithm improvement? Introduce your background and project experience, focusing on what you have done in the LLM application direction. How did you solve it in your project? How did you achieve the "99% improvement in processing efficiency for a certain historical image project" mentioned in your resume? What optimizations have you done yourself? What do you think is the future value of the project? Why did you create these high-frequency and low-frequency ones? What value can your past project experience bring to Baidu Apollo? 「JD.com, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
2.  Pick one project you think is well-done, most representative, or interesting and talk about it, including what was done, how it was done, and the final results. 「JD.com, Pinduoduo, Baidu, Alibaba」
3.  Went through all projects on the resume. For this LLM inference optimization project on the resume, which part were you responsible for? Resume questions: internship, search/recommendation project, reinforcement learning project. Resume questions: reinforcement learning project. Resume questions: search/recommendation project. Talk about paper project, grill the resume. Introduce the overall background and purpose of the internship project in detail. Is this project more research-oriented or implementation-oriented? What are the constraints in the implementation scenario? Scale of computing power/data volume? How is your programming ability, any engineering projects? Can you give one or two cases? Self-generated, or manually forced allocation? Complete all deliverables required in the README.md document and place all project documentation in the docs folder. Introduce the calculation method. Discuss the previous AI coding question, is this AI (longcat) good for writing code? What important parameters and metrics do you focus on during training? What is the difference before and after training? Give a concrete example. Talk about a trajectory optimization project. Talk about what "perception, planning, execution, reflection" means in your resume. Talk about it, how is each module implemented? 「JD.com, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
4.  Please introduce your representative work, including project background, motivation, goals, why it was done? What main problem does it solve? How does it work? How is it edited? How are inputs and outputs evaluated? What are the approximate cost and time consumption? Average processing time per image? How was this vector obtained? How was the training data obtained? How are the final several evaluation sets used? What cards were used for training? How many cards were used? Scale of the training dataset? How many epochs were trained? How long was the training? Role played, most challenging part, difference between corporate internship and doing research yourself. How different is your small car project from the implementation done in the group? I see they are separate, why are they separate? I see you didn't mention RLHF on your resume, do you usually use RLHF? Have you ever tried training LLMs, even smaller-scale ones? Application status of LLMs? How do you apply theoretical knowledge to practical projects? If the project mentions certain terms, follow up to check conceptual understanding. That is, whatever you talk about, they continue to ask about it. I see you did some independent model training at OPPO, was that work where you proactively researched and tried different models? What drove you to proactively research these different models at that time? 「ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
5.  Please introduce your project's overall architecture design, iteration process, full-stack process design, specific implementation plan, training method (separate or joint), role and reason for specific modules, innovation points and their source, feasibility of single-agent, parameter configuration comparison, waypoint distance (reference online and after interpolation), solution feasibility (can it work the other way around), subsequent optimization ideas, Vibe encoding considerations, deployment method, experimental verification situation, reason for dialogue data augmentation, basis for vehicle-side selection, LLM/small model training experience, simulation scenario library, decision basis and effects. 「JD.com, ByteDance, Kuaishou, Pinduoduo, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba」
6.  Please introduce your project/research experience, including: model application scenarios and R&D progress; how the model was trained, upgraded/iterated, whether based on open-source models; starting point and end point of each step; significance and application scenarios of thesis project; whether you have used Qwen and your experience; current research; whether generated content goes directly online after completion; backbone used, method, data volume; types of tasks completed (e.g., pre-training, fine-tuning); model introduction; special practices at Baidu; future plans; reason for project termination (e.g., Agent infrastructure engineering); research background; project output; internship experience and another LLM experience. 「JD.com, ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
7.  Please introduce your project experience, including: 1. Project background, scenario, how was the dataset constructed? 2. How was the model architecture set up? 3. Why were the modules designed this way? 4. Introduction to the ground truth system. 5. What is the element positioning Agent and its purpose? 6. What is the motivation for the method? 7. Was there exploratory data analysis before multi-domain modeling? 8. Project task types (e.g., referring segmentation, etc.). 9. What problems were encountered (e.g., issues caused by going online)? 10. How much AI coding was used, how were questions asked (directly or after writing a requirements document)? 11. Where was the LLM used? 12. Did the work involve training LLMs? 13. How does this experience match the capabilities required for the TET direction you applied for? 14. Follow-up questions about a previous research experience. 15. Questions about the PPT. 16. Questions about project details. 17. How was the internship project done, what was the data like, how was it designed? 18. Internship company team and project background, detailed questions about a few of the projects. 「JD.com, ByteDance, Baidu, Baidu Wenxin, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
8.  Please introduce your project experience, including but not limited to the following aspects: - Agent collaboration platform project: background, whether based on secondary development of open-source, follow-up details. - AICoding project: models used and comparison, brief expansion. - Base model, Benchmark and trained model. - DeepLocals startup project: background, user problem solved. - Introduction to open-source projects contributed to on GitHub. - MMOE project: source, motivation and implementation details. - NLP-related model experience. - RAG project highlights. - Rewrite model: specific input and output. - Understanding of cutting-edge technology: whether you have read technical reports. - Downstream additional processing. - Differences between different sections. - Differences between models in different directions. - Pre-training data work: interest and transfer foundation. - Similarities and differences between projects. 「JD.com, ByteDance, Baidu, Baidu Wenxin, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba」
9.  Project background, actual implementation, main functions, team size, development cycle, rule-based, device information; specific practices for project implementation; specific application of transfer learning in the project. 「ByteDance, Baidu, Ant Group」
1. 【FSM Module Composition】How many modules does the entire FSM consist of? 「ByteDance」
2. 【Key Differences Comparison】What are the key differences? 「Tencent」
3. 【Connection between Lane Change Model and School Work】What is the connection between the lane change model and school work? 「Baidu」
4. 【Dataset Introduction】Introduce your dataset. Have you used any industrial datasets? 「Tencent」
5. 【Text Analysis Competition】Experience in text analysis competitions. 「Baidu」
6. 【Final Data Volume】What is the final data volume? 「Baidu」
7. 【Core Function Implementation】How are the core functions implemented? 「ByteDance」
8. 【Core Variables】What are the core variables? 「JD.com」
9. 【Model Principles】Content regarding model principles. 「Meituan」
10. 【Adaptive Mechanism】Is there an adaptive mechanism? 「ByteDance」
11. 【Recent Work】What have you been working on recently? Introduce your recent research work. 「Tencent, Ant Group」
12. 【Audio-Video Data Augmentation】Describe a case of audio-video data augmentation you have handled. 「ByteDance」
13. 【Project Introduction and Reflection】Introduce your project experience (including lab projects, small paper projects, internship projects, Kuaishou internship, recommendation system related projects, Agent related experiences, etc.). Explain project motivation, main work, reasons for approaches, reasons for handling methods, project necessity, gains, evaluation feedback, and why you chose reinforcement learning as a research direction. Also, review the previous aicoding written test, pointing out areas for improvement. Introduce the team situation. 「JD.com, ByteDance, Kuaishou, Pinduoduo, Baidu, Baidu Wenxin, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
14. 【Project Optimization Experience】Have you done any optimization? 「Pinduoduo」
15. 【Project Model Usage】Which models were used in the entire project? 「Tencent」
16. 【Project Process】What is the overall process of the project? 「Baidu」
17. 【Project Background and SFT Motivation】Overall project background, and the motivation and objectives of the first SFT work. 「Tencent Hunyuan」

**L3 Implementation and Application**

1. 【5G Project】Explain the 5G project. 「Alibaba」
2. 【Agent Effect Evaluation】Evaluation of agent effectiveness in the project. 「Ant Group」
3. 【Agent Design and Innovation】Ask about the design logic of the Agent from the previous internship, and the implementation of innovative methods. 「Alibaba」
4. 【Chatbot Evaluation】How to evaluate the effectiveness of the chatbot (your own project)? 「ByteDance」
5. 【GMV Optimization】How was GMV optimization done, and which one was ultimately launched? 「Meituan」
6. 【ICP G-N Solution】Project introduction, questions based on the project, "Pick a project you are most familiar with" introduces the G-N solution for ICP. 「Baidu」
7. 【LoRA Project Deployment】Has the LoRA project been deployed for streaming, and what container was used? 「Alibaba Tongyi」
8. 【Memory Module Design】How was the Memory module designed, and why was it designed that way? 「Tencent Hunyuan」
9. 【ModalityAdapter Design】How did you design the ModalityAdapter module? 「Tencent Hunyuan」
10. 【PD Decoupling Implementation】How was the PD decoupling and separation implemented in the previous internship? 「Alibaba」
11. 【Pipeline Design】How was the pipeline designed? 「Meituan」
12. 【RAG Application】Which part of the project were you responsible for, and why use RAG (or why use RAG after training)? 「Baidu」
13. 【RAG Project and Core Idea】Introduce the first project, which is a RAG project. First, introduce the general idea, then ask what the core idea of RAG is. 「Baidu」
14. 【ROS Development Experience】Besides using ROS's built-in features, what other functions did you implement? What did you learn from ROS development? 「Baidu」
15. 【Router Introduction】Introduce your router. 「ByteDance Seed」
16. 【RSS Model】The original intention and implementation process of adopting the RSS model. 「Baidu」
17. 【ViT Multi-stage Training】You modified a ViT. How did you perform multi-stage training? How much data was used? 「ByteDance」
18. 【Downstream Task Performance Improvement】Introduce downstream tasks. Why was there a performance improvement? 「JD.com」
19. 【Business Pipeline and Training Stages】Ask about previous business, the overall pipeline, the differences between CPT and SFT, and then ask in which stage knowledge distillation is typically performed. 「ByteDance」
20. 【Code Implementation and Career Planning】Hands-on coding and personal planning. 「ByteDance」
21. 【Code Demonstration】Looked at some code from my usual projects and asked me to demonstrate a project on the spot. 「Baidu」
22. 【Task Decomposition】If assigned to you, how would you break it down? 「Ant Group」
23. 【Reason for Phasing】Why is phasing necessary? 「Tencent」
24. 【Image/Video Generation and AIGC】Project, then said it mainly involves think with image related work. Are you familiar with image/video generation models? Any AIGC experience? 「Alibaba Tongyi」
25. 【Base Model Math Capability Enhancement】Why did you only enhance the math capability of the base model? 「Tencent」
26. 【Multi-sensor Fusion Testing】Please share a multi-sensor fusion testing method you used in testing. 「JD.com」
27. 【Multimodal Framework】How was the multimodal framework specifically implemented in the project? 「Baidu」
28. 【Multimodal Algorithm Optimization Case】Describe a multimodal algorithm case you optimized, and what specific technical measures were taken? 「ByteDance」
29. 【Large-scale AI Project】Describe in detail a large-scale AI training or inference project you participated in (using the STAR method). 「Baidu, Tencent」
30. 【ByteDance Project Introduction】Directly discuss the ByteDance project: Briefly introduce the ByteDance internship, business background, business metrics, and the establishment of independent models. 「ByteDance」
31. 【Academic and Internship Experience】Introduce your undergraduate thesis, master's research topic, and a previous internship, then ask for some details. 「Meituan」
32. 【Complete Training Process】Describe its complete training process. 「ByteDance」
33. 【Internship Experience Exploration】Resume exploration: Past internship experience (discussed project background, bottlenecks & solutions, reflections, and areas for improvement). 「JD.com」
34. 【Internship Project and Business Understanding】Introduce projects from your internship, demonstrating business understanding. 「Baidu」
35. 【Internship Project and Basic Knowledge】Talk about internship projects, innovation points, data mining, application scenarios, how to calculate AUC, and what classification and regression models are you familiar with? 「Baidu」
36. 【Internship Project Introduction and Grilling】Pick a project to discuss, chose an internship project, and grilled the internship project. 「ByteDance Seed」
37. 【Internship Project Full Process】Introduce the internship project in detail, asking about specific work content at each stage, the project's application scenarios, reasons and applications for each step, results, and whether it was launched. 「Tencent Hunyuan」
38. 【Internship Project Extended Questions】Introduce internships and projects, questions are mostly extended from the projects. 「Baidu」
39. 【Practical Tricks】What practical tricks/techniques are there? 「Alibaba」
40. 【Contrastive Learning Application】How did you use contrastive learning in your personal project? 「Baidu」
41. 【Work Integration】Integrate your work trajectory and explain your work in a connected manner. 「Meituan」
42. 【Intent Recognition】How was intent recognition done in the research project? 「Tencent」
43. 【Scoring Model Selection】Why did you use a 72B model to train a separate scoring model? 「ByteDance」
44. 【Technical Principles】What is the underlying technical principle? 「Baidu」
45. 【Exploration Direction and Problems】What main exploration directions were used, and what problems were solved? 「Tencent」
46. 【Recommendation Project Improvement】Introduce the recommendation project in detail, what you mainly did, and how you improved it? 「ByteDance」
47. 【Data and Evaluation Design】Grill the project in detail: How was the data generated, how was it proportioned, and why was the evaluation scheme designed that way? 「Baidu」
48. 【Data Analysis Optimization Model Case】Describe a case where you optimized model performance through data analysis. 「Ant Group」
49. 【Dataset Construction and Business】Talk about the project. One project involved dataset construction. Combine it with their specific business to raise related questions and ask if there are feasible solutions. 「Alibaba」
50. 【Wenxin Project Contribution】Introduce the Wenxin project. What was your specific contribution in it? 「Baidu Wenxin」
51. 【New Ideas and Alternative Methods】Have you tried any new ideas recently? What other methods are there? 「Meituan, Tencent」
52. 【New Feature Acquisition Method】How were the newly added features specifically obtained? 「ByteDance」
53. 【Smart NPC Model Impact】Asked about my internship. My internship was related to smart NPCs. After introducing the background, he asked which aspects have a greater impact on the model. 「Baidu」
54. 【Agent Screening and Trajectory Scoring】What are important agent screening and trajectory feature scoring? 「Baidu」
55. 【Most Familiar Project Introduction】Introduce the work/project you are most familiar with (involving the following standard questions). What did you do in the project? 「ByteDance Seed, Baidu」
56. 【Final Structure and Scaling】What was the final structure adopted, and how was scaling done? 「Tencent」
57. 【Validity Judgment Implementation】How was the validity judgment implemented? 「ByteDance」
58. 【Finite State Machine】What was the process of perfecting the finite state machine? 「ByteDance」
59. 【Model Comparison Reason】Why did you compare Random Forest and U-net models in the project? 「Baidu」
60. 【Model Architecture and Metrics】Detailed introduction to the model architecture, output of results, and metrics. 「Tencent Hunyuan」
61. 【Model Design and Training】Have you ever designed and trained a model from scratch? Experience in tuning hyperparameters? How were the training and test sets divided? 「Baidu」
62. 【Model Deployment】What is the working mode of the model on the vehicle? 「ByteDance」
63. 【Model Deployment and Scenario Adaptation】How to integrate the trained model into the simulation platform, and how to adapt it only to the lane change scenario? 「Meituan」
64. 【Competition Project and Algorithms】Understand the competition project, ask about reinforcement learning and XGBoost. 「Baidu」
65. 【Competition/Project Content and Results】Introduce the specific work content and results of previous competitions or projects? 「JD.com」
66. 【Sandstorm Simulation】How was the sandstorm simulation specifically implemented? 「ByteDance」
67. 【Consumer-side Strategy】What is the main approach of the consumer-side strategy in the second project? 「ByteDance」
68. 【Logistics Optimization Project】XX logistics optimization project. From which aspects did you achieve cost reduction and efficiency improvement? 「JD.com」
69. 【Feature Construction Logic】What is the construction logic of individual features? 「Meituan」
70. 【Independent Model Work】What work was done for the independent model: samples, features, labels? 「Tencent」
71. 【Independent Ranking Model】Why establish an independent ranking model, and what is the sample proportion? 「ByteDance」
72. 【Offline Reinforcement Learning Project】Ask about the national-level offline reinforcement learning project. 「Baidu」
73. 【End-to-End Lane Change Model】End-to-end lane change model: model motivation, input/output, structural overview. 「Baidu」
74. 【First Project Detail Inquiry】Introduce the first project, interrupted to ask for some details. 「Ant Group」
75. 【Algorithm and Network Structure】Introduce the algorithm and network structure. 「Baidu」
76. 【Algorithm Supporting Business】How does fundamental algorithm research support Ant Group's various businesses (such as payment, risk control, credit, wealth management)? Please provide examples. 「Ant Group」
77. 【Algorithm Selection Reason】In the XXX internship, why was this algorithm chosen for a certain part, what are its advantages, and how did it solve the problem? 「JD.com」
78. 【System Architecture】What is the overall system architecture? 「Tencent」
79. 【Brain-Computer Interface Implementation】Introduce how the brain-computer interface was specifically done. 「Ant Group」
80. 【Automated Scoring Project】Introduce the background of automated scoring, the methods used, problems solved, and results achieved. 「Tencent」
81. 【Video Timestamp Output】Ask about the project. How is video processed to output accurate timestamps? 「Tencent」
82. 【Calculation Method Explanation】Why is it calculated this way? 「Tencent」
83. 【Training Method Selection】Do you plan to use supervised or unsupervised? Specifically, how do you plan to train? 「JD.com」
84. 【Training Process】What is the training process? Not just asking what they are separately, but also asking what the entire training process is like. 「ByteDance, Meituan」
85. 【Training Design】How was the training designed? 「Ant Group」
86. 【Training Configuration and Learning Rate Selection】On what platform was it trained? How long was the training? What was the learning rate? Why this learning rate? 「JD.com」
87. 【Paper and Video Segmentation Method】Introduce the paper. During the process, ask about the data processing, involving the process of segmenting long videos into short videos. What method was used for segmentation? 「Tencent Hunyuan」
88. 【Design Reason and Calculation Method】Why was it designed this way? (Including specific calculation methods) 「ByteDance Seed, Baidu, Tencent」
89. 【Scheduling Strategy Statistics】Did you do statistics on the actual arrival and mid-trip order acceptance of scheduling strategies? 「Baidu」
90. 【Trajectory Construction】Personal project: How to construct the trajectory. 「Meituan」
91. 【Iteration Points and Performance Improvement】What were the main iteration points, and which points contributed significantly to performance improvement? 「ByteDance」
92. 【Non-hit Problem】Regarding project one, why mix in non-hit problems? 「Tencent」
93. 【Audio-Video Super-resolution Optimization】Please share an optimization case you worked on in audio-video super-resolution? 「ByteDance」
94. 【Project vs. Industry Comparison】Compared to industry, what steps are missing in the project? 「Baidu」
95. 【Project Introduction】Detailed description of internship project: What is the complete construction process? What are the advantages of the paradigm used in the internship compared to previous ones? Beam search involved in the internship. Internship experience: Please explain how you did it in this project? How did you solve problems encountered? Motivation for the internship project, and how data was constructed, whether it can cover some scenarios. Internship project, how was model selection done, which part did you participate in, how to evaluate whether the system built is useful, how to interface with stakeholders? The internship project was asked in great detail: data construction, fine-tuning parameters, etc. Regarding your insights, where are your advantages compared to others? Elaborate: Work done during the internship; why it was done this way; what kind of business or project it supports. When rewriting requires user-supplied information, how did you design the interaction and technical implementation? How to optimize? How was task distribution done? How to handle such a large dataset? How to achieve the effect? Introduce the improvements I made; ask what vision was used in the paper? Discussion on the phased reward mechanism in my project. 「ByteDance, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group」
96. 【Project Optimization Directions】How else can the project be optimized? 「Alibaba」
97. 【Project Baseline Paper and Contribution】Introduce a project you have done (what is the baseline paper, contribution points). 「Baidu」
98. 【Project Grilling】Grilled several questions about the project. 「JD.com」
99. 【Project Algorithm】Introduce the algorithm in the project. 「JD.com」
100. 【Project Detail Deep Dive】Deep dive into the content of projects on the resume (details down to why this model was chosen, which framework was used, what innovations were made, whether a paper was published, which journal, and current progress). 「JD.com」
101. 【Project Detail Inquiry】Give an example, and grill based on the example. 「Baidu」
102. 【Project Experience】Based on your experience, describe the autonomous driving algorithm related projects you participated in (e.g., campus research projects, autonomous driving algorithm competitions, related internship projects). Focus on your role, responsible modules, and project outcomes (e.g., algorithm performance improvement data, project awards, technical solution landing effects, etc.)? 「JD.com」
103. 【Project Experience and Deep Dive】Introduce your internship/project experience. Then conduct a deep dive into the core difficulties, solutions, and final business metrics of the project. 「Meituan」
104. 【Project Structure Design】How was each project structure designed, why was it designed that way, and what were the basis and metrics? 「ByteDance」
105. 【Project Network Structure Handwriting】Handwrite the project network. 「JD.com」
106. 【Project Iteration Idea Comparison】How are the iteration ideas of the two projects different? 「Tencent」
107. 【Project Iteration Planning】Project iteration planning: If you were to continue, what are your plans? If you were to continue iterating, how would you want to iterate further? If you wanted to further improve the launch, what else would you plan to do, what major work remains? 「ByteDance, Tencent」

**L4 优化与诊断**


1. 【技术壁垒与算法论证】技术壁垒与解决方案是什么？与同类的差别是什么？算法合理性的论证是怎样的？ 「字节Seed」
2. 【推理框架优化】实习里面写的推理框架优化的背景和方案能不能详细介绍一下？ 「腾讯混元」
3. 【新领域学习与推进】当你需要接触一个全新的自动驾驶算法领域(如端到端自动驾驶、自动驾驶仿真测试算法、多智能体协同算法)、或推进一项不熟悉的工作(如算法工程化落地、实车测试数据解读、复杂场景算法适配)时，你会如何开展工作?请结合过往类似经历说明? 「京东」
4. 【项目深度剖析】挑选最核心的RAG/Agent/大模型微调/多模态/碰撞预测项目，详细讲解：业务痛点、技术选型理由、核心难点、个人独立贡献、迭代优化思路、最终落地效果。从背景、动机、做法和结果等方面都问得非常细。针对其中一个项目的猛挖，讲意义，然后结合一个可能的最复杂需求，讲一讲整个项目的链路，然后又是针对链路上的每一个节点猛挖。算法方面如何建模？怎么保证解耦次优的效果？启发式算法？Python不同实现方法的复杂度？Java和Python的区别？并行编程？类、继承？性格面？一道笔试编程题。 「字节跳动、百度、百度文心、腾讯、蚂蚁集团、阿里通义」
5. 【项目规划】如果你需要在一个月内完成一个高难度的AI平台开发任务，你会如何规划？ 「京东」
6. 【项目重构】如果现在用大模型让你重新做一遍你的项目（Agent项目/大模型重构项目），你会怎么做，整个过程？具体优化哪些地方？详细讲一讲。 「字节跳动、美团、腾讯」

## 项目难点与创新

**L0 上下文不足（难度待定）**

**上下文不足**

1. 跳不出去怎么办? 「美团」
2. 还有什么办法吗? 「美团」
3. 链:共享比例怎么定? 「百度」

**L2 原理理解**


1. 【项目难点与创新】请结合你的项目经历，回答以下问题（可合并回答）： 1. 项目难点：任务复杂度如何？发现了什么核心业务问题？各有什么问题？它解决了什么核心问题？无法解决用户问题具体是哪些问题无法解决？是为了解决什么具体问题？用的什么verifier？问到过滤花了多久？项目难点是什么？ 2. 困难与解决：遇到什么问题？如何解决的？ 3. 项目改进：后续做了哪些改进动作？ 4. 项目收获：哪些核心设计对你有启发？有什么心得？给你的经历带来了哪些帮助或变化？ 5. 个人贡献边界：最大的贡献是什么？ 6. 创新点：有什么创新？说一下其中的创新点主要体现在哪？ 7. 项目亮点：有什么积累的亮点没有向他展示的？这个项目对你而言特别有代表性/有意思的点在哪？项目进行过程中印象最深的是什么？ 「京东、字节Seed、字节跳动、百度、美团、腾讯、蚂蚁集团、阿里巴巴」

**L3 实现与应用**

**AI问题调试**

1. 它的一个流量是多少呢？举个一到两个你印象比较深刻的线上问题的排查。 「百度」
2. 是由什么原因导致的？ 「字节Seed」
3. 本质问题是什么？ 「字节跳动」

**项目难点**

1. 不会写算子是出于什么考量？ 「百度」
2. 会有什么问题？ 「阿里巴巴」
3. 你觉得基建这一块，会对你自己的idea有压力吗？ 「美团」
4. 共享比例怎么定的？ 「百度」
5. 到我的项目里安全吗？ 「阿里巴巴」
6. 在流量项目/项目中遇到过哪些实际问题？有什么解决经验？落地时遇到什么问题？ 「美团、蚂蚁集团、阿里巴巴」
7. 如何做仿真验证的？ 「字节跳动」
8. 如果不这样做会发生什么？本会造成什么问题？ 「字节跳动、腾讯」
9. 实习场景提到的数据处理场景有没有做限流、拒绝或者降级之类的机制？ 「百度」
10. 技术上你觉得比较深入的点是什么？ 「字节跳动」
11. 拷打实习经历-冷热分离 「百度」
12. 方法在哪些场景会失败？ 「字节Seed」
13. 更重要的是你能不能解释：为什么是这样？ 「字节跳动」
14. 核心壁垒是什么？核心痛点是什么？ 「京东、蚂蚁集团」
15. 模型是冷启动还是热启动，为什么要这样？冷启动多久能收敛？ 「腾讯」
16. 痛点2：在基于垂直领域表现不佳。 「腾讯混元」
17. 痛点3：langchain内置问答分句效果不佳问题。 「腾讯混元」
18. 讲一下，怎么避免？ 「京东」
19. 请分享一个你在测试中使用的创新方法或工具。 「京东」
20. 项目为什么涉及高并发？项目可能瓶颈在哪？ 「腾讯」


1. 【业务对齐与推进】你是怎么对齐推进的？ 「京东」
2. 【个人贡献边界】项目里负责的边界是什么？哪些内容是亲手实现/验证的？ 「拼多多」
3. 【优化思路】请结合具体案例，说明在项目或论文中从哪些方面进行优化（如数据、模型结构、训练策略、算法改进等），包括针对难case、baseline的具体方案和版本调优过程。当模型分类不准或准确率低时，分析原因并说明优化措施（数据增强、算法改进、模型结构、训练策略等）。描述一个通过算法优化提升性能的案例。算法的流程和耗时如何？有哪些方法可以缩短耗时或提升效率？请描述具体的优化方法。 「京东、字节Seed、字节跳动、百度、美团、蚂蚁集团、阿里通义」
4. 【创新点】介绍创新点。 「阿里巴巴」
5. 【困难与解决】请介绍你的项目/研究/实习经历，重点描述其中遇到的最大技术挑战或困难（如模型效果上不去、过拟合、训练问题、卡点等），说明背景、具体问题、解决思路、最终解决方案以及效果评估，并谈谈你从中学到了什么。 变体：项目里最大的一次失败是什么？ 「京东、字节Seed、字节跳动、拼多多、百度、百度文心、美团、腾讯、腾讯混元、蚂蚁集团、阿里巴巴」
6. 【实验设计】请介绍你做过哪些实验（包括消融实验、噪声影响实验等），实验的具体设计（如参数量、数据量、消融方向、模块消融方式），是否遇到困难（如方法在部分数据集可行但扩展到更多数据集后效果不佳），以及实验结果是直接达到SOTA还是经一系列调整后实现，效果如何？ 「百度、腾讯、阿里巴巴」
7. 【方案设计】其他方案有考虑吗？有没有更优方案？设计过程中应该注意哪些问题？项目细节询问（数据构造细节、为啥要用DPO）；讲一下动机是什么，为什么用当前的方案？ 「字节跳动、百度、腾讯、腾讯混元、蚂蚁集团」
8. 【项目亮点】如何从项目背景中引出并聚焦到结构重参数化这一亮点？请结合你过去做过的最有影响力的一件事，具体说明推动了什么变化。 「拼多多、腾讯混元」
9. 【项目介绍】介绍第一个项目，包括亮点、遇到的问题及解决方法，并说明如何训练模型学会论文翻译的风格（从数据集构建角度回答）。 「腾讯、蚂蚁集团、阿里巴巴」
10. 【项目反思】讨论项目不合理地方，包括是否过度设计，以及从你的视角看有哪些问题？ 「百度、百度文心、美团」
11. 【项目收获】收获了什么(详细讨论，包括损失函数设计、输入输出)？ 「阿里通义」
12. 【项目改进】项目改进：为什么做这个改进？关键改进点有哪些？具体做了哪些改进？算法上的改进？模型层面有什么改进？后续改进方向。 「百度、百度文心、美团、腾讯、蚂蚁集团、阿里巴巴」

**L4 优化与诊断**


1. 【AI问题调试】请分享一个你在测试中发现并解决了一个隐藏很深的bug的经历。在风控或AI项目中，当模型效果不如预期或过程正确但结果错误时，请详细描述一次最难调试的问题，包括根因分析、排查流程（如何判断哪一步出错）、最终解决方案和优化复盘。实习中如果遇到Agent线上偶现异常，你的排查思路是什么？根因节点怎么推出来的？ 「京东、百度、美团、腾讯混元、蚂蚁集团、阿里通义」
2. 【业务对齐与推进】作为项目负责人，你怎么制定里程碑、推进跨角色协作、处理项目中的阻塞问题？你提到梳理了业务口径不一致的问题，具体是怎么拆解全链路逻辑的？你提到跟业务会进行对齐，那有遇到业务对你提出的方案产生质疑的情况吗？你们是怎么说服他们使用你们的方案的？ 「京东、字节跳动、腾讯」
3. 【优化思路】请分享你项目中优化思路的改进与创新，包括但不限于：1）视觉依赖、逻辑依赖两个指标的改进思路是什么？2）论文审稿项目还可以怎么优化？3）通过细致的观察、深入的思考或主动的调研，发现算法优化空间、规避潜在技术风险，并成功提升算法性能、优化技术方案或助力团队目标达成的经历？4）详细描述项目中的优化思路：加速怎么来的？每个优化trick都往下问几个为什么。深挖项目，比如reward怎么设计的，后续有什么改进思路。 「京东、字节跳动、蚂蚁集团」
4. 【创新点】当时方法的创新点是什么，放到现在又该如何去思考。请描述一次你通过深入研究，对一个复杂问题提出了新颖且有效解决方案的经历。 「美团、蚂蚁集团」
5. 【困难与解决】请举例说明你曾解决的自动驾驶算法相关技术难点（如模型精度提升、实时性优化、数据处理瓶颈、复杂场景适配、大模型训练困难、不熟悉的新领域问题等），说明问题排查过程、解决方案及最终成效。另外，你认为校招自动驾驶算法工程师在工作中最容易遇到的挑战是什么？（如算法理论与工程实践脱节、复杂场景算法适配难、数据处理效率低、跨团队协作衔接难、技术难题突破慢等）你会如何应对？工作最大的挑战是什么？为什么提升AUC对业务的帮助不重要？通过解决这个问题，你对产品有什么建议？请描述你在自动驾驶算法测试中遇到的最具挑战性的问题，以及你是如何解决的？请详细描述你做过的一个规划决策项目，遇到了什么具体的Corner Case（边缘场景），你是怎么解决的？ 「京东、字节跳动、百度文心、美团、腾讯」
6. 【方案设计】从你的项目背景下，为什么这么构造？利弊分析，如何改进？如果不这么做会怎么样？如何权衡？具体到论文中，为什么用图神经网络和多智能体强化学习，如何设计的框架来做负载均衡和决策加速？ 「蚂蚁集团、阿里巴巴」
7. 【项目介绍】介绍另一个项目，还有围绕该项目的深挖，比如多个大模型的统一适配是怎么做的？ 「字节跳动」
8. 【项目反思】1. Qwen之前也做过类似的，你认为为什么在你这里结论有区别？ 2. 如果让你重新做一遍那个项目，你会在哪些地方重新设计？请指出最“屎山”或最不合理的环节。当你负责的自动驾驶算法相关工作未达预期(如算法性能未达标、项目进度滞后、技术方案未通过评审、测试验证问题较多等)时，你会如何进行复盘反思、调整思路并优化策略?请结合具体案例说明? 「京东、字节跳动、腾讯」
9. 【项目改进】以你现在的视角来看，当时的项目还有什么可以改进的地方？理论依据是什么？之后的迭代思路是什么？有没有新的想法，未来打算怎么做？ 「字节跳动、美团、蚂蚁集团、阿里巴巴」
10. 【项目难点】项目难点与创新：1. MoE路由机制、训练验证数据集、SFT方法、难点；2. 为什么work？3. 添加模块是否破坏预训练效果及避免方法；4. 最有深度的点或难点；5. 方法在更大模型上的泛化性；6. 冷启动区别及预训练必要性；7. 协同控制算法对比框架的难点；8. 技术债和资源不足的处理；9. UniAD/VAD实际部署槽点、仿真与实车gap；10. 供应链实习中库存波动/订单爆单的应对。 「京东、字节跳动、百度、美团、腾讯、腾讯混元、蚂蚁集团、阿里通义」
11. 【项目难点与创新点】项目难点与创新点综合：1. 评估标准（余弦相似度、人工评注）矛盾情况如何处理？2. 生成反事实数据的质量评估、过滤机制。3. 项目成本被质疑时如何拆解？4. 项目是否有动态容错机制？5. 创新点代码实现细节、消融实验方法。6. 项目深挖：数据来源、主要价值点、遇到的问题及思考、数据pipeline扩展到更大规模时的瓶颈和优化思路。 「字节Seed、字节跳动、百度文心、腾讯」

**L5 综合与前沿**


1. 【项目难点与创新】1. 为什么这样设计，哪里会失败，怎么落地，怎么评测？ 2. 如果上级要求你在一个月内，将一个开源基础模型通过后训练快速适配到一个全新的、缺乏历史数据的业务场景，你会如何规划技术路线和评估风险？ 3. 讲讲MARL里面具体的设计。如果要把你论文里的TE路由调度策略移植到现有的万卡集群训推里面，应该怎么做修改和适配？ 「字节Seed、蚂蚁集团、阿里巴巴」

## 论文与科研

**L0 上下文不足（难度待定）**


1. 【上下文不足】手撕无八股 前20min对论文进行全面彻底的提问。接下来50min围绕论文展开N(大于 「蚂蚁集团」

**L1 基础认知**


1. 【论文与科研综合】请简要自我介绍，并说明三篇论文的核心工作。你的主要研究方向是什么？论文idea是自己想到的吗？该篇论文项目里你的主要负责工作有哪些？印象最深的是哪一篇？是否发了paper？哪些论文是在目前的公司发的？有没有发论文计划？问论文为什么没投顶会？平时会做论文阅读和分享吗？有没有看论文的习惯？是否支持开源/论文/技术报告？ 「京东、字节跳动、百度、美团、腾讯、腾讯混元、蚂蚁集团、阿里通义」

**L2 原理理解**


1. 【研究方向与科研管理】1. 为什么博士有两个方向？介绍科研方向。 2. 科研时间的分配与规划方式，实验与论文是否同步进行，以及各科研项目中idea和实验是否独立完成。 「百度、腾讯、蚂蚁集团」
2. 【论文介绍与细节】1. 写这个论文初衷是什么？ 2. 原论文有没有提到其他组织方式？ 3. 发的论文在业界有没有应用场景？ 4. 是否方便展开聊一下之前看过的蚂蚁相关论文？ 5. 讲两篇文章。 6. 论文的东西有没有落地的？ 7. 论文针对什么问题做的算法设计？ 8. 这个生成的方法是你现有的开源方法吗？ 9. 讲一下这篇论文的intro。 「京东、百度、腾讯、蚂蚁集团」
3. 【论文阅读与技术资料筛选】1. 会看哪些书或论文，如何筛选高质量的技术资料避免信息噪音？ 2. 你有读过什么AI论文/技术报告两次以上，对你工作的帮助是什么? 3. 是否研读过DeepSeek、Qwen等最新的技术报告？ 4. 最近在看什么论文？请介绍生成式推荐领域最熟悉的模型，并说明如何跟进最新研究（如注意力机制改进、长文本处理），以及视觉论文领域精读的一篇论文和模型最新进展。 「京东、字节跳动、百度、美团、腾讯、腾讯混元、蚂蚁集团、阿里巴巴」

**L3 实现与应用**


1. 【最新论文与技术动态】讲一下你最近看了哪些大模型相关的论文或技术报告？包括你这个方向国内外大厂的最新进展、技术点和成果，以及大家都是怎么做的？ 「京东、字节跳动、美团、蚂蚁集团」
2. 【论文介绍】介绍论文（包括但不限于：RiskQ、Diff-IGM、SP、AAAI论文、NLP方向论文等）。具体要求：1）介绍论文名称、发表/在投状态、顶会/期刊；2）论文动机：解决了什么问题，怎么发现的问题，如何解决的问题，效果如何；3）论文细节：输入输出是什么，举例说明；知识准确性（是模型没学到还是本身不准确）；如何融入训练；MDP定义；创新点；测评方式；团队合作公司；实际落地情况；基座模型；4）若涉及共享屏幕，需展示论文内容；5）若涉及共情对话任务，需说明具体任务；6）介绍熵崩溃现象；7）解释为什么叫agent。 「字节Seed、字节跳动、百度、美团、腾讯、阿里通义」
3. 【论文介绍与细节】请详细介绍你的论文（包括最近一篇、NIPS论文、硕士研究课题、论文A等），涵盖以下方面： 1. 论文整体介绍（做了什么、流程、每个模块细节）。 2. 冷启动和RL之间的阶段是什么？ 3. 与GPT-4.5对比的具体方法。 4. FastText是否参考DeepSeekMath，是否进行二次迭代？ 5. 正负样本定义及负样本过多如何处理？ 6. 之前关于数据配比的论文的实验/理论依据。 7. 论文具体改进了什么，相较于已有方案提升在哪，解决了哪类badcase？ 8. 挑一个做得最好的论文或实习详细讲。 9. 论文中CoT的具体设计细节。 10. 给一个现实例子，论文如何套用？ 11. 为什么场景定义为非结构化场景，主要因素有哪些？ 12. 对论文和项目实现细节的提问。 「京东、字节Seed、字节跳动、百度、美团、腾讯、腾讯混元、蚂蚁集团、阿里通义」
4. 【论文动机】以前做的论文，问一下论文解决了什么问题，怎么发现的问题，如何解决的问题，效果如何等等。 「百度」
5. 【论文细节】介绍论文C：让我详细介绍下是怎么采样的。 「百度」
6. 【论文细节与答辩】请介绍你的论文，包括：1）论文的pipeline，在哪部分用到了排序机制；2）聚类是怎么做的；3）评测指标，消融实验和可视化方法；4）审稿人提过哪些刁钻问题，如何解决；5）后续研究方案。 「京东、字节跳动、百度、美团、腾讯」

**L4 优化与诊断**


1. 【论文介绍与细节】介绍你的论文：从场景需求到核心工作，包括任务形式、模型架构、数据集构建配比与开源数据集内容、基座模型、微调方法（超参数和原理，如LoRA中AB矩阵初始化方式）、训练参数与训练方式、方案设计动机与目的、不同方案优缺点、指标、baseline、setup、核心组件作用等。若涉及多模态表征、跨模态检索或多模态大模型与强化学习，请详细说明。同时，需回答论文细节：用了多少张卡，为什么batch size要设置为1。 「字节跳动、腾讯、腾讯混元、阿里巴巴」

## 实习经历

**L1 基础认知**


1. 【垂类预训练经验】很惊讶说你没有垂类预训练的经验怎么给你offer的某手？ 「腾讯」
2. 【实习经历】请介绍你的实习经历，包括：1）快手推荐实习主要做的什么？2）研一来实习，怎么恰好做了比较火的生成式推荐？3）有实习过吗？4）第一段实习的内容是啥，有什么样的成长？5）美团实习主要工作介绍。6）自我介绍，实习，问负责的部分。7）讲一讲日常实习的工作。8）详细先问我学业/实习时长/课程/论文的问题。 「京东、字节跳动、百度、美团、腾讯、阿里巴巴」
3. 【实习经历介绍】介绍实习经历，包括但不限于：实习时间段、公司、业务背景、具体负责的工作内容、项目（如大模型微调、推荐系统、视频生成模型等）、产出与贡献、模型结构/业务指标/模型效果/上线情况、遇到的挑战与解决方案、使用的工具与模型、数据分析工具、团队合作与快速上手经验、收获与感受、与实验室的差异、如何突破。追问：实习相关细节（如RSS模型细节、美团业务与B/A区别、配送小车舒适度与安全要求等）。 「京东、字节Seed、字节跳动、拼多多、百度、美团、腾讯、腾讯混元、蚂蚁集团、阿里通义」
4. 【实习选择动机】实习选择动机：包括但不限于以下要求： - 不同实习的选择原因，为什么这么选？ - 为什么两段实习方向不一样？ - 为什么对AI Infrastructure感兴趣？ - 为什么选择加入初创公司实习？ - 之前的实习/项目为什么现在不做了？ - 会如何权衡和选择，两边实习内容有什么不同？ 「京东、腾讯、蚂蚁集团」
5. 【竞赛与项目经历】你有过参加AI竞赛的经历吗？你有过团队协作开发多模态项目的经历吗？ 「京东」
**L2 Principle Understanding**

1. 【Comprehensive Internship Experience Overview】Please provide a detailed introduction to your three internship experiences (Baidu, Didi, etc.), including: business logic, technical details (e.g., SDK obfuscation), challenges/difficulties encountered, personal understanding, areas for improvement, and summary of learnings. Specific questions: 1. Talk about what you did during the internship, the business logic, and the technology (asked about SDK obfuscation, haven't heard of it). 2. Challenges encountered during the Didi internship. 3. The biggest difficulty during the Baidu internship work process. 4. What was the content of the second internship, and what is your own understanding of the project? 5. Elaborate on the previous internship at Baidu. 6. Points you think need improvement in the Didi internship. 7. Request to detail the first internship. 8. Request to detail the third internship. 9. Request to detail the second internship. 10. Ask me in detail about my last internship experience. 11. With so many internships, what exactly did I gain? 「ByteDance, Baidu, Meituan, Tencent」

**L3 Implementation and Application**

1. 【LSTM Implementation】How was the Long Short-Term Memory implemented in the internship? 「JD.com」

**L4 Optimization and Diagnosis**

1. 【In-depth Grilling of Internship Experience】Deep dive into past AI internship experiences: responsible modules, online issues encountered, optimization solutions, quantified improvement data. Focus on whether an operator should be optimized, how to judge, and if the decision is to optimize, how to do it specifically. Combine learning experiences, campus research/practical projects, and autonomous driving-related internship experiences to explain which aspects are related to the core competencies of an Autonomous Driving Algorithm Engineer (e.g., machine learning, deep learning, perception/decision/planning algorithm design, data processing and analysis, etc.), and what core value they bring for adapting to this campus recruitment position. Discuss the first internship: project background, data processing, feature engineering, model processing, evaluation metrics, final results, interspersed with machine learning fundamentals and scenario thinking (e.g., what to do if a certain situation occurs). 「JD.com, Ant Group, Alibaba Tongyi」

## Technology Selection

**L1 Basic Awareness**

1. 【Technology Selection and Tool Usage】1. Mainstream solutions? 2. Do you do model training yourselves? 3. Have you used AI programming tools like cursor/windsurf? Please share your experience. 4. Which open-source frameworks are you familiar with? 5. Should algorithm problems still be practiced? 「ByteDance Seed, Meituan, Tencent, Ant Group, Alibaba」

**L2 Principle Understanding**

1. 【AI Programming Tool Usage】AI programming tool usage: including how much AI coding was used in Agent system development and the usage methods, whether Claude/Codex is used daily and precautions/common skills, most commonly used tools, recently used or learned AI programming tools, useful AI coding techniques, whether used in actual development or business, usage insights, what tools are used. Please list specific tool names and usage scenarios. 「JD.com, ByteDance Seed, ByteDance, Meituan, Tencent, Ant Group, Alibaba」
2. 【Open Source Projects】Open source projects: including worthwhile open-source projects or practical projects to reproduce, whether you have read the source code/design documents of related open-source projects. 「Tencent, Ant Group」
3. 【Technical Solution Evaluation and Selection】Technical solution evaluation and selection: including baseline establishment, design rationale, implementation details from an engineering perspective, module division, consideration of other solutions, horizontal comparison with external approaches, base model vs. business preference, why not compare with models like XGBoost, why not use time series forecasting models, why do GMV prediction instead of demand prediction. 「JD.com, ByteDance Seed, Baidu, Tencent, Ant Group, Alibaba」

**L3 Implementation and Application**

**Technology Selection**

1. Why choose the current solution over others? Why is this solution effective? Were other solutions considered? Why choose the current model/architecture/technical solution? Please explain the selection rationale based on the project background, including core considerations like model parameter count selection, compute power vs. data volume, post-training methods, data sources, etc. What were your selection considerations? Was the entire RAG system written by yourself? Why choose MinerU and PaddleOCR-VL for document parsing? Besides using these models, do you follow their papers or technologies? Besides the projects on your resume, what cutting-edge technologies have you spent more time on recently and are personally interested in? What was the selection basis for the Embedding model, re-ranking model, and vector database used in the project? Which solutions were compared? How were models selected in the project, and what was the actual performance? Why didn't the project consider an end-to-end solution? 「JD.com, ByteDance Seed, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
2. Was Golang used in the project? 「Tencent」

1. 【Industry Research and Tracking】Have you done industry research, tracking the technical approaches and reports of mainstream large company models? 「Tencent, Ant Group」
2. 【Simulation Platform Testing】Please share a simulation platform you used in testing and its advantages. 「JD.com」
3. 【Optimization Techniques and Methods】What optimizations do you perform in projects? What tricks, optimization points, specific technical methods, or special optimization strategies? 「JD.com, Baidu, Ant Group」
4. 【Integration of Traditional and Learning Methods】Where is the integration of traditional and learning methods reflected? 「Baidu」
5. 【Base Model Selection】Why use OneRec's base model? 「ByteDance」
6. 【LLM Applicability】Is it necessary to use LLMs for everything? 「Tencent」
7. 【Real-time Data Collection Tool】Please share a real-time data collection tool you used in testing. 「JD.com」
8. 【Technical Implementation Details】For various technologies, how would you execute building a demo? How to implement technically? Follow-up: So how did you do the file concatenation, which API was called? 「JD.com, ByteDance, Baidu」
9. 【Technical Solution Evaluation】How do you filter AI solutions? And in your opinion, how to evaluate the success of a technical solution? 「ByteDance, Alibaba」
10. 【Technical Solution Choice】Why was that technical solution chosen at the time? 「ByteDance」
11. 【Technology Trend】Why has it gradually become mainstream within ByteDance? 「ByteDance」
12. 【New Technology Learning Path】How do you approach learning a new technology, using MUSA development or RDMA tuning as examples to explain the learning path. 「Tencent Hunyuan」
13. 【Solution Pros and Cons Comparison】What are their respective pros and cons, trade-offs? How do they compare with other solutions? Compared to the native skil toolchain, what are the differentiated advantages of this platform? 「Meituan, Tencent, Ant Group」
14. 【Weight Setting】How were the weights set, and why were they set that way? 「Ant Group」
15. 【Architecture Selection】Why choose the architecture used in the project (overall master+sub Agent or workflow form), instead of some more mature ones on the market? 「ByteDance, Ant Group」
16. 【Sample Comparison Mechanism】Why introduce this sample comparison mechanism? 「ByteDance」
17. 【Framework Selection】Reasons for framework selection? 「Ant Group」
18. 【Model Distillation】Why didn't your paper adopt model distillation? 「Tencent」
19. 【Model Iteration Strategy】When iterating a new model, do you directly select a backbone, or first evaluate task suitability? 「ByteDance」
20. 【Deep Learning Model Testing Tool】Please share a deep learning model testing tool you used in testing. 「JD.com」
21. 【Independent Model vs. Unified Model】Why build an independent model instead of using the main model's structure? Why build a unified model? 「ByteDance, Tencent, Tencent Hunyuan」
22. 【Strategy vs. Model Modification】Considerations for choosing to modify the strategy rather than the model in a certain project during the internship? 「Alibaba」
23. 【Automated Testing Tool and Framework】Please share an automated tool or framework you used in testing and its advantages. 「JD.com」
24. 【Training Framework and Libraries】How was training done, using open-source frameworks or self-written training code? What libraries were mainly used? 「Ant Group」
25. 【Hyperparameter Tuning Strategy】How exactly was hyperparameter tuning done, what was tuned, and why tuned that way? 「Tencent」
26. 【Refactoring Plan】How would you refactor? 「ByteDance」
27. 【Forecasting Algorithm Selection】For a certain forecast in the internship, why choose XXX instead of other time series algorithms, or decision trees, or neural networks, etc.? 「JD.com」

**L4 Optimization and Diagnosis**

1. 【AI Infrastructure Optimization Case】Please share a case where you used open-source tools (e.g., Kubeflow, MLflow) to optimize an AI workflow. Variant 1: A case of improving AI infrastructure operational efficiency through automation tools. Variant 2: A case of significantly improving AI infrastructure efficiency through technological innovation. 「JD.com」
2. 【Technology Selection and Solution Evaluation】Technology selection and solution evaluation: 1. How to evaluate whether a new AI framework is suitable for team use? 2. If framework performance does not meet expectations, how to adjust? 3. Why choose a certain solution/direction over alternatives? Why does it work? Were other solutions considered? 4. Technology selection methodology: How to decide between new technology and stable old technology? 5. Describe a technical decision and the thought process. 6. If done this year, what technical route would you use to redo this project? 7. Have you compared with other models of similar scale? Advantages compared to traditional methods (e.g., VectorNet)? 8. Are there more universally applicable methods? 9. What is the purpose of trajectory scoring, how is it scored, and how does it differ from search-based trajectory scoring? 10. For project two, when everyone was doing RL, why were you still doing SFT? Why not use RAG directly? 11. Are there ways to achieve the paper's results without changing the model architecture? 12. Is AI integrated into the complete CI/CD process? 13. Data-driven + cascaded model development roadmap. 14. When collaborating with frontend and backend teams, how to align technical solutions with business goals? 「JD.com, ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」
## Effectiveness and Implementation

**L1 Basic Cognition**


1. **Project Implementation and Value** Has the project been implemented? Has it gone live? How many users are there? What practical problems has it solved? 「Baidu, Meituan, Tencent, Ant Group」

**L2 Principle Understanding**


1. **Personal Highlights** What do you think is the best point you have achieved? 「JD」
2. **Achievements and Effectiveness Evaluation** Introduce the product and the achievements obtained. What percentage of the achievements can be directly attributed to your personal contribution? How do you evaluate your own contribution? Do you have actual data or achievements to support it? Please share a case where you solved a business pain point through data-driven decision-making or technological innovation in an AI project. Simply stating "performance improved by X%" is generally not enough. How many people used the project during the internship, how many concurrent users were there, and how much data was processed per day? What was the impact on the metrics? What level did it benchmark against? What was the impact on the model's performance? Were there any metrics or rankings? Describe the effectiveness. What was the final outcome? Was the model eventually deployed? What were the final gain metrics? What was the final ROI? What was the final customer acquisition cost? What was the final improvement? What was the final data change? What was the final quantified result? 「JD, Pinduoduo, Baidu, Meituan, Tencent, Ant Group, Alibaba Tongyi」
3. **User Feedback Optimization** Have you taken any specific optimization actions or plans based on user feedback? 「Tencent」
4. **Implementation Verification and Case** Have you verified the implementation? Is it used in business? Can you provide an example of its actual implementation in business? Have the methods in the paper been truly implemented? 「JD, Baidu, Meituan, Tencent」
5. **Iteration Effect Analysis** Which iteration had the greatest improvement effect? 「Tencent」
6. **Quantified Data and Metrics** What is the final quantified data? Can you provide some specific numbers? (Follow-up) How was the optimization effect in the actual project? Specific metrics? Ask about technological innovation and metric quantification. Real implementation scenarios of the project, internal test data, and effectiveness metrics. 「JD, ByteSeed, Kuaishou, Ant Group」
7. **Project Usage and User Experience Improvement** How was the usage of the project after completion? Were there any targeted improvements to user experience? 「Ant Group」
8. **Project Effectiveness and Model Stability** How did the project delve deeper into effectiveness? Was the model stable? 「JD」
9. **Project Bottleneck** Did the project reach a bottleneck after a few years of operation? 「Tencent」

**L3 Implementation and Application**


1. **Effectiveness and Implementation** Introduce how specific business metrics benefits are derived from the model? What is the model's baseline and the iteration steps? What is the main source of the benefits? Has the optimization solution been implemented? What are the differences between online and offline testing? What experiences and thoughts did you have during the optimization process? Did you evaluate the performance of the model in its application? What were the main challenges you encountered during its use? What performance, stability, and effectiveness optimizations did your project undertake? You mentioned that a certain action increased sales, what was the specific conversion path? What was the final effect of post-training, and what was the business gain? If the project metrics improved significantly, why not consider going live? Which improvement had the greatest impact on the model? How did you determine that this idea would be beneficial? How did you verify its effectiveness? The improvement compared to the baseline was significant, how do you think this came about? How effective was the validation of this strategy? Where did the gains come from? Gain breakdown? Did data and model optimization form a closed loop? Can it reduce the need for human resources in the future? Was online deployment completed? How were the core metrics such as QPS, latency, and accuracy? Was it implemented in real business scenarios? Was there an experimental validation of the joint use of both methods? 「JD, ByteSeed, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba」
2. **Project Effectiveness and Implementation** 1. Is there potential to apply it to challenging tasks? 2. Have you evaluated which specific optimization points led to a decrease in the rate of human intervention? 3. How was it implemented online? 4. Project: If 70% of the samples perform very well, but the remaining 30% perform poorly, what should be the next direction for model iteration? 「JD, ByteSeed, Meituan」

## Retrospection and Improvement

**L2 Principle Understanding**


1. **Project Retrospection and Improvement** Please review your project experiences and answer the following questions: 1. Which project do you most want to iterate and improve? Why? 2. What was the biggest takeaway from completing the project? 3. Share a case where you pushed for the optimization of the testing process in your team. 4. Have you conducted a retrospective? How specifically did you do it? 5. Were there any judgment errors in this experience? Please provide an example. 6. Were there any failures in the project process? How did you handle them? 「JD, ByteSeed, Meituan」

## Other Experiences

**L0 Insufficient Context (Difficulty Undetermined)**


1. **Paper Requirements** Actually, a paper is not a mandatory requirement; it's not necessary to have a paper for the conference or anything like that. (Even for algorithm positions) The most important thing is to see how you... 「Tencent」

**L1 Basic Cognition**


1. **Graduate Retention Experience** Introduce your experiences related to graduate retention. 「Alibaba」
2. **Comparison of Academia and Industry** Your views on academia and industry. 「JD」
3. **Alumni Destinations** The destinations of previous alumni from your lab or research group. 「ByteDance」
4. **Open Source Contributions** What other open source contributions have you made? 「Tencent」
5. **Technical Interests** Other technical directions you are interested in? 「Alibaba」
6. **New Technical Directions** What new technical directions are you currently learning or paying attention to? 「Ant Group」
7. **Job Application Progress** Are there any ongoing processes with other companies? 「Tencent」
8. **Knowledge Supplement Methods** How do you supplement your knowledge in computer science? 「Alibaba」
9. **Graduate Learning Methods** How did you learn the relevant content during your graduate studies? 「Alibaba」
10. **Competition Experience** Have you won any competitions? Please introduce your undergraduate competition experience, including task allocation and team collaboration. 「Alibaba」
11. **Course Assistance** Which computer science courses you took as an undergraduate were most helpful? What role did these courses play in actual development? 「ByteSeed, Alibaba」

# Business Scenarios and Products

## Business Understanding

**L0 Insufficient Context (Difficulty Undetermined)**

**Insufficient Context**

1. Does it meet the business scenario? 「Alibaba」
2. How was the percentage determined? 「Tencent」
3. From the boss's perspective, what else can be done? 「Alibaba」
4. What do responsibility and sensitivity refer to? 「Baidu」

**L1 Basic Cognition**


1. **Business Scenario and Product** Please introduce the company's business, department's business, team's current business, group's core business, team's main work, team size, job responsibilities, business directions, business direction selection, definition of low-end devices, job bias towards engineering or algorithms, interview focus, and the use of AI tools. Specifically, include: 1. Company business introduction; 2. Department business introduction (e.g., multi-modal understanding and generation for Baidu Wenku and Baidu Netdisk); 3. Team's current business; 4. Group's core business; 5. Team's main work; 6. Team size (number of people responsible); 7. Understanding of the job responsibilities (for the position being recruited); 8. Business directions; 9. Business direction selection (e.g., choosing one of three business directions); 10. Definition of low-end devices; 11. Job bias towards engineering or algorithms; 12. Interview focus (after reducing the proportion of algorithm questions, what aspects are emphasized); 13. Use of AI tools in work. 「JD, ByteDance, Kuaishou, Baidu, Tencent, Alibaba」

**L2 Principle Understanding**


1. **AI Application Timing** When did you start using AI? 「Meituan」
2. **B2B vs. B2C** You have always worked on B2B projects. What do you think are the differences between B2B and B2C? 「Alibaba」
3. **B2B Project Duration Focus** Do you pay attention to the duration of B2B projects? 「Alibaba」
4. **GMV and ROI Examples** You mentioned focusing on GMV and ROI. Can you provide a specific example to illustrate this? 「JD」
5. **UGC Business Scenario** Understanding and scenarios of UGC business. 「ByteDance」
6. **Web Search Cost** How high is the cost of web search? 「Alibaba」
7. **Business vs. Research** Business or research? 「Baidu」
8. **Business Scenario and Product Understanding** 1. In what scenarios is it used, and what kind of business does it support? 2. How do you understand the role and responsibilities of a solutions engineer? 3. What is your understanding of the value of "rotational learning to help LLM algorithms and multi-modal algorithms adapt to business scenarios"? 4. What is the core industry pain point that the platform addresses? 5. Is Wenxin Yiyu more B2B or B2C, and why? 6. Is it a long-term technical construction or a temporary project delivery? 7. What are the core roles of the perception, prediction, planning, and control modules in an autonomous driving system? 8. Introduce the business scenario of the model. 9. Use three words to describe your understanding of the AI Infra position, and explain it in the context of the JD TET management training program. 10. Why did Meituan consider doing search? 11. If so, why not only schedule interviews for perfect matches but also for partial matches? 12. What business do you plan to work on? 13. Talk about your understanding of JD's e-commerce? 14. What are the benefits of deploying a private cloud? 15. What other scenarios besides e-commerce are you interested in? 「JD, ByteDance, Kuaishou, Baidu, Meituan, Tencent, Ant Group」
9. **Business Revenue Logic** What is the business logic and revenue calculation logic? 「Meituan」
10. **Product Comparison Methods** How do you compare different products? 「ByteDance」
11. **JD E-commerce Advantages** What are the strengths of JD's e-commerce? 「JD」
12. **Priority Considerations** What factors do you prioritize? 「ByteDance」
13. **Interest E-commerce vs. Live E-commerce** What are the differences between interest e-commerce and live e-commerce? What are the differences in user conversion and sales? 「JD」
14. **Category Focus** What do you focus on in the 3C category? What features and experiences do you prioritize for mobile phones? 「JD」
15. **Team Future Planning** Related to the team's future planning? 「Tencent」
16. **Team Technical Planning** The team's future technical planning? 「Tencent」
17. **Core Issues of the Position** What core issues do you think this position will involve? 「Kuaishou」
18. **Fun and Case Analysis in Search, Recommendation, and Advertising** Do you find the work in search, recommendation, and advertising interesting? What is the fun in it? When encountering cases in daily life, do you connect them with algorithms and analyze the specific reasons? 「ByteDance」
19. **Value of Algorithm Engineers in Business** How do you understand the value of algorithm engineers in business? 「Alibaba」
20. **Core Responsibilities of Autonomous Driving Position** What are your understandings of the core responsibilities of an algorithm engineer in the autonomous driving position at JD? 「JD」
21. **Reasons for Choosing Delivery Scheduling** Why did you choose to work on delivery scheduling? 「Meituan」

**L3 实现与应用**


1. 【AI适用场景边界】AI的边界在哪一一什么场景好用、什么场景容易翻车。 「阿里巴巴」
2. 【专业领域大模型需求】各个专业领域是否需要各自的大模型来服务？ 「腾讯混元」
3. 【业务场景权衡】讨论具体业务场景有没有跷跷板？ 「字节跳动」
4. 【业务大局讨论】聊一些偏业务的东西，包括业务的更大局相关的点。 「字节跳动」
5. 【业务开展思路】你来的话，怎么做好这类业务？ 「字节Seed」
6. 【业务技术规划】下个Q的业务重点发展方向、技术上规划如何？ 「腾讯」
7. 【业务方向想法】结合业务方向你有什么想法。 「腾讯混元」
8. 【业务线协同】各业务线之间如何协同？ 「腾讯」
9. 【产品演进与技术结合】当前产品如何演进并如何与最新技术结合？ 「腾讯」
10. 【分析方法论】讨论是用结果反推原因吗? 「字节跳动」
11. 【动态定价与骑手收入】动态定价会不会影响骑手的收入预期? 「美团」
12. 【商家反馈解释】jd零售如何解释现象并回复商家:转化率高的商家说他流量少，转化低的商家说给他推的质量低？ 「京东」
13. 【多业务场景视觉需求理解】如何快速理解并适应京东多业务场景的视觉需求，包括零售的虚拟试衣和商品货架识别、健康的远程问诊图像分析和医学影像诊断、科技的工业质检？ 「京东」
14. 【多模态算法与业务指标结合】你认为多模态算法与业务指标的结合点是什么? 「京东」
15. 【工业界与学术界区别】在工业界(尤其是金融场景)进行算法研究，与学术界的研究有哪些主要区别?你如何适应这种转变? 「蚂蚁集团」
16. 【手机出货量预测】如何预测今年手机规模？具体方法是什么？影响PC/手机出货量的因素有哪些？ 「百度」
17. 【技术创新与产品需求平衡】在你看来，如何平衡技术创新与产品需求？ 「字节跳动」
18. 【技术解释沟通】你如何向一个不懂技术的业务方解释一个复杂风控模型的原理? 「蚂蚁集团」
19. 【数据结论冲突处理】你之前的实习,有没有因为数据结论得罪过业务方？怎么处理的？ 「蚂蚁集团」
20. 【数据闭环概念与区别】什么是数据闭环?百度Apollo的数据闭环和其他公司有什么区别? 「百度」
21. 【新业务问题分析】遇到一个之前没接触过的业务问题，你会怎么开始分析？ 「阿里巴巴」
22. 【智驾PM技术常识】你认为智驾PM需要具备哪些技术常识? 「百度」
23. 【智驾PRD特点】智驾PRD和普通互联网产品PRD的核心区别? 「百度」
24. 【智驾业务理解】你怎么理解百度 Apollo 的 L4 萝卜快跑和车载智驾业务? 「百度」
25. 【智驾未来判断】你对百度 Apollo 智驾业务的未来发展有什么判断? 「百度」
26. 【智驾核心痛点】你认为百度Apollo智驾产品目前的核心痛点是什么? 「百度」
27. 【智驾用户需求调研】如何做智驾功能的用户需求调研？核心难点是什么？ 「百度」
28. 【模型上线指标监控】模型上线有观察大盘里一些播放、点击行为的大盘指标变化嘛？ 「腾讯」
29. 【独立模型原因】介绍业务场景以及为什么要做独立模型？ 「腾讯」
30. 【用户需求调研验证】XX产品项目的用户需求，你是怎么调研和验证的? 「京东」
31. 【私有化大模型原因】在线教育行业为什么部署私有化大模型？ 「百度」
32. 【美团LongCat大模型场景】说说你对美团LongCat大模型业务落地场景的了解 「美团」
33. 【萝卜快跑运营模式】百度Apollo萝卜快跑的运营模式，你有什么看法？ 「百度」
34. 【蚂蚁大模型应用场景】蚂蚁集团在大模型应用落地方面有哪些独特的场景和需求？ 「蚂蚁集团」
35. 【计算机视觉业务价值】对“计算机视觉在京东零售/健康/科技业务中的核心价值”有什么理解？ 「京东」
36. 【车路协同战略理解】你对百度Apollo“车路协同”战略的理解? 「百度」
37. 【选品核心标准】在选品或品类运营中，你判断一款品能不能做的核心标准是什么？最看重什么？ 「京东」
38. 【风控模型迭代效率提升】你用过哪些工具或方法来提升风控模型的迭代效率? 「蚂蚁集团」

**L4 优化与诊断**


1. 【GMV下滑分析】如果直播间GMV下滑20%，同时我们的竞对也下滑20%，可以如何分析？ 「字节跳动」
2. 【业务不达预期应对】如果按照你的洞察，业务最初不达预期，该如何解释&采取什么样的行动？ 「字节跳动」
3. 【大模型API定价设计】大模型服务API定价问题：不同服务方案下，1K Token、32K上下文、128K上下文的输入输出定价如何设计？ 「腾讯」
4. 【智驾商业化变现】百度Apollo的智驾产品，商业化变现路径有哪些？你有什么建议？ 「百度」
5. 【短视频指标权衡】短视频信息流:完播率 / 互动率 / 留存，三者矛盾时怎么取舍？ 「字节跳动」
6. 【自动驾驶战略与算法价值】1. 你如何平衡智驾产品的短期落地和长期战略布局？2. 你如何看待算法研究的“长期价值”与业务部门“短期需求”之间的矛盾？研究员应如何应对？3. 你对“算法创新是自动驾驶技术突破的核心动力，优秀的校招算法人才是京东自动驾驶业务发展的重要储备力量”这句话怎么理解？结合京东的业务定位与2026年自动驾驶发展战略，说明该岗位的核心价值？4. 自动驾驶算法工程师的核心目标有哪些？（如提升算法精度与实时性、保障系统安全性与可靠性、适配复杂业务场景、降低技术落地成本等）结合京东自动驾驶业务特点，谈谈如何通过算法工作助力达成这些目标？5. 项目如何活下去、怎么和别人竞争？ 「京东、百度、蚂蚁集团」
7. 【蚂蚁算法痛点】请简述一个你认为在蚂蚁业务场景下，亟待通过基础算法突破来解决的痛点问题。 「蚂蚁集团」
8. 【调度算法问题排查】如果你的调度算法在实际运营中导致骑手投诉增加，你怎么排查？ 「美团」
9. 【风控策略与需求优先级】1. 如果你的风控策略被业务方质疑，认为太严格影响了业务，你会怎么办？2. 当多个业务方的风控需求在资源上产生冲突时，你如何确定优先级？ 「蚂蚁集团」

## 场景方案设计

**L0 上下文不足（难度待定）**

**上下文不足**

1. 手撕: 业务场景题。 「阿里巴巴」
2. 有哪些具体场景？ 「京东」

**L2 原理理解**


1. 【场景方案设计】请结合AI工作流搭建、AI工具辅助问题解决、产品核心指标与功能、平台用户与核心问题等角度，回答以下问题：1. 平时怎么使用AI搭建自己的workflow？2. 主动提供AI工具看他能否迅速得到答案？3. 你觉得这个产品需要重点保证哪些核心指标或功能？4. 平台面向什么用户、解决什么核心问题？ 「字节跳动、百度、腾讯、蚂蚁集团」

**L3 实现与应用**

**场景方案设计**

1. 场景方案设计综合题：包括以下变体：1. 如何识别支付订单是否异常？2. 现场口述PRD，针对“为用户安排健身计划”问题，包括现有缺点、优化方向、以及如何与研发沟通总结。3. 用大模型搭建一个电商购物助手，你有什么思路？4. 用户反馈“百度Apollo智驾变道不流畅”，你如何拆解这个需求？5. 百度Apollo在和车企合作过程中，可能遇到哪些问题？如何解决？6. 百度Apollo的智驾芯片选型逻辑是什么？7. 纯聊天高德(poi)。8. 结合京东自动驾驶业务场景(如仓储物流自动驾驶、干线物流自动驾驶、末端配送自动驾驶等)、技术研发需求、跨团队协作要求，说明该岗位需适配的核心工作场景与能力要求。 「京东、百度、美团、腾讯」
2. 给你500万预算和一队人马，你要怎么从0-1搭建一套端到端的量产方案？ 「字节跳动」
3. 美团的配送系统在暴雨天气下，订单超时率从5%飙升到25%。你怎么动态调整调度策略？ 「美团」
4. 让你做一个骑手路径规划的实时优化方案，考虑等餐时间、交通状况、订单时序约束。 「美团」
5. 让你设计一个动态定价算法，在供需失衡时调整配送费。怎么平衡用户体验和运力调度？ 「美团」
6. 设计美团本地生活用户导购Agent的完整技术架构，要求支持多轮对话、工具调用、RAG问答、任务自动终止、异常兜底。 「美团」
7. 资源有限（算力/人力/时间）时，优先做数据质量、SFT、对齐、推理成本、还是产品策略？给出排序与理由。 「拼多多」
8. 通用场景方案设计题：包括以下变体：1. 这段用户拉新项目，你怎么验证不同渠道的效果？2. 这问题就是故意不给细节，核心考察: 在信息不足的情况下，做出 reasonable 的假设和拆解？重，用户投诉很多，你打算怎么做。3. 需要考虑哪些成本和效果之间的平衡？4. 需要人工驾驶车辆哪些数据？5. 面对车企客户的定制化需求，你如何平衡标准化和个性化？ 「京东、字节跳动、百度、阿里巴巴」


1. 【AI大模型应用场景判断】如何判断在线教育和金融行业的所有AI大模型应用场景？ 「百度」
2. 【AI方案筛选】怎么筛选AI的方案? 「阿里巴巴」
3. 【AI编码产品模型规模选择】如果做一个AI coding类产品，你会如何选择模型规模? 「字节跳动」
4. 【LLM电商业务应用】场景题：假设我们是做电商的，你觉得可以怎么用大语言模型来解决我们的一些实际业务问题？ 「字节跳动、阿里巴巴」
5. 【MVP优先级决策】如果一周内要上线一个MVP，哪些“最确定能提升体验”的点先做？哪些点先不做？ 「拼多多」
6. 【低价商品销量提升】怎么提升一款低价商品的销量？ 「拼多多」
7. 【功能落地APP适配】如果把这个功能落地到京东APP场景里，你会做哪些适配调整？ 「京东」
8. 【商品详情页优化】如何优化商品的详情页，突出产品功能对比？ 「京东」
9. 【图片问题解决方案设计】场景：给予用户给的图片解决某某问题，你怎么设计方案? 「阿里通义」
10. 【多传感器融合方案】多传感器融合的核心逻辑，百度Apollo采用的是什么方案? 「百度」
11. 【多模态大模型业务落地】你认为京东哪些业务最适合落地多模态大模型? 「京东」
12. 【大模型腾讯业务应用】场景应用：如何将大模型应用于腾讯业务（如微信、游戏、智能客服、内容生成）？ 「腾讯混元」
13. 【大模型赋能游戏开发】对大模型如何赋能游戏开发有什么想法。 「腾讯混元」
14. 【大模型金融条款摘要】今年校招我们特别看重AI协同能力。假如给你一个任务,用大模型给花呗用户做额度感知摘要 (把复杂的金融条款翻译成大白话),你拿到这个需求的第一步是什么？ 「蚂蚁集团」
15. 【库存保障策略】怎么样保障库存？ 「京东」
16. 【异构数据库处理】内部数据库的格式不一样怎么处理？产品思维？ 「百度」
17. 【指标优化设计】未来让你来优化这些指标你会怎么设计？ 「字节跳动」
18. 【数据与模型优先级】先买数据还是先搭模型? 「字节跳动」
19. 【新技术业务重构注意事项】你觉得用新技术去重构或者改变原有的业务，在使用过程中需要注意哪些？ 「京东」
20. 【无人网约车派单调度】无人网约车与传统网约车在派单调度方面的区别。 「百度」
21. 【春季商品推广活动规划】如果负责一个春季商品推广活动，怎么规划？ 「京东」
22. 【智驾功能测试环节】智驾功能上线前，需要完成哪些核心测试环节? 「百度」
23. 【智驾需求落地推动】智驾PM和研发团队沟通时，如何推动需求落地? 「百度」
24. 【模型与工具选择决策】怎么根据用户实际场景，决定使用什么模型、接入什么工具的？ 「字节Seed」
25. 【模型选择与适配】在业务上怎么判断用哪个模型？请结合京东业务场景说明如何选择适配的模型。 「京东、美团」
26. 【自动驾驶决策规划】自动驾驶决策规划场景题：包括以下变体：1. 车辆在实车路测中出现“画龙”(左右摆动的现象)，你觉得是控制的问题还是规划的问题？如何定位？2. 面对拥堵路段的加塞场景，决策规划算法应该如何设计？是坚决不让(Conservative)还是稍微礼让(Aggressive)？3. 高速场景下不考虑动力学模型会有什么风险？4. 车辆由匝道汇入高速主路时，如何求解安全的汇入Gap？如果主路车辆不让行，车辆的极限决策是什么？5. 车辆在无保护左转(无专用左转灯，需让行直行车)时，决策规划模块需要处理哪些难点？ 「腾讯」
27. 【自动驾驶安全模型与场景生成】RSS模型、协同控制、场景生成正常提问 「百度」
28. 【费用降低策略】有没有想过怎么去降低这个费用？ 「美团」
29. 【预测不准的兜底策略】如果预测不准，规划如何兜底？ 「腾讯」
30. 【风控方案设计】风控规则与特征设计：包括以下变体：1. 如何从零开始构建一个风控规则或特征？如何利用非传统数据源提升风控精准度？分享一个处理过的大规模数据（千万级以上）风控问题。分享一个通过规则和模型结合提升风控效果的案例。2. 针对实时交易反欺诈，如何设计一个低延迟、高可用的风控决策引擎？ 「蚂蚁集团」

**L4 优化与诊断**


1. 【代码审查系统设计】动机：你的团队收到外包交付的代码，质量良莠不齐，leader要求整一个代码审查系统，任务给到你，3天后要报告。 「蚂蚁集团」
2. 【仿真到实车迁移问题诊断】你的模型在仿真里跑得好好的，一上车就“画龙”或者急刹，排查下来你觉得最可能的原因是什么？ 「字节跳动」
3. 【信贷系统训练】如何训练一个信贷系统，输入个人信息，可以输出意见和额度？ 「蚂蚁集团」
4. 【商品仓库分配建模】建模题：大意是好多商品+好多仓库，这些商品需求基本上很少，每天的销量不稳定，考虑送货和存储成本，问商品应该怎么分配到这些仓库里，以及每个仓库应该覆盖那些区域。 「京东」
5. 【城市NOA迭代规划】你如何规划百度Apollo城市NOA的下一轮迭代？ 「百度」
6. 【推荐系统故障应急】大促期间AI推荐系统突然崩溃，你的第一反应是什么？ 「京东」
7. 【新闻推送系统设计】在设计一个新闻推送系统时，如何实现新闻的分类、推荐及实时推送？ 「美团」
8. 【智驾产品迭代优先级】如果你负责百度Apollo某一款智驾产品的迭代，你会优先做什么？ 「百度」
9. 【智驾功能量产评估】你如何判断一个智驾功能是否具备量产落地条件？如何评估其落地可行性？ 「百度」
10. 【智驾安全与用户体验平衡】你做过的项目中，如何平衡智驾功能的安全性和用户体验？ 「百度」
11. 【本地生活智能Agent技术难点】本地生活场景下，智能导购/商家Agent的核心技术难点是什么？ 「美团」
12. 【极端路况稳定性应急】如果世界末日让你完成京东自动驾驶算法测试开发工程师岗关键任务——立刻保证自动驾驶系统在极端路况下的稳定性，你的第一反应是什么？ 「京东」
13. 【流量生成与实时检测策略】为什么第一个做大规模的流量生成？第二个不继续用他的流量？反而去做实时流量的检测？ 「阿里巴巴」
14. 【电商大模型项目规划】如果三个月内交付一个电商大模型应用，里程碑如何拆分？每个阶段如何验收？ 「拼多多」
15. 【算法性能与工程化落地平衡】你如何看待“算法性能”与“工程化落地”的关系？在京东自动驾驶系统研发、场景适配优化、安全性验证等场景中，如何平衡算法精度要求与实际业务落地可行性的关系？ 「京东」
16. 【系统运转闭环设计】整个系统的运转闭环怎么做？ 「蚂蚁集团」
17. 【自动驾驶博弈与路权】博弈中是否考虑路权优先级？是否考虑区域内多辆车的博弈？ 「百度」
18. 【自动驾驶算法问题定位与改进】如果你发现一个自动驾驶算法在特定场景下表现不佳，你会如何定位问题并提出改进方案？ 「京东」

**L5 综合与前沿**


1. 【多模态企业级解决方案设计】设计一个多模态企业级解决方案，提升企业级文档理解或智能客服体验，结合现有技术栈和业务痛点说明。 变体： - 场景：末端配送自动驾驶算法优化方案，梳理核心痛点、提出算法优化方向与具体方案、分析技术可行性，向导师汇报核心要点（痛点分析、优化建议、落地可行性、预期效果）。 「京东、腾讯」
## Product and Users

**L1 Basic Understanding**


1. **[AI Product Usage Experience]** What AI products do you use frequently in your personal life? How do you specifically use these AI products? 「ByteSeed」
2. **[AI Payment Behavior]** Have you ever paid for an AI foundation model? 「Meituan」
3. **[AI Consumer Electronics Features]** What new features have AI brought to consumer electronics? Can you provide examples? 「Baidu」
4. **[Product LLM Application]** Does your product really use large language models (LLMs)? 「Meituan」
5. **[Tool Usage Methods]** How do users use your tools? 「JD」
6. **[PDD App Understanding]** Do you really understand the PDD app? 「Pinduoduo」

**L2 Principle Understanding**


1. **[Product End and Commercialization]** Is this product for the desktop or mobile platform? How is the user base and commercialization status? 「ByteDance」
2. **[Product Manager Skills]** What skills do you think a product manager needs? They should have a good understanding of the business, be able to identify and analyze user needs, solve user pain points, and also have a basic understanding of technical principles. 「Baidu」
3. **[Product Flaws Analysis]** What do you think are the flaws in the product you designed? 「Tencent」
4. **[Technical Solution Communication]** How do you simplify technical jargon when explaining a visual technology solution to a product manager with a non-technical background? 「JD」
5. **[Wenxin Yiyang Evaluation]** Are you familiar with the Wenxin Yiyang product? What are its strengths and areas for improvement? 「Baidu」
6. **[Text-to-Image and Image-to-Image Products]** Can you describe how you use text-to-image and image-to-image products, and your understanding of this market? 「Baidu」
7. **[User Research Requirements]** How would you propose requirements to a user research team? 「ByteSeed」
8. **[DouBao Product Issues]** Open question: Have you used DouBao? What issues do you think currently exist with DouBao? 「ByteDance」

**L3 Implementation and Application**


1. **[Product and User]** 1. How do you think "customer first" can be reflected in multimodal algorithms? 2. How would you define a "good autonomous driving feature"? What are the key evaluation metrics? 「JD, Baidu」

## Risk and Security

**L0 Insufficient Context (Difficulty Undetermined)**

**Insufficient Context**

1. What kind of security risks might arise? 「Tencent」
2. How do you control these risks? 「Meituan」
3. How do you prevent hacking? 「ByteSeed」
4. How is system security ensured? 「Tencent」
5. How do you prevent spamming? 「Tencent」

**L2 Principle Understanding**


1. **[Risk Control Business Understanding]** Can you explain your understanding of risk control business? 「Tencent」

**L3 Implementation and Application**


1. **[Avoiding Price Discrimination]** How do you avoid complaints of price discrimination? 「Meituan」
2. **[Data Security Solutions]** Have you researched any existing data security solutions? 「Tencent Hunyuan」
3. **[Game Cheat Detection]** How does LoL generally detect cheats? 「Tencent」
4. **[User Privacy Data Considerations]** Have you used user privacy data, or how do you consider the use of user privacy data? 「Baidu」
5. **[Secondary Confirmation for High-Risk Operations]** How do you perform secondary confirmation for incorrect queries and high-risk operations? 「Tencent」

**L4 Optimization and Diagnosis**


1. **[Ethical Issues in AI Content Generation]** What is your view on ethical issues in AI-generated audio and video content? 「ByteDance」
2. **[Gang Fraud Risk Control Strategy]** In payment or credit scenarios, how would you design a risk control strategy to identify gang fraud? 「Ant Group」
3. **[Graph Neural Networks in Anti-Gang Fraud]** Describe your understanding and practical experience of using graph neural networks in anti-gang fraud. 「Ant Group」
4. **[Ethical and Compliance Issues in Post-Training of LLMs]** In highly regulated fields such as finance and payments, what ethical and compliance issues do you think need special attention during the post-training of large language models (LLMs)? 「Ant Group」
5. **[Data Privacy Protection Scheme]** How do you design a data privacy protection scheme? 「Tencent」
6. **[Risk Control Modeling under Privacy Compliance]** How do you perform effective risk control modeling while ensuring user data privacy (e.g., meeting compliance requirements)? 「Ant Group」
7. **[Balancing Accuracy and Coverage in Risk Control]** How do you balance the accuracy and coverage of risk control? Can you share any practical experience? 「Ant Group」
8. **[Stability and Explainability of Risk Control Models]** How do you ensure that the risk control models you build are stable and explainable? 「Ant Group」
9. **[Performance Optimization of Risk Control Systems]** When the business grows rapidly and the risk control system faces significant traffic and computational pressure, from which aspects would you optimize it? 「Ant Group」
10. **[Optimizing High Misfire Rate in Risk Control Rules]** When you find that a risk control rule has a high misfire rate online, how would you analyze and optimize it? 「Ant Group」
11. **[Black Market Defense Case]** Describe a specific case you handled related to black market defense and countermeasures. 「Ant Group」

**L5 Comprehensive and Advanced**


1. **[Model Deployment Decision and Cross-Team Conflict Resolution]** 1. Suppose you are responsible for a post-training project of a customer service assistant for a key financial product. Near the launch, testing reveals that the model gives vague recommendations for sensitive financial operations in rare cases. The business team wants to launch on time. As the technical lead, how would you make a decision and respond? 2. In cross-team collaboration, if the post-training goals proposed by the business department (e.g., extremely smooth conversation experience) conflict with the requirements proposed by the security team (e.g., strict content filtering), how would you coordinate and develop a feasible technical solution? 「Ant Group」

## Industry Understanding

**L0 Insufficient Context (Difficulty Undetermined)**

**Insufficient Context**

1. What trends do you think this presents? 「Ant Group」
2. What are your views on the industry and how can it be improved in the future? 「Alibaba Tongyi」

**L1 Basic Understanding**


1. **[FPS Game Experience]** What other FPS games have you played? 「Tencent」
2. **[Channels for Tracking CV Industry Trends]** Through which channels do you track the latest trends in the computer vision industry? 「JD」
3. **[Commercial Implementation Case]** What is the most recent commercial implementation case you have been following? 「JD」
4. **[E-commerce Categories and Standard/Non-Standard Products]** What categories does e-commerce divide into? What are the differences between standard and non-standard products? Which category are you most interested in? 「JD」
5. **[Understanding Cainiao Network]** What do you know about Cainiao? 「Alibaba」

**L2 Principle Understanding**


1. **[Expectations for Candidates in the Agent Era]** In the current rapid development of agents, what are your expectations for candidates? 「Tencent」
2. **[AI Value in Medicine]** What is the technical and profit value of AI in medicine? 「Pinduoduo」
3. **[Business Model and Market of AI LLMs]** What is the revenue model of the AI LLM industry? What is your understanding of the AI LLM industry: market size, competitive landscape, and which industries can it be applied to? 「Baidu」
4. **[Impact of AI on R&D]** How has R&D changed with the support of AI? What is more important in the AI era? 「Meituan」
5. **[Views on the AI Wave]** What is your view on the current AI wave? 「Baidu」
6. **[Claude Code Application]** What are foreign companies using Claude Code for? 「Meituan」
7. **[Need for Domain-Specific LLMs]** Do different professional fields need their own large language models (LLMs) to serve them? 「Baidu」
8. **[Cloud Computing Trends]** What is your view on cloud computing? How do you understand the overall trend? 「Tencent」
9. **[Understanding Industrial Internet]** How do you understand the concept of industrial internet? 「Baidu」
10. **[Inspiration from JD's Technical Layout]** What inspiration do you get from JD's technical layout? 「JD」
11. **[JD's Core Competitiveness in CV]** What do you think is JD's core competitiveness in the field of computer vision? 「JD」
12. **[Position and Industry Understanding]** Have you had any experience with this position? Share your understanding of this position and the entire industry. 「Meituan」
13. **[Evaluation of QiangNao Technology]** Can you evaluate QiangNao Technology? 「Ant Group」
14. **[Views on Technical Development Trends]** What is your view on the development of autonomous driving technology? What is your view on the current technical development trends? 「Baidu, Tencent」
15. **[Evaluation of Pinduoduo]** Evaluate Pinduoduo. 「Pinduoduo」
16. **[Understanding Wenxin Yiyang]** What do you know about Wenxin Yiyang? What are its strengths and areas for improvement? 「Baidu Wenxin」
17. **[Views on Concept Popularity]** Lobsters are also very popular. How do you view or understand so many concepts? 「JD」
18. **[Operational Differences Between PDD and Taobao/JD]** What do you think are the biggest operational differences between PDD and Taobao/JD? 「Pinduoduo」
19. **[Reasons for Popularity of Mainstream Competitors]** Why is a certain mainstream competitor popular in the local market? 「ByteDance」
20. **[Prospects of Autonomous Driving and Embodied Intelligence]** We also discussed the prospects of autonomous driving and robots/embodied intelligence. What are your views on the commercial prospects of the autonomous driving industry? 「Baidu」
21. **[Differences Between L2 and L4 Autonomous Driving]** The difference between L2 and L4: Without human fallback, many product design starting points change. 「Baidu」
22. **[Understanding the Philippine Market]** Talk about your understanding of the Philippine market. 「ByteDance」
23. **[Prospects of Audio-Visual Technology]** What is your view on the integration of audio-visual technology and the metaverse? What is your view on the application prospects of audio-visual technology in the following fields: healthcare, education, autonomous driving, virtual reality (originally asked separately). 「ByteDance」
24. **[Qualities of an Excellent Audio-Visual Algorithm Engineer]** In your opinion, what qualities should an excellent audio-visual algorithm engineer possess? 「ByteDance」
**L3 Implementation and Application**


1. **Importance of Application Scenarios, Cloud, and AI Computing Power** How do you view the importance of application scenarios, cloud, and AI computing power? Which one is more important? 「Baidu」
2. **Core Competencies of Autonomous Driving PM** What changes do you think will occur in the core competencies required for an Autonomous Driving PM in the next 1-3 years? 「Baidu」
3. **Judging AI Application Scenarios in Gaming Companies** How do you determine whether a gaming company should enter the AI application scenario? 「Baidu」
4. **Baidu Apollo Autonomous Driving Technology and Competitive Analysis** 1. How would you explain the technical advantages of Baidu Apollo's autonomous driving technology to a non-technical automotive client? 2. What are the core pain points currently faced by the autonomous driving industry? How should Baidu Apollo address them? 3. What are the differences in autonomous driving functions between Baidu Apollo, Xpeng XNGP, and Huawei ADS? 4. What are the technical differences between urban NOA and highway NOA? What are Baidu Apollo's advantages in these areas? 「Baidu」
5. **Competitor Analysis and Douchao's Shortcomings** If you need to perform a competitor analysis and highlight Douchao's shortcomings to gain attention, how would you do it? 「ByteDance Seed」
6. **Bottlenecks in Autonomous Driving Decision-Making and Planning** What do you think is the biggest bottleneck in current autonomous driving decision-making and planning? Is it insufficient data, inadequate computing power, or unbroken algorithm theory (such as causal inference)? 「Tencent」
7. **Competitiveness in Autonomous Driving and JD's Advantages** 1. What do you think are the core competencies of JD's autonomous driving algorithm engineers? Please analyze the current competitive landscape of the autonomous driving algorithm field and discuss JD's core advantages in business scenario coverage, data resource reserves, and R&D capabilities. 2. In the face of technological iterations and market competition in the autonomous driving industry, how would you maintain your competitiveness? 「JD, Baidu」
8. **End-to-End Technology Route for Autonomous Driving** 1. Will L4 adopt an end-to-end approach? View: No, because safety is paramount, and data-driven approaches are only feasible for individual modules. 2. How do you evaluate the views of Professor Lou on end-to-end and L4? 「Baidu」
9. **Differences Between Companies with and without In-House Base Models** What do you think are the differences between companies that have in-house base models and those that do not? 「Alibaba」
10. **Differentiation in Delivery Scheduling** If Meituan's delivery scheduling needs to compete with Ele.me, how would you differentiate it? 「Meituan」

**L4 Optimization and Diagnosis**


1. **Judging the Worth of Investing in Cutting-Edge Directions** How do you view cutting-edge directions (such as Long Context, Test-time Scaling, etc.)? How do you determine whether it is worth investing in these directions for business? 「Pinduoduo」
2. **Technical Evolution and Application Challenges of Large Models** Industry trend open discussion: Share your personal views on the current technical evolution of large models (such as parameter scale, multimodal capabilities, alignment efficiency) and the challenges of application implementation (such as ethical risks, computational costs), to assess your technical sensitivity and industry understanding. 「Tencent Hunyuan」
3. **Current Development and Technical Trends in Autonomous Driving** What are your in-depth understandings of the current development status and technical trends in the autonomous driving industry? Please explain JD's core technical advantages in areas like warehouse logistics autonomous driving and trunk logistics autonomous driving, and discuss how you would assist the company in implementing relevant algorithm strategies. 「JD」

# Behavioral Interview and HR

## Self-Introduction

**L1 Basic Understanding**

**Self-Introduction**

1. Please introduce yourself. Variations: 1. Then pick a project. 2. Then elaborate on a specific experience. 3. Then explain that he will type to record the interview. 4. Then grill you on the project. 5. Then ask why you are interviewing at Baidu. 6. To highlight your strengths, emphasize that you are a seasoned user of large models. 7. Resume project question: Are you familiar with recommendation algorithms? 8. Be concise and highlight your core competitiveness and fit. 9. Emphasize project outcomes and product capabilities. 10. Project inquiry. 11. What is your current role? 12. Please quickly recite your self-introduction. 13. Please introduce yourself in Chinese. 「ByteDance, Baidu, Meituan, Alibaba」
2. Please introduce yourself. Variations include: 1. Introduce your personality, MBTI, graduation time, internship duration, etc. 2. Introduce the technologies you have learned, your learning methods, and whether you have a blog. 3. Time requirements: 2 minutes, 3 minutes, 5 minutes, 15 minutes (including project introduction), brief. 4. Key content: Autonomous driving-related experiences, background, and internship projects; personal and departmental business, core advantages, Xiaohongshu internship experience, base location, reasons for leaving, reasons for looking at opportunities, large model-related experiences, RLHF-related work, papers under review/published, RL part in multimodal reasoning, internship projects and multimodal/visual boilerplate, internship work scenarios. 5. Format: Can be in English, need to summarize core advantages, combine with resume, brief, some sessions require fluency, no need to turn on the camera. 6. Other: Often asked about a wide range of majors, adjust details according to the JD, and he will also. 「JD, ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi」

## Motivation for Job Application

**L1 Basic Understanding**


1. **Offer Selection and Consideration** Do you have any other offers currently? Why do you prioritize Baidu Apollo? 「Baidu」
2. **Professional Background and Direction Choice** Neither your bachelor's nor master's degree is in CS. Why choose recommendation systems over large models or agents? 「ByteDance」
3. **Business and Technology Relationship** How do you view the relationship between business and technology? 「Meituan」
4. **Personal Methodology** What has been your personal methodology in the past? 「Meituan」
5. **Personal Contribution** If you receive an offer, what contributions can you make to the team? 「Baidu, Baidu Wenxin」
6. **Active Learning Experience** Please share an experience where you actively invested a significant amount of time and effort to learn a new technology or algorithm. 「Ant Group」
7. **Understanding of Corporate Culture** What do you know about Baidu Apollo's corporate culture? 「Baidu」
8. **Alignment of Corporate Traits with Personal Development** Which traits of JD, such as its foundation in the real economy, advantages in autonomous driving business layout, comprehensive campus recruitment training system, and the corporate mission of "value creation based on trust and customer-centric," align with your career development needs? 「JD」
9. **Initial Contributions** If I am fortunate enough to join, in the first 3-6 months, which area would you like me to prioritize to create value for the team? 「Alibaba Tongyi」
10. **Interest in ByteDance** How interested are you in ByteDance for the upcoming fall recruitment? What is your opinion of ByteDance? 「ByteDance」
11. **Other Applications** Besides JD, which other computer vision positions have you applied for? 「JD」
12. **Other Application Progress** Have you applied to any other companies recently? How is the interview progress? 「ByteDance」
13. **Intrinsic Motivation** What drives you in your entire life? What are the factors, and what is the source of your motivation? 「Baidu」
14. **Ways to Track the Cutting Edge** Tracking the cutting edge is a necessary skill for researchers. What are your usual methods for staying sensitive to the latest developments in fundamental algorithms? 「Ant Group」
15. **Consideration of Fit** If you can be trained, why consider the match degree so much during the screening stage after the interview? 「Tencent」
16. **Q&A Session** Do you have any questions for us? 「JD, Meituan」
17. **Team Recruitment Expectations** What kind of people does this team hope to recruit? 「ByteDance」
18. **Learning and Information Acquisition** How do you usually learn new algorithms and technologies? Through which channels do you obtain technical information, and how do you maintain technical sensitivity? What are you learning recently? 「Tencent, Alibaba」
19. **Learning Methods** How do you usually learn AI knowledge, including LLM algorithms and multimodal algorithms? 「JD, ByteDance Seed, Alibaba」
20. **Learning Methods and Balance** What methods do you use to achieve such good academic performance? How do you balance academic studies and research as a graduate student? 「ByteDance Seed」
21. **School Project Situations** What is the situation at your school? What projects have you worked on there? 「Baidu」
22. **Motivation for Internship** Why did you come out for an internship? 「JD」
23. **Research Direction for Internship** What research direction do you hope to explore during the internship? 「Baidu」
24. **Explanation of Short Internships** Reasons for the short duration of the first two internships. 「Alibaba Tongyi」
25. **Internship Acquisition Methods** Did you find your internships yourself, or were they recommended by your advisor? 「ByteDance Seed」
26. **Understanding of the Position** After the previous two rounds of interviews, what is your understanding of our department and the position? 「ByteDance」
27. **Position Advantages** What are the benefits? 「Tencent」
28. **Position Interest** How interested are you in this position? 「Tencent」
29. **Technical Direction of the Position** Will this position focus more on Agent system development or large model underlying optimization? 「Baidu」
30. **Specific Position Direction Inquiry** Question: What is the specific direction of the position? 「Meituan」
31. **Expectations and Goals for the Position** What are your expectations, things you want to do, or goals for this position? If you come to work here in the future, what are your expectations or goals for the job? 「ByteDance, Tencent, Ant Group, Alibaba」
32. **Position Responsibilities and Competency Requirements** If I am fortunate enough to join, what will be my main responsibilities, and what competencies do you think are required for this position? 「Tencent」
33. **Understanding of Core Responsibilities** Please discuss your understanding of the core responsibilities of a basic algorithm researcher at Ant Group. 「Ant Group」
34. **Motivation for Position Selection** Many questions about motivation: Why TikTok Shop? 「ByteDance」
35. **Work Preference** Do you prefer research, application, or business? 「Ant Group」
36. **Acceptance of Specific Work** If you are hired and asked to do pure Agent pipeline development or pure prompt tuning (with minimal involvement in the training of large models), can you accept it? 「ByteDance」
37. **Work Style Preference** If you come to intern here, when faced with work assignments, would you choose to work independently on a project or start with some foundational tasks? 「Tencent」
38. **Differences in Technical Directions** What are the differences between security technology, technical research, and application research? 「Tencent」
39. **Understanding of Technical Stack** Do you have any questions about the technical stack of JD's multimodal team (such as model architecture, application scenarios)? 「JD」
40. **Strength in Technical Stack** What is your strongest technical stack? 「Pinduoduo」
41. **Acceptance of High Work Intensity and Pressure** Can you accept a work intensity of 11-11-6 and high-pressure algorithm iteration? 「JD, Pinduoduo」
42. **Willingness to Join Early** Would you be happy to join us early and work on some interesting projects together? 「Ant Group」
43. **Newcomer Training Mechanism** What is the training mechanism for newcomers here? 「Tencent」
44. **Confusion in Direction Selection** When I asked my mentor at Huawei whether I should choose the direction I am currently working on, I always felt it was a pity not to do it. 「Tencent」
45. **Core Competitiveness** Where do you think your core competitiveness lies? 「Tencent」
46. **Motivation for Job Application** What are the main reasons you are currently looking for opportunities? 「ByteDance Seed」
47. **Alignment of Motivation and Position Fit** 1. What are the expectations and suggestions for newcomers (non-computer science background, with experience gaps)? 2. Your passion for games (examples of game strengths, NPCs, etc.). 3. Your understanding of Meituan (such as Meituan Ride)? 4. Is your future research direction clear? 5. What are the business responsibilities and collaboration scenarios for this position? 6. Is the position a good fit? 7. Work experience, how to land, whether there is a mentor and subsequent processes? 8. Which is more important for interns, engineering or theory? 9. Which specific work or direction do you hope interns will participate in? 10. What kind of work environment do you prefer? 11. What specific skills do you hope to improve through the internship? 12. How often do you practice LeetCode? 13. Do you use AI programming tools? Which ones specifically? 14. How do interviewers position candidates? 15. Do you want to do engineering or research (tendency to build open-source frameworks or do research, come here for research or business, group business or research)? 16. Future career direction/field preference? 17. What are your main concerns when looking for a job (other than salary)? 18. Which technical areas do you know the most about, and which are most relevant to the internship application? 「JD, ByteDance Seed, ByteDance, Pinduoduo, Baidu, Baidu Wenxin, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
48. **Job Application Intentions** What are your future job application intentions? What kind of work are you looking for? 「Baidu, Ant Group」
49. **Alignment of Research Direction** Is your research direction aligned with the team? 「ByteDance Seed」
50. **Fall Recruitment Progress and City Preference** What is your current progress in fall recruitment, and which city do you prefer? 「Baidu」
51. **Competitor Applications and Selection Reasons** Besides JD, which other companies have you applied to for the autonomous driving algorithm campus recruitment position? Why do you ultimately prefer to join JD's autonomous driving algorithm engineer team? 「JD」
52. **Comprehensive Questions** Other: Including future career planning and academic planning. Use three words to describe your strengths. Do you have any other offers, and how do you weigh them? Internship duration, start date. 「ByteDance」
53. **Career Planning and Interest in Major Companies** What are your future plans, and your interest in major companies? 「Alibaba」
54. **Possibility of Skill Improvement** Can you improve to the level they require? 「Alibaba」
55. **Self-Study Methods** Are you currently self-studying recommendation systems? Have you found relevant materials or videos online? 「Tencent」
56. **Self-Introduction and Motivation for Job Application** Please briefly introduce yourself and explain why you want to be an Autonomous Driving PM and join Baidu Apollo? 「Baidu」
57. **Role and Industry Trends** What role do you think a campus recruitment algorithm engineer plays in JD's efforts to advance autonomous driving technology, improve the safety and reliability of autonomous driving systems, and achieve the 2026 autonomous driving business strategy? In light of the current trends in the autonomous driving industry, share your thoughts. 「JD」
58. **Courses and Large Models** Do the courses in your major involve large models? 「JD」
59. **Reasons for Job Hunting and Rationality of Frequent Job Changes** Why are you looking for opportunities? Do you think frequent job changes are reasonable? 「Ant Group」
60. **Interest in Conversion** Have you considered converting to a full-time position at your current internship? 「JD」
61. **Motivation for Career Transition** Motivation assessment: You have always been involved in strategic roles. Why do you want to transition to e-commerce strategy? Why do you still want to transition from strategy to e-commerce business? 「ByteDance」
62. **Adaptation and Learning Ability** How do you quickly adapt to JD's R&D atmosphere, familiarize yourself with the autonomous driving business scenario, and master new technologies/new business areas? 「JD」
**L2 Principle Understanding**

1. **[Major Selection and Career Transition Motivation]** Why did you choose your current major for your undergraduate studies? Why did you change your major for your master's degree? Why was there a break during your undergraduate and master's studies? Why didn't you get a direct admission to a master's program? Why did you choose to pursue a master's degree instead of working after your undergraduate studies? Why do you want to work on algorithms despite your major being unrelated? Why do you want to switch careers? **[JD, ByteDance, Baidu, Meituan, Alibaba Tongyi]**
2. **[Personal Background and Position Fit]** Please introduce your major, research direction, and technical background, and explain why you think you are suitable for the position of Large Model Post-Training Algorithm Engineer at Ant Group. Also, please clarify whether your position is more focused on development or algorithms. **[ByteDance, Tencent, Ant Group]**
3. **[Company Selection and Direction Motivation]** Why do you want to join Tencent, and why are you interested in large models? **[Tencent Hunyuan]**
4. **[Company Selection Motivation]** Why did you choose our company/position? Please answer in combination with the specific characteristics of the company and your personal career plan. Variations: - **ByteDance:** Why do you want to join ByteDance, and what is the most attractive point for you? Why are you interested in ByteDance and this position? - **JD:** Why did you choose JD? Why did you choose JD over a pure AI large model startup? Why did you choose JD Finance? - **Internship:** Why did you choose this internship? Why did you choose us? - **Baidu Apollo:** Why did you choose Baidu Apollo over other autonomous driving companies (such as Momenta, Huawei)? - **Ant Group:** Why did you choose Ant Group? **[JD, ByteDance Seed, ByteDance, Baidu, Ant Group]**
5. **[Considerations for Academic and Career Choices]** How did you consider some of the choices you made in your academic and professional life? **[ByteDance]**
6. **[Learning Path Planning]** Which foundational courses would you start with? **[Tencent]**
7. **[Position Application Motivation]** Why did you apply for the JD TET multimodal large model algorithm development direction or the large language model algorithm development direction? **[JD]**
8. **[Position Selection Motivation]** Why did you choose this position? Why do you think it is a good fit? Why are you interested in the Strategy Operations role? Why are you applying for that position? Why do you want to work on algorithms? What kind of work do you want to do in the future? Why do you want to work in this position? **[ByteDance, Baidu]**
9. **[Work Values]** What do you value most in your next job? **[ByteDance]**
10. **[Technical Learning and Competitiveness Maintenance]** How do you keep up with new technologies in the AI field, including using AI tools, following new technology trends, and learning a new technology (such as AI Infra cutting-edge technology)? How do you maintain your competitiveness while using AI tools? **[Baidu, Tencent, Ant Group]**
11. **[Motivation for Recommendation Algorithm Direction]** Why did you choose the recommendation algorithm direction? Please explain your motivation in combination with your background (such as large models, CV experience) and why you transitioned from your previous field to recommendation (including traditional recommendation and recommendation based on large models). **[Baidu, Tencent]**
12. **[Motivation for Direction Selection]** Why did you choose the multimodal algorithm direction? **[JD]**
13. **[Understanding of Campus Recruitment Training System]** What do you know about JD's campus recruitment algorithm engineer training system? (Such as systematic pre-job technical training, mentorship by experienced mentors, core project practical training, cross-team technical exchanges, professional skill enhancement courses) What do you expect from this system? **[JD]**
14. **[Reasons for Resignation and Internship Changes]** Why didn't you stay at your current company? Why didn't you continue interning at your original company? Why didn't you continue working there? Why did you leave Didi, or what are your expectations for the next internship? Why are you looking for new opportunities? Why do you want to change internships? Why do you want to resign? Why are you considering leaving your current company? Why did you come out for an internship after the Spring Festival? Which department were you in at Baidu, and why didn't you continue interning there? How was the previous group? **[JD, ByteDance, Baidu, Meituan, Tencent, Alibaba]**
15. **[Career Transition Motivation]** Why do you want to switch to a role as an Autonomous Driving PM (if you have a career transition experience)? **[Baidu]**

**L3 Implementation and Application**

1. **[Position Selection and Direction Preference]** Why did you apply for the JD Computer Vision/Algorithm Engineer (Autonomous Driving Campus Recruitment) position? Please explain your career choice logic and your understanding of JD's strategy to "drive the implementation of autonomous driving through technological innovation and build an efficient and intelligent logistics ecosystem." JD's autonomous driving algorithm work covers multiple directions such as perception, decision-making and planning, control, data-driven algorithm optimization, simulation testing, etc. Which direction are you more inclined towards? Why? Please combine your strengths to explain your suitability. **[JD]**
2. **[Department Selection and Business Understanding]** Why did you choose Tencent CSIG over other BGs (such as WXG, PCG) for multimodal work? How much do you understand about our department's technical positioning and business goals in the industrial internet? **[Tencent]**

## Career Planning

**L3 Implementation and Application**

**Career Planning**

1. Personal future plans. **[Meituan]**
2. Why do you want to intern in this position, and what is your career plan? **[ByteDance]**
3. Do you plan to pursue a Ph.D. in the future? **[Baidu]**
4. How do you plan your future? **[ByteDance]**
5. Introduce your work plans. **[Baidu]**
6. Do you want to become a product manager or follow the algorithm engineer route? **[JD]**
7. Your two internships were more focused on vision, which seems less aligned with the current large model position. What are your thoughts, and what is your future career plan? **[JD]**
8. What is your career plan after joining JD? What breakthroughs do you hope to achieve in terms of professional skills (such as core algorithm design, engineering implementation, business scenario adaptation), industry understanding, and technical vision through the Algorithm Engineer - Autonomous Driving Campus Recruitment position? **[JD]**
9. What are your plans for the future? Have you thought about which directions you want to pursue next? **[ByteDance]**
10. What is your career plan for the next 3-5 years? How does it align with the development of Baidu Apollo? How do you plan to improve yourself in the future? What direction do you want to pursue (image-text, speech-text, or video-text fusion)? What are your future work plans? Which aspects of your skills do you hope to improve the most? Imagine yourself in five years; what state do you hope to be in? Please briefly outline your personal career development plan. What is the promotion pace in the group? Chat, including career planning, etc. How do you follow the AI frontier in terms of career development and learning methods? What direction do you want to pursue in the future? How can your computer vision experience help you in your career planning? Career planning/work direction. Preferred city, graduation time. Factors to consider for your first job/overall experience from multiple internships. Introduce your research and future plans. How did you think and choose to transition to large models/agents? **[JD, ByteDance Seed, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi]**
11. Please describe the part of your career plan related to Ant Group's foundational algorithm research and what goals you hope to achieve in the next 3-5 years. **[Ant Group]**

## Strengths, Weaknesses, and Personality

**L0 Insufficient Context (Difficulty to be Determined)**

**Insufficient Context**

1. The previous questions were designed to assess your stability and personality through problem-solving. **[Baidu]**
2. I indeed spent a long time convincing myself to let go of my obsession with infra, perhaps because my mentor told me about the job her senior found, or because I saw that there are many different possibilities for work around me, even why should a computer science major necessarily work in computer science? **[Tencent]**
3. The previous work experience questions were very detailed, covering your strengths and weaknesses, whether you have been promoted, and should be a multi-dimensional assessment of the interviewee. **[Tencent]**

**L1 Basic Understanding**

1. **[Others' Evaluations and Improvement Suggestions]** Which three words do your colleagues or mentors usually use to describe your computer vision skills? Do you think you need to improve in any areas at work? Has your mentor or tutor given you any suggestions? **[JD, Tencent]**
2. **[Strengths and Weaknesses]** What are your strengths? What are your strengths and weaknesses? Please mention at least one strength and one weakness. What do you think is your greatest strength and greatest weakness? How will these traits affect your work in this position? Additionally, what are your disadvantages? **[JD, ByteDance, Baidu, Tencent, Ant Group, Alibaba]**
3. **[Hobbies]** What are your hobbies? **[ByteDance]**
4. **[Failure and Abandonment Experiences]** Please provide an example of something you actively gave up, how you learned from failure, and share an experience of learning from failure or setbacks and its impact on your subsequent work. **[Ant Group, Alibaba]**
5. **[Evaluation and Suggestions for Interviewer]** What do you think I need to improve? What is your personal evaluation of me? **[JD, Baidu, Tencent]**
6. **[Sources of Achievement]** What part of the work as an autonomous driving algorithm engineer do you find most fulfilling? (Such as improving the performance of the autonomous driving system through algorithm optimization, solving complex technical problems, promoting the application of autonomous driving technology, enhancing business efficiency) Please provide an example from your own experience. Additionally, which task during your internship gave you the most sense of achievement? Why? **[JD, Tencent]**
7. **[Technical Passion and Learning Ability]** How do you maintain your technical passion and continuous learning ability? How can you prove that you have good self-motivation and learning ability? Please share an experience of quickly learning a new technology. **[ByteDance, Ant Group]**
8. **[Strengths and Weaknesses in Specific Areas]** Which area are you more proficient in: data, training, evaluation, engineering, or business communication? How do you plan to address your weaknesses? **[Pinduoduo]**
9. **[Advantages of a Humanities Background]** You majored in humanities as an undergraduate; what benefits has this knowledge brought you? **[Alibaba]**
10. **[Greatest Achievement]** Introduce what you consider to be your greatest achievement or the thing you are most proud of so far. **[JD]**
11. **[Class Level]** What is your level in the class? How are your classmates performing? **[Ant Group]**
12. **[Core Qualities of an Algorithm Engineer]** What core qualities or the most important personal traits do you think an algorithm engineer (such as JD's autonomous driving, Ant Group's large model post-training, foundational algorithm research) should possess? Please provide examples from your own experience. **[JD, Meituan, Ant Group]**
13. **[Self-Evaluation and Personality]** Please introduce your personality, including three words to describe yourself, and if you were to describe yourself as another person, which words would be most fitting? Also, please evaluate your personality and your hometown. Additionally, how do you usually make decisions? **[JD, Alibaba]**

## 团队协作与沟通

**L0 上下文不足（难度待定）**

**上下文不足**

1. 后面就是ai数字人对你进行常规面试，不过会深挖一些业务场景，比如说如何达成业绩，如何和团队沟通 「百度」
2. 怎么聊了半小时大学生社团活动？ 「百度」

**L1 基础认知**


1. 【上下级关系】介绍一下大老板和小老板 「字节Seed」
2. 【主动沟通达成事项】在过去的实习经历里边的话，有什么是你个人主动通过沟通就能达成的吗？ 「腾讯」
3. 【价值观与行为事例】京东的核心价值观是‘客户为先’，分享一个你为满足他人需求牺牲个人利益的例子。 「京东」
4. 【合作看法】如何看待和他人合作完成一件工作？ 「京东」
5. 【团队分工与协作】团队一般怎么分工协作？团队之间是怎么协作的？ 「百度文心、腾讯」
6. 【团队合作关键要素】在你看来，团队合作中最重要的是什么？ 「字节跳动」
7. 【团队奖励分配】组内奖励差异大吗？ 「腾讯」
8. 【团队工作内容与业务】团队平时的工作内容和主要业务是什么？ 「蚂蚁集团」
9. 【团队工作节奏与沟通方式】平时团队的工作节奏和沟通方式是怎样的？ 「百度」
10. 【团队构成】团队构成是怎样的？ 「蚂蚁集团」
11. 【团队氛围与工作强度】团队的工作氛围、工作强度及生活与工作的兼顾情况如何？ 「蚂蚁集团」
12. 【实习交流与人际关系】实习中和其他人交流如何，和mentor/leader关系如何，和运营产品交流多吗，实验室人际关系如何 「美团」
13. 【实习生探索支持】能否支持实习生做一些探索？ 「腾讯」
14. 【实验室分工】你跟实验室同学合作的时候，怎么分工的? 「百度」
15. 【期望团队角色】在团队中希望承担什么样的角色，为什么？ 「美团」
16. 【经历感受与MBTI】问经历问感受，还有mbti 「腾讯」
17. 【自我评价沟通协作】你如何评价自己的沟通能力和协作精神？ 「蚂蚁集团」
18. 【赛马机制与跨部门合作】会不会赛马，不同部门之间合作多吗？ 「京东」
19. 【跨方向交流】实习过程与其他方向的有没有交流，如工程和产品？ 「美团」
20. 【需求沟通矛盾】和开发/运营沟通需求时出现过矛盾吗？ 「京东」

**L2 原理理解**


1. 【与产品经理沟通】你如何与产品经理有效沟通技术实现方案？ 「蚂蚁集团」
2. 【与导师意见分歧处理】当你的想法和mentor不一致时，你会怎么处理？当你的研究思路或算法设计与团队主流意见或导师的建议相左时，你会如何处理? 「蚂蚁集团」
3. 【代码可读性与沟通】你写的代码如果同事看不懂，或者觉得逻辑太复杂，你会怎么处理？ 「腾讯」
4. 【任务分工冲突处理】任务分工师弟不满意的时候，你怎么处理？ 「字节跳动」
5. 【任务执行与框架学习】借助人工智能如何处理领导分配的任务，使用什么方法来确保自己一定能够去掌握相关的开源框架？ 「腾讯」
6. 【优秀与出色同事的区别】您觉得在这个岗位上，做得好的同事和做得特别出色的同事，主要的区别是什么？ 「阿里通义」
7. 【发现同事疏漏的处理】在团队合作中，如果你发现同事的工作存在疏漏（如算法逻辑有偏差、代码存在漏洞、数据处理不规范、测试验证不全面等），你会如何提醒和帮助对方？请结合过往案例说明。 「京东」
8. 【团队角色与价值创造】在团队合作中，你通常扮演什么角色?你认为在算法研究团队中，你的角色如何为团队创造价值? 「蚂蚁集团」
9. 【实习经历与离职原因】问实习相关，相处方式，离职原因 「阿里巴巴」
10. 【工作被误解处理】如果在团队中你的工作被其他成员误解，你会如何处理？ 「字节跳动」
11. 【应对不情愿的任务】师兄/导师安排不想做的事情时，你怎么应对？ 「字节跳动」
12. 【应对不熟悉业务需求】当面对不熟悉的业务需求时，你的应对策略是什么？ 「蚂蚁集团」
13. 【意见分歧处理与推动共识】在团队讨论中，你如何表达不同意见？当和团队出现意见分歧时，你是怎么推动共识、落地执行的？在项目中遇到大家意见不合时候，如何去处理？ 「京东、百度、蚂蚁集团」
14. 【意见分歧经历】有没有遇到意见不一致的情况? 「百度」
15. 【技术方案分歧与质疑应对】在团队合作开发一个模型时，你和同事对技术方案有分歧，通常怎么处理？如果方案与团队主流意见或上级决策不一致，你会如何处理？如果在团队中，你的技术方案被质疑，你会如何应对？ 「京东、字节跳动、蚂蚁集团、阿里巴巴」
16. 【技术方案分歧达成共识】当团队成员对技术方案有分歧时，如何沟通并达成共识？ 「腾讯」
17. 【测试结果分歧解决】如果你与开发团队在测试结果上存在分歧，你会如何解决？ 「京东」
18. 【矛盾处理】工作中如果和同事、领导产生矛盾，你会怎么处理？ 「百度」
19. 【组织与领导经历】你在大学期间是否组织过自动驾驶算法相关活动、技术分享会、算法竞赛等活动，或担任科研项目小组负责人、学生干部？请说明你在其中的角色、遇到的困难及解决措施？ 「京东」
20. 【跨角色协作】怎么和工程方向的同事合作？ 「百度」
21. 【跨角色协同与沟通】作为校招新人，如何高效开展跨角色协同工作（如对接工程、测试、业务、硬件团队）？在跨部门沟通中，如何确保信息准确传递？ 「京东、蚂蚁集团」

**L3 实现与应用**


1. 【入职适应计划沟通】情景模拟:你刚加入京东自动驾驶算法工程师团队，需要快速熟悉团队技术栈、核心研发项目、业务场景需求及近期重点任务，你需要向导师汇报你的适应计划与学习安排，你会如何组织沟通内容? 「京东」
2. 【团队项目角色与贡献】请描述一次你带领团队或参与团队项目解决复杂技术问题的经历，你在其中扮演了什么角色? 「蚂蚁集团」
3. 【平衡短期与长期、个人与团队】你在过往的学习和科研/实习中，如何平衡“短期项目任务完成”与“长期技术能力提升”的关系？如何平衡“个人工作节奏”与“团队协作要求及项目进度压力”的关系？请结合具体案例说明你的做法与思考？ 「京东」
4. 【技术债处理】如果你发现团队的技术栈存在严重技术债，你会如何处理？ 「京东」
5. 【技术领导的人才需求】假如你作为一个技术领导，那你在团队发展过程中，你觉得需要什么样的人才来配合你？ 「京东」
6. 【指导新同事技术入门】情景模拟:新加入实习团队的校招同事对自动驾驶算法研发流程、深度学习框架使用、数据处理方法不熟悉，向你请教相关问题，你需要结合自身经验为他详细解释并指导使用方法，你会如何沟通? 「京东」
7. 【指导校招同事成长】情景模拟:同为京东自动驾驶算法工程师的校招同事向你请教如何提升算法设计能力、如何快速理解业务场景需求及校招初期的职业成长建议，你会如何结合自身理解与经验为他提供指导? 「京东」
8. 【推动技术创新】在你看来，如何推动团队的技术创新？ 「字节跳动」
9. 【推动技术升级】请分享一个你在团队中推动技术升级的经历。 「京东」
10. 【推动项目进展】请举例说明你在团队协作时如何推动项目进展？ 「蚂蚁集团」
11. 【有效沟通解决协作问题】请分享一次你通过有效沟通解决复杂协作问题的经历（如与团队成员对齐算法设计方案、向导师/领导汇报项目进展、向工程团队讲解算法逻辑、向测试团队反馈技术要点），你运用了哪些沟通技巧？最终成效如何？ 「京东」
12. 【算法方案分歧推动共识】当团队成员对某一算法方案(如模型选型、参数设置、算法优化方向、工程化落地路径)存在分歧时，你会如何基于技术可行性与业务需求推动达成共识?请结合过往团队协作案例说明你在其中的作用? 「京东」
13. 【解决团队冲突】请分享一个你在团队协作中解决冲突的经历？ 「字节跳动」
14. 【说服上级采用技术路线】工作中如何说服上级采用自己的技术路线？ 「蚂蚁集团」
15. 【说服他人经历】请分享一次你成功说服他人的经历。 「蚂蚁集团」
16. 【跨团队分歧解决】项目中如果和算法、测试团队有分歧，你会怎么解决? 「百度」
17. 【跨团队合作挑战】请描述一个你在跨团队合作中遇到的挑战，以及你是如何解决的？ 「京东」
18. 【跨团队方案分歧沟通】在跨团队合作中，工程团队认为你的算法方案过于复杂，难以在现有系统上实现和维护，希望采用一个更简单但效果稍差的方法。你将如何沟通与推进？ 「蚂蚁集团」
19. 【针对不同对象的沟通调整】在工作中，你需要向不同类型的对象（如向领导汇报算法研发规划、向团队成员同步技术难点、向工程同学讲解算法实现逻辑、向测试同学说明验证重点）进行沟通，你会如何调整沟通方式以适配不同对象的需求？请举例说明。 「京东」

**L4 优化与诊断**


1. 【多任务统筹与优先级管理】请分享一次你在学习、科研项目或实习中统筹多个自动驾驶算法相关任务(如同时推进模型训练与数据处理、兼顾算法设计与测试验证、配合团队完成项目攻坚、参与场景适配优化)的经历，你是如何合理安排时间、划分任务优先级、确保各项任务顺利完成的? 「京东」
2. 【技术选型分歧沟通】当团队成员对分布式存储选型（如JuiceFS vs Alluxio vs Lustre）意见不一致时如何沟通并说服举例？ 「腾讯混元」
3. 【竞赛团队分歧协调】情景模拟：学校组织自动驾驶算法竞赛，你作为小组负责人需要带领团队完成一款自动驾驶车辆的核心算法设计，小组内成员对算法选型、模型设计、分工安排存在分歧，部分成员积极性不高，你需要组织小组讨论推进项目，你会如何沟通协调？ 「京东」
4. 【算法方案争议沟通】情景模拟:团队讨论某干线自动驾驶决策规划算法方案时，你倾向于采用模型预测控制(MPC)提升路径跟踪精度，另一位同事倾向于采用PID控制降低工程实现难度，双方争议较大，你需要在团队会议上阐述自己的观点及理由，你会如何沟通? 「京东」
5. 【跨团队协作解决技术问题】请分享一个你通过跨团队协作解决复杂技术问题的经历。 「京东」
6. 【跨团队指标对齐沟通】情景模拟：你在算法测试中发现，业务团队提出的某算法性能指标要求与实际技术可行性存在偏差，若按此推进可能导致项目延期，需要进一步沟通确认并优化指标要求，你会如何与业务团队负责人对接沟通？ 「京东」
7. 【面对专家质疑的沟通】在项目评审中，有资深专家强烈质疑你采用的某项后训练技术路线，认为其理论依据不足，而你基于实验数据坚信其有效性。你该如何进行沟通和推进？ 「蚂蚁集团」

**L5 综合与前沿**


1. 【团队管理与技术路线权衡】怎么管理AI Infra团队成员及技术路线规划，如何权衡自研调度器与开源方案的债务？ 「腾讯混元」

## 压力冲突与领导力

**L2 原理理解**


1. 【团队文化适应】会不会很toxic? 「阿里通义」
2. 【对待基础性工作】你在日常实习期间有遇到过难以接受的工作吗（dirty work）？ 「腾讯」
3. 【职业方向与自我认知】我不做infra了，那又怎么样呢，我的人生难道就完蛋了吗，我只是不擅长infra，但我知道我有很多擅长的领域，它们会带着我前行的。 「腾讯」
4. 【面试反馈与改进】我面试有什么要调整？ 「腾讯」

**L3 实现与应用**


1. 【多任务优先级管理】你如何平衡多个项目的时间分配？请说明你评估工作优先级的方法，特别是在团队同时有多个高优先级的研究项目需要你参与、时间资源紧张的情况下，你将如何评估和分配自己的精力，确保整体产出最大化？ 「蚂蚁集团」
2. 【应对方案被否定】如果在一次重要汇报中，你的技术方案被资深同事当场否定，你会怎么办？ 「字节跳动」
3. 【应对质疑与自信表达】为什么你比面试官懂的多？ 「百度」
4. 【持续努力实现目标】请分享一次你为实现某个自动驾驶算法相关目标(如完成核心算法研发项目、掌握关键算法技能、在算法竞赛中获奖、解决技术研发关键难点)而持续努力的经历，你是如何坚持下来的?最终结果如何? 「京东」
5. 【持续改进解决重复问题】请分享一个你通过持续改进过程来解决重复出现的问题的例子，具体情况是怎么样的?怎么解决的? 「美团」
6. 【挫折应对与成长反思】请分享一次你在学习、科研或实习中遇到的最大挫折（如算法项目失败、技术方案多次不通过、团队协作矛盾、核心技术难点突破不了等），你是如何克服的？这次经历让你有哪些成长与收获？另外，这种事会让你很挫败吗？ 「京东、字节跳动、百度、蚂蚁集团、阿里巴巴」
7. 【时间紧与质量权衡】在时间紧张的情况下，你如何保证工作质量？特别是当项目时间很紧，但模型还需要进一步调优时，你会怎么做？ 「蚂蚁集团」
8. 【进度落后应对】如果在团队中你的工作进度落后于计划，你会如何处理？ 「字节跳动」
9. 【项目瓶颈与心态调整】在ieg实习的过程中，有遇到项目进展不太理想或者是遇到瓶颈的情况吗，当时是怎么调整心态的？ 「腾讯」
10. 【预期不达标应对】预期不达标，你会怎么做？ 「百度」
11. 【高压快速解决问题】请分享一个你在高压下快速解决问题的经历。 「京东」
12. 【高压环境自我管理】在快节奏、高压力、高强度、高密度的研究或研发环境中，你如何保持高效产出和心态平衡，并调整自己的状态？ 「蚂蚁集团」

**L4 优化与诊断**


1. 【多任务优先级管理】压力测试: 你同时对接四项紧急任务，一是完成某自动驾驶感知算法的性能优化报告，二是处理一批实车测试数据并完成异常分析，三是协助撰写算法研发技术文档，四是准备项目技术评审会议的材料，且四项任务都要求今天内完成关键节点，你会如何协调推进？ 「京东」
2. 【新领域快速调研】压力测试：导师交给你一个全新的任务，要求你在1周内完成对大模型在自动驾驶决策规划中应用的调研与分析，输出详细的调研简报，而你此前对大模型与自动驾驶融合了解较少，你会如何回应和开展工作？ 「京东」
3. 【紧急Bug处理】如果在项目deadline临近时发现重大bug，你会怎么做？ 「蚂蚁集团」
4. 【紧急性能优化】压力测试: 你负责协助的某自动驾驶感知算法在实车测试中发现，复杂天气(如雨天、雾天)场景下目标检测精度严重下降，距离下一轮测试仅剩3天，导师要求你紧急优化算法并完成验证，你会如何紧急应对？ 「京东」
5. 【紧急项目推进】压力测试: 京东计划在3个月后完成某仓储自动驾驶车辆的感知算法迭代优化，你负责协助完成核心模型的训练与优化，而当前数据采集尚未完成，导师要求你在2周内完成数据预处理、模型初步训练并输出性能评估报告，你会如何紧急推进？ 「京东」
6. 【能力提升与进度追赶】你在实习期间，因对自动驾驶业务场景理解不足、算法工程化经验欠缺，提交的算法优化方案多次未通过审核，被导师提醒需要加强专业能力和严谨性，同时项目进度也受到影响，你会如何制定应对策略，提升能力并赶上研发进度？ 「京东」
7. 【跨团队协作分歧】压力测试: 你与工程开发团队对接某算法的工程化落地工作时，因双方对算法部署逻辑理解偏差，导致开发进度滞后，距离项目里程碑仅剩2周，导师要求你牵头对接解决协作分歧，确保按时推进，你会如何紧急协调？ 「京东」
8. 【需求变更应对】当项目需求频繁变更时，你如何应对？变体1：你正在负责一个核心算法的研发，项目中期，业务方因市场变化突然提出重大需求变更，这可能导致算法架构重构和延期。作为负责人，你会如何应对？变体2：如果项目deadline很紧，但需求还在变动，你会怎么做？ 「蚂蚁集团、阿里巴巴」
9. 【高压场景应对】当你面临算法性能不达标、项目进度紧急、复杂技术难题无法突破、跨团队协作受阻等高压场景时，你会如何进行压力调节与工作推进?请结合自身经历举例说明? 「京东」
10. 【高风险需求沟通】当业务提出一个紧急的风控需求，但你觉得现有方案风险很高，你会怎么沟通? 「蚂蚁集团」

**L5 综合与前沿**


1. 【紧急问题处理】压力测试: 你参与的自动驾驶算法研发项目在上线前1天，测试团队反馈仍有多个未解决的性能问题，且部分问题影响系统安全性，项目负责人要求你协助协调相关资源，确保按时上线，你会如何紧急处理？ 「京东」
## Onboarding and Internship Arrangements

**L3 Implementation and Application**


1. **[Onboarding and Internship Arrangements]** Comprehensive onboarding and internship arrangement questions: 1. Why did you leave after completing the project/internship? 2. When is your graduation date? 3. When can you start? How long can you intern? Location preference (Beijing/Shenzhen/Headquarters)? Are you willing to start the internship early? Internship duration, start date, and onboarding time? 4. How will you handle school work? Does your supervisor agree? Have you met the graduation requirements (papers, thesis)? Can you start quickly? Do you need to travel back to school? 5. When will you sign the tripartite agreement? 6. What is your acceptable level of overtime? Can you adapt to a fast-paced environment (like Baidu Apollo)? 7. How soon do you expect to get up to speed after onboarding? 8. Is it feasible to study in Hong Kong and intern in Shenzhen? 9. How often do you work on weekends? What is the normal off-time? 10. Team direction? Internship work content? Are there other interns? Will you be credited in tech reports? Internship privileges? Expectations for regularization? Subsequent processes? Are you willing to rotate positions (such as frontline logistics)? 11. Internship salary, meal allowance, overtime pay, housing allowance? "JD, ByteDance, Pinduoduo, Baidu, Baidu Wenxin, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba"

## Offer and Salary

**L1 Basic Understanding**


1. **[Offer and Salary Comprehensive]** 1. What is your salary expectation? Why do you have this expectation? 2. What offers do you currently have? Are you still looking at other job opportunities or interviewing with other companies? 3. How do you view offers from Meituan, Ant, Tencent, ByteDance, etc.? If you receive offers from these companies simultaneously, how would you choose? Please explain your preference ranking and how you compare and select these companies. 4. What is the current status of your offers? What are your thoughts on the level and salary? 5. Are you willing to accept this offer? 6. How long will it take to provide feedback on the interview results? "JD, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba"

**L3 Implementation and Application**


1. **[Offer and Salary]** What offers do you currently have? How do you rank these offers? How do you decide where to go? What is your intention? When can you start? "JD, Baidu, Tencent"

## Location, Family, and Personal Circumstances

**L1 Basic Understanding**


1. **[Internship and Academic Status]** We discussed why your previous internship duration was short and other academic/internship issues. "Tencent"
2. **[Work Location and Family Situation]** 1. Are your classes in Hong Kong or Shenzhen? Where will I be working in the future? 2. Where do you live? What are your parents' work situations? Do your parents agree with you coming to Shanghai? 3. What is your preferred base location? Please indicate your current location and whether you accept Beijing, Shanghai, Hangzhou, etc. If you can only choose one, which one? Additionally, can you accept JD's location (far from the city center, requiring renting)? Please also inform us of your preferred position. "JD, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Ant Group, Alibaba, Alibaba Tongyi"

## Other HR Questions

**L1 Basic Understanding**


1. **[AI Tool Usage]** Do you use AI regularly? Which AI tools do you use? How do you use Claude for coding and data analysis? Have you used AI for coding? What about CodingAgent? "Meituan, Ant Group"
2. **[Task Management]** Have you ever made a to-do list? "ByteDance"
3. **[Blogging and Technical Learning]** What is the purpose of writing a personal blog? What do you use to write your blog? What are your sources for learning technology? Why has your posting frequency decreased? "JD, Meituan"
4. **[Q&A Session]** Do you have any questions? "JD, Baidu, Tencent"
5. **[Team Introduction]** We discussed the team size, noting that the overall atmosphere in Shanghai is younger and better. Work hours are 1095, and 10 days of annual leave are provided upon joining. Business direction was introduced. "Baidu"
6. **[Learning Methods]** How do you generally learn and quickly get up to speed when entering a new field or technology direction? "Ant Group"
7. **[Degree Confirmation]** Q: Are you currently in graduate school? "Baidu"
8. **[Work-Life Balance]** How do you view the balance between work and life? "ByteDance, Ant Group"
9. **[Source of Achievement]** In your past work, what kind of tasks have given you the most sense of achievement? "ByteDance"
10. **[Hiring Standards]** What kind of people do you not want to hire? "ByteDance"
11. **[Time Management]** How do you balance coursework and internships? "ByteDance"
12. **[Spending Habits]** How much do you spend per day? What subscriptions do you have? "Meituan"
13. **[Gaming Experience]** What is your gaming experience? Specifically, do you play games? What games (e.g., LOL, Honor of Kings)? What lane, hero, and rank do you play in Honor of Kings? What rank do you have in LOL? "Tencent, Tencent Hunyuan"
14. **[Source of Research Experience]** How did you find so many extracurricular research experiences? "Baidu"
15. **[GPA Inquiry]** Your GPA during your undergraduate and graduate studies. "Baidu"
16. **[Programming Language Background]** Did you study C++ during your undergraduate studies? "Tencent"
17. **[Job Level Inquiry]** What is your current job level? "Tencent"
18. **[Integrity Issues]** Who cares about hand-written algorithms anymore? This is primarily an issue of integrity. Would you dare to use someone who is not honest? "ByteDance"
19. **[Issue Handling]** How would you handle a late arrival incident? "ByteDance"
20. **[Interview Feedback]** How do you feel about the previous rounds of interviews? "ByteDance"
21. **[Interview Techniques]** In the interview process, focus on why rather than how, and try to demonstrate your understanding and thinking during the interview. "ByteDance Seed"
22. **[Purpose of Interview Assessment]** Is it possible that there is no longer a need to assess so-called algorithms? Is this an assessment of compliance? "ByteDance"
23. **[Interview Performance]** Did you prepare a speech? I feel like you are reading something. "Baidu"
24. **[Interview Evaluation]** Please evaluate this interview. "Baidu"