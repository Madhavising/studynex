export const arraysContent = {
  theory: `
Arrays are one of the most fundamental data structures in programming.
An array is a collection of elements stored at contiguous memory locations.
They allow storing multiple elements of the same type under a single variable name.


Key Points:
1. Elements are stored sequentially in memory.
2. Indexing starts from 0.
3. Fixed size (in most languages like C/C++/Java).
4. Accessing elements is O(1) time complexity.
5. Insertion and deletion may require shifting elements.

Applications:
- Sorting and searching algorithms.
- Storing multiple items (scores, sensor readings).
- Implementing data structures like stacks, queues, heaps.
- Solving coding interview problems efficiently.
`,

  syntax: [
    {
      language: "C++",
      code: `// Declaration and initialization
int arr[5] = {1, 2, 3, 4, 5};

// Accessing elements
int first = arr[0]; // 1

// Updating elements
arr[2] = 10;`,
    },
    {
      language: "Java",
      code: `// Declaration and initialization
int[] arr = {1, 2, 3, 4, 5};

// Accessing elements
int first = arr[0]; // 1

// Updating elements
arr[2] = 10;`,
    },
    {
      language: "Python",
      code: `# Declaration and initialization
arr = [1, 2, 3, 4, 5]

# Accessing elements
first = arr[0]  # 1

# Updating elements
arr[2] = 10`,
    },
  ],

  examples: [
    {
      title: "Find Maximum Element",
      code: `int max = arr[0];
for(int i = 1; i < n; i++) {
    if(arr[i] > max) {
        max = arr[i];
    }
}`,
    },
    {
      title: "Sum of All Elements",
      code: `int sum = 0;
for(int i = 0; i < n; i++) {
    sum += arr[i];
}`,
    },
    {
      title: "Reverse an Array",
      code: `int start = 0, end = n - 1;
while(start < end) {
    int temp = arr[start];
    arr[start] = arr[end];
    arr[end] = temp;
    start++;
    end--;
}`,
    },
  ],

  questions: {
    easy: [
      {
        question: "Find maximum element",
        answer: "Iterate and keep max",
        company: ["TCS", "Wipro"],
      },
      {
        question: "Find minimum element",
        answer: "Iterate and keep min",
        company: ["Amazon", "Infosys"],
      },
      {
        question: "Sum of array elements",
        answer: "Iterate and sum",
        company: ["TCS", "Capgemini"],
      },
      {
        question: "Check if array contains duplicates",
        answer: "Use a set/hashmap",
        company: ["Infosys"],
      },
      {
        question: "Find first and last occurrence of an element",
        answer: "Linear scan",
        company: ["Wipro"],
      },
      {
        question: "Count even and odd numbers",
        answer: "Iterate and count",
        company: ["Amazon"],
      },
      {
        question: "Swap two elements",
        answer: "Use temp variable",
        company: ["TCS"],
      },
      {
        question: "Check if array is sorted",
        answer: "Iterate and compare neighbors",
        company: ["Infosys"],
      },
      {
        question: "Reverse print array",
        answer: "Loop from n-1 to 0",
        company: ["Wipro"],
      },
      {
        question: "Find average of array elements",
        answer: "Sum / n",
        company: ["Amazon"],
      },
    ],
    medium: [
      {
        question: "Rotate array by k positions",
        answer: "Use reversal algorithm",
        company: ["Infosys", "Capgemini"],
      },
      {
        question: "Move zeros to end",
        answer: "Two pointers",
        company: ["TCS", "Adobe"],
      },
      {
        question: "Subarray with given sum",
        answer: "Sliding window",
        company: ["Amazon"],
      },
      {
        question: "Find majority element",
        answer: "Boyer-Moore algorithm",
        company: ["Google"],
      },
      {
        question: "Kadane’s algorithm",
        answer: "Max contiguous sum",
        company: ["Microsoft"],
      },
      {
        question: "Merge two sorted arrays",
        answer: "Two pointers merge",
        company: ["TCS"],
      },
      {
        question: "Max circular subarray sum",
        answer: "Kadane + total sum trick",
        company: ["Amazon"],
      },
      {
        question: "Longest consecutive sequence",
        answer: "Hash set",
        company: ["Infosys"],
      },
      {
        question: "Find equilibrium index",
        answer: "Prefix sum approach",
        company: ["Capgemini"],
      },
      {
        question: "Rearrange positive & negative numbers",
        answer: "Two pointer approach",
        company: ["Adobe"],
      },
    ],
    hard: [
      {
        question: "Trapping rain water",
        answer: "Two pointers or stack",
        company: ["Amazon"],
      },
      {
        question: "Maximum sum of non-adjacent elements",
        answer: "Dynamic programming",
        company: ["TCS"],
      },
      {
        question: "Minimum swaps to sort array",
        answer: "Cycle detection",
        company: ["Google"],
      },
      {
        question: "Longest subarray with sum k",
        answer: "Hashmap prefix sum",
        company: ["Microsoft"],
      },
      {
        question: "Subarray product less than k",
        answer: "Sliding window",
        company: ["Amazon"],
      },
      {
        question: "Count inversions",
        answer: "Merge sort modification",
        company: ["Infosys"],
      },
      {
        question: "Next permutation",
        answer: "Find pivot and reverse suffix",
        company: ["Adobe"],
      },
      {
        question: "Median of two sorted arrays",
        answer: "Binary search",
        company: ["Google"],
      },
      {
        question: "Maximum circular subarray sum",
        answer: "Kadane + total sum trick",
        company: ["Capgemini"],
      },
      {
        question: "Find all subarrays with 0 sum",
        answer: "Hashmap prefix sum",
        company: ["TCS"],
      },
    ],
  },

  interviewConcepts: [
    {
      question: "What is the difference between an array and a linked list?",
      answer:
        "In an array, memory is contiguous which allows random access but resizing is costly. In a linked list, memory is scattered and nodes are connected via pointers, making insertion and deletion easier but random access slower.",
    },
    {
      question: "What is a 2D array?",
      answer:
        "A 2D array is an array of arrays. You can think of it as a matrix with rows and columns. Accessing element at row i and column j is arr[i][j].",
    },
    {
      question: "What are the time complexities for common array operations?",
      answer:
        "Access: O(1), Search: O(n), Insertion/Deletion (at front or middle): O(n), At end (if space available): O(1).",
    },
    {
      question: "What is a dynamic array?",
      answer:
        "A dynamic array automatically resizes (e.g., ArrayList in Java or vector in C++). It allocates more memory behind the scenes and copies elements when needed.",
    },
    {
      question: "How do you handle memory overflow in arrays?",
      answer:
        "Memory overflow occurs when insertion exceeds array size. We must either check bounds before inserting or use dynamic arrays which automatically resize.",
    },
    {
      question:
        "What is the difference between homogeneous and heterogeneous arrays?",
      answer:
        "Homogeneous arrays store elements of the same type. Heterogeneous arrays (like Python lists) can store different types.",
    },
    {
      question: "What is the average and worst-case search time in arrays?",
      answer:
        "Average: O(n), Worst: O(n). Arrays do not support fast search unless sorted and binary search is used.",
    },
    {
      question: "What is the advantage of arrays over pointers in C?",
      answer:
        "Arrays provide indexed access and automatic pointer arithmetic, making code cleaner and safer than raw pointers.",
    },
    {
      question:
        "What is the difference between static and dynamic memory allocation?",
      answer:
        "Static allocation is fixed at compile time (like normal arrays). Dynamic allocation uses malloc/new and can grow/shrink at runtime.",
    },
    {
      question: "When should you use arrays in interviews?",
      answer:
        "Use arrays when you need random access, contiguous memory, or when solving sorting/searching and basic algorithm problems.",
    },
  ],

  // New: Company-wise Interview Q&A
  interviewQA: [
    {
      question: "How do you find the maximum element in an unsorted array?",
      answer:
        "Iterate through the array, keep track of the maximum element found so far. Return the max at the end.",
      company: ["TCS", "Infosys", "Wipro"],
    },
    {
      question: "How to rotate an array by k positions?",
      answer:
        "Use reversal algorithm: reverse entire array, then reverse first k elements, and finally reverse remaining elements.",
      company: ["Infosys", "Capgemini"],
    },
    {
      question: "How to move all zeros to the end?",
      answer:
        "Use two pointers: one pointer iterates, another tracks next position to place non-zero elements. Swap accordingly.",
      company: ["TCS", "Adobe"],
    },
    {
      question: "Find contiguous subarray with maximum sum?",
      answer:
        "Use Kadane’s algorithm: iterate, maintain current_sum and max_sum. Reset current_sum if it goes negative.",
      company: ["Amazon", "Microsoft", "Google"],
    },
    {
      question: "Find a missing number in 1 to N array?",
      answer:
        "Use formula sum = N*(N+1)/2, then subtract sum of array elements to get missing number.",
      company: ["Amazon", "Microsoft"],
    },
    {
      question: "How to check if array is sorted?",
      answer:
        "Iterate from start to end; if any element > next element, return false. Else return true.",
      company: ["Infosys", "TCS"],
    },
  ],
};
