export const linkedListContent = {
  definition: `
A Linked List is a linear data structure where elements (called nodes) are stored in non-contiguous memory locations.
Each node contains two parts:
1. Data – the value stored in the node
2. Next – a reference (pointer) to the next node in the list
`,

  theory: `
  A Linked List is a linear data structure where elements (called nodes) are stored in non-contiguous memory locations.
Each node contains two parts:
1. Data – the value stored in the node
2. Next – a reference (pointer) to the next node in the list

Key Points:
1. Elements are not stored sequentially in memory.
2. Each node contains data and a pointer to the next node.
3. Dynamic size (can grow or shrink at runtime).
4. No direct access using index (no random access).
5. Insertion and deletion are efficient compared to arrays.

Types of Linked List:
- Singly Linked List
- Doubly Linked List
- Circular Linked List

Applications:
- Dynamic memory allocation.
- Implementation of stacks, queues, and graphs.
- Undo/Redo operations.
- Music playlist navigation.
- Efficient insertion and deletion operations.
`,

  syntax: [
    {
      language: "C++",
      code: `// Node structure
struct Node {
    int data;
    Node* next;
};

// Creating a node
Node* head = new Node();
head->data = 10;
head->next = NULL;`,
    },
    {
      language: "Java",
      code: `// Node class
class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}

// Creating a node
Node head = new Node(10);`,
    },
    {
      language: "Python",
      code: `# Node class
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

# Creating a node
head = Node(10)`,
    },
  ],

  examples: [
    {
      title: "Traverse a Linked List",
      code: `Node* temp = head;
while(temp != NULL) {
    cout << temp->data << " ";
    temp = temp->next;
}`,
    },
    {
      title: "Insert at Beginning",
      code: `Node* newNode = new Node();
newNode->data = 5;
newNode->next = head;
head = newNode;`,
    },
    {
      title: "Delete First Node",
      code: `if(head != NULL) {
    Node* temp = head;
    head = head->next;
    delete temp;
}`,
    },
  ],

  questions: {
    easy: [
      { question: "What is a linked list?", answer: "Collection of nodes connected by pointers", company: ["TCS", "Infosys"] },
      { question: "Traverse a linked list", answer: "Use a temp pointer", company: ["Wipro"] },
      { question: "Insert at beginning", answer: "Change head pointer", company: ["TCS"] },
      { question: "Insert at end", answer: "Traverse till last node", company: ["Capgemini"] },
      { question: "Delete first node", answer: "Move head to next", company: ["Infosys"] },
      { question: "Count nodes", answer: "Traverse and increment counter", company: ["Amazon"] },
      { question: "Search an element", answer: "Linear traversal", company: ["Wipro"] },
      { question: "Find length", answer: "Maintain count variable", company: ["TCS"] },
      { question: "Print in reverse", answer: "Use recursion or stack", company: ["Infosys"] },
      { question: "Detect empty list", answer: "Check if head is NULL", company: ["Capgemini"] },
    ],
    medium: [
      { question: "Reverse a linked list", answer: "Iterative pointer reversal", company: ["TCS", "Amazon"] },
      { question: "Detect loop", answer: "Floyd’s Cycle Detection", company: ["Infosys"] },
      { question: "Find middle element", answer: "Slow and fast pointers", company: ["Amazon"] },
      { question: "Remove duplicates", answer: "Hashing or pointer comparison", company: ["Wipro"] },
      { question: "Check palindrome", answer: "Reverse second half", company: ["Microsoft"] },
      { question: "Nth node from end", answer: "Two pointer approach", company: ["TCS"] },
      { question: "Merge two sorted lists", answer: "Pointer merge", company: ["Amazon"] },
      { question: "Delete node without head", answer: "Copy next node data", company: ["Google"] },
      { question: "Intersection point", answer: "Difference in length", company: ["Adobe"] },
      { question: "Segregate even & odd nodes", answer: "Rearrange pointers", company: ["Capgemini"] },
    ],
    hard: [
      { question: "Clone linked list with random pointer", answer: "Hashmap / node weaving", company: ["Amazon"] },
      { question: "Flatten a linked list", answer: "Merge using recursion", company: ["Google"] },
      { question: "LRU Cache implementation", answer: "DLL + HashMap", company: ["Microsoft"] },
      { question: "Reverse in groups of k", answer: "Recursion / iteration", company: ["Amazon"] },
      { question: "Detect & remove loop", answer: "Floyd’s algorithm", company: ["TCS"] },
      { question: "Add two numbers as linked list", answer: "Carry-based addition", company: ["Infosys"] },
      { question: "Sort linked list", answer: "Merge sort", company: ["Google"] },
      { question: "Split circular linked list", answer: "Fast & slow pointer", company: ["Adobe"] },
      { question: "Rotate linked list", answer: "Make circular & break", company: ["Amazon"] },
      { question: "Zig-zag rearrangement", answer: "Alternate merge", company: ["Microsoft"] },
    ],
  },

  interviewConcepts: [
    {
      question: "Why linked list over array?",
      answer:
        "Linked lists allow dynamic size and efficient insertion/deletion without shifting elements.",
    },
    {
      question: "Why random access is not possible?",
      answer:
        "Nodes are not stored contiguously, so traversal is required.",
    },
    {
      question: "Difference between singly and doubly linked list?",
      answer:
        "Singly has one pointer (next), doubly has two pointers (prev and next).",
    },
    {
      question: "What is circular linked list?",
      answer:
        "Last node points back to the head instead of NULL.",
    },
    {
      question: "Time complexity of insertion?",
      answer:
        "O(1) at beginning, O(n) at end.",
    },
    {
      question: "How is memory allocated?",
      answer:
        "Dynamically at runtime using heap memory.",
    },
    {
      question: "What is a node?",
      answer:
        "A node is the basic unit containing data and pointer(s).",
    },
    {
      question: "Can linked list store duplicate values?",
      answer:
        "Yes, linked lists allow duplicate elements.",
    },
    {
      question: "Where are linked lists used in real life?",
      answer:
        "Music playlists, image galleries, browser navigation.",
    },
    {
      question: "Is linked list better than array?",
      answer:
        "Depends on use case. Linked list is better for dynamic operations.",
    },
  ],

  interviewQA: [
    {
      question: "How do you reverse a linked list?",
      answer:
        "Maintain three pointers: prev, current, next and reverse links.",
      company: ["Amazon", "TCS"],
    },
    {
      question: "How to detect a loop?",
      answer:
        "Use slow and fast pointers (Floyd’s cycle detection).",
      company: ["Infosys", "Google"],
    },
    {
      question: "Find middle of linked list?",
      answer:
        "Move slow pointer by 1 and fast pointer by 2.",
      company: ["Amazon", "Microsoft"],
    },
    {
      question: "Why insertion is faster than arrays?",
      answer:
        "No shifting of elements required, only pointer updates.",
      company: ["TCS", "Wipro"],
    },
    {
      question: "What is LRU cache?",
      answer:
        "A cache replacement policy implemented using DLL and HashMap.",
      company: ["Amazon", "Microsoft"],
    },
  ],
};
