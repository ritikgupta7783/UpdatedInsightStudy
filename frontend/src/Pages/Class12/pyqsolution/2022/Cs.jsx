import React, { useState } from 'react';

const ExamSolutions2212cs = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section-1');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'q11', 'q12', 'q13', 'q14', 'q15', 'q16', 'q17', 'q18', 'q19', 'q20', 'q21', 'q22', 'q23', 'q24', 'q25', 'q26', 'q27', 'q28', 'q29', 'q30', 'q31', 'q32', 'q33', 'q34', 'q35', 'q36', 'q37', 'q38', 'q39', 'q40', 'q41', 'q42', 'q43', 'q44'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    'section-1': [
      {
        id: 'q1',
        number: '1(a)',
        text: `State two advantages of C++.`,
        answer: `C++ offers object-oriented programming features enabling modularity and reusability, and it's a powerful language supporting system-level programming.`,
        marks: '1',
        type: 'short'
      },
      {
        id: 'q2',
        number: '1(b)',
        text: `What is a class?`,
        answer: `In object-oriented programming, a class is a blueprint or template for creating objects. It defines the data (attributes) and the functions (methods) that objects of that class will have.`,
        marks: '1',
        type: 'short'
      },
      {
        id: 'q3',
        number: '1(c)',
        text: `What is an object?`,
        answer: `An object is anything that can be seen, touched, or sensed. It occupies space and has mass.`,
        marks: '1',
        type: 'short'
      },
      {
        id: 'q4',
        number: '1(d)',
        text: `State two data types of C++.`,
        answer: `Two data types in C++ are \`int\` (for integers) and \`float\` (for floating-point numbers).`,
        marks: '1',
        type: 'short'
      },
      {
        id: 'q5',
        number: '1(e)',
        text: `Define a data structure.`,
        answer: `A data structure is a way of organizing and storing data in a computer so that it can be used efficiently. It defines how data is collected, the relationships between data items, and the functions or operations that can be applied to the data.`,
        marks: '1',
        type: 'short'
      },
      {
        id: 'q6',
        number: '1(f)',
        text: `What is a member function?`,
        answer: `A member function is a function that is associated with a class and operates on the data (member variables) of that class. It has access to the class's private and public members.`,
        marks: '1',
        type: 'short'
      },
      {
        id: 'q7',
        number: '1(g)',
        text: `What is a database?`,
        answer: `A database is a structured set of data organized and accessed electronically from a computer system. It is designed for efficient storage, retrieval, modification, and deletion of data.`,
        marks: '1',
        type: 'short'
      },
      {
        id: 'q8',
        number: '1(h)',
        text: `What is SQL?`,
        answer: `SQL, or Structured Query Language, is a language used to interact with databases. It allows users to manage and manipulate data within a database system.`,
        marks: '1',
        type: 'short'
      },
      {
        id: 'q9',
        number: '1(i)',
        text: `What is a binary file?`,
        answer: `A binary file stores data in the form of binary digits (bits), represented as 0s and 1s. Unlike text files, it cannot be directly viewed or edited using a simple text editor.`,
        marks: '1',
        type: 'short'
      },
      {
        id: 'q10',
        number: '1(j)',
        text: `Define constructor.`,
        answer: `A constructor is a special method in a class that is automatically called when an object of that class is created. It is used to initialize the object's attributes.`,
        marks: '1',
        type: 'short'
      }
    ],
    'section-2': [
      {
        id: 'q11',
        number: '2(a)',
        text: `What is function overloading?`,
        answer: `Function overloading is a feature in object-oriented programming where two or more functions can have the same name but different parameters (either in number or type). The compiler distinguishes between them based on the number and types of arguments passed during the function call.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q12',
        number: '2(b)',
        text: `Define abstract class and concrete class.`,
        answer: `An abstract class is a class that cannot be instantiated directly; it serves as a blueprint for other classes. It may contain one or more abstract methods, which are methods declared but not implemented. A concrete class, on the other hand, is a class that can be instantiated and all its methods are implemented. Concrete classes can inherit from abstract classes, providing implementations for the abstract methods.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q13',
        number: '2(c)',
        text: `Define a destructor.`,
        answer: `A destructor is a special member function of a class that is automatically called when an object of that class goes out of scope or is explicitly deleted. It is used to deallocate memory and resources allocated to the object during its lifetime. The destructor's name is the same as the class name, but preceded by a tilde (~).`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q14',
        number: '2(d)',
        text: `State the commutative and associative law of Boolean algebra.`,
        answer: `Commutative law states that the order of operands does not affect the result of a Boolean operation. For example, A + B = B + A and A.B = B.A. Associative law states that the grouping of operands does not affect the result of a Boolean operation involving the same operator. For example, (A + B) + C = A + (B + C) and (A.B).C = A.(B.C).`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q15',
        number: '2(e)',
        text: `What is packet switching?`,
        answer: `Packet switching is a digital networking communication method that groups all transmitted data into suitably sized blocks, called packets, which are then transmitted via a medium that may be shared by multiple simultaneous communication sessions. Each packet is transmitted independently and can follow different routes to the destination.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q16',
        number: '2(f)',
        text: `Define Bandwidth.`,
        answer: `Bandwidth is the range of frequencies within a given band, over which a communication system operates. It represents the capacity of a communication channel to transmit data. A higher bandwidth allows for faster data transmission.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q17',
        number: '2(g)',
        text: `State two uses of XML.`,
        answer: `XML is used for data storage and transportation, representing data in a structured format. It's also used for creating configuration files for applications, defining the settings and structure.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q18',
        number: '2(h)',
        text: `Define a Queue.`,
        answer: `A queue is a linear data structure that follows the FIFO (First-In, First-Out) principle. Elements are added at the rear (enqueue operation) and removed from the front (dequeue operation). This is analogous to a real-world queue, where the first person in line is the first person served.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q19',
        number: '2(i)',
        text: `Define a Stack.`,
        answer: `A stack is a linear data structure that follows the Last-In-First-Out (LIFO) principle. This means the last element added to the stack is the first one to be removed. Think of it like a stack of plates; you can only add or remove plates from the top.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q20',
        number: '2(j)',
        text: `State two advantages of LAN.`,
        answer: `LANs offer high data transmission speeds and are cost-effective to set up and maintain compared to WANs.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q21',
        number: '2(k)',
        text: `What is data transfer rate?`,
        answer: `Data transfer rate refers to the amount of data that can be transmitted or received over a communication channel in a given amount of time. It's usually measured in bits per second (bps) or bytes per second (Bps). Higher data transfer rates mean faster data transmission.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q22',
        number: '2(l)',
        text: `State the use of Karnaugh Map.`,
        answer: `Karnaugh maps are used to simplify Boolean expressions. They provide a visual method to group together minterms or maxterms to obtain a simplified sum-of-products or product-of-sums expression, respectively.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q23',
        number: '2(m)',
        text: `What is a base class?`,
        answer: `A base class, also known as a parent class or superclass, is a class from which other classes (derived classes or subclasses) inherit attributes and methods. It serves as a template or blueprint for its derived classes.`,
        marks: '2',
        type: 'short'
      },
      {
        id: 'q24',
        number: '2(n)',
        text: `Define Pointer.`,
        answer: `A pointer is a variable that stores the memory address of another variable. It indicates where a value is located in the computer's memory.`,
        marks: '2',
        type: 'short'
      }
    ],
    'section-3': [
      {
        id: 'q25',
        number: '3(a)',
        text: `Write briefly about the advantages of object-oriented programming language.`,
        answer: `Object-oriented programming (OOP) offers several advantages. It promotes modularity by breaking down complex problems into smaller, manageable objects, enhancing code reusability through inheritance and polymorphism. Abstraction simplifies complex systems by hiding unnecessary details, while encapsulation protects data integrity by bundling data and methods that operate on that data. These features lead to improved code organization, easier maintenance, and faster development.`,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q26',
        number: '3(b)',
        text: `State the process of creating and writing text into a file.`,
        answer: `To write text into a file, you first need to open the file in write ('w') or append ('a') mode using a file object. The 'w' mode creates a new file (or overwrites an existing one), while 'a' mode adds new text to the end of an existing file. Then, you use the \`write()\` method of the file object to write the text string to the file. Finally, you close the file using the \`close()\` method to ensure data is saved. For example: 
\`\`\`python
file = open("myfile.txt", "w")
file.write("This is my text.")
file.close()
\`\`\``,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q27',
        number: '3(c)',
        text: `Differentiate 'pass by value' from 'pass by reference'.`,
        answer: `In pass by value, a copy of the argument's value is passed to the function. Changes made to the parameter within the function do not affect the original variable. In pass by reference, the memory address of the argument is passed. Modifications to the parameter inside the function directly alter the original variable.`,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q28',
        number: '3(d)',
        text: `Write the codes in C++ to declare and initialize a pointer.`,
        answer: `In C++, a pointer is declared using the asterisk (*) symbol before the variable name. To initialize it, you assign the memory address of a variable to the pointer. For example:

\`\`\`cpp
int x = 10;       // Declares an integer variable x and initializes it to 10
int *ptr = &x;    // Declares a pointer named ptr to an integer and initializes it to the address of x
\`\`\``,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q29',
        number: '3(e)',
        text: `Write SQL to create a table named student with 4 fields namely: SID, SNAME, ADDRESS and MARKS.`,
        answer: `\`\`\`sql
CREATE TABLE student (
    SID INT PRIMARY KEY,
    SNAME VARCHAR(50),
    ADDRESS VARCHAR(100),
    MARKS INT
);
\`\`\``,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q30',
        number: '3(f)',
        text: `Write the differences of Text file and Binary file.`,
        answer: `Text files store data as sequences of characters, using a specific character encoding like ASCII or Unicode. Binary files, on the other hand, store data as sequences of bytes, representing numbers, images, or other non-textual information. Text files are human-readable, while binary files are not directly readable without a specific program designed to interpret their format.`,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q31',
        number: '3(g)',
        text: `What are the advantages of using SQL?`,
        answer: `SQL offers several advantages. It's a standardized language, ensuring compatibility across different database systems. Its structured query language format allows for efficient data manipulation and retrieval, making complex database operations simpler. Finally, SQL's declarative nature allows users to specify what data they need, rather than how to retrieve it, simplifying the process.`,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q32',
        number: '3(h)',
        text: `Explain the Push and POP operations on a stack.`,
        answer: `Push and pop are fundamental operations performed on a stack data structure. Push adds an element to the top of the stack; pop removes and returns the element from the top. These operations follow the Last-In, First-Out (LIFO) principle, meaning the last element added is the first one removed. For example, if we push elements 1, 2, and 3 onto a stack, popping will return 3 first, then 2, and finally 1.`,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q33',
        number: '3(i)',
        text: `Explain the process of selection sort with an example.`,
        answer: `Selection sort is an in-place comparison-based sorting algorithm. It repeatedly finds the minimum element from the unsorted part of the array and places it at the beginning. For example, consider the array [64, 25, 12, 22, 11]. First, the minimum element (11) is found and swapped with the first element (64). The array becomes [11, 25, 12, 22, 64]. This process is repeated for the remaining unsorted part until the entire array is sorted. The algorithm's efficiency is O(n²) making it less efficient for large datasets compared to algorithms like merge sort.`,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q34',
        number: '3(j)',
        text: `Explain the process of obtaining Sum of Product (SOP) using Truth Table.`,
        answer: `A Sum of Products (SOP) expression is obtained from a truth table by identifying rows where the output is '1'. For each such row, a product term is formed by considering the inputs. If an input is '1' in that row, the input variable is included in the product term; if it's '0', its complement (e.g., A') is included. Finally, these product terms are summed (ORed) together to form the SOP expression. For example, if a truth table shows output '1' when A=1, B=0, and A=0, B=1, the SOP expression would be A'B + AB'.`,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q35',
        number: '3(k)',
        text: `Explain the aggregate functions of SQL.`,
        answer: `SQL aggregate functions perform calculations on multiple rows of a table and return a single value. Common aggregate functions include COUNT, SUM, AVG, MIN, and MAX. COUNT calculates the number of rows, SUM adds up numerical values, AVG computes the average, MIN finds the smallest value, and MAX finds the largest value. These functions are used with the SELECT statement, often along with a GROUP BY clause to perform calculations on groups of rows. For example: 
\`\`\`sql
SELECT COUNT(*) FROM employees;  -- Counts all rows
SELECT AVG(salary) FROM employees GROUP BY department;  -- Average salary per department
\`\`\``,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q36',
        number: '3(l)',
        text: `Explain three different types of network topologies.`,
        answer: `Three common network topologies are bus, star, and ring. A bus topology connects all devices on a single cable. A star topology connects all devices to a central hub or switch. A ring topology connects all devices in a closed loop, where data travels in one direction.`,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q37',
        number: '3(m)',
        text: `Differentiate LAN from WAN.`,
        answer: `LAN (Local Area Network) is a network connecting devices within a limited geographical area, like a home, school, or office, typically using technologies like Ethernet. WAN (Wide Area Network) connects devices over a large geographical area, spanning cities, countries, or even continents, using technologies like the internet. The key difference lies in their geographical scope and the technologies used for communication.`,
        marks: '3',
        type: 'long'
      },
      {
        id: 'q38',
        number: '3(n)',
        text: `Write the advantages of JavaScript.`,
        answer: `JavaScript offers several advantages. It's client-side scripting language, meaning it runs directly in the web browser, making websites more interactive and dynamic without needing constant server communication. This improves user experience by providing immediate feedback. Furthermore, it's relatively easy to learn and implement, making it accessible to a wide range of developers. Finally, JavaScript's widespread adoption ensures extensive community support and readily available resources for troubleshooting and learning.`,
        marks: '3',
        type: 'long'
      }
    ],
    'section-4': [
      {
        id: 'q39',
        number: '4(a)',
        text: `Write a C++ program to add two matrices of order 4 * 4.`,
        answer: `\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    int matrix1[4][4], matrix2[4][4], result[4][4];
    
    // Input first matrix
    cout << "Enter elements of first 4x4 matrix:\n";
    for(int i=0; i<4; i++) {
        for(int j=0; j<4; j++) {
            cin >> matrix1[i][j];
        }
    }
    
    // Input second matrix
    cout << "Enter elements of second 4x4 matrix:\n";
    for(int i=0; i<4; i++) {
        for(int j=0; j<4; j++) {
            cin >> matrix2[i][j];
        }
    }
    
    // Add matrices
    for(int i=0; i<4; i++) {
        for(int j=0; j<4; j++) {
            result[i][j] = matrix1[i][j] + matrix2[i][j];
        }
    }
    
    // Display result
    cout << "Resultant matrix:\n";
    for(int i=0; i<4; i++) {
        for(int j=0; j<4; j++) {
            cout << result[i][j] << " ";
        }
        cout << endl;
    }
    
    return 0;
}
\`\`\``,
        marks: '5',
        type: 'long'
      },
      {
        id: 'q40',
        number: '4(b)',
        text: `Write a C++ program to implement binary search in an array.`,
        answer: `\`\`\`cpp
#include <iostream>
using namespace std;

int binarySearch(int arr[], int size, int key) {
    int left = 0, right = size - 1;
    while(left <= right) {
        int mid = left + (right - left) / 2;
        
        if(arr[mid] == key) {
            return mid;
        }
        else if(arr[mid] < key) {
            left = mid + 1;
        }
        else {
            right = mid - 1;
        }
    }
    return -1;
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int size = sizeof(arr)/sizeof(arr[0]);
    int key;
    
    cout << "Enter element to search: ";
    cin >> key;
    
    int result = binarySearch(arr, size, key);
    
    if(result == -1) {
        cout << "Element not found" << endl;
    }
    else {
        cout << "Element found at index " << result << endl;
    }
    
    return 0;
}
\`\`\``,
        marks: '5',
        type: 'long'
      },
      {
        id: 'q41',
        number: '4(c)',
        text: `Explain the concept of multiple inheritance.`,
        answer: `Multiple inheritance is a feature in object-oriented programming where a class can inherit attributes and methods from multiple parent classes. This allows a class to combine functionalities from different sources. However, it can lead to complexities like the "diamond problem" where ambiguity arises if two parent classes have methods with the same name. C++ supports multiple inheritance, but many modern languages like Java and C# avoid it in favor of interfaces to prevent these complexities.`,
        marks: '5',
        type: 'long'
      },
      {
        id: 'q42',
        number: '4(d)',
        text: `Compare XML with HTML.`,
        answer: `XML and HTML are both markup languages but serve different purposes:

1. Purpose:
   - HTML: Designed for displaying data and focuses on presentation
   - XML: Designed for storing and transporting data and focuses on what data is

2. Tag Definition:
   - HTML: Uses predefined tags (like <p>, <h1>, <table>)
   - XML: Allows user-defined tags (like <name>, <price>, <quantity>)

3. Case Sensitivity:
   - HTML: Not case sensitive
   - XML: Case sensitive

4. Error Handling:
   - HTML: Browsers can display pages with errors
   - XML: Requires strict syntax and will fail with any error

5. Nesting:
   - HTML: Some tags can be improperly nested
   - XML: Requires proper nesting of all elements

Example HTML:
\`\`\`html
<html>
<body>
<h1>Heading</h1>
<p>Paragraph</p>
</body>
</html>
\`\`\`

Example XML:
\`\`\`xml
<book>
<title>XML Guide</title>
<author>John Doe</author>
<price>29.99</price>
</book>
\`\`\``,
        marks: '5',
        type: 'long'
      },
      {
        id: 'q43',
        number: '4(e)',
        text: `Write briefly about DDL and DML with examples.`,
        answer: `DDL (Data Definition Language) and DML (Data Manipulation Language) are two categories of SQL commands:

DDL commands define the database structure:
- CREATE: Creates database objects
  \`\`\`sql
  CREATE TABLE Students (
      id INT PRIMARY KEY,
      name VARCHAR(50),
      age INT
  );
  \`\`\`
- ALTER: Modifies database objects
  \`\`\`sql
  ALTER TABLE Students ADD COLUMN email VARCHAR(100);
  \`\`\`
- DROP: Deletes database objects
  \`\`\`sql
  DROP TABLE Students;
  \`\`\`

DML commands manipulate data:
- INSERT: Adds new records
  \`\`\`sql
  INSERT INTO Students VALUES (1, 'John', 20, 'john@example.com');
  \`\`\`
- UPDATE: Modifies existing records
  \`\`\`sql
  UPDATE Students SET age = 21 WHERE id = 1;
  \`\`\`
- DELETE: Removes records
  \`\`\`sql
  DELETE FROM Students WHERE id = 1;
  \`\`\`
- SELECT: Retrieves data
  \`\`\`sql
  SELECT * FROM Students WHERE age > 18;
  \`\`\``,
        marks: '5',
        type: 'long'
      },
      {
        id: 'q44',
        number: '4(f)',
        text: `Write a C++ program to delete an element from an array.`,
        answer: `\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    int arr[100], size, pos;
    
    cout << "Enter size of array: ";
    cin >> size;
    
    cout << "Enter elements: ";
    for(int i=0; i<size; i++) {
        cin >> arr[i];
    }
    
    cout << "Enter position to delete (0-" << size-1 << "): ";
    cin >> pos;
    
    if(pos < 0 || pos >= size) {
        cout << "Invalid position";
        return 1;
    }
    
    // Shift elements to left
    for(int i=pos; i<size-1; i++) {
        arr[i] = arr[i+1];
    }
    size--; // Reduce size
    
    cout << "Array after deletion:\n";
    for(int i=0; i<size; i++) {
        cout << arr[i] << " ";
    }
    
    return 0;
}
\`\`\``,
        marks: '5',
        type: 'long'
      }
    ]
};
const filteredQuestions = (section) => {
  if (!searchTerm) return questions[section];

  return questions[section].filter(q =>
    q.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (q.answer && q.answer.toLowerCase().includes(searchTerm.toLowerCase()))
  );
};

