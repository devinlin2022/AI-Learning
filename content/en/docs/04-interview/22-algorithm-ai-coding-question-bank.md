---
type: Question Bank
status: Published
level: Intermediate
topic:
  - Interview & Job Search
  - Model Training
---
# Algorithm Problems: Traditional Algorithms vs. AI-Driven Classification

> Total 503 problems; traditional algorithms are categorized into twelve major types, while AI/ML/training and inference/CUDA on-site implementation are uniformly classified as "AI-Driven Problems"; 45 noise records with no specific problem statements have been removed.

## Arrays and Strings

1. 【Array｜L1】How to find the second-to-last element of a vector? 「Baidu」
2. 【[LC 14](https://leetcode.cn/problems/longest-common-prefix/)｜Trie, Array, String｜L1】Implement the longest common prefix 「JD」
3. 【Array｜L1】Why add boundary checks like `if(id<n)`? 「Baidu」
4. 【Array, Matrix｜L2】Upper triangular matrix, lower triangular matrix 「Baidu」
5. 【Prefix Sum, Array｜L2】Prefix product. 「Baidu Wenxin」
6. 【[LC 151](https://leetcode.cn/problems/reverse-words-in-a-string/)｜Two Pointers, String｜L2】Reverse each word in a string (output the words in reverse order). 「Meituan」
7. 【[LC 88](https://leetcode.cn/problems/merge-sorted-array/)｜Array, Two Pointers, Sorting｜L2】Merge two sorted arrays (core code pattern). Variant: Merge and remove duplicates, how to ensure time complexity?; Another session supplement: Implement the code: merging two ascending sequences, discuss the approach and complexity. 「Bytedance, Meituan」
8. 【[LC 169](https://leetcode.cn/problems/majority-element/)｜Array, Hash Table, Divide and Conquer, Counting, Sorting｜L2】Implement: find the majority element in an array that appears more than half the length of the array (LeetCode 169). 「Bytedance, Baidu, Meituan」
9. 【String, Design｜L2】How should you concatenate a large number of strings (e.g., tens of thousands)? Can you use `+` directly? What are the time complexities for using `string` and concurrency? 「Baidu, Meituan」
10. 【Simulation, String｜L2】Given a string like 'abcde', sequentially move the i-th character to the end: 'abcde'->'bcdea'->'bdeac'->'bdace'->'bdaec'->'bdaec'. 「Baidu」
11. 【String, Two Pointers｜L2】Code: Remove extra spaces in a string, leaving only one. 「JD」
12. 【[LC 189](https://leetcode.cn/problems/rotate-array/)｜Array, Math, Two Pointers｜L2】Implement: rotate a character array K positions to the right (array rotation). 「Pinduoduo」
13. 【Array｜L2】Given an array, find the two largest values in the array, aiming for the lowest time complexity. 「Baidu」
14. 【[LC 228](https://leetcode.cn/problems/summary-ranges/)｜Array｜L2】Implement summary ranges. 「Bytedance」
15. 【[LC 867](https://leetcode.cn/problems/transpose-matrix/)｜Array, Matrix, Simulation｜L2】Matrix transpose (transpose a 2D matrix). 「Bytedance」
16. 【Array｜L2】Code problem: find the maximum number of consecutive identical digits in an array (an easy problem with a single traversal). 「Bytedance」
17. 【String Matching, String｜L3】What is the KMP algorithm? Explain its core idea, including the construction of the next array and the matching process. 「Baidu」
18. 【[LC 15](https://leetcode.cn/problems/3sum/)｜Array, Two Pointers, Sorting｜L3】Implement the 3Sum algorithm (LeetCode 15) and its variant: LeetCode 15 modified to 3 (specific variant not specified, retain original description). Find all unique triplets in the array which gives the sum of zero, without duplicates. 「JD, Baidu, Meituan, Tencent, Ant Group, Alibaba」
19. 【[LC 30](https://leetcode.cn/problems/substring-with-concatenation-of-all-words/)｜Hash Table, String, Sliding Window｜L3】Concatenation of all words in a substring. Given a string `s` and a list of words `words`, find the starting indices of all substrings in `s` that can be formed by concatenating all the words in `words`. 「Bytedance」
20. 【Simulation, Array｜L3】Given an integer list like [1,2,3,4], sequentially add symbols to become 1+2-3+4, then put the results into a list: [1+2, 2-3, 3+4] i.e., [3,-1,7], until only one number remains in the list, output this number. 「Baidu」
21. 【Two Pointers, String｜L3】Implement removing consecutive spaces in a string, requiring O(n) time complexity and O(1) space complexity. 「Alitongyi」
22. 【[LC 415](https://leetcode.cn/problems/add-strings/)｜Math, String, Simulation｜L3】String version of adding two numbers (LeetCode pattern). Implement string addition.; Another session supplement: Algorithm problem: LeetCode big number addition. 「Bytedance, Meituan, Tencent」
23. 【String, Sorting｜L3】Implement reordering strings and then finding overlaps. 「Tencent」
24. 【[LC 498](https://leetcode.cn/problems/diagonal-traverse/)｜Array, Matrix, Simulation｜L3】Implement diagonal traversal of a matrix. 「Meituan」
25. 【[LC 74](https://leetcode.cn/problems/search-a-2d-matrix/)｜Array, Binary Search, Matrix｜L3】Search a 2D matrix: each row is sorted, and the last element of each row is less than the first element of the next row (similar to LeetCode 240), check if the target exists. 「Baidu, Meituan」
26. 【Array, Prefix Sum｜L3】Special number marking: given an array, for each number in the array, if it is greater than all numbers to its left and less than all numbers to its right, mark the position as 1; otherwise, mark it as 0. 「Baidu」
27. 【Array, Dynamic Programming｜L3】Highest score of scenic spots. 「Baidu」
28. 【Array, Two Pointers｜L3】Algorithm problem: variant of an increasing sequence. 「Meituan」
29. 【Recursion, String｜L3】Recursive character splitting logic. 「Meituan」
30. 【[LC 209](https://leetcode.cn/problems/minimum-size-subarray-sum/)｜Array, Binary Search, Prefix Sum, Sliding Window｜L3】Implement: minimum size subarray sum problem (LeetCode 209/Hot100), return the minimum length. 「Pinduoduo, Baidu」
31. 【[LC 238](https://leetcode.cn/problems/product-of-array-except-self/)｜Array, Prefix Sum｜L3】Code: product of array except self (LeetCode 238/Hot100). 「Tencent」
32. 【[LC 229](https://leetcode.cn/problems/majority-element-ii/)｜Array, Hash Table, Counting, Sorting｜L4】Find all numbers in a sorted array that appear more than n/3 times, requiring time complexity below O(n). 「Bytedance」
33. 【Simulation, Array｜L4】There are two arrays M and N, where N represents a series of tunnels with diameters M[i], and M represents a series of cylinders with diameters N[i]. Sequentially push a series of cylinders into the tunnels. If a cylinder's diameter is greater than a tunnel segment's diameter, it will get stuck, and subsequent cylinders will not pass. Find the smallest position where the cylinders get stuck, or return -1 if all pass. 「Bytedance」
34. 【Array, Math｜L4】Given a nested list, ask for the shape of this array, and write the results of summing along each axis. What is the mathematical basis for summing along an axis, why are these elements summed, and how can this be explained mathematically? 「Alitongyi」
35. 【[LC 391](https://leetcode.cn/problems/perfect-rectangle/)｜Geometry, Array, Hash Table, Math, Sweep Line｜L4】LeetCode perfect rectangle variant (original problem: determine if multiple rectangles can exactly cover a larger rectangle without overlap or gaps; variant may add conditions or change output). 「Pinduoduo」
36. 【[LC 977](https://leetcode.cn/problems/squares-of-a-sorted-array/)｜Array, Two Pointers, Sorting｜L4】Given the array [-3, -2, -1, 0, 3, 6], square and sort it.; Another session supplement: Algorithm problem: square of a sorted array (LeetCode 977). 「Tencent」
37. 【Array, Simulation｜L4】Code: write the code to sum along a given axis (sum the dimensions before and after the axis, flatten the array, and sum while adding the stride). 「Alitongyi」
38. 【Simulation, String｜L4】Implement splitting a very long text (possibly tens of millions of characters), rules: 1. Each segment has a maximum length K, ending at a punctuation mark; 2. If a segment reaches K without encountering a punctuation mark, find the nearest punctuation mark as the segment end (allowing exceeding K); 3. If several short sentences combined do not exceed K, try to merge them into one segment to make the length as close to K as possible.; Another session supplement: Write a simple text chunking algorithm, implementing text splitting with fixed length and semantic constraints. 「Alibaba, Alitongyi」
39. 【[LC 3](https://leetcode.cn/problems/longest-substring-without-repeating-characters/)｜Hash Table, String, Sliding Window｜L4】Implement the longest substring without repeating characters (LeetCode 3, Hot100). Given a string `s`, find the length of the longest substring without repeating characters. Variant: length of the longest distinct subarray.; Another session supplement: Given a string stream, implement a sliding window to return the length of the longest substring without repeating characters in the current window. 「JD, ByteSeed, Bytedance, Meituan, Tencent, Tencent Hunyuan, Alibaba」
40. 【[LC 76](https://leetcode.cn/problems/minimum-window-substring/)｜Hash Table, String, Sliding Window｜L4】Implement the minimum window substring: given two strings `s` and `t`, find the shortest substring in `s` that contains all characters of `t` (including their frequencies). Variant 1: Code the shortest substring in a string that contains all characters of a query string. Variant 2: Given an array of length L with possibly m different colors, find the smallest n such that any n consecutive elements contain all m colors. 「JD, Meituan, Ant Group, Alitongyi」
41. 【[LC 1769](https://leetcode.cn/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/)｜Array, String, Prefix Sum｜L4】Implement a variant of LeetCode 1769, where each move to a station requires one energy. 「Xiaohongshu」
42. 【[LC 41](https://leetcode.cn/problems/first-missing-positive/)｜Array, Hash Table｜L4】Given an array, find the smallest missing positive integer (LeetCode 41). Require O(N) time complexity and O(1) space complexity. Please explain your slow/fast two-pointer approach and analyze the time complexity. 「ByteSeed, Bytedance, Baidu」
43. 【[LC 340](https://leetcode.cn/problems/longest-substring-with-at-most-k-distinct-characters/)｜Hash Table, String, Sliding Window｜L4】LeetCode 340: Longest substring with at most K distinct characters. 「Baidu」
## Linked List

1. 【[LC 21](https://leetcode.cn/problems/merge-two-sorted-lists/)｜Recursion, Linked List｜L2】Coding: Merge Two Sorted Lists (LeetCode 21). 「ByteDance, Meituan, Tencent Yuan」
2. 【[LC 141](https://leetcode.cn/problems/linked-list-cycle/)｜Hash Table, Linked List, Two Pointers｜L2】Coding: Linked List Cycle (LeetCode 141), determine if a linked list has a cycle. 「Pinduoduo, Baidu, Meituan」
3. 【[LC 19](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/)｜Linked List, Two Pointers｜L3】Remove Nth Node From End of List (LeetCode 19): Explain the approach (e.g., fast and slow pointers or brute force). Variant: Return the Kth node from the end, explain the approach. 「Baidu, Tencent, Tencent Yuan」
4. 【[LC 237](https://leetcode.cn/problems/delete-node-in-a-linked-list/)｜Linked List｜L3】How to delete a node in a singly linked list (given a pointer to the node, not the head)? 「ByteDance」
5. 【[LC 82](https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/)｜Linked List, Two Pointers｜L3】Remove Duplicates from Sorted List II (LeetCode 82): Write the code. 「JD, ByteDance」
6. 【[LC 206](https://leetcode.cn/problems/reverse-linked-list/)/[LC 92](https://leetcode.cn/problems/reverse-linked-list-ii/)｜Recursion, Linked List｜L3】Reverse Linked List (LeetCode 206): Both recursive and iterative methods; including Reverse Linked List II (partial reversal, LeetCode 92). 「ByteDance, Baidu, Alibaba, AliTongyi」
7. 【[LC 142](https://leetcode.cn/problems/linked-list-cycle-ii/)｜Hash Table, Linked List, Two Pointers｜L3】For a linked list of length n, determine if it has a cycle and return the node where the cycle begins (LeetCode 142 Linked List Cycle II), return None if no cycle. 「Baidu」
8. 【[LC 160](https://leetcode.cn/problems/intersection-of-two-linked-lists/)｜Hash Table, Linked List, Two Pointers｜L3】Determine if two linked lists intersect (LeetCode 160 Intersection of Two Linked Lists)? 「Tencent」
9. 【[LC 143](https://leetcode.cn/problems/reorder-list/)｜Stack, Recursion, Linked List, Two Pointers｜L3】Reorder List (LeetCode 143): Write the code. 「Baidu, Meituan, AliTongyi」
10. 【[LC 2](https://leetcode.cn/problems/add-two-numbers/)｜Recursion, Linked List, Math｜L3】Add Two Numbers (LeetCode 2): Define the linked list data structure, use the two pointers method, and analyze the time and space complexity. 「ByteDance, Baidu, Meituan, Tencent, Tencent Yuan」
11. 【Linked List, Design｜L3】Write a linked list-related problem, ask about time complexity, and how to optimize. What optimizations can be made if the linked list is too long? 「Meituan, Tencent」
12. 【Linked List, Sorting｜L3】Sort a linked list based on the absolute value of `node->val`. 「ByteDance」
13. 【[LC 25](https://leetcode.cn/problems/reverse-nodes-in-k-group/)｜Recursion, Linked List｜L4】Reverse Nodes in k-Group (LeetCode 25): Explain the approach and write the code. Variant: Reverse nodes in pairs (i.e., k=2). Variant: Write the code to sort k groups of an unsorted linked list (i.e., sort each group internally and then reverse? Clarify). Reverse the last group if it has fewer than k nodes. 「ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Alibaba」
14. 【[LC 138](https://leetcode.cn/problems/copy-list-with-random-pointer/)｜Hash Table, Linked List｜L4】Copy List with Random Pointer. 「Ant Group」
15. 【[LC 148](https://leetcode.cn/problems/sort-list/)｜Linked List, Two Pointers, Divide and Conquer, Sorting, Merge Sort｜L4】Implement sorting a linked list. Write the code to sort a linked list. 「ByteDance, ByteDance, Meituan, Alibaba」
16. 【Linked List｜L4】In actual development, although the complexity of insertion and deletion operations in a linked list is low, are there any other potential performance costs? For example, in memory management or other aspects, what is your opinion? 「Meituan」
17. 【Linked List, Two Pointers, Hash Table｜L4】Determine if two singly linked lists intersect (possibly with cycles); determine if two linked lists intersect? 「ByteDance, Baidu」

## Tree and Binary Tree

1. 【[LC 144](https://leetcode.cn/problems/binary-tree-preorder-traversal/)｜Stack, Tree, Depth-First Search, Binary Tree｜L1】Binary Tree Preorder Traversal. 「Baidu」
2. 【[LC 104](https://leetcode.cn/problems/maximum-depth-of-binary-tree/)｜Tree, Depth-First Search, Breadth-First Search, Binary Tree｜L1】Maximum Depth of Binary Tree. 「ByteDance」
3. 【Binary Tree, Tree｜L1】What are the traversal methods of a binary tree? Explain pre-order, in-order, and post-order traversal. What are the characteristics of in-order traversal results? 「Baidu」
4. 【Tree, Binary Tree｜L1】How many nodes are typically in a search tree? 「Meituan」
5. 【Tree, Binary Search Tree｜L2】Why does a binary search tree degenerate? What happens in the worst case? How can degeneration be avoided? 「Baidu」
6. 【[LC 102](https://leetcode.cn/problems/binary-tree-level-order-traversal/)｜Tree, Breadth-First Search, Binary Tree｜L2】Implement Binary Tree Level Order Traversal (LeetCode 102. Binary Tree Level Order Traversal), write the code, and analyze the time and space complexity. 「ByteDance Seed, ByteDance, Meituan, Alibaba」
7. 【Tree, Depth-First Search, Breadth-First Search｜L2】Find a value in a multiway tree with optimal time complexity, BFS/DFS are both acceptable. 「Tencent」
8. 【Tree, Design｜L3】How is a range query (e.g., between) executed in a B+ tree? 「Baidu」
9. 【Tree, Recursion｜L3】How to modify the approach for an N-ary tree? 「Pinduoduo」
10. 【[LC 208](https://leetcode.cn/problems/implement-trie-prefix-tree/)｜Design, Trie, Hash Table, String｜L3】Implement a Trie (Prefix Tree). Support insert, search, and prefix search operations. 「Alibaba」
11. 【[LC 230](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/)｜Tree, Depth-First Search, Binary Search Tree, Binary Tree｜L3】Find the kth smallest element in a binary search tree. 「Tencent」
12. 【Binary Search Tree, Tree｜L3】How to perform a range query using a regular binary search tree? 「Baidu」
13. 【Tree, Binary Tree｜L3】Find the next node in a binary tree (node has prev and next pointers). 「Baidu」
14. 【[LC 114](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/)｜Stack, Tree, Depth-First Search, Linked List, Binary Tree｜L3】Write the code to flatten a binary tree to a linked list (convert a binary tree to a singly linked list). Variant: Convert a binary search tree to a linked list. 「Baidu, Tencent」
15. 【Tree, Binary Tree, Binary Search Tree, Recursion｜L3】(Follow-up) How to ensure the generated tree is balanced? 「Kuaishou」
16. 【[LC 1008](https://leetcode.cn/problems/construct-binary-search-tree-from-preorder-traversal/)｜Stack, Tree, Binary Search Tree, Array, Divide and Conquer, Binary Tree, Monotonic Stack｜L3】Write the code to construct a binary search tree from preorder traversal (with complexity requirements). 「Meituan」
17. 【[LC 226](https://leetcode.cn/problems/invert-binary-tree/)｜Tree, Depth-First Search, Breadth-First Search, Binary Tree｜L3】Invert a Binary Tree (non-recursive inversion of a binary tree). 「Tencent, AliTongyi」
18. 【Tree, Binary Tree, Depth-First Search｜L3】Traverse a binary tree (not necessarily a full binary tree) using your preferred language (prefer C++), output each subtree of fixed height K rooted at each node. Requirement: Each subtree should be serialized in depth-first order. 「Tencent」
19. 【[LC 572](https://leetcode.cn/problems/subtree-of-another-tree/)｜Tree, Depth-First Search, Binary Tree, String Matching, Hash Function｜L3】Code: Subtree of Another Tree. Determine if one tree is a subtree of another tree. 「AliTongyi」
20. 【[LC 101](https://leetcode.cn/problems/symmetric-tree/)｜Tree, Depth-First Search, Breadth-First Search, Binary Tree｜L3】Algorithm problem: Symmetric Tree. 「Baidu」
21. 【[LC 236](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/)｜Tree, Depth-First Search, Binary Tree｜L3】Lowest Common Ancestor of a Binary Tree (LeetCode 236), and find the node closest to the given two nodes. 「JD, ByteDance, Baidu」
22. 【[LC 108](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/)｜Tree, Binary Search Tree, Array, Divide and Conquer, Binary Tree｜L3】Write the code to convert a sorted array to a binary search tree. 「Kuaishou」
23. 【Tree, Hash Table｜L3】Create a tree from input data (id, name, parentid) as quickly as possible, with an error mechanism for invalid input. 「ByteDance Seed」
24. 【Breadth-First Search, Tree｜L3】The algorithm problem involves level order traversal of a tree. 「Meituan」
25. 【[LC 129](https://leetcode.cn/problems/sum-root-to-leaf-numbers/)｜Tree, Depth-First Search, Binary Tree｜L3】LeetCode 129. Sum Root to Leaf Numbers. 「ByteDance, Ant Group」
26. 【[LC 515](https://leetcode.cn/problems/find-largest-value-in-each-tree-row/)｜Tree, Depth-First Search, Breadth-First Search, Binary Tree｜L3】Find the largest value in each row of a binary tree. 「Baidu」
27. 【Tree, Binary Search Tree｜L3】Explain the red-black tree and compare the time complexity of red-black trees and AVL trees. 「Baidu, Tencent Yuan」
28. 【[LC 112](https://leetcode.cn/problems/path-sum/)｜Tree, Depth-First Search, Breadth-First Search, Binary Tree｜L3】Given a binary tree and a target sum, determine if there exists a path from the root to a leaf such that the sum of all node values along the path equals the target sum. 「ByteDance, Pinduoduo, Baidu」
29. 【Tree, Binary Tree, Binary Search Tree｜L3】What is the threshold for a tree to degenerate into a linked list? 「ByteDance」
30. 【[LC 105](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)｜Tree, Array, Hash Table, Divide and Conquer, Binary Tree｜L3】Construct a binary tree from preorder and inorder traversal, and state the post-order traversal. 「Baidu, Tencent Yuan, AliTongyi」
31. 【[LC 103](https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/)｜Tree, Breadth-First Search, Binary Tree｜L3】LeetCode medium 103. Binary Tree Zigzag Level Order Traversal. 「ByteDance」
32. 【[LC 199](https://leetcode.cn/problems/binary-tree-right-side-view/)｜Tree, Depth-First Search, Breadth-First Search, Binary Tree｜L4】Binary Tree Right Side View. Implement the conversion of a list to a binary tree (tree construction) and output the left and right views separately, using ACM mode (handle input and output yourself). 「ByteDance Seed, ByteDance」
33. 【Other Algorithms｜L4】Implement the binary tree water-filling algorithm. 「MiniMax」
34. 【[LC 124](https://leetcode.cn/problems/binary-tree-maximum-path-sum/)｜Tree, Depth-First Search, Dynamic Programming, Binary Tree｜L4】Code: Maximum Path Sum in a Binary Tree (LeetCode 124, Hard). Write the code to find the maximum path sum between any two nodes in a binary tree. 「ByteDance, Pinduoduo, Baidu, Meituan, Alibaba, AliTongyi」
35. 【[LC 440](https://leetcode.cn/problems/k-th-smallest-in-lexicographical-order/)｜Trie｜L4】Kth Smallest Number in Lexicographical Order. Given integers n and k, find the kth smallest number in lexicographical order from 1 to n. 「ByteDance」
36. 【[LC 437](https://leetcode.cn/problems/path-sum-iii/)｜Tree, Depth-First Search, Binary Tree｜L4】Path Sum III. Write the code to solve Path Sum III. 「ByteDance」
## Graph and Search

1. 【Depth-First Search, Breadth-First Search | L1】Coding Basics: What are DFS and BFS? 「Baidu」
2. 【Depth-First Search, Tree | L2】Find all paths to `data.txt` in multi-level directories 「Baidu」
3. 【Graph, Shortest Path | L3】A* Algorithm: 1. What do "close" and "open" refer to in A*? 2. What is the principle of the A* algorithm? 3. The relationship between BFS, A*, and Dijkstra. 4. Introduce the differences between A* and hyper A*. 5. How to optimize A* in autonomous driving? 6. What are the differences between A* and Dijkstra? 7. How to find the shortest path on a routing graph? 「Baidu, Tencent」
4. 【[LC 526](https://leetcode.cn/problems/beautiful-arrangement/) | Bit Manipulation, Array, Dynamic Programming, Backtracking, Bitmask | L3】Solve: LeetCode 526, Beautiful Arrangement 「Ant Group」
5. 【[LC 46](https://leetcode.cn/problems/permutations/) | Array, Backtracking | L3】Implement unique permutations (LeetCode 46). Given an array of distinct integers, return all possible permutations. Additional session: Given a positive integer `n`, output all permutations of numbers from 1 to `n`. 「MiniMax, ByteDance Seed, ByteDance, Baidu, Alibaba」
6. 【[LC 47](https://leetcode.cn/problems/permutations-ii/) | Array, Backtracking, Sorting | L3】Implement Permutations II (LeetCode 47). 「Baidu」
7. 【[LC 79](https://leetcode.cn/problems/word-search/) | Depth-First Search, Array, String, Backtracking, Matrix | L3】Given a 2D character matrix and a string, determine if the string exists in the matrix. The path must consist of adjacent cells (up, down, left, right) and each cell can only be used once. Implement the word search function. 「ByteDance, Baidu」
8. 【Breadth-First Search, Graph | L3】Implement a graph search contagion problem 「Ant Group」
9. 【[LC 841](https://leetcode.cn/problems/keys-and-rooms/) | Depth-First Search, Breadth-First Search, Graph | L3】LeetCode 841. Keys and Rooms. 「ByteDance, Alibaba」
10. 【[LC 93](https://leetcode.cn/problems/restore-ip-addresses/) | String, Backtracking | L3】Implement: Given a string containing only digits, determine the number of ways to split it into a valid IP address. Variant: Given a string like "2552325523", perform a valid IP split and return `["255.232.55.23", "255.23.255.23"]`. 「Meituan, Tencent, Alibaba」
11. 【Backtracking, Array | L3】Implement: Given an array and a target value, return all subsequences whose sum equals the target value. 「JD」
12. 【[LC 200](https://leetcode.cn/problems/number-of-islands/)/[LC 3](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) | Depth-First Search, Breadth-First Search, Union-Find, Array, Matrix, Hash Table, String, Sliding Window | L3】Implement: 1. Number of Islands (LeetCode 200): Given a 2D grid consisting of '1' (land) and '0' (water), compute the number of islands. 2. Maximum Island Area (area of the largest connected region): Traverse the grid using DFS or BFS to compute the area of each island. 3. Find the size of the largest connected subgraph. 4. Implement the algorithm: Subset-type backtracking problem. 「JD, ByteDance Seed, ByteDance, Pinduoduo, Baidu, Meituan, Tencent, Alibaba, Alibaba Tongyi」
13. 【[LC 207](https://leetcode.cn/problems/course-schedule/) | Depth-First Search, Breadth-First Search, Graph, Topological Sort | L3】LeetCode 207. Course Schedule (Medium): Given a list of courses and a list of prerequisites (a list of pairs where the second course depends on the first), determine if it is possible to complete all courses (i.e., if a topological sort exists). 「ByteDance, Meituan」
14. 【[LC 22](https://leetcode.cn/problems/generate-parentheses/) | String, Dynamic Programming, Backtracking | L3】Implement Parentheses Generation. Parentheses Generation (LeetCode 22): Generate all valid combinations of `n` pairs of parentheses. Additional session: Code: 22. Parentheses Generation. 「ByteDance, Tencent, Tencent Hunyuan」
15. 【[LC 153](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/)/[LC 200](https://leetcode.cn/problems/number-of-islands/) | Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Matrix | L3】Implement: Minimum in Rotated Sorted Array (LeetCode Easy), Number of Islands (LeetCode Medium). 「Tencent」
16. 【Minimum Spanning Tree, Graph | L3】Implement Minimum Spanning Tree algorithm 「Ant Group」
17. 【[LC 77](https://leetcode.cn/problems/combinations/) | Backtracking | L3】Combinations (LeetCode 77). 「Alibaba」
18. 【Breadth-First Search, Depth-First Search, Array, Matrix | L3】Algorithm Problem: Maze Traversal (DFS/BFS). Given a 2D grid where 0 represents a passable cell and 1 represents an obstacle, find the shortest path from the start to the end. 「ByteDance」
19. 【[LC 1197](https://leetcode.cn/problems/minimum-knight-moves/) | Breadth-First Search | L3】Implement: Minimum Knight Moves on an `m*n` chessboard from `x0, y0` to `x1, y1`. 「JD」
20. 【Breadth-First Search, Array, Matrix | L4】8-Puzzle Problem: Given a 3*3 array with numbers 1-8 and one empty slot, determine if it can be transformed to a target state by swapping the empty slot with adjacent elements. 「Alibaba Tongyi」
21. 【Depth-First Search, Graph, Breadth-First Search | L4】Coding is a variant of LC Hot100 graph theory problems (such as Number of Islands, Course Schedule, etc.) and includes an examination of common deep learning libraries (such as PyTorch, TensorFlow, etc.). 「Meituan」
22. 【[LC 694](https://leetcode.cn/problems/number-of-distinct-islands/) | Depth-First Search, Breadth-First Search, Union-Find, Array, Hash Table, Matrix, Sorting, Hash Function | L4】Number of Distinct Islands. 「MiniMax」
23. 【[LC 329](https://leetcode.cn/problems/longest-increasing-path-in-a-matrix/) | Depth-First Search, Breadth-First Search, Graph, Topological Sort, Memoization, Array, Dynamic Programming, Matrix | L4】Longest Increasing Path in a Matrix, and output the path (sequence). Given an integer matrix, find the length of the longest increasing path and output the path. The path can start from any cell and can only move up, down, left, or right, with strictly increasing numbers on the path. 「JD, Tencent」
24. 【Depth-First Search, Breadth-First Search, Union-Find, Graph | L4】Cycle Detection in an Undirected Grid. 「MiniMax」
25. 【[LC 621](https://leetcode.cn/problems/task-scheduler/) | Greedy, Array, Hash Table, Counting, Sorting, Heap (Priority Queue) | L5】Implement a task scheduler using topological sort and optimize it with work-stealing using pseudocode. 「Alibaba」
## Dynamic Programming

1. 【[LC 70](https://leetcode.cn/problems/climbing-stairs/) | Memoization, Mathematics, Dynamic Programming | L1】Implement Climbing Stairs (LeetCode 70), provide two solutions (such as dynamic programming and recursion/iteration), and write the code. 「JD, Baidu, Meituan」
2. 【Dynamic Programming, Mathematics | L2】Principles and Understanding of Dynamic Programming (from an Optimal Control Perspective). Please explain the principles of dynamic programming from an optimal control perspective, including core concepts such as optimal substructure, overlapping subproblems, and state transition equations. 「Baidu」
3. 【[LC 1143](https://leetcode.cn/problems/longest-common-subsequence/) | Strings, Dynamic Programming | L2】Why is `dp[i-1][j-1]` not added in the state transition equation for max? Please explain why, in dynamic programming problems such as finding the longest common subsequence or edit distance, the state transition equation sometimes does not include the `dp[i-1][j-1]` term, but only considers the max of `dp[i-1][j]` and `dp[i][j-1]`. 「Tencent」
4. 【[LC 509](https://leetcode.cn/problems/fibonacci-number/) | Recursion, Memoization, Mathematics, Dynamic Programming | L2】Implement the Fibonacci Sequence. 「Baidu」
5. 【[LC 53](https://leetcode.cn/problems/maximum-subarray/) | Arrays, Divide and Conquer, Dynamic Programming | L2】Implement Maximum Subarray Sum (LeetCode 53), i.e., find the maximum sum of a contiguous subarray. Given an integer array `nums`, find a contiguous subarray (subarray must contain at least one element) with the largest sum, and return its maximum sum. 「JD, ByteDance, Baidu, Meituan, Ant Group」
6. 【[LC 62](https://leetcode.cn/problems/unique-paths/) | Mathematics, Dynamic Programming, Combinatorics | L2】Implement Unique Paths: In an MxN 2D matrix, starting from the top-left corner and ending at the bottom-right corner, each step can only move right or down. How many unique paths are there? 「Meituan」
7. 【Arrays, Dynamic Programming | L3】Implement: Similar to subset partitioning, the 0-1 Knapsack problem. 「Tencent」
8. 【[LC 1567](https://leetcode.cn/problems/maximum-length-of-subarray-with-positive-product/) | Greedy, Arrays, Dynamic Programming | L3】LeetCode Medium 1567. Maximum Length of Subarray with Positive Product. Given an integer array, find the length of the longest contiguous subarray with a positive product. 「ByteDance」
9. 【[LC 152](https://leetcode.cn/problems/maximum-product-subarray/) | Arrays, Dynamic Programming | L3】Implement: Maximum Product Subarray (LeetCode 152). Given an integer array (including positive and negative numbers), find the contiguous subarray with the largest product (at least one number), and return the maximum product. Implement using dynamic programming.；Supplement: Implement the maximum product of a contiguous subarray and explain how the approach changes if the problem is to find the maximum product of a contiguous subarray.；Supplement: Code: Maximum Product Subarray? 「JD, ByteDance, Baidu, Tencent, Tencent Mix, Ant Group, Alibaba, Alibaba Tongyi」
10. 【[LC 416](https://leetcode.cn/problems/partition-equal-subset-sum/) | Arrays, Dynamic Programming | L3】Code: 416. Partition Equal Subset Sum (0-1 Knapsack to partition an array into equal sum subsets) 「ByteDance, Tencent」
11. 【[LC 139](https://leetcode.cn/problems/word-break/) | Trie, Memoization, Arrays, Hash Table, Strings, Dynamic Programming | L3】Word Break (LeetCode 139). Given a non-empty string `s` and a dictionary of non-empty words `wordDict`, determine if `s` can be segmented into one or more words from the dictionary. 「Alibaba」
12. 【Dynamic Programming, Mathematics | L3】Circular Return Problem. 「Baidu」
13. 【[LC 279](https://leetcode.cn/problems/perfect-squares/) | Breadth-First Search, Mathematics, Dynamic Programming | L3】Given a positive integer, find the minimum number of perfect squares that sum to it. For example, 12 = 4 + 4 + 4, the answer is 3. Implement the code. 「Baidu, Ant Group」
14. 【[LC 198](https://leetcode.cn/problems/house-robber/) | Arrays, Dynamic Programming | L3】Implement the House Robber algorithm. 「ByteDance Seed, ByteDance, Baidu, Alibaba Tongyi」
15. 【[LC 343](https://leetcode.cn/problems/integer-break/) | Mathematics, Dynamic Programming | L3】Integer Break Problem. Variations: 1. How many ways to place `m` apples into `n` plates (plates can be empty)? 2. How many ways to write `n` as the sum of `k` positive integers and the number of such combinations? 3. Algorithm problem: Integer Break. 「ByteDance, Baidu, Tencent Mix」
16. 【[LC 1262](https://leetcode.cn/problems/greatest-sum-divisible-by-three/) | Greedy, Arrays, Dynamic Programming, Sorting | L3】Implement: Given a positive integer array, find the maximum sum of elements that is divisible by 3. 「Tencent」
17. 【[LC 221](https://leetcode.cn/problems/maximal-square/) | Arrays, Dynamic Programming, Matrix | L3】Implement LeetCode 221: Maximal Square. Given a 2D matrix of '0's and '1's, find the largest square containing only '1's and return its area. Implement using dynamic programming. 「ByteDance Seed, Baidu, Baidu Wenxin, Meituan」
18. 【[LC 64](https://leetcode.cn/problems/minimum-path-sum/) | Arrays, Dynamic Programming, Matrix | L3】2D dp: Minimum Path Sum. Given a grid of non-negative integers, find a path from the top-left corner to the bottom-right corner such that the sum of the numbers on the path is minimized. Each step can only move down or right.；Supplement: Implement Minimum Path Sum: In a 2D matrix, find the shortest weighted path from the top-right corner to the bottom-left corner, with -1 obstacles that cannot be traversed. Implement using dynamic programming. 「JD, Meituan, Tencent」
19. 【Strings, Dynamic Programming | L3】Implement: Find the Longest Common Substring. 「ByteDance Seed, Tencent」
20. 【[LC 1143](https://leetcode.cn/problems/longest-common-subsequence/) | Strings, Dynamic Programming | L3】Implement: Longest Common Subsequence (LCS), require a 2D dynamic programming implementation; Longest Common Substring. 「ByteDance, Pinduoduo, Baidu, Tencent, Tencent Mix, Alibaba Tongyi」
21. 【Arrays, Dynamic Programming | L3】Implement: Longest Common Subarray. 「Meituan」
22. 【[LC 516](https://leetcode.cn/problems/longest-palindromic-subsequence/) | Strings, Dynamic Programming | L3】Longest Palindromic Subsequence 「Baidu」
23. 【[LC 32](https://leetcode.cn/problems/longest-valid-parentheses/) | Stack, Strings, Dynamic Programming | L3】Implement Longest Valid Parentheses (LeetCode 32). 「ByteDance, Baidu」
24. 【[LC 213](https://leetcode.cn/problems/house-robber-ii/) | Arrays, Dynamic Programming | L3】Coding: Select non-adjacent numbers from a circle to maximize the sum. 「ByteDance Seed」
25. 【Dynamic Programming, Mathematics, Counting | L3】Implement: A circle has 10 points labeled 0-9. Starting from 0, each step can move one point clockwise or counterclockwise. Find the number of different ways to return to 0 after `n` steps. 「ByteDance」
26. 【[LC 91](https://leetcode.cn/problems/decode-ways/) | Strings, Dynamic Programming | L3】A message containing letters from A-Z is encoded as follows: 'A' -> 1, 'B' -> 2, ..., 'Z' -> 26. Given a non-empty string containing only digits, find the total number of ways to decode it. 「Alibaba」
27. 【[LC 322](https://leetcode.cn/problems/coin-change/) | Breadth-First Search, Arrays, Dynamic Programming | L3】Coin Change (LeetCode 322): Given different coin denominations and a total amount, compute the minimum number of coins needed to make up the total amount. Assume an infinite supply of each coin type. Variations: May require outputting specific combinations or handling other constraints. 「ByteDance, Baidu, Tencent, Tencent Mix, Ant Group, Alibaba」
28. 【[LC 518](https://leetcode.cn/problems/coin-change-ii/) | Arrays, Dynamic Programming | L3】Code: Solve Coin Change II (LeetCode 518), compute the number of coin combinations to make up the target amount, considering the order (combination problem). 「Tencent, Tencent Mix」
29. 【Dynamic Programming, Arrays | L3】Find the non-contiguous subsequence with the maximum sum in an array, return the maximum sum and the subsequence itself. 「Alibaba」
30. 【[LC 121](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/)/[LC 122](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/)/[LC 123](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/)/[LC 188](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/) | Arrays, Dynamic Programming, Greedy | L4】Implement the entire series of stock buying and selling problems, including the classic four-part stock problems (LeetCode 121, 122, 123, 188), and analyze the complexity. Variations: LeetCode 121 (one transaction), 122 (unlimited transactions), 123 (two transactions), 188 (k transactions). Also includes Best Time to Buy and Sell Stock: LeetCode 121 (one transaction) and 122 (multiple transactions). 「ByteDance, Baidu, Baidu Wenxin, Meituan, Alibaba」
31. 【[LC 337](https://leetcode.cn/problems/house-robber-iii/) | Trees, Depth-First Search, Dynamic Programming, Binary Trees | L4】LeetCode Medium 337. House Robber III. 「ByteDance」
32. 【Dynamic Programming, Arrays | L4】Partition a sequence into the first k elements and the last n-k elements to maximize the sum of variances. Given a sequence, partition it into the first k elements and the last n-k elements to maximize the sum of variances. Find the maximum variance sum. 「ByteDance」
33. 【Dynamic Programming, Binary Search Trees | L4】Scenario Question, Dynamic Programming for Binary Search Trees. 「Meituan」
34. 【[LC 1458](https://leetcode.cn/problems/max-dot-product-of-two-subsequences/) | Arrays, Dynamic Programming | L4】Maximum Dot Product of Two Subsequences: Given two arrays, select subarrays of the same length and compute the maximum sum of the products of corresponding elements. 「ByteDance」
35. 【[LC 300](https://leetcode.cn/problems/longest-increasing-subsequence/) | Arrays, Binary Search, Dynamic Programming | L4】Implement Longest Increasing Subsequence (LeetCode 300): Find the longest increasing subsequence in an array. For `nums=[1,3,5,4,7]`, return `[[1,3,4,7],[1,3,5,7]]`. Output a specific longest increasing subsequence and consider optimization (e.g., O(n log n) solution).；Supplement: Longest Increasing Subsequence (dynamic programming, return length -> optimize to return the entire sequence -> optimize to choose the smaller sequence among those of the same length). Given an integer array, find the length of the longest strictly increasing subsequence and output the sequence. If there are multiple sequences of the same length, choose the lexicographically smallest one. 「ByteDance, Pinduoduo, Baidu, Baidu Wenxin, Tencent, Alibaba, Alibaba Tongyi」
36. 【[LC 718](https://leetcode.cn/problems/maximum-length-of-repeated-subarray/) | Arrays, Binary Search, Dynamic Programming, Sliding Window, Hash Function, Rolling Hash | L4】LeetCode 718: Maximum Length of Repeated Subarray (require less than O(n)). 「ByteDance Seed」
37. 【Dynamic Programming, Combinatorics | L4】Given `n` and `k`, representing selecting `k` numbers from 1 to `n`, compute the score. If `i` is selected and `i+1` is not selected, score one point. Find the maximum score. 「Baidu」
38. 【[LC 72](https://leetcode.cn/problems/edit-distance/) | Strings, Dynamic Programming | L4】Implement Edit Distance Algorithm: Given two strings `str1` and `str2`, each operation can insert, delete, or replace a character. Find the minimum number of operations required to make the two strings identical (LeetCode 72). 「ByteDance, Baidu, Meituan, Tencent, Ant Group, Alibaba」
39. 【[LC 44](https://leetcode.cn/problems/wildcard-matching/) | Greedy, Recursion, Strings, Dynamic Programming | L4】Implement LeetCode Hard problem 44: Wildcard Matching (not a Hot100 original problem). Implement wildcard matching, supporting '?' to match any single character and '*' to match any sequence of characters (including an empty sequence). 「Baidu」
## Sorting and Searching

1. 【Array, Binary Search | L1】What is the time complexity of inserting into a sorted array? What is the time complexity of searching in a sorted array? 「Baidu」
2. 【[LC 35](https://leetcode.cn/problems/search-insert-position/) | Array, Binary Search | L2】Algorithm problem: Search Insert Position, Binary Search. 「Baidu」
3. 【Sorting, Array, Two Pointers | L2】The code-writing session involves a very simple duplicate removal and merge sort. 「Meituan」
4. 【[LC 852](https://leetcode.cn/problems/peak-index-in-a-mountain-array/) | Array, Binary Search | L2】Peak Index in a Mountain Array (Peak Index in a Mountain Array). 「Meituan」
5. 【[LC 34](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/) | Array, Binary Search | L3】Implement LC34: Find First and Last Position of Element in Sorted Array (LeetCode 34). Given a non-decreasing sorted integer array and a target value, find the starting and ending position of the target value in the array. If the target value does not exist, return [-1, -1]. The time complexity should be O(log n). 「ByteDance, Baidu, Alibaba」
6. 【[LC 287](https://leetcode.cn/problems/find-the-duplicate-number/) | Bit Manipulation, Array, Two Pointers, Binary Search | L3】Given an array `nums` of length n+1 where the elements are in the range [1, n], find the unique duplicate number. 「ByteDance Seed」
7. 【Merge Sort, Array, Divide and Conquer, Fenwick Tree | L3】Find the minimum number of inversions. Given an array, find the number of inversions (i.e., pairs (i, j) such that i < j and a[i] > a[j]). 「JD」
8. 【[LC 611](https://leetcode.cn/problems/valid-triangle-number/) | Greedy, Array, Two Pointers, Binary Search, Sorting | L3】Number of Valid Triangles (LeetCode 611). 「Alibaba」
9. 【Heap (Priority Queue), Sorting, Array | L4】Handwrite: Find the smallest K numbers in an array and return them in order. Variant 1: Implement using a min-heap. Variant 2: Given a list of candidate products, filter the top K based on user preferences with a time complexity lower than O(N log N). 「ByteDance, Meituan」
10. 【[LC 75](https://leetcode.cn/problems/sort-colors/) | Array, Two Pointers, Sorting | L4】Handwrite three-way sorting. 「Baidu」
11. 【[LC 4](https://leetcode.cn/problems/median-of-two-sorted-arrays/) | Array, Binary Search, Divide and Conquer | L4】Given two sorted arrays `nums1` and `nums2` of sizes m and n respectively, find and return the median of the two sorted arrays with a time complexity of O(log(m+n)). Additional session: code: lc4 「ByteDance, Alibaba」
12. 【Array, Divide and Conquer, Quickselect | L4】Handwrite: Find the median in an unsorted array. 「Tencent」
13. 【Sorting, Array | L4】Handwrite: Given a random array, output the K values that are in the middle after sorting. For example, given a random array `arr=[9,3,7,1,4]`, when K=3, return [3,7,4] or [3,4,7]; when K=1, return [4]. The length of the given array `arr` and K are both odd numbers. 「Alibaba」
14. 【[LC 704](https://leetcode.cn/problems/binary-search/) | Array, Binary Search | L4】Handwrite binary search code, pay attention to boundary issues; Binary search variant: similar to insertion position problem, input is in JSON format; What is the time complexity of binary search? 「ByteDance, Baidu, Meituan, Tencent」
15. 【[LC 56](https://leetcode.cn/problems/merge-intervals/) | Array, Sorting | L4】Implement the merge intervals algorithm (LeetCode 56). First, explain the idea, then write the code, write the input and output, and run it, analyze the time complexity. Additional session: Handwrite code: Merge Intervals (LeetCode 56 and its variants). 「ByteDance, Baidu, Tencent, Tencent Hunyuan, Alibaba」
16. 【[LC 162](https://leetcode.cn/problems/find-peak-element/) | Array, Binary Search | L4】Handwrite a binary search variant: Given an array, output any peak element, defined as a[x] > a[x-1] and a[x] > a[x+1], with a time complexity of O(log n). Additional session: How to quickly find a peak in an array (a peak is an element that is greater than its neighbors)? 「JD, ByteDance, Alibaba」
17. 【[LC 912](https://leetcode.cn/problems/sort-an-array/) | Array, Divide and Conquer, Bucket Sort, Counting Sort, Radix Sort, Sorting, Heap (Priority Queue), Merge Sort | L4】Handwrite merge sort code. 「Alibaba」
18. 【Sorting, Divide and Conquer, Recursion | L4】Handwrite quicksort code (in-place sorting) and analyze the time complexity. What is the principle of quicksort? How can it be implemented without recursion? Handwrite sorting code (quicksort). 「ByteDance Seed, ByteDance, Baidu, Meituan, Tencent, Alibaba」
19. 【Sorting, Hash Table, Array | L4】Handwrite code: Implement quicksort and two sum. 「Baidu」
20. 【[LC 33](https://leetcode.cn/problems/search-in-rotated-sorted-array/) | Array, Binary Search | L4】Implement Search in Rotated Sorted Array (LeetCode 33): Given a sorted array in ascending order that has been rotated at an unknown pivot, and a target value, use the binary search algorithm to search for the target value in the array, return its index, or -1 if it does not exist. Additional session: Implement LeetCode 33 (Search in Rotated Sorted Array). 「ByteDance, Baidu, Alibaba, Alibaba Tongyi」
21. 【[LC 81](https://leetcode.cn/problems/search-in-rotated-sorted-array-ii/) | Array, Binary Search | L4】Handwrite: LeetCode 81 Search in Rotated Sorted Array II. Assume the array was originally sorted in ascending order but has been rotated at an unknown pivot. Given a target value, return true if the target value exists in the array, otherwise return false. The array may contain duplicate elements. Additional session: Search in a rotated array with irregularities. 「Pinduoduo, Baidu」
22. 【[LC 378](https://leetcode.cn/problems/kth-smallest-element-in-a-sorted-matrix/) | Binary Search, Array, Matrix, Sorting, Heap (Priority Queue) | L4】Handwrite: Find the kth smallest element in a 2D sorted matrix (LeetCode 378). The time complexity should be O(n log n) (the original record did not specify the exact complexity requirement). Additional session: The kth element in a 2D sorted array. 「ByteDance, Baidu, Tencent, Alibaba」
23. 【[LC 215](https://leetcode.cn/problems/kth-largest-element-in-an-array/) | Array, Divide and Conquer, Quickselect, Sorting, Heap (Priority Queue) | L4】Handwrite code: Find the kth largest element in an unsorted array (LeetCode 215). Implement the QuickSelect algorithm and analyze the time complexity (average O(n), worst O(n^2)). Optional optimization methods include using heap sort or partial quicksort. Additionally, implement the heap sort algorithm; Find the kth largest element in an array, requiring a faster method than quicksort, using heap sort or a priority queue. 「JD, ByteDance, Baidu, Baidu Wenxin, Tencent, Alibaba, Alibaba Tongyi」
## Greedy and Two Pointers

1. 【[LC 1221](https://leetcode.cn/problems/split-a-string-in-balanced-strings/) | Greedy, String, Counting | L2】Split a Balanced String: In a balanced string, the number of 'L' and 'R' characters is the same. Given a balanced string, split it into as many balanced substrings as possible and return the maximum number of splits. 「ByteDance」
2. 【[LC 670](https://leetcode.cn/problems/maximum-swap/) | Greedy, Math | L2】Maximum Swap: Swap two digits in a positive integer to make it as large as possible. Given a positive integer, you can swap any two digits at most once, return the largest integer you can get. 「ByteDance」
3. 【[LC 31](https://leetcode.cn/problems/next-permutation/) | Array, Two Pointers | L3】Implement LeetCode 31: Next Permutation. Given an integer array (representing a number), find the next lexicographically greater permutation of the number. If no such permutation exists, rearrange the array to the smallest possible ascending order. The modification should be done in-place using only constant extra space. 「ByteDance Seed, Baidu」
4. 【[LC 167](https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/) | Array, Two Pointers, Binary Search | L3】Implement the number of pairs in a sorted array whose sum equals a given value, with a time complexity of O(n) and a space complexity of O(1). Another session supplement: Implement Two Sum II (LeetCode 167). 「Baidu, Alibaba Tongyi」
5. 【[LC 621](https://leetcode.cn/problems/task-scheduler/) | Greedy, Array, Hash Table, Counting, Sorting, Heap (Priority Queue) | L3】Implement Task Scheduler (LeetCode 621): Given a list of tasks represented by a character array and a cooling time n, each unit of time can complete one task, and the same task must be separated by at least n units of time. Find the minimum time required to complete all tasks. 「Alibaba, Alibaba Tongyi」
6. 【[LC 134](https://leetcode.cn/problems/gas-station/) | Greedy, Array | L3】Gas Station Algorithm: On a circular route, there are N gas stations. Each station has gas[i] and the cost to travel from station i to station i+1 is cost[i]. Determine which gas station to start from to complete the circuit, or return -1 if it is not possible. 「Baidu」
7. 【[LC 15](https://leetcode.cn/problems/3sum/)/[LC 27](https://leetcode.cn/problems/remove-element/)/[LC 167](https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/) | Array, Two Pointers, Sorting, Binary Search | L3】Implement the Two Pointers Algorithm: Given a sorted array, use the two pointers method to solve problems such as Two Sum, Three Sum, or Remove Element. The specific problem is not specified and needs to be implemented on-site. 「Meituan」
8. 【Sliding Window, Array | L3】Given an array, find the longest continuous subarray where each element is less than T. 「Baidu」
9. 【[LC 3](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) | Hash Table, String, Sliding Window | L3】Implement the Longest Substring Without Repeating Characters. 「ByteDance」
10. 【[LC 424](https://leetcode.cn/problems/longest-repeating-character-replacement/)/[LC 1004](https://leetcode.cn/problems/max-consecutive-ones-iii/) | Hash Table, String, Sliding Window, Array, Binary Search, Prefix Sum | L3】Given an array containing only a and b, you have m chances to replace a with b or b with a. What is the length of the longest continuous subarray of the same character after the replacements? 「Tencent」
11. 【[LC 165](https://leetcode.cn/problems/compare-version-numbers/) | Two Pointers, String | L3】Implement Compare Version Numbers. 「ByteDance」
12. 【[LC 2554](https://leetcode.cn/problems/maximum-number-of-integers-to-choose-from-a-range-i/) | Greedy, Array, Hash Table, Binary Search, Sorting | L3】Implement Maximum Number of Integers to Choose From a Range I. 「Baidu」
13. 【[LC 55](https://leetcode.cn/problems/jump-game/) | Greedy, Array, Dynamic Programming | L3】Jump Game: Given a non-negative integer array, the starting position is the first index. Each element represents the maximum jump length from that position. Determine if you can reach the last index. Variant: Implement a greedy strategy problem (Jump Game). Another session supplement: Implement the Jump Array algorithm. 「ByteDance, Baidu, Ant Group, Alibaba Tongyi」
14. 【Two Pointers, Array | L4】Given an array that first increases and then decreases, find the number of unique elements, with a constant space complexity and linear time complexity. 「Baidu」
15. 【[LC 767](https://leetcode.cn/problems/reorganize-string/) | Greedy, Hash Table, String, Counting, Sorting, Heap (Priority Queue) | L4】Given a sequence, output the adjusted sequence where the goal is to break up consecutive identical elements while keeping the original sequence as unchanged as possible. Example: 1322254 -> 1325242, 132225 -> 132522. 「Alibaba」

## Stack, Queue, and Heap

1. 【[LC 94](https://leetcode.cn/problems/binary-tree-inorder-traversal/) | Stack, Tree, Depth-First Search, Binary Tree | L3】Implement Non-Recursive Inorder Traversal of a Binary Tree. 「ByteDance, Baidu, Alibaba」
2. 【[LC 347](https://leetcode.cn/problems/top-k-frequent-elements/) | Array, Hash Table, Divide and Conquer, Bucket Sort, Counting, Quick Select, Sorting, Heap (Priority Queue) | L3】Implement Top K Frequent Elements. 「ByteDance」
3. 【[LC 227](https://leetcode.cn/problems/basic-calculator-ii/) | Stack, Math, String | L3】code: Basic Calculator II (LeetCode 227). Implement a basic calculator to evaluate the value of a simple string expression that includes non-negative integers and the operators +, -, *, and /, without parentheses. 「Alibaba」
4. 【[LC 20](https://leetcode.cn/problems/valid-parentheses/) | Stack, String | L3】Implement Valid Parentheses (LeetCode 20). 「ByteDance, Baidu, Meituan, Alibaba」
5. 【[LC 84](https://leetcode.cn/problems/largest-rectangle-in-histogram/) | Stack, Array, Monotonic Stack | L3】Largest Rectangle in Histogram (LeetCode 84). 「Baidu」
6. 【Heap (Priority Queue) | L3】Do you understand PriorityQueue? Have you used it before? 「Meituan」
7. 【Design, Linked List, Array | L3】Assume we are in a scenario with frequent insert and delete operations, such as implementing a queue or stack. Would you choose an array or a linked list? 「Meituan」
8. 【Monotonic Stack, Stack | L3】Implement a typical monotonic stack. 「Pinduoduo」
9. 【[LC 394](https://leetcode.cn/problems/decode-string/) | Stack, Recursion, String | L3】Implement String Decoding (LeetCode 394), the original record did not specify the input format and output requirements. 「Baidu, Alibaba, Alibaba Tongyi」
10. 【[LC 232](https://leetcode.cn/problems/implement-queue-using-stacks/) | Stack, Design, Queue | L3】Implement Queue: 1. Implement a queue using stacks (LeetCode 232). 2. Implement a queue (no specific method). 「ByteDance」
11. 【[LC 32](https://leetcode.cn/problems/longest-valid-parentheses/) | Stack, String, Dynamic Programming | L3】Implement two problems: Longest Valid Parentheses and Level Order Traversal of a Binary Tree. 「Meituan」
12. 【Heap (Priority Queue) | L3】What data structure is used to implement the underlying structure of a min-heap? 「Meituan」
13. 【[LC 239](https://leetcode.cn/problems/sliding-window-maximum/) | Queue, Array, Sliding Window, Monotonic Queue, Heap (Priority Queue) | L3】Sliding Window Maximum (1D), with a time complexity of O(n); some sessions require finding the k-th largest element; ACM mode, write C++ from scratch. Design how to use a heap to achieve the fastest implementation. Implement the maximum value of a queue. Another session supplement: Given a score array and a window size k, calculate the maximum and minimum values in each sliding window. 「JD, ByteDance, Baidu, Tencent, Alibaba」
14. 【[LC 150](https://leetcode.cn/problems/evaluate-reverse-polish-notation/) | Stack, Array, Math | L3】Evaluate Reverse Polish Notation. 「Baidu」
15. 【[LC 739](https://leetcode.cn/problems/daily-temperatures/) | Stack, Array, Monotonic Stack | L3】Implement the Daily Temperatures algorithm. 「ByteDance」
16. 【[LC 23](https://leetcode.cn/problems/merge-k-sorted-lists/) | Linked List, Divide and Conquer, Heap (Priority Queue), Merge Sort | L4】Merge K Sorted Lists (LeetCode 23). Use the heap (heapq) method and provide a complete implementation. Merge multiple sorted linked lists. 「ByteDance, Baidu, Tencent, Alibaba」
17. 【[LC 862](https://leetcode.cn/problems/shortest-subarray-with-sum-at-least-k/) | Queue, Array, Binary Search, Prefix Sum, Sliding Window, Monotonic Queue, Heap (Priority Queue) | L4】Shortest Subarray with Sum at Least K. 「ByteDance」
18. 【Heap (Priority Queue), Array, Sorting | L4】Given n sorted arrays of length m, find the top K largest elements (TopK). 「ByteDance」
19. 【[LC 42](https://leetcode.cn/problems/trapping-rain-water/) | Stack, Array, Two Pointers, Dynamic Programming, Monotonic Stack | L4】Implement the Trapping Rain Water algorithm (LeetCode 42). 「Baidu, Meituan, Alibaba」
20. 【[LC 853](https://leetcode.cn/problems/car-fleet/) | Stack, Array, Sorting, Monotonic Stack | L4】LeetCode 853. Car Fleet (Medium). 「ByteDance」
21. 【[LC 331](https://leetcode.cn/problems/verify-preorder-serialization-of-a-binary-tree/) | Stack, Tree, String, Binary Tree | L4】Implement: Verify Preorder Serialization of a Binary Tree. Ask about complexity and optimization methods. 「ByteDance Seed」
22. 【[LC 1776](https://leetcode.cn/problems/car-fleet-ii/) | Stack, Array, Math, Monotonic Stack, Heap (Priority Queue) | L5】LeetCode Hard 1776. Car Fleet II. 「ByteDance」
## Hashing and Sets

1. 【Design, Hash Table | L1】1. What is the difference between HashMap and Map? 2. What is the difference between Map and Set? 「Baidu」
2. 【Design, Hash Table | L2】How should the key and value of a map be designed? 「Baidu」
3. 【Hash Table, Tree, Binary Search Tree | L2】map and multimap; set and multiset 「Baidu」
4. 【[LC 1](https://leetcode.cn/problems/two-sum/) | Array, Hash Table | L2】Given an integer array `nums` and an integer target value `target`, find the two integers in the array whose sum is equal to the target, and return their array indices. Additional session: It's quite simple, LeetCode 001 Two Sum 「JD, Meituan, Tencent, Tencent Hunyuan, Alibaba」
5. 【[LC 1](https://leetcode.cn/problems/two-sum/) | Array, Hash Table | L2】Coding problem: How many pairs in an array of positive integers sum up to K? 「ByteDance」
6. 【Hash Table, String | L2】Algorithm problem: Remove duplicate strings. 「JD」
7. 【Design, Hash Table, Tree, Linked List | L2】What is the underlying data structure of HashMap? Specifically, the underlying data structures of Java HashMap and STL Map, HashTable. When does HashMap convert from a linked list to a red-black tree? Why must the array length be greater than 64? 「ByteDance, Meituan, Alibaba」
8. 【[LC 349](https://leetcode.cn/problems/intersection-of-two-arrays/)/[LC 350](https://leetcode.cn/problems/intersection-of-two-arrays-ii/) | Array, Hash Table, Two Pointers, Binary Search, Sorting | L2】Intersection of two arrays (array intersection). 「Tencent」
9. 【Hash Table, String | L2】Code: Find the string with the most duplicates and return the string and the number of duplicates. 「Baidu」
10. 【Hash Table, Design | L2】If you need to store a batch of products and determine whether they exist, which data structure should you use? 「Baidu」
11. 【[LC 560](https://leetcode.cn/problems/subarray-sum-equals-k/) | Array, Hash Table, Prefix Sum | L3】LeetCode 560. Subarray Sum Equals K. Given an integer array and an integer K, count and return the number of contiguous subarrays whose sum equals K. K can be 0. Variant: Find all subarrays that meet the condition and return their start and end positions. Example array [2,1,4,-1,5,0], K value not specified. 「ByteDance, Baidu, Ant Group, Alibaba」
12. 【[LC 974](https://leetcode.cn/problems/subarray-sums-divisible-by-k/) | Array, Hash Table, Prefix Sum | L3】LeetCode 974. Subarray Sums Divisible by K. Given an integer array and an integer K, return the number of contiguous subarrays whose sum is divisible by K. 「Tencent」
13. 【Design, Hash Table | L3】How to implement a Map? 「Tencent」
14. 【[LC 128](https://leetcode.cn/problems/longest-consecutive-sequence/) | Union-Find, Array, Hash Table | L3】Implement the longest consecutive number sequence (LeetCode 128 Longest Consecutive Sequence). 「Baidu, Tencent」
15. 【[LC 299](https://leetcode.cn/problems/bulls-and-cows/) | Hash Table, String, Counting | L3】Algorithm problem: Guess the number. 「Baidu」
16. 【Hash Table, Array | L3】How to quickly deduplicate a list if the list is very long (without changing the data format)? 「Baidu」
17. 【Hash Table, String, Counting | L4】In a big data scenario, count the number of words in a string table (split). Efficient retrieval in large-scale (millions) data. 「Pinduoduo, Alibaba」

## Mathematics and Bit Manipulation

1. 【Mathematics | L1】What is a perfect number? 「Alibaba Tongyi」
2. 【[LC 7](https://leetcode.cn/problems/reverse-integer/) | Mathematics | L1】Input 123, output 321 (integer reversal). 「ByteDance」
3. 【Recursion, Mathematics | L1】Use recursion to find the sum of numbers from 1 to n. 「JD」
4. 【Mathematics, Bit Manipulation | L2】Write a function to implement multiplication. 「JD」
5. 【[LC 191](https://leetcode.cn/problems/number-of-1-bits/) | Bit Manipulation, Divide and Conquer | L2】Given a number, return the number of 1 bits in its memory. 「Tencent」
6. 【[LC 461](https://leetcode.cn/problems/hamming-distance/) | Bit Manipulation | L2】LeetCode: Calculate the Hamming distance between two integers, prototype: `int hammingDistance(int x, int y);` 「Tencent」
7. 【[LC 384](https://leetcode.cn/problems/shuffle-an-array/) | Design, Array, Mathematics, Randomization | L2】Shuffle a deck of cards (shuffling algorithm). 「ByteDance」
8. 【Mathematics, Number Theory | L2】Write a function to find the prime factorization of k. 「Baidu」
9. 【Mathematics, Geometry | L2】Write the Euclidean distance and Manhattan distance, and compare the applicable scenarios of three vector distance algorithms. 「Alibaba Tongyi」
10. 【Mathematics, Number Theory | L2】How many zeros are in 1000!? 「Meituan」
11. 【Randomization, Mathematics | L2】Generating random numbers. 「Baidu」
12. 【Mathematics, Probability and Statistics | L2】Use the random number function `randf()` to represent probability, such as the probability of picking a number from an array being 0.5. 「ByteDance」
13. 【Randomization, Probability and Statistics | L2】After reviewing the Python `random.choices` and `random.sample` documentation, what are the differences? What are the differences in expressions from a probability perspective? 「Baidu」
14. 【Recursion, Mathematics, String | L3】NOIP1998 Popular Group First Question: Representation of powers of 2. 「ByteDance」
15. 【Bit Manipulation | L3】For a very long number with only a few bits set to 1, how can you optimize finding the positions of these 1s? The problem is transformed into finding the position of the lowest 1 bit. 「Tencent」
16. 【Geometry, Mathematics | L3】Distance from each point to a dense polyline. 「Baidu」
17. 【[LC 593](https://leetcode.cn/problems/valid-square/) | Geometry, Mathematics | L3】Write a simple hash problem, given a sequence of points, find how many squares can be matched. 「Pinduoduo」
18. 【[LC 69](https://leetcode.cn/problems/sqrtx/) | Mathematics, Binary Search | L3】Implement square root calculation. Variants: 1. Write IoU and square root to three decimal places (without using libraries); 2. Implement `sqrt(x)`, rounding down; 3. Square root of a non-negative integer (binary search); 4. Implement square root using polymorphism; 5. Implement square root; 6. Square root of a floating-point number (Newton's method/binary search), write Newton's iteration method, set the convergence threshold, and discuss the advantages of this method; 7. Calculate the square root of a number with precision 0.00001. 「ByteDance, Baidu, Tencent, Alibaba」
19. 【[LC 593](https://leetcode.cn/problems/valid-square/) | Geometry, Mathematics | L3】Code: Valid Square. 「Baidu」
20. 【Mathematics, Design | L3】Write a rational number class, implement addition, subtraction, and simplification (finding the greatest common divisor), define the numerator and denominator, and the position of function definitions. 「Meituan」
21. 【Probability, Sequence | L3】Write: M actions with N rewards, all probabilistic. Find the probability of a specified reward sequence. 「ByteDance」
22. 【[LC 50](https://leetcode.cn/problems/powx-n/) | Recursion, Mathematics | L3】Power of a floating-point number. 「Pinduoduo」
23. 【Geometry, Mathematics | L3】Determine whether a point is inside a convex polygon or a concave polygon. 「Baidu」
24. 【Mathematics, Counting, Array | L3】Given an array of prime numbers and a k, how many pairs can be chosen from the array to form a proper fraction, and how many of these pairs have a value greater than k? 「ByteDance」
25. 【Mathematics, Array, Matrix | L3】Write code: Calculate the Euclidean distance between all pairs in an m×d matrix (complexity no more than m^2). 「Tencent」
26. 【Binary Search, Mathematics | L3】Write a cube root function to find the cube root of a number with an error of 1e-5. 「ByteDance, Pinduoduo」
27. 【[LC 1823](https://leetcode.cn/problems/find-the-winner-of-the-circular-game/) | Recursion, Queue, Array, Mathematics, Simulation | L3】Ice-breaking game (Josephus problem). 「ByteDance, Baidu, Alibaba, Alibaba Tongyi」
28. 【Mathematics, Simulation | L3】How can a computer be used to calculate π, with no time complexity limit, and the loop can run up to 100 million times? 「Alibaba」
29. 【Mathematics, Simulation | L3】Find the quotient and remainder of a/b without using division or modulus, requiring two methods, one of which uses addition and subtraction to implement integer division. 「Alibaba」
30. 【[LC 470](https://leetcode.cn/problems/implement-rand10-using-rand7/) | Mathematics, Rejection Sampling, Probability and Statistics, Randomization | L3】Use `Rand7()` to implement `Rand10()` (LeetCode 470). 「ByteDance, Baidu, Alibaba, Alibaba Tongyi」
31. 【Geometry, Sorting, Mathematics | L4】Calculation of the convex hull of 3D points and the convex hull algorithm (Graham scan). 「Tencent」
32. 【Mathematics, Greedy | L4】The maximum value less than n (no original problem on LeetCode). 「ByteDance」
33. 【[LC 528](https://leetcode.cn/problems/random-pick-with-weight/) | Array, Mathematics, Binary Search, Prefix Sum, Randomization | L4】Given an array `weights` of length n, where `weights[i]` is the non-negative weight of element i. Perform a large number of sampling operations (approximately infinite) with replacement, and how can you minimize the time complexity of a single sampling operation? Implement a weighted random sampling algorithm. Additional session: Sampling by probability. Variants: 1. Implement a function that, given a `nums` array and a probability array, returns a number from `nums` based on the probability; 2. Uniform sampling from exposure probability intervals. 「ByteDance, Baidu, Tencent」
34. 【Mathematics, Dynamic Programming, Counting | L4】Given a sequence of length n, a1, a2, ..., an, we want to select a subsequence whose greatest common divisor is not 1. Find the length of the longest subsequence that can be selected, and the total number of such longest subsequences. If two subsequences have the same multiset of elements, they are considered the same, i.e., the order of elements is not considered, only the numbers and their frequencies. 「Alibaba」
35. 【[LC 1755](https://leetcode.cn/problems/closest-subsequence-sum/) | Bit Manipulation, Array, Two Pointers, Dynamic Programming, Bitmask, Sorting | L4】Closest Subsequence Sum: Given an integer array and a target value, find the sum of a subsequence that is closest to the target value. Return that sum. 「Alibaba Tongyi」
36. 【[LC 398](https://leetcode.cn/problems/random-pick-index/) | Reservoir Sampling, Hash Table, Mathematics, Randomization | L4】Longest streaming random sampling. Implement a streaming random sampling algorithm to uniformly and randomly select k samples from a data stream (reservoir sampling). 「Baidu」
37. 【[LC 553](https://leetcode.cn/problems/optimal-division/) | Array, Mathematics, Dynamic Programming | L4】Given an integer array `a`, perform floating-point division on adjacent integers in `a`, such as `a=[2,3,4]`, which is `2/3/4`. Add any number of parentheses at any position to change the precedence of the arithmetic operations, so that the value is maximized, and output the expression. 「Baidu」
## Algorithm Complexity

1. 【Binary Search Tree, Tree | L1】What is the time complexity of searching in a binary search tree? 「Baidu」
2. 【Sorting | L1】What are the sorting algorithms, and which ones are stable? 「Baidu」
3. 【Array, Linked List, Design | L1】Please explain the main differences between arrays and linked lists, as well as the scenarios they are each suitable for. 「Meituan」
4. 【Design | L2】What are the differences and applications of vector and list? 「Baidu」
5. 【Design | L2】Why does the STL vector expand by 1.5 times or 2 times? 「Baidu」
6. 【Other Algorithms | L2】Analyze the time complexity and space complexity of the given code, and describe the problem-solving approach. Specific follow-up questions: Which step exactly produces O(n^2)? How is this complexity calculated? Why is it this complexity? 「JD, ByteDance, Kuaishou, Baidu, Meituan, Alibaba, Alibaba Tongyi」
7. 【Heap (Priority Queue), Sorting | L4】How can heap sort be made stable? 「Baidu」
8. 【Other Algorithms | L4】How do you consider reducing the complexity of the code? If the data scale is very large, are there any optimization ideas? 「Baidu, Alibaba」
9. 【Sorting, Heap (Priority Queue) | L4】Is heap sort stable? 「Baidu」
10. 【Other Algorithms | L4】If the array is already sorted, can it be optimized? 「Meituan」

## Comprehensive Programming Questions

1. 【Other Algorithms | L1】What is the purpose of `if __name__ == '__main__'`? 「Alibaba」
2. 【Other Algorithms | L1】What is the difference between `i++` and `++i`? 「Baidu」
3. 【Comprehensive Programming | L1】Do you understand Python Collections? 「Meituan」
4. 【Other Algorithms | L1】Usage of `help` and `dir` in Python. 「Meituan」
5. 【Other Algorithms | L1】Are lists and tuples mutable? 「Alibaba」
6. 【Other Algorithms | L1】Do you understand the concept of friend functions? 「Tencent」
7. 【Comprehensive Programming | L1】Which deep learning frameworks (PyTorch/TensorFlow) are you proficient in? 「JD」
8. 【Other Algorithms | L1】Which member variables are shared among objects of a class? 「Baidu」
9. 【Other Algorithms | L2】What are the four types of type casting? 「Baidu」
10. 【Design | L2】Can member functions of a class be used as templates? 「Baidu」
11. 【Comprehensive Programming | L2】What are the differences between `DataLoader`, `Dataset`, and `Sample`? 「Baidu」
12. 【Comprehensive Programming | L2】Can `defer` modify the return value of a function? 「Baidu」
13. 【Comprehensive Programming | L2】What are the differences between `delete` and `delete[]`? 「Baidu」
14. 【Design, Simulation | L2】How is `make_unique` implemented? 「Baidu」
15. 【Comprehensive Programming | L2】What are the differences between numpy and arrays? What are the benefits and reasons for using numpy, and what are the advantages of numpy over Python's native lists or interfaces? 「Meituan」
16. 【Comprehensive Programming | L2】A data filtering problem using pandas. 「Baidu」
17. 【Other Algorithms | L2】What does `**` do in Python? What is `**kwargs` used for? What is the `@` character used for? 「ByteDance Seed」
18. 【Multithreading, Design, Hash Table | L2】Does Python have true multithreading? Libraries for multithreading and multiprocessing in Python; how to quickly remove duplicates from a list? How to implement multithreading in Python. 「ByteDance, Baidu, Meituan」
19. 【Design | L2】Do you know Python decorators? What is the principle behind decorators? 「ByteDance Seed, Alibaba」
20. 【Comprehensive Programming | L2】Introduce the Python interpreter; differences between loops and recursion. 「ByteDance Seed」
21. 【Comprehensive Programming | L2】How does Python read large files? 「Meituan」
22. 【Other Algorithms | L2】What is a closure in Python? What is the `with` statement, and what are its benefits? 「Tencent」
23. 【Other Algorithms | L2】Why use `view`? 「ByteDance」
24. 【Design, Simulation | L2】Name the functions for dimension transformation in PyTorch. 「JD」
25. 【Design, Other Algorithms | L2】Can `static` variables be used to achieve this? 「Baidu」
26. 【Other Algorithms | L2】If the input list may contain duplicate elements, how can you avoid duplicate solutions? 「Meituan」
27. 【Other Algorithms | L2】What is the purpose of rvalue references? 「Tencent」
28. 【Design | L2】The role of callback functions. 「Baidu」
29. 【Design | L2】Basic Q&A: Coding (how to manage complex tasks); Python (differences between Python list and tuple). 「Baidu Wenxin」
30. 【Other Algorithms | L2】How to handle exceptions if an intermediate step fails? 「Ant Group」
31. 【Concurrency, Locks | L2】How to write a pessimistic lock in code? 「ByteDance」
32. 【Design, Array, Linked List, Stack, Queue | L2】Data structures. You should know: array/linked list/stack/queue/tree/graph/heap/hash table; optional: segment tree/tree array/disjoint set/trie, etc. 「Alibaba」
33. 【Design | L2】In which scenarios would you choose an array, and in which scenarios would you choose a tree? 「Baidu」
34. 【Other Algorithms | L2】If a method extraction is only used in one scenario and will not be used now or in the future, should this method be extracted? 「Meituan」
35. 【Concurrency, Deadlock | L2】Write a multithreaded code that causes a deadlock. 「ByteDance」
36. 【Design | L2】What are the differences between deep copy and shallow copy? 「Baidu, Alibaba」
37. 【Other Algorithms | L2】Recall the top 1 text based on similarity (given built-in functions, just need to write the code according to the logic). 「Tencent」
38. 【Other Algorithms | L2】Complete types and incomplete types. 「Baidu」
39. 【Concurrency, Thread Communication | L2】Write code: two threads alternately print 0-100. 「Pinduoduo」
40. 【Concurrency, Design Patterns | L2】Implement a thread-safe singleton pattern (the constructor should be declared as private). 「Alibaba Tongyi」
41. 【Comprehensive Programming | L2】What are the specific applications of your proficient programming languages (such as Python, C++) in computer vision? 「JD」
42. 【Other Algorithms | L2】Which of the constructor, destructor, static member function, and friend function can be set as virtual? 「Baidu」
43. 【Other Algorithms | L2】What is the wild pointer problem? How to avoid it? How to detect it? 「Baidu」
44. 【Multi-Object Tracking, Data Association, Code Analysis | L3】Code analysis of deepsort. 「Tencent」
45. 【Recommendation System, MIND | L3】Explain the specific implementation of MIND. 「Alibaba」
46. 【[LC 177](https://leetcode.cn/problems/nth-highest-salary/) | Database | L3】Write an SQL query to get the Nth highest salary in the Employee table. 「Baidu」
47. 【Database | L3】Write an SQL query. 「Alibaba Tongyi」
48. 【Design | L3】Implement `std::move` using template functions and namespaces. 「Baidu」
49. 【Design, Array | L3】STL vector implementation, deleting elements, and how iterators change. Can memory space be reused when the space is contiguous? 「Baidu」
50. 【Design, Array | L3】C++ vector-related questions: 1. Usage and expansion mechanism of the vector container; 2. Why does it expand by two times each time, rather than three times or other values? 3. Differences between `emplace_back` and `push_back`. 「ByteDance, Baidu」
51. 【System Design, Code Review | L3】Design a code review system. 「Ant Group」
52. 【Design, Simulation | L3】Meeting room reservation problem: determine if a time slot can be reserved, and query the nearest available time slot. 「Tencent」
53. 【Design, Multithreading, Design Patterns, Concurrency | L3】Write a singleton pattern: eager initialization and lazy initialization; what are their differences? Additional session: write a singleton pattern (double-checked locking and static inner class). 「JD, ByteDance, Baidu」
54. 【Multi-Object Tracking, Data Association, Code Practice | L3】Code practice for data association in multi-object tracking. 「Tencent」
55. 【Other Algorithms | L3】Perfect forwarding using `std::forward`. 「Baidu」
56. 【Other Algorithms | L3】If a constant is used in many places, how do you determine if it can be merged? 「Alibaba」
57. 【Other Algorithms | L3】What happens if an exception is thrown in a destructor? 「Baidu」
58. 【Design, Tree, Ordered Set | L3】How to design a data structure that supports fast insertion and range queries? Implement it in Java and explain how to design the seat and interval. 「Baidu, Ant Group」
59. 【Design | L3】Flexible dataset abstraction? 「Alibaba」
60. 【Design, Hash Table, Tree | L3】Please introduce List, Set, and Sorted Set, and their typical application scenarios. 「Meituan」
61. 【Other Algorithms | L3】Why do generic functions also need rvalue references? 「Tencent」
62. 【Other Algorithms | L3】How to implement a stream data system that outputs tuples recursively? 「Baidu」
63. 【Other Algorithms | L3】Introduce tabu search. 「JD」
64. 【Other Algorithms | L3】Optional: KMP, Manacher, sweep line algorithm, reservoir sampling, flood fill, etc. 「Alibaba」
65. 【Other Algorithms | L3】Introduce particle swarm optimization. 「JD」
66. 【Other Algorithms | L3】How does a base class pointer find the vtable of the actual object? 「Tencent」
67. 【Concurrency, Locks | L3】Implement a read-write lock based on a mutex. 「Tencent Hunyuan」
68. 【Configuration Management, Mock | L3】Implement a configuration management module, and the backend model service can use Mock. 「Ant Group」
69. 【Simulation | L3】Implement a tournament, and print a table based on the match process. 「ByteDance Seed」
70. 【Concurrency, Counter | L3】Implement a counter that supports high concurrency (read-write lock/LongAdder/CAS spin). 「Alibaba Tongyi」
71. 【[LC 146](https://leetcode.cn/problems/lru-cache/)/[LC 460](https://leetcode.cn/problems/lfu-cache/) | Design, Hash Table, Linked List, Doubly Linked List | L4】Coding: LRU Cache. Core ideas of LRU Cache. Write LRU/LFU cache algorithms for use in large model dialogue caching and high-frequency query caching optimization scenarios. Additional session: Implement LRU Cache: 1. Both `get` and `put` should be O(1). 2. LRU with expiration time. Additional session: Write an LRU (logical storage) and identify common mistakes. What are the invariants? Additional session: Write `LRUCache`. 「MiniMax, JD, ByteDance, Tencent, Alibaba Tongyi」
72. 【Recommendation System, SIM, Performance Analysis | L4】The implementation logic of online SIM, and how to measure the time consumption. 「Alibaba」
73. 【Comprehensive Programming | L4】Create a frontend AI assistant page. 「Alibaba」
74. 【Design, Comprehensive Programming | L4】For example, a data loading scheme implemented using coroutines, you need to identify if there are any lifecycle management issues. 「Alibaba」
75. 【[LC 146](https://leetcode.cn/problems/lru-cache/) | Design, Hash Table, Linked List, Doubly Linked List | L4】Write a simple multithreaded problem (seems to be RWLock, but not sure); write an LRU cache; write a mysterious logging system, a scenario-based problem. 「ByteDance」
76. 【Inference Acceleration, Memory Access Analysis | L4】Manually calculate the memory access volume of each inference in DeepSeek V3. 「ByteDance」
77. 【Comprehensive Programming | L4】How to do path smoothing, set the objective function, calculate the smoothness formula, and define the constraints? 「Baidu」
78. 【Design | L4】Users will repeatedly adjust K; you cannot make users wait for a long time each time, so you need to optimize latency. Store the position and interval text length of each punctuation mark during preprocessing; later, directly query the length without re-traversing. 「Alibaba」
79. 【Design, Simulation, Hash Table, Sliding Window | L5】Design an algorithm to efficiently detect abnormal patterns (such as fraudulent transactions) from a large volume of transaction streams. Briefly describe your approach, the core algorithms used, and the complexity analysis. 「Ant Group」
## AI Problem Solving

**Transformer and Attention**

1. 【Transformer, Pseudocode | L2】Write pseudocode to predict the fourth token using `abc`, and tell me the feature dimensions and the number of heads. 「JD」
2. 【Transformer, Attention, Problem Solving | L3】Implement Cross Attention from scratch. 「Baidu」
3. 【Cross Attention, Model Implementation | L3】Code: MCG model, similar to cross attention. 「Baidu」
4. 【Transformer, Attention, MQA | L3】Implement MQA. 「Tencent」
5. 【Transformer, Attention, Problem Solving | L3】Write the stacked self-attention and cross-attention layers from the paper, and explain their roles. 「JD」
6. 【Transformer, Attention, MHA | L3】Write self-attention, and then directly modify it to MHA in the code. 「Alibaba Tongyi」
7. 【Transformer, MHA, Causal Mask | L4】Implement the forward pass of scaled dot-product attention with a causal mask. 「Bytedance」
8. 【Transformer, MHA, Causal Mask, Complexity | L4】Implement Causal Mask MHA and explain the computational complexity. 「Meituan」
9. 【Transformer, Decoder, Deep Learning | L4】Implement a decoder layer from scratch. 「Alibaba」
10. 【Transformer, GQA, Problem Solving, Attention, Deep Learning | L4】Write the implementation of GQA (Grouped Query Attention). 「JD, Bytedance, Baidu, Alibaba」
11. 【Transformer, Attention, Linear Attention | L4】Implement linear attention from scratch. 「Bytedance」
12. 【Transformer, Attention, MHA, MQA, GQA | L4】Implement a compatible version of MHA, MQA, and GQA, and set the parameters in the `init` method using Tongyi Wanjie data. 「Alibaba Tongyi」
13. 【Transformer, Attention, MQA, GQA | L4】Implement MQA and GQA from scratch. 「Alibaba」
14. 【Transformer, Attention, RoPE | L4】Implement MHA + RoPE from scratch. 「Bytedance」
15. 【Transformer, Attention, MHA, Problem Solving, NumPy, Mask, Self-Attention, Token Mixing, contiguous, Positional Encoding | L4】What are the core operators in the attention mechanism? Write a simple pseudocode for a Self-Attention module using PyTorch and explain the role of each operator. Additional session: Write self-attention, and then ask what the key step is in the "Attention is All You Need" paper besides the Q/K/V attention calculation. Additional session: Write the implementation of Multi-Head Self-Attention (PyTorch or TensorFlow). Additional session: Implement the multi-head attention mechanism, including softmax (and how to handle numerical overflow in softmax). Additional session: Explain the role of `contiguousO` in Multi-Head Attention. Additional session: Implement the core code of the multi-head self-attention mechanism. Additional session: Write two problems, the first one is the self-attention mechanism, and if I write MHA directly, I don't need to write the second one. Additional session: Write the attention mechanism, and explain why the scale is divided by √dk instead of dk. Additional session: Write the implementation of Multi-Head Attention (with Mask). Additional session: How is multi-head attention specifically implemented? Additional session: Implement multi-head attention. Additional session: Write the multi-head attention mechanism. Additional session: Write the code for multi-head self-attention. Additional session: Write a problem, such as writing MHA. Additional session: Write the position encoding and MHA. Additional session: Write the multi-head attention mechanism. Additional session: Implement the multi-head attention mechanism. Additional session: Write the MHA and scenario problems. Additional session: Implement multi-head self-attention. Additional session: Write the self-attention mechanism. Additional session: Implement multi-head self-attention. Additional session: Write multi-head attention. Additional session: Write MHA. Additional session: Write MHA code. Additional session: Write multi-head attention. Additional session: Write MHA. Additional session: Write MHA. Additional session: Write MHA 「JD, ByteSeed, Bytedance, Pinduoduo, Baidu, Meituan, Tencent, Tencent Hunyuan, Ant Group, Alibaba, Alibaba Tongyi」
16. 【Transformer, MLA, Problem Solving, Attention | L4】Implement MLA from scratch. 「JD, Bytedance」
17. 【Transformer, Position Embedding, RoPE, Positional Encoding | L4】Implement Rotary Position Embedding (RoPE). Additional session: Write RoPE rotation positional encoding. 「Bytedance, Meituan」
18. 【MHA, KV Cache | L4】Write MHA with KV cache. 「Baidu」
19. 【Transformer, Attention, MHA, MGA | L4】Implement the multi-head attention module (MHA) and optimize it to MGA. 「ByteSeed」
20. 【Transformer, Decoder | L4】Implement a transformer decoder from scratch. 「ByteSeed」
21. 【Transformer, Attention, Optimization | L4】Design an efficient attention implementation to reduce time/space complexity. 「Bytedance」
22. 【Transformer, Encoder, Implementation, Problem Solving | L5】Implement a Transformer and a top100 problem. Additional session: Write the Transformer encoder from scratch. Additional session: Implement the Transformer encoder. 「Pinduoduo, Baidu, Meituan, Alibaba Tongyi」

**Model Architecture and Basic Components**

1. 【MLP, PyTorch, Image | L2】Write an MLP using `torch`, and then answer how you would modify it for image data. 「Bytedance」
2. 【MLP | L2】Implement MLP from scratch. 「Bytedance」
3. 【PyTorch, Neural Network | L2】Implement a neural network using PyTorch on the screen. 「Ant Group」
4. 【ViT, Parameter Calculation | L2】Write a function to calculate the number of parameters in a ViT model, define the input (number of layers, dimensions, etc.) and output the total number of parameters. 「ByteSeed」
5. 【Mixup, Affine, RankMixer | L3】Write a simple implementation of mixup and affn, or the content of rankmixer. 「Meituan」
6. 【Binary Classification, Neural Network | L3】Write a binary classification network. 「Meituan」
7. 【Neural Network, Multi-Classification, Training | L3】Write a neural network to implement multi-classification training. 「MiniMax」
8. 【Large Language Model, Pseudocode, Model Architecture | L4】Write the structure pseudocode of DeepSeek V3. 「Bytedance」
9. 【Transformer, Attention, LoRA, MHA | L4】Implement a MultiHeadAttention, and introduce LoRA technology into the linear transformation layers of Q, K, and V. 「Tencent」
10. 【Generative Model, VQ-VAE, Pseudocode | L4】Write the pseudocode for VQ-VAE. 「Alibaba」
11. 【NumPy, Feedforward Network, Fully Connected, Activation Function, Loss Function | L4】Implement a feedforward layer of a neural network using `np`, with four fully connected layers, 2-3 activation functions, and a loss function. 「Meituan」
12. 【ResNet, PyTorch | L4】Write the PyTorch series: ResNet (deep residual network) principles and code implementation (based on PyTorch). 「Tencent」
**Activation, Normalization, and Loss Functions**

1. **Loss Function, Hinge Loss | L1** Explain hinge loss and write the formula. 「Ant Group」
2. **Math, Activation Function, Formula | L1** Write the code for sigmoid.; Additional session: Write the formula for sigmoid. 「Baidu, Alibaba」
3. **L1, L2, Regularization | L1** Introduce L1 and L2 regularization and write the formulas. 「Alibaba」
4. **Loss Function, Logistic Regression | L1** Write the loss function for logistic regression. 「Pinduoduo」
5. **Loss Function | L2** Write down four loss functions. 「Tencent」
6. **Loss Function, Cross Entropy | L2** Write the cross-entropy formula and derive it. 「Baidu」
7. **Loss Function, Cross Entropy | L2** Write the formula for the cross-entropy loss function.; Additional session: Write down the cross-entropy loss function.; Additional session: Write the code for cross-entropy loss. 「Bytedance, Tencent Mix Yuan, Alibaba」
8. **Loss Function, Python | L3** Write the Python code for 10 commonly used loss functions. 「Tencent」
9. **BatchNorm, Normalization | L3** Write down the batch cumulative mean and variance (similar to batchnorm). 「Bytedance」
10. **Deep Learning Basics, Normalization and Activation | L3** Write the code for DeepNorm. 「Tencent Mix Yuan」
11. **BCE, InfoNCE, Loss Function, Cross Entropy, Contrastive Learning, CLIP | L3** Write down the InfoNCE loss and how to compute cross-entropy, why normalization is needed, and the role of the temperature coefficient.; Additional session: Implement the InfoNCE loss (CLIP).; Additional session: Write the code for BCE and InfoNCE loss.; Additional session: Write down the InfoNCE loss? 「Alibaba, Alibaba Tongyi」
12. **Generative Model, Loss Function, VAE | L3** Write down the VAE training loss. 「Tencent Mix Yuan」
13. **RMSNorm, Layer Normalization, Batch Normalization, Normalization, Deep Learning Basics, Normalization and Activation | L3** Implement RMSNorm and explain it; implement LayerNorm and explain it; implement BatchNorm and explain it; implement a decoder block.; Additional session: Write the code for RMSNorm, LayerNorm, and BatchNorm.; Additional session: Write the code for layer normalization.; Additional session: Write a layer norm.; Additional session: Write the code for the RMSNorm layer.; Additional session: Write the code for RMSNorm. 「Bytedance, Baidu, Meituan, Alibaba」
14. **SwiGLU, Activation Function | L3** Write the code for SwiGLU. 「Bytedance, Meituan」
15. **Softmax, Online, Softmax, C++, Template, Code, Implementation, Deep Learning Basics, Formula Derivation, Numerical Stability | L3** Introduce the use and implementation of the softmax function.; Additional session: Implement the CPU C++ version of softmax, template.; Additional session: Write the code for online softmax.; Additional session: Write the code for the softmax function.; Additional session: Write the code for online softmax.; Additional session: Write the code for safe softmax.; Additional session: Write the formula for softmax. 「Bytedance, Baidu, Tencent, Ant Group, Alibaba」

**Training Optimization and Automatic Differentiation**

1. **Adam, Formula | L1** Write the formula for Adam. 「Bytedance」
2. **AdamW, Optimizer | L3** Write the code for AdamW. 「Tencent」
3. **Comprehensive Programming, Neural Network, Forward Propagation, Backward Propagation, Gradient | L3** First code: forward and backward; second code: stock price problem/LeetCode original problem.; Additional session: Write the code for a two-layer neural network, requiring self-defined parameter matrices to implement forward and backward propagation (compute gradients yourself); additional session: Write the code for a two-layer neural network, forward and backward propagation. 「Bytedance Seed, Baidu Wenxin, Alibaba」
4. **Learning Rate Scheduling, Dynamic | L3** Write the code to implement dynamic learning rate scheduling. 「Bytedance」
5. **Backward Propagation, Matrix Derivative | L3** Code: Compute the partial derivative \( \frac{\partial y}{\partial B} \) where \( y = f(C) \), \( C = AB \), \( A \) is the input, \( B \) is the parameter, \( f \) is the activation function, and \( y \) is the output. Given that the partial derivative of \( y \) with respect to \( C \) is \( P \), determine the size of the partial derivative matrix \( \frac{\partial y}{\partial B} \): \( A[m,k] \), \( B[k,n] \), \( C[m,n] \), \( P[m,n] \). 「Alibaba」
6. **Deep Learning Basics, Training Stability | L3** Write the code for knowledge distillation. 「Bytedance」
7. **Gradient Descent, Linear Regression, Training Process | L3** Implement the complete training process for linear regression using gradient descent, ensuring the loss converges. 「MiniMax」
8. **Adam, Optimizer, Bias Correction | L4** Implement the MyAdam optimizer: `MyAdam(params, lr=1e-3, betas=(0.9, 0.999), eps=1e-8)`. Methods: `step()` updates parameters using bias-corrected moments, `zero_grad()` resets all parameter gradients to zero. Constraint: Must be numerically consistent with `torch.optim.Adam`, bias correction: \( m_{\text{hat}} = \frac{m}{1 - \beta_1^t} \).; Additional session: Implement the Adam optimizer from scratch. 「Bytedance」
9. **Backward Propagation, Manual Implementation | L4** Manually implement backward propagation. 「Tencent」
10. **LoRA, Fine-tuning | L4** Write the code for LoRA, with the question link sent to your email, and the interview on two different pages. 「Alibaba Tongyi」

**Reinforcement Learning and Alignment**

1. **Reinforcement Learning, DPO, Loss Function | L3** Implement the DPO loss function: `dpo_loss(policy_chosen_logps, policy_rejected_logps, ref_chosen_logps, ref_rejected_logps, beta=0.1) -> Tensor`. Parameters: `policy_chosen_logps` (log probabilities of the chosen responses by the policy model, shape (B,)), `policy_rejected_logps` (log probabilities of the rejected responses by the policy model, shape (B,)), `ref_chosen_logps` (log probabilities of the chosen responses by the reference model, shape (B,)), `ref_rejected_logps` (log probabilities of the rejected responses by the reference model, shape (B,)), `beta` (temperature scaling factor). Return: Scalar loss. Constraint: \( L = -\log(\text{sigmoid}(\beta * ((\pi_c - \text{ref}_c) - (\pi_r - \text{ref}_r)))) \).mean().; Additional session: Explain the training loss and objective of DPO, how DPO can be improved, and the implementation of DPO loss.; Additional session: Implement the DPO loss, write as much as you can, no need to run it.; Additional session: Implement the DPO (Direct Preference Optimization) loss.; Additional session: Write the DPO loss function.; Additional session: Write the DPO loss formula. 「Bytedance Seed, Bytedance, Baidu, Tencent, Ant Group」
2. **Reinforcement Learning, DQN | L3** Write the pseudocode for DQN. 「Bytedance」
3. **RLHF, PPO, DPO, Loss Function | L3** Explain the process of RLHF and write the loss expressions for PPO and DPO. 「Alibaba Tongyi」
4. **PPO, Reinforcement Learning, Loss Function | L3** Explain the implementation details of PPO, the core idea, and the loss function. 「Bytedance」
5. **Reinforcement Learning, RLHF, Loss Function | L3** In RLHF, what are the current mainstream reinforcement learning algorithms, and write down their loss function expressions.; Additional session: In RLHF, what are the current mainstream reinforcement learning algorithms, and write down their loss function expressions? 「Tencent, Tencent Mix Yuan」
6. **GRPO, Reinforcement Learning, Code Implementation | L4** If you were to implement it in code, what is the process and principle? 「Bytedance」
7. **Reinforcement Learning, GRPO, Loss Function | L4** Write the code for GRPO loss and explain the shapes of each tensor. 「Bytedance」
8. **GRPO, Reinforcement Learning, KL Divergence, Advantage Function, Loss | L4** Share the screen and write out each step of the GRPO calculation (approximate formulas), and explain how KL divergence is computed, how the advantage function is computed, and how token-level loss is computed. 「JD」
9. **PPO, DPO, Reinforcement Learning | L4** Write the code for PPO and DPO. 「Bytedance Seed」
10. **Reinforcement Learning, PPO | L4** Implement PPO. 「Baidu, Tencent」
11. **Reinforcement Learning, Reward Model, Policy Gradient | L4** Write the code for the reward model and policy gradient update. 「Bytedance」
12. **[LC 437](https://leetcode.cn/problems/path-sum-iii/) | Tree, Depth-First Search, Binary Tree | L4** Three codes: 1. Brain teaser (specific problem not given); 2. Number of paths in a binary tree with a sum equal to the target (paths from root to leaf? or any node to any node? need to clarify); 3. GRPO pseudocode. 「Alibaba Tongyi」
13. **Reinforcement Learning, Importance Sampling | L4** Write the code for sequence importance sampling and token importance sampling. 「Baidu」
14. **DAPO, Reinforcement Learning, Loss Function, Clip, Reward Function, Advantage Function, Soft IoU | L5** Write the code for the entire DAPO process, including the reward function, group mean, advantage function, and loss, with an outer layer of dynamic sampling, and also write down how the Soft IoU is computed in my paper.; Additional session: Write the code for DAPO, didn't complete it, explained the loss calculation, and asked about the role of clip. 「JD, Bytedance」
15. **GRPO, Reinforcement Learning, Code Implementation | L5** If given a real query, how would you organize the rollout, reward, logprob, advantage, loss, and update in the code to implement the entire GRPO process? 「Bytedance」
**Machine Learning and Evaluation Metrics**

1. 【Math, Arrays | L2】Implement cosine similarity calculation manually, suitable for embedding vector retrieval scenarios (one-dimensional vector input). 「Alibaba Tongyi」
2. 【Recommendation Metrics, GAUC | L3】Code from scratch: GAUC calculation at the request level; Additional session: Write the GAUC calculation. 「ByteDance, Meituan, Alibaba」
3. 【Math | L3】Implement K-means manually. 「Alibaba」
4. 【Randomization, Design | L3】Code from scratch: Bucket sampler. 「Tencent Hunyuan」
5. 【AUC, Model Evaluation, Evaluation Metrics, Python | L4】Code from scratch: Given labels and predicted scores, implement AUC code with time complexity optimization. Additional session: Implement AUC without using numpy. Additional session: Implement AUC calculation in Python. Additional session: Implement AUC/common loss functions. Additional session: Code: Implement AUC. 「JD, ByteDance Seed, ByteDance, Baidu, Alibaba」

**Recommendation Search and Data Algorithms**

1. 【Recommendation System, Cross-Encoder, Coarse Ranking | L3】Coarse ranking: Re-score the top-100 using Cross-Encoder (more accurate but slower than Bi-Encoder). 「Baidu」
2. 【Recommendation System, FM, Implementation | L3】Implement the FM (Factorization Machine) model. 「ByteDance」
3. 【Recommendation Model, FM | L3】Implement the FM (Factorization Machine). 「ByteDance」
4. 【Recommendation Model, DIN | L4】Implement the DIN (Deep Interest Network). 「Alibaba」
5. 【Vector Retrieval, FAISS, Implementation | L4】Implement FAISS (approximate nearest neighbor search library). 「ByteDance」
6. 【Recommendation Model, MMoE | L4】Implement MMoE (Multi-gate Mixture-of-Experts). 「Baidu, Alibaba」
7. 【Heap (Priority Queue), Divide and Conquer, Sorting | L4】Top-K problem: Find the top 10 largest numbers from 100 million numbers; Implement a Top-K retrieval algorithm manually to quickly filter vector libraries, suitable for RAG recall scenarios; Aggregate shards and perform a second-stage Top-K. 「ByteDance, Tencent, Alibaba Tongyi」
8. 【Recommendation System, Multi-Objective Ranking, MMOE, PLE | L4】Specific implementation of multi-objective ranking: share-nothing, share-bottom, MMOE, PLE? 「Tencent」
9. 【Recommendation Model, DIN, Time Decay | L4】Implement a time_decay DIN (Deep Interest Network with time decay). 「Alibaba」
10. 【Recommendation System, Conditional Probability | L4】Given a user's historical behavior sequence, calculate the conditional probability of tuple pairs based on the historical behavior sequence and recommend users based on the conditional probability. 「Tencent」
11. 【Recommendation System, Hash Retrieval, Target Attention | L4】Long sequence modeling ETA / SDIM / TWIN: Engineering implementation of hash retrieval + target attention. 「ByteDance」

**Multimodal and Computer Vision**

1. 【[LC 223](https://leetcode.cn/problems/rectangle-area/) | Geometry, Math | L2】Implement rectangle area calculation (i.e., IoU calculation). 「Tencent Hunyuan」
2. 【Interpolation, Image Processing | L2】Implement interpolation algorithm manually. 「Pinduoduo」
3. 【IoU, Loss Function, Object Detection | L3】Implement IoU loss manually, ensuring it runs correctly. 「Baidu」
4. 【NMS, Object Detection, Computer Vision | L3】Implement NMS (Non-Maximum Suppression) code manually, ensuring it is correct on the first attempt. Additional session: Implement the NMS process manually. 「ByteDance, Pinduoduo, Alibaba」
5. 【ViT, Loss Function, PyTorch | L3】Implement the following manually: `import torch import torch.nn as nn class ViTCrossEntropyLoss(nn.Module):` 「Baidu」
6. 【ViT, Loss Function | L3】Implement ViT loss manually (including the attention mechanism). 「Baidu」
7. 【BEV, Grid Sampling, Multi-View Fusion | L4】Given a BEV feature map, implement a Grid Sampler to project features from surrounding views. 「ByteDance」
8. 【Image Processing, Attention, ViT | L4】Implement the specific code from image processing to attention mechanism. 「Alibaba」
9. 【Math, Geometry | L4】Implement rotated bounding box IoU. Calculate the intersection over union (IoU) of two rotated rectangles (bounding boxes). 「Tencent」

**CUDA, Triton, and High-Performance Operators**

1. 【CUDA, Vector Addition, Optimization | L2】Write the core content of a vector addition CUDA kernel. Additional session: CUDA Kernel: Implement vector addition and explain optimization strategies. 「Baidu」
2. 【[LC 26](https://leetcode.cn/problems/remove-duplicates-from-sorted-array/) | Array, Two Pointers | L2】Implement the code for LeetCode 26 (Remove Duplicates from Sorted Array) and CUDA matrix multiplication. 「Baidu」
3. 【CUDA, Reduce | L3】Implement a CUDA code for a 2D matrix, performing reduce on each row. 「Baidu」
4. 【CUDA, Prefix Sum | L3】Write a CUDA operator for prefix sum. Implement a basic version and discuss optimization methods. 「Meituan」
5. 【Quantization, Dequantization, INT8 | L3】Implement INT8 per-tensor quantization and dequantization functions. 「Tencent」
6. 【Convolution, Sliding Window | L3】Implement 2D convolution manually (do not use APIs, write the sliding window logic). 「ByteDance」
7. 【Model Parallelism, Communication Primitives | L3】Implement a simple model parallelism communication primitive manually. 「Tencent」
8. 【Quantization, Pseudo-Quantization, Training Calibration | L4】Design an 8-bit quantization algorithm, implement weight training calibration and pseudo-quantization process manually. 「ByteDance」
9. 【CUDA, GEMM | L4】Write a CUDA operator for GEMM. Implement a basic version and discuss optimization methods. 「Meituan」
10. 【CUDA, Reduce, Optimization, Warp Shuffle | L4】Write a reduce operation using blocks, and an optimized version using warp shuffle. Can it be further optimized? Additional session: Implement reduce using at least warp shuffle. Additional session: Implement reduce and its optimization. 「ByteDance, Alibaba」
11. 【CUDA, Triton, Normalization, Operator Fusion | L4】Code question: Implement a fused norm operator using CUDA or Triton. 「ByteDance」
12. 【CUDA, GEMM, Optimization | L4】Implement some optimization methods for GEMM (one thread calculates multiple values, data reuse; memory access merging; double buffer for reading and calculating; avoiding bank conflicts). 「ByteDance」
13. 【CUDA, Matrix Multiplication, Tiling | L4】Code question: Tiled matmul. 「ByteDance Seed」
14. 【CUDA, Reduce, 2D Matrix | L4】Implement a 2D large matrix reduce, reducing a (1000000, 128) matrix to a (1, 128) matrix. 「ByteDance」
15. 【Distributed Training, Gradient Sharding, Ring Communication | L4】Implement: In a multi-GPU environment, use gradient sharding and ring communication to optimize transmission efficiency. 「ByteDance」
16. 【Convolution, IM2COL, GEMM | L4】Implement convolution using IM2COL + GEMM. 「Baidu」
17. 【CUDA, Triton, Quantization, GEMM | L5】Implement a quantized GEMM operator using CUDA/Triton/Tilelang or any language I can use. 「Tencent Hunyuan」
18. 【Triton, Attention, Online Softmax, Tiling | L5】Implement a tiling and online softmax Attention kernel using Triton, complete local computations in SRAM to avoid writing intermediate matrices to HBM, and compare with standard PyTorch implementation, reducing HBM read/write by 60% when seq_len is 2048. 「Alibaba」
**AI Systems and Comprehensive Implementation**

1. 【Math | L2】Can you write the formula using numpy? 「Meituan」
2. 【Parameter Count Calculation, DeepSeek V3 | L3】Manually calculate the parameter count of DeepSeek V3 「ByteDance」
3. 【Scheduling Algorithm, Gang Scheduling | L3】Implement a simple Gang Scheduler scheduling algorithm. 「Tencent」
4. 【LLM, Inference Optimization, KVCache | L3】Manually write the implementation logic of KVCache 「Baidu」
5. 【Large Language Model, PPL, Mask, Code Correction | L3】Manually write: PPL calculation and identify issues in the mask code? 「ByteDance」
6. 【Sampling, Decoding Strategies, Large Language Model | L3】Manually write the decoding strategy for Top-k Sampling or Top-p Sampling 「Baidu」
7. 【Large Language Model, Sampling, Top-k, Normalization | L3】Manually write: Implement the simplest top-k sampling (given logits/probabilities, take top-k and re-normalize for sampling), and explain how to handle edge cases. 「Pinduoduo」
8. 【Two Pointers, String | L3】Manually write: Remove duplicate elements from a string II aicoding (build a recommendation page) 「Meituan」
9. 【Tokenizer, PyTorch | L3】Implement a Tokenizer using only basic PyTorch syntax. 「Baidu, Baidu Wenxin」
10. 【Comprehensive Programming | L4】Write the pseudocode for DeepResearch (possibly referring to a search or inference process similar to Deep Research). 「Ant Group」
11. 【HTTP Gateway, Load Balancing, KVCache, LLM Inference | L4】Implement an HTTP gateway for large model inference scenarios, supporting: intelligent routing, load balancing, and KVCache-aware scheduling. 「Ant Group」
12. 【MoE, Mixture of Experts, Parallel Processing | L4】Manually write: MoE parallel processing 「ByteDance, Alibaba Tongyi」
13. 【Comprehensive Programming | L4】The coding session involves opening a vibecoding interface to create an agent, with specific functionalities provided by the interviewer. 「Alibaba」
14. 【vllm, Inference Acceleration | L4】Manually write: vllm 「Alibaba Tongyi」
15. 【IOU, NMS, Convolution, Pooling, BN, ResNet, FCN, Multi-Head Attention | L4】Manually write: IOU, NMS, forward convolution, pooling, BN, ResNet, FCN, and multi-head attention. 「Tencent」
16. 【Pipeline Parallelism, Computation and Communication Overlap | L4】Manually write a pipeline parallelism strategy, deploying the model in layers across multiple devices, and overlapping computation and communication. 「ByteDance」
17. 【Model Design, Unified Generation and Understanding | L4】Manually write a model that unifies generation and understanding at the output end, how would you design it? 「Tencent」
18. 【KV Cache, Transformer, Inference Optimization | L4】Implement the key-value caching mechanism during inference, managing and optimizing long text generation. 「ByteDance」