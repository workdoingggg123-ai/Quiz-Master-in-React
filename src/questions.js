export default function CreateQuestions() {
  const categories = [
    {
      id: 1,
      name: "JavaScript",
      questions: [
        {
          id: 1,
          question: "Which keyword declares a block-scoped variable?",
          options: ["var", "let", "function", "this"],
          answer: "let",
          level: "Easy"
        },
        {
          id: 2,
          question: "Which method converts JSON into a JavaScript object?",
          options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
          answer: "JSON.parse()",
          level: "Easy"
        },
        {
          id: 3,
          question: "What does typeof null return?",
          options: ["null", "undefined", "object", "boolean"],
          answer: "object",
          level: "Easy"
        },
        {
          id: 4,
          question: "Which array method creates a new array by transforming elements?",
          options: ["forEach()", "map()", "find()", "push()"],
          answer: "map()",
          level: "Easy"
        },
        {
          id: 5,
          question: "Which keyword is used to create a Promise?",
          options: ["async", "await", "new", "promise"],
          answer: "new",
          level: "Medium"
        },
        {
          id: 6,
          question: "What does === check?",
          options: ["Value only", "Type only", "Value and type", "Reference only"],
          answer: "Value and type",
          level: "Medium"
        },
        {
          id: 7,
          question: "Which method creates a new array containing elements that pass a condition?",
          options: ["map()", "filter()", "reduce()", "sort()"],
          answer: "filter()",
          level: "Medium"
        },
        {
          id: 8,
          question: "What is a closure in JavaScript?",
          options: [
            "A loop",
            "A function with access to its outer scope",
            "An object method",
            "A Promise"
          ],
          answer: "A function with access to its outer scope",
          level: "Hard"
        },
        {
          id: 9,
          question: "Which method binds a function to a specific this value?",
          options: ["call()", "bind()", "apply()", "All of these"],
          answer: "bind()",
          level: "Medium"
        },
        {
          id: 10,
          question: "Which queue is used for Promise callbacks?",
          options: ["Call stack", "Task queue", "Microtask queue", "Render queue"],
          answer: "Microtask queue",
          level: "Hard"
        }
      ]
    },

    {
      id: 2,
      name: "React",
      questions: [
        {
          id: 1,
          question: "Which hook manages state in a functional component?",
          options: ["useEffect", "useState", "useRef", "useMemo"],
          answer: "useState",
          level: "Easy"
        },
        {
          id: 2,
          question: "What is JSX?",
          options: [
            "A database",
            "A JavaScript syntax extension",
            "A CSS framework",
            "A browser API"
          ],
          answer: "A JavaScript syntax extension",
          level: "Easy"
        },
        {
          id: 3,
          question: "How do you pass data from parent to child?",
          options: ["State", "Props", "Redux only", "Events only"],
          answer: "Props",
          level: "Easy"
        },
        {
          id: 4,
          question: "Which hook handles side effects?",
          options: ["useState", "useEffect", "useContext", "useId"],
          answer: "useEffect",
          level: "Easy"
        },
        {
          id: 5,
          question: "Why are keys used when rendering lists?",
          options: [
            "For styling",
            "To identify elements between renders",
            "To create components",
            "To store state"
          ],
          answer: "To identify elements between renders",
          level: "Medium"
        },
        {
          id: 6,
          question: "Which hook accesses context values?",
          options: ["useRef", "useMemo", "useContext", "useCallback"],
          answer: "useContext",
          level: "Medium"
        },
        {
          id: 7,
          question: "What does useRef return?",
          options: [
            "An array",
            "A mutable ref object",
            "A Promise",
            "A component"
          ],
          answer: "A mutable ref object",
          level: "Medium"
        },
        {
          id: 8,
          question: "What is a controlled input?",
          options: [
            "An input managed by React state",
            "An input managed only by CSS",
            "An input without a value",
            "An input that cannot change"
          ],
          answer: "An input managed by React state",
          level: "Medium"
        },
        {
          id: 9,
          question: "Which hook memoizes a calculated value?",
          options: ["useEffect", "useMemo", "useState", "useRef"],
          answer: "useMemo",
          level: "Hard"
        },
        {
          id: 10,
          question: "What is the virtual DOM?",
          options: [
            "A browser database",
            "A lightweight representation of the UI",
            "A CSS file",
            "A JavaScript compiler"
          ],
          answer: "A lightweight representation of the UI",
          level: "Hard"
        }
      ]
    },

    {
      id: 3,
      name: "Python",
      questions: [
        {
          id: 1,
          question: "Which symbol is used for comments in Python?",
          options: ["//", "#", "/*", "--"],
          answer: "#",
          level: "Easy"
        },
        {
          id: 2,
          question: "Which data type stores key-value pairs?",
          options: ["List", "Tuple", "Dictionary", "Set"],
          answer: "Dictionary",
          level: "Easy"
        },
        {
          id: 3,
          question: "Which keyword defines a function?",
          options: ["function", "define", "def", "fun"],
          answer: "def",
          level: "Easy"
        },
        {
          id: 4,
          question: "Which collection is ordered and mutable?",
          options: ["Tuple", "List", "Set", "String"],
          answer: "List",
          level: "Easy"
        },
        {
          id: 5,
          question: "What does len() return?",
          options: ["Data type", "Length", "Memory size", "Index"],
          answer: "Length",
          level: "Easy"
        },
        {
          id: 6,
          question: "Which keyword handles exceptions?",
          options: ["catch", "error", "try", "handle"],
          answer: "try",
          level: "Medium"
        },
        {
          id: 7,
          question: "Which operator performs floor division?",
          options: ["/", "//", "%", "**"],
          answer: "//",
          level: "Medium"
        },
        {
          id: 8,
          question: "What does lambda create?",
          options: [
            "A class",
            "An anonymous function",
            "A loop",
            "A module"
          ],
          answer: "An anonymous function",
          level: "Medium"
        },
        {
          id: 9,
          question: "Which keyword is used to create a generator?",
          options: ["return", "yield", "async", "break"],
          answer: "yield",
          level: "Hard"
        },
        {
          id: 10,
          question: "What is the output of bool([])?",
          options: ["True", "False", "None", "Error"],
          answer: "False",
          level: "Medium"
        }
      ]
    },

    {
      id: 4,
      name: "Database & SQL",
      questions: [
        {
          id: 1,
          question: "What does SQL stand for?",
          options: [
            "Structured Query Language",
            "Simple Query Logic",
            "System Query Language",
            "Standard Question Language"
          ],
          answer: "Structured Query Language",
          level: "Easy"
        },
        {
          id: 2,
          question: "Which SQL command retrieves data?",
          options: ["GET", "SELECT", "FETCH", "OPEN"],
          answer: "SELECT",
          level: "Easy"
        },
        {
          id: 3,
          question: "Which key uniquely identifies a row?",
          options: ["Foreign key", "Primary key", "Candidate key", "Composite key"],
          answer: "Primary key",
          level: "Easy"
        },
        {
          id: 4,
          question: "Which command removes a table?",
          options: ["DELETE", "REMOVE", "DROP", "CLEAR"],
          answer: "DROP",
          level: "Medium"
        },
        {
          id: 5,
          question: "What does a foreign key reference?",
          options: [
            "A CSS class",
            "A key in another or the same table",
            "A database name",
            "A SQL function"
          ],
          answer: "A key in another or the same table",
          level: "Medium"
        },
        {
          id: 6,
          question: "Which clause filters grouped records?",
          options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"],
          answer: "HAVING",
          level: "Medium"
        },
        {
          id: 7,
          question: "Which normal form removes partial dependencies?",
          options: ["1NF", "2NF", "3NF", "BCNF"],
          answer: "2NF",
          level: "Medium"
        },
        {
          id: 8,
          question: "Which JOIN returns matching rows from both tables?",
          options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "CROSS JOIN"],
          answer: "INNER JOIN",
          level: "Medium"
        },
        {
          id: 9,
          question: "Which function counts rows?",
          options: ["SUM()", "COUNT()", "TOTAL()", "NUMBER()"],
          answer: "COUNT()",
          level: "Easy"
        },
        {
          id: 10,
          question: "What does ACID describe?",
          options: [
            "Database transaction properties",
            "SQL data types",
            "Database indexes",
            "Table relationships"
          ],
          answer: "Database transaction properties",
          level: "Hard"
        }
      ]
    },

    {
      id: 5,
      name: "Data Structures & Algorithms",
      questions: [
        {
          id: 1,
          question: "Which data structure follows LIFO?",
          options: ["Queue", "Stack", "Tree", "Graph"],
          answer: "Stack",
          level: "Easy"
        },
        {
          id: 2,
          question: "Which data structure follows FIFO?",
          options: ["Stack", "Queue", "Heap", "Tree"],
          answer: "Queue",
          level: "Easy"
        },
        {
          id: 3,
          question: "What is the average time complexity of binary search?",
          options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
          answer: "O(log n)",
          level: "Medium"
        },
        {
          id: 4,
          question: "Which traversal visits the root first?",
          options: ["Inorder", "Postorder", "Preorder", "Level order"],
          answer: "Preorder",
          level: "Medium"
        },
        {
          id: 5,
          question: "Which data structure uses nodes and edges?",
          options: ["Array", "Graph", "Stack", "Queue"],
          answer: "Graph",
          level: "Easy"
        },
        {
          id: 6,
          question: "What is the worst-case time complexity of linear search?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          answer: "O(n)",
          level: "Easy"
        },
        {
          id: 7,
          question: "Which sorting algorithm repeatedly selects the minimum element?",
          options: ["Merge sort", "Quick sort", "Selection sort", "Bubble sort"],
          answer: "Selection sort",
          level: "Medium"
        },
        {
          id: 8,
          question: "Which data structure is commonly used in BFS?",
          options: ["Stack", "Queue", "Heap", "Hash table"],
          answer: "Queue",
          level: "Medium"
        },
        {
          id: 9,
          question: "What is the average lookup time in a hash table?",
          options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
          answer: "O(1)",
          level: "Hard"
        },
        {
          id: 10,
          question: "Which algorithm uses divide and conquer?",
          options: ["Linear search", "Merge sort", "Bubble sort", "Selection sort"],
          answer: "Merge sort",
          level: "Medium"
        }
      ]
    },

    {
      id: 6,
      name: "General Computer Science",
      questions: [
        {
          id: 1,
          question: "What does CPU stand for?",
          options: [
            "Central Processing Unit",
            "Computer Power Unit",
            "Central Program Utility",
            "Core Processing User"
          ],
          answer: "Central Processing Unit",
          level: "Easy"
        },
        {
          id: 2,
          question: "Which number system uses base 2?",
          options: ["Decimal", "Octal", "Binary", "Hexadecimal"],
          answer: "Binary",
          level: "Easy"
        },
        {
          id: 3,
          question: "Which component temporarily stores data for active programs?",
          options: ["SSD", "RAM", "ROM", "GPU"],
          answer: "RAM",
          level: "Easy"
        },
        {
          id: 4,
          question: "What does HTTP stand for?",
          options: [
            "Hypertext Transfer Protocol",
            "High Text Transmission Program",
            "Hyper Transfer Text Process",
            "Host Transfer Protocol"
          ],
          answer: "Hypertext Transfer Protocol",
          level: "Easy"
        },
        {
          id: 5,
          question: "Which protocol is commonly used to securely browse websites?",
          options: ["FTP", "HTTP", "HTTPS", "SMTP"],
          answer: "HTTPS",
          level: "Easy"
        },
        {
          id: 6,
          question: "What is an operating system?",
          options: [
            "A programming language",
            "Software that manages computer resources",
            "A database",
            "A web browser"
          ],
          answer: "Software that manages computer resources",
          level: "Medium"
        },
        {
          id: 7,
          question: "Which part of the CPU performs arithmetic and logic operations?",
          options: ["Control Unit", "ALU", "Cache", "Register"],
          answer: "ALU",
          level: "Medium"
        },
        {
          id: 8,
          question: "What does API stand for?",
          options: [
            "Application Programming Interface",
            "Advanced Program Internet",
            "Application Process Integration",
            "Automated Programming Instruction"
          ],
          answer: "Application Programming Interface",
          level: "Medium"
        },
        {
          id: 9,
          question: "Which Git command creates a local copy of a remote repository?",
          options: ["git push", "git commit", "git clone", "git merge"],
          answer: "git clone",
          level: "Easy"
        },
        {
          id: 10,
          question: "Which architecture separates frontend and backend responsibilities?",
          options: [
            "Client-server architecture",
            "Single-thread architecture",
            "Binary architecture",
            "Flat-file architecture"
          ],
          answer: "Client-server architecture",
          level: "Medium"
        }
      ]
    }
  ];

  return categories;
}