return (
  <div className="app">
    <div className="container">
      <header>
        <h1>Computer Science PYQ Solutions - 2022</h1>
        <p className="subtitle">Comprehensive NCERT-based solutions with marking scheme</p>
      </header>

      <div className="controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <button className="clear-search" onClick={() => setSearchTerm('')}>
            Clear
          </button>
        </div>

        <div className="expand-buttons">
          <button onClick={() => toggleAllQuestions(true)}>Expand All</button>
          <button onClick={() => toggleAllQuestions(false)}>Collapse All</button>
        </div>
      </div>

      <nav className="section-tabs">

        <button
          key='Section 1'
          className={activeSection === 'section-1' ? 'active' : ''}
          onClick={() => setActiveSection('section-1')}
        >
          Section 1
        </button>

        <button
          key='Section 2'
          className={activeSection === 'section-2' ? 'active' : ''}
          onClick={() => setActiveSection('section-2')}
        >
          Section 2
        </button>

        <button
          key='Section 3'
          className={activeSection === 'section-3' ? 'active' : ''}
          onClick={() => setActiveSection('section-3')}
        >
          Section 3
        </button>

        <button
          key='Section 4'
          className={activeSection === 'section-4' ? 'active' : ''}
          onClick={() => setActiveSection('section-4')}
        >
          Section 4
        </button>

      </nav>

      <div className="questions-container">
        <section id={activeSection}>
          <h2>{activeSection}</h2>

          {filteredQuestions(activeSection).length > 0 ? (
            filteredQuestions(activeSection).map((q) => (
              <div key={q.id} className="question-card">
                <div className="question-header">
                  {q.passage && (
                    <div className="passage" dangerouslySetInnerHTML={{ __html: q.passage.replace(/\n/g, '<br/>') }} />
                  )}
                  <p dangerouslySetInnerHTML={{ __html: `${q.number}. ${q.text}`.replace(/\n/g, '<br/>') }} />
                  <span className="marks-badge">{q.marks} mark{q.marks !== '1' ? 's' : ''}</span>
                </div>

                <div className="question-footer">
                  <button
                    onClick={() => toggleQuestion(q.id)}
                    className={`toggle-btn ${expandedQuestions[q.id] ? 'expanded' : ''}`}
                  >
                    {expandedQuestions[q.id] ? "Hide Solution" : "Show Solution"}
                  </button>
                </div>

                {expandedQuestions[q.id] && (
                  <div className="answer-container">
                    <div className="solution">
                      <h4>NCERT Solution:</h4>
                      <div dangerouslySetInnerHTML={{ __html: q.answer.replace(/\n/g, '<br/>') }} />
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No questions found matching your search. Try different keywords.</p>
            </div>
          )}
        </section>
      </div>
    </div>


    <style jsx>{`
        .app {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f5f7fa;
          min-height: 100vh;
          padding: 20px 0;
        }

       .app .container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          padding: 30px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }

        header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }

       .app h1 {
          color: #2c3e50;
          margin-bottom: 5px;
          font-size: 2.2rem;
        }

        .subtitle {
          color: #7f8c8d;
          font-size: 1rem;
          margin-top: 0;
        }

        .controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 25px;
        }

        .search-box {
          display: flex;
          flex-grow: 1;
          max-width: 500px;
        }

        .search-box input {
          flex-grow: 1;
          padding: 10px 15px;
          border: 1px solid #ddd;
          border-radius: 5px 0 0 5px;
          font-size: 1rem;
          outline: none;
          transition: border 0.3s;
        }

        .search-box input:focus {
          border-color: #3498db;
        }

        .clear-search {
          padding: 10px 15px;
          background: #e74c3c;
          color: white;
          border: none;
          border-radius: 0 5px 5px 0;
          cursor: pointer;
          transition: background 0.3s;
        }

        .clear-search:hover {
          background: #c0392b;
        }

        .expand-buttons {
          display: flex;
          gap: 10px;
        }

        .expand-buttons button {
          padding: 10px 15px;
          background: #3498db;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: background 0.3s;
        }

        .expand-buttons button:hover {
          background: #2980b9;
        }

        .section-tabs {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .section-tabs button {
          padding: 12px 25px;
          background: #ecf0f1;
          color: #2c3e50;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
        }

        .section-tabs button:hover {
          background: #bdc3c7;
        }

        .section-tabs button.active {
          background: #3498db;
          color: white;
        }

        .questions-container {
          margin-top: 20px;
        }

       .app h2 {
          color: #2c3e50;
          margin-bottom: 20px;
          font-size: 1.5rem;
          text-align: center;
        }

        .question-card {
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
          overflow: hidden;
          border-left: 4px solid #3498db;
          transition: all 0.3s;
        }

        .question-card:hover {
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .question-header {
          padding: 20px;
          background: #f8f9fa;
        }

        .question-footer {
          padding: 10px 20px;
          display: flex;
          justify-content: flex-end;
          background: #f8f9fa;
          border-top: 1px solid #eee;
        }

        .passage {
          width: 100%;
          font-style: italic;
          color: #555;
          margin-bottom: 10px;
          padding: 10px;
          background: #f0f0f0;
          border-radius: 5px;
        }

        .question-header p {
          margin: 0;
          font-weight: 500;
          color: #2c3e50;
        }

        .marks-badge {
          display: inline-block;
          margin-left: 10px;
          background: #3498db;
          color: white;
          padding: 3px 8px;
          border-radius: 10px;
          font-size: 0.8rem;
        }

        .toggle-btn {
          padding: 8px 16px;
          background: #2ecc71;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .toggle-btn:hover {
          background: #27ae60;
        }

        .toggle-btn.expanded {
          background: #e74c3c;
        }

        .toggle-btn.expanded:hover {
          background: #c0392b;
        }

        .answer-container {
          padding: 20px;
          background: #f9f9f9;
        }

        .solution {
          background: white;
          padding: 20px;
          border-radius: 5px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .solution h4 {
          margin-top: 0;
          color: #3498db;
          border-bottom: 1px solid #eee;
          padding-bottom: 10px;
        }

        .no-results {
          text-align: center;
          padding: 40px;
          color: #7f8c8d;
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .container {
            width: 95%;
            padding: 15px;
          }
          
          .question-header {
            padding: 15px;
          }
          
          .question-footer {
            padding: 10px 15px;
          }
          
          .marks-badge {
            margin-left: 5px;
          }
          
          .controls {
            flex-direction: column;
            align-items: stretch;
          }
          
          .search-box {
            max-width: 100%;
          }
        }
      `}</style>
  </div>
);
};


export default ExamSolutions2212cs;
