export const stringsContent = {
  theory: `
A string is a sequence of characters. The following facts make string an interesting data structure.

Small set of elements. Unlike normal array, strings typically have smaller set of items. For example, lowercase English alphabet has only 26 characters. ASCII has only 256 characters.
Strings are immutable in programming languages like Java, Python, JavaScript and C#.
Many String Problems can optimized using the fact that the character set size is small. For example sorting can be done faster, counting frequencies of items is faster and many interesting interview questions are based on this.

Key Points:
1. A string is a sequence of characters.
2. Strings are immutable in many languages (Java, Python).
3. Indexing starts from 0.
4. Length of string can be found using built-in methods.
5. String operations include comparison, concatenation, slicing, searching.

Applications:
- Text processing and validation.
- Pattern matching and searching.
- Input parsing.
- Solving coding interview problems.
`,

  syntax: [
    {
      language: "C++",
      code: `#include <string>
using namespace std;

// Declaration
string s = "Hello";

// Accessing characters
char ch = s[0]; // 'H'

// Concatenation
string s2 = s + " World";

// Length
int len = s.length();`,
    },
    {
      language: "Java",
      code: `// Declaration
String s = "Hello";

// Accessing characters
char ch = s.charAt(0); // 'H'

// Concatenation
String s2 = s + " World";

// Length
int len = s.length();`,
    },
    {
      language: "Python",
      code: `# Declaration
s = "Hello"

# Accessing characters
ch = s[0]  # 'H'

# Concatenation
s2 = s + " World"

# Length
length = len(s)`,
    },
  ],

  examples: [
    {
      title: "Reverse a String",
      code: `string rev = "";
for(int i = s.length()-1; i >= 0; i--) {
    rev += s[i];
}`,
    },
    {
      title: "Check Palindrome",
      code: `int start = 0, end = s.length()-1;
while(start < end) {
    if(s[start] != s[end]) return false;
    start++;
    end--;
}
return true;`,
    },
    {
      title: "Count Vowels",
      code: `int count = 0;
for(char c : s) {
    if(c=='a'||c=='e'||c=='i'||c=='o'||c=='u')
        count++;
}`,
    },
  ],

  questions: {
    easy: [
      {
        question: "Reverse a string",
        answer: "Loop from end to start",
        company: ["TCS", "Wipro"],
      },
      {
        question: "Check palindrome",
        answer: "Two pointer approach",
        company: ["Infosys"],
      },
      {
        question: "Count vowels",
        answer: "Iterate and check vowels",
        company: ["Amazon"],
      },
      {
        question: "Find string length",
        answer: "Use length method",
        company: ["Capgemini"],
      },
      {
        question: "Convert to uppercase",
        answer: "Built-in function",
        company: ["TCS"],
      },
      {
        question: "Count characters",
        answer: "Use hashmap",
        company: ["Wipro"],
      },
      {
        question: "Compare two strings",
        answer: "Use equals/compare method",
        company: ["Infosys"],
      },
      {
        question: "Remove spaces",
        answer: "Replace or loop",
        company: ["Amazon"],
      },
      {
        question: "Find first occurrence",
        answer: "Linear scan",
        company: ["TCS"],
      },
      {
        question: "Check anagram (basic)",
        answer: "Sort and compare",
        company: ["Wipro"],
      },
    ],
    medium: [
      {
        question: "Check anagram",
        answer: "Frequency count",
        company: ["Amazon"],
      },
      {
        question: "Longest word in sentence",
        answer: "Split and compare lengths",
        company: ["Infosys"],
      },
      {
        question: "Remove duplicate characters",
        answer: "Use set",
        company: ["TCS"],
      },
      {
        question: "Reverse words in sentence",
        answer: "Split, reverse, join",
        company: ["Capgemini"],
      },
      { question: "Count words", answer: "Split by space", company: ["Wipro"] },
      {
        question: "Check rotation of string",
        answer: "s1+s1 contains s2",
        company: ["Adobe"],
      },
      {
        question: "Find longest substring without repeating chars",
        answer: "Sliding window",
        company: ["Amazon"],
      },
      { question: "Valid parentheses", answer: "Stack", company: ["Google"] },
      {
        question: "String compression",
        answer: "Count consecutive chars",
        company: ["Microsoft"],
      },
      {
        question: "Replace characters",
        answer: "Loop and condition",
        company: ["TCS"],
      },
    ],
    hard: [
      {
        question: "KMP pattern matching",
        answer: "LPS array",
        company: ["Google"],
      },
      {
        question: "Rabin-Karp algorithm",
        answer: "Rolling hash",
        company: ["Amazon"],
      },
      {
        question: "Longest palindromic substring",
        answer: "Expand around center",
        company: ["Microsoft"],
      },
      {
        question: "Minimum window substring",
        answer: "Sliding window + hashmap",
        company: ["Amazon"],
      },
      {
        question: "Wildcard pattern matching",
        answer: "Dynamic programming",
        company: ["Adobe"],
      },
      { question: "Edit distance", answer: "DP matrix", company: ["Google"] },
      {
        question: "String permutations",
        answer: "Backtracking",
        company: ["Infosys"],
      },
      {
        question: "Substring search",
        answer: "KMP / brute force",
        company: ["TCS"],
      },
      {
        question: "Group anagrams",
        answer: "Hashmap with sorted key",
        company: ["Amazon"],
      },
      {
        question: "Lexicographically smallest string",
        answer: "Greedy approach",
        company: ["Microsoft"],
      },
    ],
  },

  interviewConcepts: [
    {
      question: "What is string immutability?",
      answer:
        "Once a string is created, it cannot be modified. Any change creates a new string object (Java, Python).",
    },
    {
      question: "Difference between String and StringBuilder (Java)?",
      answer:
        "String is immutable, StringBuilder is mutable and faster for frequent modifications.",
    },
    {
      question: "What is an anagram?",
      answer:
        "Two strings are anagrams if they contain the same characters with the same frequency but in different order.",
    },
    {
      question: "What is substring?",
      answer:
        "A substring is a continuous sequence of characters within a string.",
    },
    {
      question: "Time complexity of string comparison?",
      answer: "O(n) where n is length of the string.",
    },
    {
      question: "How strings are stored in memory?",
      answer: "As an array of characters with a reference to starting address.",
    },
    {
      question: "Why strings are important in interviews?",
      answer:
        "Most real-world problems involve text processing, validations, and pattern matching.",
    },
    {
      question: "What is lexicographical order?",
      answer: "Dictionary-like order based on character ASCII values.",
    },
    {
      question: "Difference between substring and subsequence?",
      answer:
        "Substring is continuous, subsequence is not necessarily continuous.",
    },
    {
      question: "When to use StringBuilder?",
      answer: "When frequent concatenation or modification is required.",
    },
  ],

  interviewQA: [
    {
      question: "How do you reverse a string?",
      answer:
        "Traverse from the last index to the first and build a new string.",
      company: ["TCS", "Infosys"],
    },
    {
      question: "How to check palindrome?",
      answer:
        "Use two pointers from start and end, compare characters until they meet.",
      company: ["Amazon", "Wipro"],
    },
    {
      question: "How to check anagram?",
      answer:
        "Count character frequencies using hashmap and compare both strings.",
      company: ["Google", "Microsoft"],
    },
    {
      question: "How to find longest substring without repeating characters?",
      answer: "Use sliding window with a set or hashmap to track characters.",
      company: ["Amazon"],
    },
    {
      question: "Why String is immutable in Java?",
      answer: "For security, thread safety, caching, and memory optimization.",
      company: ["Infosys", "TCS"],
    },
  ],
};
