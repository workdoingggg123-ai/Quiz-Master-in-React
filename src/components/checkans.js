function checkans(params) {
  const answers = {
  JavaScript: [
    {
      answer: "let",
      explanation: "The let keyword is used to declare variables that are limited to the block in which they are defined. Unlike var, let cannot be accessed outside its block scope. It also allows reassignment, making it useful when a variable's value needs to change during program execution."
    },
    {
      answer: "JSON.parse()",
      explanation: "JSON.parse() converts a JSON-formatted string into a JavaScript object or value. It is commonly used when receiving JSON data from APIs or reading stored JSON data. After parsing, you can access its properties like a normal JavaScript object."
    },
    {
      answer: "object",
      explanation: "In JavaScript, typeof null returns 'object'. This is a historical behavior in JavaScript that has been preserved for compatibility. Although null represents the intentional absence of a value, JavaScript still reports its type as object."
    },
    {
      answer: "map()",
      explanation: "The map() method creates a new array by applying a callback function to every element of the original array. It does not modify the original array. It is especially useful when transforming data, such as extracting names or calculating values from an array of objects."
    },
    {
      answer: "new",
      explanation: "The new keyword is used with the Promise constructor to create a new Promise object. A Promise represents the eventual completion or failure of an asynchronous operation. It can be in one of three states: pending, fulfilled, or rejected."
    },
    {
      answer: "Value and type",
      explanation: "The strict equality operator (===) compares two values without performing automatic type conversion. Both the value and data type must match for the result to be true. For example, 5 === '5' returns false because one is a number and the other is a string."
    },
    {
      answer: "filter()",
      explanation: "The filter() method creates a new array containing only the elements that satisfy a given condition. It executes a callback function for each element and keeps elements for which the callback returns true. It is commonly used for searching and filtering data."
    },
    {
      answer: "A function with access to its outer scope",
      explanation: "A closure occurs when a function remembers and retains access to variables from its outer lexical scope, even after the outer function has finished executing. Closures are useful for data privacy, maintaining state, and creating function factories."
    },
    {
      answer: "bind()",
      explanation: "The bind() method creates a new function with a permanently assigned this value. Unlike call() and apply(), it does not immediately execute the function. Instead, it returns a new function that can be called later with the specified context."
    },
    {
      answer: "Microtask queue",
      explanation: "Promise callbacks, such as those registered using then(), catch(), and finally(), are scheduled in the microtask queue. The JavaScript event loop processes microtasks after the current synchronous execution finishes and before moving to the next task in the task queue."
    }
  ],

  React: [
    {
      answer: "useState",
      explanation: "useState is a React Hook used to add state to functional components. It returns an array containing the current state value and a setter function. When the setter updates the state, React schedules a re-render so the UI can display the updated information."
    },
    {
      answer: "A JavaScript syntax extension",
      explanation: "JSX stands for JavaScript XML. It is a syntax extension that allows developers to write HTML-like structures inside JavaScript code. React uses JSX to describe UI elements, and build tools transform JSX into JavaScript that React can understand."
    },
    {
      answer: "Props",
      explanation: "Props are used to pass data from a parent component to a child component in React. They make components reusable and allow different components to share information. Props are read-only, meaning a child component should not directly modify the props it receives."
    },
    {
      answer: "useEffect",
      explanation: "useEffect is a React Hook used to synchronize components with external systems and handle side effects. Common examples include API requests, event listeners, timers, and subscriptions. Its dependency array controls when the effect runs, and it can return a cleanup function."
    },
    {
      answer: "To identify elements between renders",
      explanation: "Keys help React identify individual elements when rendering lists. They allow React to determine which items were added, removed, or updated between renders. Using unique and stable keys improves reconciliation and prevents unexpected UI behavior."
    },
    {
      answer: "useContext",
      explanation: "useContext is a React Hook that allows components to access values from a context without passing props through every intermediate component. It is useful for sharing information such as themes, authentication data, and language preferences across multiple components."
    },
    {
      answer: "A mutable ref object",
      explanation: "useRef returns a mutable object containing a current property. The object persists between component renders, and changing its current value does not trigger a re-render. It is commonly used to access DOM elements or store values that do not need to update the UI."
    },
    {
      answer: "An input managed by React state",
      explanation: "A controlled input is an input element whose value is controlled by React state. Developers use a value prop and an onChange event handler to update the state whenever the user types. This makes form data easier to validate and manage."
    },
    {
      answer: "useMemo",
      explanation: "useMemo is a React Hook that caches the result of a calculation between renders. React recalculates the value only when one of its dependencies changes. It is useful for avoiding expensive calculations when components render repeatedly."
    },
    {
      answer: "A lightweight representation of the UI",
      explanation: "The virtual DOM is a conceptual representation of the UI maintained by React. When state or props change, React calculates the necessary updates and commits changes to the actual DOM. This helps React manage UI updates efficiently."
    }
  ],

  Python: [
    {
      answer: "#",
      explanation: "The hash symbol (#) is used to write single-line comments in Python. Comments are ignored during program execution and help developers explain their code. They are useful for documenting logic, describing variables, and making programs easier to understand."
    },
    {
      answer: "Dictionary",
      explanation: "A dictionary is a built-in Python data structure that stores information in key-value pairs. Each key is used to access its corresponding value. Dictionaries are mutable and are commonly used when data needs to be organized and retrieved using meaningful keys."
    },
    {
      answer: "def",
      explanation: "The def keyword is used to define a function in Python. A function is a reusable block of code designed to perform a particular task. It can accept parameters, execute statements, and optionally return a result using the return keyword."
    },
    {
      answer: "List",
      explanation: "A list is an ordered and mutable collection in Python. It can store multiple elements, including values of different data types. Lists support indexing, slicing, adding, removing, and updating elements, making them one of the most commonly used Python data structures."
    },
    {
      answer: "Length",
      explanation: "The len() function returns the number of elements present in an object. It works with strings, lists, tuples, dictionaries, and several other collections. For example, len([10, 20, 30]) returns 3 because the list contains three elements."
    },
    {
      answer: "try",
      explanation: "The try keyword is used in Python exception handling. It defines a block of code that might produce an error during execution. If an exception occurs, Python can handle it using an except block instead of immediately terminating the program."
    },
    {
      answer: "//",
      explanation: "The double slash operator (//) performs floor division in Python. It divides two numbers and rounds the result down to the nearest integer value. For example, 7 // 2 returns 3, while normal division using / returns 3.5."
    },
    {
      answer: "An anonymous function",
      explanation: "The lambda keyword creates a small anonymous function without requiring a normal function definition using def. Lambda functions can contain a single expression and return its result automatically. They are commonly used with functions such as map(), filter(), and sorted()."
    },
    {
      answer: "yield",
      explanation: "The yield keyword is used inside a generator function to produce values one at a time. Unlike return, yield pauses the function while preserving its local state. When the generator is requested again, execution continues from where it was paused."
    },
    {
      answer: "False",
      explanation: "In Python, an empty list is considered a falsy value. Therefore, bool([]) returns False. Python treats empty collections such as lists, tuples, dictionaries, and sets as False when evaluated in a Boolean context."
    }
  ],

  "Database & SQL": [
    {
      answer: "Structured Query Language",
      explanation: "SQL stands for Structured Query Language. It is a standard language used to communicate with relational database management systems. Developers use SQL to create tables, insert records, retrieve information, update data, and manage database structures."
    },
    {
      answer: "SELECT",
      explanation: "The SELECT statement is used to retrieve data from one or more database tables. It allows developers to choose specific columns, filter records using WHERE, sort results using ORDER BY, and combine data using JOIN operations."
    },
    {
      answer: "Primary key",
      explanation: "A primary key is a column or combination of columns that uniquely identifies every row in a database table. It cannot contain duplicate or NULL values. Primary keys help maintain entity integrity and are commonly referenced by foreign keys in related tables."
    },
    {
      answer: "DROP",
      explanation: "The DROP command is a Data Definition Language (DDL) command used to remove database objects such as tables. When a table is dropped, its structure and stored records are removed. It is different from DELETE, which removes records while keeping the table structure."
    },
    {
      answer: "A key in another or the same table",
      explanation: "A foreign key is a column or group of columns that references a candidate key, commonly a primary key, in another table or the same table. It establishes relationships between records and helps maintain referential integrity in a relational database."
    },
    {
      answer: "HAVING",
      explanation: "The HAVING clause is used to filter grouped records after the GROUP BY operation. It is commonly used with aggregate functions such as COUNT(), SUM(), and AVG(). Unlike WHERE, which filters individual rows before grouping, HAVING filters groups."
    },
    {
      answer: "2NF",
      explanation: "Second Normal Form (2NF) is a database normalization rule that requires a table to satisfy First Normal Form and have no partial dependency of a non-prime attribute on a proper subset of any candidate key. It helps reduce data redundancy and update anomalies."
    },
    {
      answer: "INNER JOIN",
      explanation: "INNER JOIN combines rows from two tables when their specified join conditions match. Only records with matching values in both tables appear in the result. It is commonly used to retrieve related information stored across multiple database tables."
    },
    {
      answer: "COUNT()",
      explanation: "The COUNT() aggregate function is used to count rows or non-NULL values in a database query. COUNT(*) counts all rows, while COUNT(column_name) counts only rows where that column contains a non-NULL value."
    },
    {
      answer: "Database transaction properties",
      explanation: "ACID describes four important properties of reliable database transactions: Atomicity, Consistency, Isolation, and Durability. These properties help ensure that transactions are completed reliably, maintain valid database states, handle concurrent operations, and preserve committed changes."
    }
  ],

  "Data Structures & Algorithms": [
    {
      answer: "Stack",
      explanation: "A stack is a linear data structure that follows the LIFO (Last In, First Out) principle. The element inserted most recently is removed first. Common stack operations include push() for insertion, pop() for removal, and peek() for viewing the top element."
    },
    {
      answer: "Queue",
      explanation: "A queue is a linear data structure that follows the FIFO (First In, First Out) principle. The first element inserted is the first one removed. Insertion generally happens at the rear, while deletion happens at the front. Queues are used in scheduling and BFS."
    },
    {
      answer: "O(log n)",
      explanation: "Binary search has O(log n) average-case time complexity because it divides the search space into half during every iteration. It requires the input data to be sorted. This makes binary search significantly faster than linear search for large sorted datasets."
    },
    {
      answer: "Preorder",
      explanation: "Preorder is a tree traversal technique that visits the root node first, followed by the left subtree and then the right subtree. Its traversal order is Root, Left, Right. It is useful when creating copies of trees or representing tree structures."
    },
    {
      answer: "Graph",
      explanation: "A graph is a non-linear data structure consisting of vertices (nodes) and edges that connect them. Graphs can be directed or undirected and weighted or unweighted. They are commonly used to represent networks, maps, social connections, and computer networks."
    },
    {
      answer: "O(n)",
      explanation: "Linear search checks elements one by one until the target is found or the collection ends. In the worst case, it may need to examine all n elements, resulting in O(n) time complexity. It works with both sorted and unsorted data."
    },
    {
      answer: "Selection sort",
      explanation: "Selection sort repeatedly finds the smallest element from the unsorted portion of an array and places it in the correct position. It divides the array into sorted and unsorted portions. Its average and worst-case time complexity is O(n²)."
    },
    {
      answer: "Queue",
      explanation: "Breadth-First Search (BFS) uses a queue to explore graph or tree nodes level by level. When a node is visited, its unvisited neighboring nodes are added to the queue. This ensures that nodes closer to the starting point are processed first."
    },
    {
      answer: "O(1)",
      explanation: "A hash table uses a hash function to map keys to positions in an internal data structure. This allows average-case lookup, insertion, and deletion operations to take O(1) time. However, collisions can occur, and worst-case lookup may take O(n)."
    },
    {
      answer: "Merge sort",
      explanation: "Merge sort is a sorting algorithm based on the divide-and-conquer technique. It repeatedly divides an array into smaller parts, sorts those parts, and merges them into a sorted array. Its time complexity is O(n log n) in the best, average, and worst cases."
    }
  ],

  "General Computer Science": [
    {
      answer: "Central Processing Unit",
      explanation: "CPU stands for Central Processing Unit. It is the main processing component of a computer responsible for executing program instructions and performing calculations. It contains important components such as the Arithmetic Logic Unit (ALU), Control Unit, and registers."
    },
    {
      answer: "Binary",
      explanation: "Binary is a number system that uses only two digits: 0 and 1. It has a base of 2 and is the fundamental number system used by digital computers. Computer hardware uses binary states to represent and process information."
    },
    {
      answer: "RAM",
      explanation: "RAM stands for Random Access Memory. It temporarily stores data and instructions that the CPU needs while programs are running. RAM is volatile memory, meaning its stored contents are generally lost when the computer is powered off."
    },
    {
      answer: "Hypertext Transfer Protocol",
      explanation: "HTTP stands for Hypertext Transfer Protocol. It is an application-layer protocol used for communication between web clients and servers. A browser sends HTTP requests to a server, and the server responds with resources such as HTML pages, images, and data."
    },
    {
      answer: "HTTPS",
      explanation: "HTTPS stands for Hypertext Transfer Protocol Secure. It is the secure version of HTTP and uses TLS encryption to protect communication between browsers and web servers. It helps provide confidentiality, data integrity, and server authentication."
    },
    {
      answer: "Software that manages computer resources",
      explanation: "An operating system is system software that manages computer hardware and software resources. It handles processes, memory, files, input/output devices, and user interaction. Examples include Windows, Linux, macOS, and Android."
    },
    {
      answer: "ALU",
      explanation: "ALU stands for Arithmetic Logic Unit. It is a component of the CPU responsible for performing arithmetic operations such as addition and subtraction, along with logical operations such as AND, OR, and comparisons. It plays an important role in processing instructions."
    },
    {
      answer: "Application Programming Interface",
      explanation: "API stands for Application Programming Interface. It provides a defined way for different software applications or components to communicate with each other. For example, a React frontend can use a backend API to request user information from a server."
    },
    {
      answer: "git clone",
      explanation: "The git clone command creates a local copy of an existing remote Git repository. It downloads the repository's files, commit history, and relevant Git information. Developers commonly use it when starting work on an existing project hosted on GitHub."
    },
    {
      answer: "Client-server architecture",
      explanation: "Client-server architecture is a software design model in which clients request services or resources from servers. The server processes requests and sends responses back to clients. For example, a web browser acts as a client while a website's backend server handles requests and provides data."
    }
  ]
};

}

export default checkans