import type { SubjectSeed } from "./types";

const dataStructures: SubjectSeed = {
  subjectCode: "data-structures",
  name: "Data Structures",
  schemaType: "TYPE_1_TECHNICAL_LANGUAGE",
  order: 2,
  chapters: [
    {
      title: "Arrays & Linked Lists",
      order: 1,
      lessons: [
        {
          levelNumber: "L1",
          studyContent:
            "An array is a fixed-size, contiguous collection of elements of the same type, offering O(1) random access via an index. However, arrays have a major limitation: their size must be known at declaration time, and inserting or deleting an element in the middle requires shifting all subsequent elements, making these operations O(n). This limitation motivates the need for more flexible data structures like linked lists.",
          theoryNotes:
            "Array trade-offs:\n- Access: O(1) — direct index-based lookup\n- Insertion/Deletion (middle): O(n) — requires shifting elements\n- Fixed size: cannot grow or shrink after allocation (in static arrays)\nThis is why linked lists, which allocate nodes individually, are preferred when frequent insertions/deletions are needed.",
          examples: [
            { title: "Fixed-size array declaration", body: "int scores[5] = {90, 85, 78, 92, 88};" },
            { title: "The shifting cost of insertion", body: "// Inserting at index 1 requires moving 85,78,92,88 one step right first" },
          ],
          practiceQuestion: {
            topic: "Arrays",
            questionText: "What is the time complexity of accessing an element by index in an array?",
            options: { A: "O(n)", B: "O(log n)", C: "O(1)", D: "O(n^2)" },
            correctOptionId: "C",
            correctReason: "Arrays support direct, constant-time access to any element using its index.",
            wrongReasons: {
              A: "O(n) would apply to a linear search, not direct indexed access.",
              B: "O(log n) applies to structures like binary search, not array indexing.",
              D: "O(n^2) is far worse than the actual constant-time behavior of array indexing.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Arrays",
              questionText: "What is the main limitation of a static array?",
              options: { A: "It cannot store integers", B: "Its size is fixed at declaration and cannot grow dynamically", C: "It only supports one data type across the program", D: "It cannot be searched" },
              correctOptionId: "B",
              correctReason: "Static arrays have a size fixed at compile or declaration time; they cannot resize themselves at runtime.",
              wrongReasons: {
                A: "Arrays can store any data type, including integers.",
                C: "Different arrays in a program can each hold different types; this isn't a global restriction.",
                D: "Arrays can absolutely be searched using linear or binary search.",
              },
            },
            {
              topic: "Arrays",
              questionText: "Why is inserting an element in the middle of an array considered expensive?",
              options: { A: "It requires recompiling the program", B: "All subsequent elements must be shifted to make room", C: "Arrays don't support insertion at all", D: "It changes the array's data type" },
              correctOptionId: "B",
              correctReason: "To keep elements contiguous, every element after the insertion point must shift one position, costing O(n) time.",
              wrongReasons: {
                A: "This is a runtime operation and has nothing to do with recompilation.",
                C: "Insertion is possible; it's just costly due to the required shifting.",
                D: "Insertion does not alter the type of the array.",
              },
            },
            {
              topic: "Arrays",
              questionText: "Which data structure is generally preferred over an array when frequent insertions and deletions are needed?",
              options: { A: "Linked list", B: "Another array", C: "A single integer variable", D: "A constant" },
              correctOptionId: "A",
              correctReason: "Linked lists allow O(1) insertion/deletion at a known position without shifting other elements, unlike arrays.",
              wrongReasons: {
                B: "A second array has the same fundamental shifting limitation as the first.",
                C: "A single variable cannot hold a collection of elements at all.",
                D: "A constant cannot be modified, so it's unrelated to this scenario.",
              },
            },
          ],
        },
        {
          levelNumber: "L2",
          studyContent:
            "A singly linked list is a collection of nodes where each node stores a data value and a pointer to the next node in the sequence. Unlike arrays, linked lists don't require contiguous memory, and they can grow or shrink dynamically as nodes are added or removed. The tradeoff is that accessing an arbitrary element requires traversing the list from the head, making random access O(n) instead of O(1).",
          theoryNotes:
            "Singly linked list structure:\n- Each node has: data field + next pointer\n- head: a pointer to the first node (NULL if the list is empty)\n- The last node's next pointer is NULL, marking the end of the list\n- Traversal always starts at head and follows next pointers sequentially",
          examples: [
            { title: "Node structure in C", body: "struct Node {\n    int data;\n    struct Node *next;\n};" },
            { title: "Traversing a linked list", body: "struct Node *current = head;\nwhile (current != NULL) {\n    printf(\"%d \", current->data);\n    current = current->next;\n}" },
          ],
          practiceQuestion: {
            topic: "Singly Linked Lists",
            questionText: "What does the 'next' pointer of the last node in a singly linked list typically point to?",
            options: { A: "The head node", B: "NULL", C: "Itself", D: "The first node's data" },
            correctOptionId: "B",
            correctReason: "The last node's next pointer is set to NULL to signal the end of the list.",
            wrongReasons: {
              A: "That would create a circular list, which is a different, specialized structure.",
              C: "A node pointing to itself would cause an infinite loop during traversal.",
              D: "next stores a pointer to a node, not a raw data value.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Singly Linked Lists",
              questionText: "What two things does each node in a singly linked list typically contain?",
              options: { A: "Two data values", B: "A data value and a pointer to the next node", C: "Two pointers to the previous node", D: "An index and a size" },
              correctOptionId: "B",
              correctReason: "A singly linked list node stores its data plus a single pointer referencing the next node in sequence.",
              wrongReasons: {
                A: "Nodes typically store one data value, not two.",
                C: "Pointing to the previous node describes a doubly linked list, not a singly linked one.",
                D: "Nodes don't inherently store an index or size field.",
              },
            },
            {
              topic: "Singly Linked Lists",
              questionText: "What is the time complexity of accessing the 5th element in a singly linked list of 1000 nodes?",
              options: { A: "O(1)", B: "O(log n)", C: "O(n)", D: "O(n^2)" },
              correctOptionId: "C",
              correctReason: "Linked lists require sequential traversal from the head, so accessing the nth element takes O(n) time.",
              wrongReasons: {
                A: "O(1) access only applies to arrays, not linked lists.",
                B: "O(log n) would apply to structures like balanced trees, not a plain linked list.",
                D: "O(n^2) is far more expensive than a single traversal actually costs.",
              },
            },
            {
              topic: "Singly Linked Lists",
              questionText: "What does an empty singly linked list's head pointer typically equal?",
              options: { A: "0", B: "NULL", C: "-1", D: "The list's size" },
              correctOptionId: "B",
              correctReason: "An empty linked list is conventionally represented by setting head to NULL.",
              wrongReasons: {
                A: "0 is a valid integer data value, not the convention for representing an empty list's head.",
                C: "-1 is sometimes used as a sentinel value in arrays, not the standard for linked list heads.",
                D: "The head pointer stores an address (or NULL), not a count.",
              },
            },
          ],
        },
        {
          levelNumber: "L3",
          studyContent:
            "Insertion and deletion are the core operations that make linked lists valuable. Inserting a new node at the beginning is an O(1) operation because it only requires updating a couple of pointers, without shifting any existing data. Deletion works similarly — once you have a reference to the node before the one being removed, you simply update its next pointer to skip over the deleted node.",
          theoryNotes:
            "Insertion/deletion patterns:\n- Insert at head: new node's next = old head; head = new node — O(1)\n- Insert at end: traverse to the last node, then set its next to the new node — O(n) unless a tail pointer is kept\n- Delete a node: update the previous node's next pointer to skip the target node, then free its memory",
          examples: [
            { title: "Inserting at the head", body: "struct Node *newNode = malloc(sizeof(struct Node));\nnewNode->data = 5;\nnewNode->next = head;\nhead = newNode;" },
            { title: "Deleting the head node", body: "struct Node *temp = head;\nhead = head->next;\nfree(temp);" },
          ],
          practiceQuestion: {
            topic: "Insertion and Deletion",
            questionText: "Why is inserting a node at the head of a linked list an O(1) operation?",
            options: {
              A: "Because it requires shifting all other nodes",
              B: "Because it only involves updating a couple of pointers, regardless of list length",
              C: "Because the list is always empty at that point",
              D: "Because linked lists don't support head insertion",
            },
            correctOptionId: "B",
            correctReason: "Head insertion just sets the new node's next to the old head and updates head — no traversal or shifting is needed.",
            wrongReasons: {
              A: "Unlike arrays, no shifting of existing nodes is required for linked list insertion.",
              C: "This operation works the same whether the list is empty or has many nodes.",
              D: "Head insertion is one of the most common and efficient linked list operations.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Insertion and Deletion",
              questionText: "What is required to delete a specific node from a singly linked list?",
              options: {
                A: "A reference to the node before it, so its next pointer can be updated",
                B: "The list must be sorted first",
                C: "The node must be the head",
                D: "Nothing, deletion happens automatically",
              },
              correctOptionId: "A",
              correctReason: "You need the previous node to reroute its next pointer around the node being deleted.",
              wrongReasons: {
                B: "Deletion doesn't require the list to be sorted at all.",
                C: "Any node can be deleted, not just the head, given the right pointer reference.",
                D: "Deletion must be explicitly performed by updating pointers and freeing memory.",
              },
            },
            {
              topic: "Insertion and Deletion",
              questionText: "Without maintaining a tail pointer, what is the time complexity of inserting a node at the end of a singly linked list?",
              options: { A: "O(1)", B: "O(log n)", C: "O(n)", D: "O(n^2)" },
              correctOptionId: "C",
              correctReason: "Without a tail pointer, you must traverse the entire list to find the last node before inserting, costing O(n).",
              wrongReasons: {
                A: "O(1) is only achievable if a tail pointer is already maintained.",
                B: "O(log n) doesn't apply to simple linear traversal of a linked list.",
                D: "O(n^2) overstates the cost — a single traversal to the end is sufficient.",
              },
            },
            {
              topic: "Insertion and Deletion",
              questionText: "After deleting a node in C using free(), what should generally be avoided?",
              options: {
                A: "Reusing the pointer variable at all",
                B: "Dereferencing the freed pointer again (a dangling pointer)",
                C: "Allocating new memory afterward",
                D: "Declaring new nodes",
              },
              correctOptionId: "B",
              correctReason: "Once memory is freed, dereferencing that pointer leads to undefined behavior — it's now a dangling pointer.",
              wrongReasons: {
                A: "The pointer variable itself can be reassigned to a new valid address safely.",
                C: "Allocating new memory afterward is completely normal and safe.",
                D: "Declaring new nodes is unrelated to the freed pointer's safety.",
              },
            },
          ],
        },
        {
          levelNumber: "L4",
          studyContent:
            "A doubly linked list extends the singly linked list by giving each node two pointers: one to the next node and one to the previous node. This allows traversal in both directions and makes certain deletions more efficient, since you no longer need a separate reference to the previous node — it's already stored. The cost is extra memory per node for the additional pointer.",
          theoryNotes:
            "Doubly linked list structure:\n- Each node has: data, next pointer, and prev pointer\n- Supports forward and backward traversal\n- Deleting a node is simpler since node->prev and node->next are both directly available\n- Uses more memory per node than a singly linked list",
          examples: [
            { title: "Doubly linked list node", body: "struct DNode {\n    int data;\n    struct DNode *next;\n    struct DNode *prev;\n};" },
            { title: "Backward traversal", body: "struct DNode *current = tail;\nwhile (current != NULL) {\n    printf(\"%d \", current->data);\n    current = current->prev;\n}" },
          ],
          practiceQuestion: {
            topic: "Doubly Linked Lists",
            questionText: "What additional field does a doubly linked list node have compared to a singly linked list node?",
            options: { A: "A size field", B: "A prev pointer to the previous node", C: "Two data fields", D: "An index field" },
            correctOptionId: "B",
            correctReason: "Doubly linked list nodes add a prev pointer, enabling backward traversal in addition to forward.",
            wrongReasons: {
              A: "Nodes don't inherently store their own size.",
              C: "Nodes still typically store one data value, just with an extra pointer.",
              D: "An explicit index field isn't part of the standard doubly linked list node.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Doubly Linked Lists",
              questionText: "What is the main advantage of a doubly linked list over a singly linked list?",
              options: { A: "It uses less memory", B: "It supports traversal in both directions", C: "It doesn't need a head pointer", D: "It automatically sorts its elements" },
              correctOptionId: "B",
              correctReason: "The prev pointer allows moving backward through the list, which singly linked lists cannot do directly.",
              wrongReasons: {
                A: "Doubly linked lists use more memory per node, not less, due to the extra pointer.",
                C: "A head pointer (and often a tail pointer) is still needed.",
                D: "Neither singly nor doubly linked lists sort automatically; that requires explicit logic.",
              },
            },
            {
              topic: "Doubly Linked Lists",
              questionText: "What is a tradeoff of using a doubly linked list instead of a singly linked list?",
              options: { A: "Slower node access via index", B: "Extra memory usage per node for the prev pointer", C: "It cannot store integers", D: "It cannot be traversed at all" },
              correctOptionId: "B",
              correctReason: "Each node requires additional memory for the prev pointer compared to a singly linked node.",
              wrongReasons: {
                A: "Neither list type supports O(1) indexed access; this isn't a specific doubly linked list tradeoff.",
                C: "Doubly linked lists can store any data type, including integers.",
                D: "Doubly linked lists can be traversed in both directions, more flexibly than singly linked lists.",
              },
            },
            {
              topic: "Doubly Linked Lists",
              questionText: "In a doubly linked list, if node X is deleted, what must be updated?",
              options: {
                A: "Only X's next pointer",
                B: "X's neighboring nodes' next and prev pointers to bypass X",
                C: "The entire list must be rebuilt",
                D: "Nothing, deletion is automatic",
              },
              correctOptionId: "B",
              correctReason: "The node before X must point its next to X's next, and the node after X must point its prev to X's prev.",
              wrongReasons: {
                A: "X itself is being removed, so updating only its own pointer isn't sufficient — its neighbors must be reconnected.",
                C: "Only the pointers around the deleted node need updating, not the entire list.",
                D: "Deletion requires explicit pointer updates and freeing memory.",
              },
            },
          ],
        },
        {
          levelNumber: "L5",
          studyContent:
            "A circular linked list is a variation where the last node points back to the first node instead of pointing to NULL, forming a loop. This structure is useful for applications that need to cycle through elements repeatedly, such as round-robin CPU scheduling or managing a playlist that loops back to the beginning. Care must be taken when traversing to avoid infinite loops, since there's no NULL to signal the end.",
          theoryNotes:
            "Circular linked list characteristics:\n- The last node's next points back to the head instead of NULL\n- Traversal must use a different stopping condition, such as looping until you return to the starting node\n- Useful for round-robin scheduling and cyclic data processing\n- Can be singly or doubly circular",
          examples: [
            { title: "Detecting the end of traversal", body: "struct Node *current = head;\ndo {\n    printf(\"%d \", current->data);\n    current = current->next;\n} while (current != head);" },
            { title: "Round-robin use case", body: "// A circular list of processes lets a scheduler cycle through them repeatedly without a defined 'end'" },
          ],
          practiceQuestion: {
            topic: "Circular Linked Lists",
            questionText: "What distinguishes a circular linked list from a regular singly linked list?",
            options: {
              A: "It has no head node",
              B: "The last node points back to the head instead of NULL",
              C: "It can only store characters",
              D: "It has no data field in its nodes",
            },
            correctOptionId: "B",
            correctReason: "In a circular linked list, the last node's next pointer references the head, forming a loop instead of terminating at NULL.",
            wrongReasons: {
              A: "A circular linked list still has a head reference point.",
              C: "Circular linked lists can store any data type, not just characters.",
              D: "Nodes still contain a data field, just like other linked list variants.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Circular Linked Lists",
              questionText: "Why must traversal of a circular linked list use a different stopping condition than a regular linked list?",
              options: {
                A: "Because there is no NULL to signal the end of the list",
                B: "Because circular lists have no nodes",
                C: "Because circular lists cannot be traversed",
                D: "Because the data type changes mid-list",
              },
              correctOptionId: "A",
              correctReason: "Since the last node points back to the head rather than NULL, a naive NULL-check loop would run forever.",
              wrongReasons: {
                B: "Circular lists absolutely contain nodes, just connected in a loop.",
                C: "They can be traversed, just with a different loop-termination condition.",
                D: "The data type of nodes doesn't change; the structural connection does.",
              },
            },
            {
              topic: "Circular Linked Lists",
              questionText: "Which real-world scenario is a natural fit for a circular linked list?",
              options: {
                A: "Storing a fixed list of exactly one element",
                B: "Round-robin CPU scheduling that cycles through processes repeatedly",
                C: "Storing a single constant value",
                D: "Representing a value that never changes",
              },
              correctOptionId: "B",
              correctReason: "Round-robin scheduling needs to cycle through a set of processes repeatedly, which maps naturally onto a circular structure.",
              wrongReasons: {
                A: "A single-element scenario doesn't demonstrate the cyclic benefit of this structure.",
                C: "A constant value doesn't need any list structure at all.",
                D: "An unchanging value has no need for traversal or cycling.",
              },
            },
            {
              topic: "Circular Linked Lists",
              questionText: "In a circular linked list, what does the head pointer typically equal when the list is empty?",
              options: { A: "It points to itself", B: "NULL", C: "-1", D: "The tail node" },
              correctOptionId: "B",
              correctReason: "Just like other linked lists, an empty circular linked list is represented with head set to NULL.",
              wrongReasons: {
                A: "A node pointing to itself implies at least one node exists, contradicting an empty list.",
                C: "-1 is not the standard representation for an empty list's head pointer.",
                D: "With zero nodes, there is no tail node to reference either.",
              },
            },
          ],
        },
      ],
      assessmentQuestions: [
        {
          topic: "Arrays",
          questionText: "What is a key disadvantage of static arrays compared to linked lists?",
          options: { A: "Arrays cannot be indexed", B: "Arrays have a fixed size and costly middle insertions", C: "Arrays cannot store numbers", D: "Arrays are slower to read from" },
          correctOptionId: "B",
          correctReason: "Arrays are fixed in size and require shifting elements for middle insertions/deletions, unlike linked lists.",
          wrongReasons: {
            A: "Arrays are specifically known for fast, direct indexing.",
            C: "Arrays can store numeric data just fine.",
            D: "Arrays actually offer faster O(1) reads than linked lists' O(n) traversal.",
          },
        },
        {
          topic: "Singly Linked Lists",
          questionText: "What does each node in a singly linked list store, at minimum?",
          options: { A: "Data and a pointer to the next node", B: "Only a pointer, no data", C: "Two pointers and no data", D: "An array of values" },
          correctOptionId: "A",
          correctReason: "A singly linked list node stores a data value plus a pointer to the next node.",
          wrongReasons: {
            B: "Nodes must store actual data, not just a pointer.",
            C: "Singly linked list nodes have one pointer (next), not two.",
            D: "A node stores a single data value, not an entire array.",
          },
        },
        {
          topic: "Insertion and Deletion",
          questionText: "Why is head insertion in a linked list considered efficient?",
          options: { A: "It requires shifting all elements", B: "It only updates a couple of pointers in constant time", C: "It deletes the old head", D: "It requires sorting first" },
          correctOptionId: "B",
          correctReason: "Head insertion just updates the new node's next pointer and the head reference — no traversal or shifting needed.",
          wrongReasons: {
            A: "Unlike arrays, linked list insertion doesn't require shifting existing elements.",
            C: "The old head remains in the list; it becomes the second node, not deleted.",
            D: "No sorting step is involved in basic head insertion.",
          },
        },
        {
          topic: "Doubly Linked Lists",
          questionText: "What capability does a prev pointer add to a linked list node?",
          options: { A: "Faster array-style indexing", B: "The ability to traverse backward", C: "Automatic sorting", D: "Removal of the need for a head pointer" },
          correctOptionId: "B",
          correctReason: "The prev pointer lets traversal move backward from any node toward the start of the list.",
          wrongReasons: {
            A: "Linked lists, doubly or not, still lack O(1) indexed access like arrays.",
            C: "No automatic sorting occurs just from having a prev pointer.",
            D: "A head (and typically tail) pointer is still needed for entry points into the list.",
          },
        },
        {
          topic: "Circular Linked Lists",
          questionText: "What happens to the last node's next pointer in a circular linked list?",
          options: { A: "It is set to NULL", B: "It points back to the head node", C: "It is left uninitialized", D: "It points to itself only" },
          correctOptionId: "B",
          correctReason: "The defining feature of a circular linked list is that the last node's next points back to the head, forming a loop.",
          wrongReasons: {
            A: "Setting it to NULL would make this a regular (non-circular) linked list.",
            C: "Leaving it uninitialized would cause undefined behavior, not the defined circular structure.",
            D: "It points to the head node, not necessarily to itself.",
          },
        },
      ],
    },
    {
      title: "Stacks & Queues",
      order: 2,
      lessons: [
        {
          levelNumber: "L1",
          studyContent:
            "A stack is a linear data structure that follows the Last-In-First-Out (LIFO) principle: the most recently added element is the first one removed. Stacks support two primary operations — push (add an element to the top) and pop (remove the top element) — both of which run in O(1) time. Stacks can be implemented using either arrays or linked lists.",
          theoryNotes:
            "Stack operations:\n- push(x): adds x to the top of the stack — O(1)\n- pop(): removes and returns the top element — O(1)\n- peek()/top(): returns the top element without removing it — O(1)\n- isEmpty(): checks whether the stack has any elements\nAttempting to pop from an empty stack is called stack underflow.",
          examples: [
            { title: "Stack behavior (LIFO)", body: "push(1); push(2); push(3);\npop(); // removes 3\npop(); // removes 2" },
            { title: "Array-based stack push", body: "int stack[100];\nint top = -1;\nstack[++top] = 5; // push 5" },
          ],
          practiceQuestion: {
            topic: "Stack Concepts",
            questionText: "Which principle describes how a stack manages its elements?",
            options: { A: "First-In-First-Out (FIFO)", B: "Last-In-First-Out (LIFO)", C: "Random access", D: "Sorted order" },
            correctOptionId: "B",
            correctReason: "A stack removes the most recently added element first, which is the definition of LIFO.",
            wrongReasons: {
              A: "FIFO describes a queue's behavior, not a stack's.",
              C: "Stacks restrict access to the top element only, not arbitrary random access.",
              D: "Stacks don't maintain any sorted order by default.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Stack Concepts",
              questionText: "What does the push operation do to a stack?",
              options: { A: "Removes the top element", B: "Adds a new element to the top", C: "Sorts the stack", D: "Empties the stack" },
              correctOptionId: "B",
              correctReason: "push adds a new element onto the top of the stack.",
              wrongReasons: {
                A: "Removing the top element describes pop, not push.",
                C: "push does not reorder existing elements.",
                D: "push adds an element; it doesn't clear the stack.",
              },
            },
            {
              topic: "Stack Concepts",
              questionText: "What is the time complexity of both push and pop operations on a properly implemented stack?",
              options: { A: "O(n)", B: "O(log n)", C: "O(1)", D: "O(n log n)" },
              correctOptionId: "C",
              correctReason: "Both push and pop only interact with the top of the stack, making them constant-time operations.",
              wrongReasons: {
                A: "O(n) would be needed if elements had to shift, which stack operations don't require.",
                B: "O(log n) applies to structures like balanced trees, not basic stack operations.",
                D: "O(n log n) is far more expensive than the simple constant-time behavior of stacks.",
              },
            },
            {
              topic: "Stack Concepts",
              questionText: "What is 'stack underflow'?",
              options: {
                A: "Adding too many elements to a stack",
                B: "Attempting to pop from an empty stack",
                C: "A stack that has too much memory allocated",
                D: "A stack sorted in the wrong order",
              },
              correctOptionId: "B",
              correctReason: "Stack underflow occurs when a pop (or peek) is attempted on an already-empty stack.",
              wrongReasons: {
                A: "Adding too many elements to a fixed-size stack is called stack overflow, the opposite condition.",
                C: "Underflow is about having no elements, not about memory allocation size.",
                D: "Stacks don't inherently maintain a sort order, so this isn't related to underflow.",
              },
            },
          ],
        },
        {
          levelNumber: "L2",
          studyContent:
            "Stacks have several important applications beyond simple data storage. They are used to evaluate arithmetic expressions (such as converting infix to postfix notation), to implement undo functionality in editors, and to manage function call information during recursion — every recursive call pushes a new frame onto the call stack, and returning pops it off. Understanding this connection explains why deep, unbounded recursion can cause a stack overflow.",
          theoryNotes:
            "Common stack applications:\n- Expression evaluation: postfix expressions can be evaluated using a single stack\n- Undo/redo functionality: each action is pushed; undo pops the most recent one\n- Function call management: the call stack tracks active function calls, and recursion relies entirely on this mechanism\n- Balanced parentheses checking: push opening brackets, pop and match on closing ones",
          examples: [
            { title: "Evaluating postfix '2 3 +'", body: "push(2); push(3);\nx = pop(); y = pop(); // y=2, x=3\npush(y + x); // pushes 5" },
            { title: "Balanced parentheses check", body: "// For each '(' push it; for each ')' pop and check a match exists\n// If the stack is empty at the end, brackets are balanced" },
          ],
          practiceQuestion: {
            topic: "Stack Applications",
            questionText: "What underlying data structure manages active function calls, including recursive ones?",
            options: { A: "A queue", B: "A stack (the call stack)", C: "A linked list only", D: "An array only" },
            correctOptionId: "B",
            correctReason: "Function calls are tracked on the call stack, which follows LIFO order — the most recent call returns first.",
            wrongReasons: {
              A: "A queue follows FIFO order, which doesn't match how nested function calls return.",
              C: "While a call stack could be implemented with a linked list internally, the conceptual structure is a stack.",
              D: "Similarly, an array might be the underlying storage, but the abstract structure being used is a stack.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Stack Applications",
              questionText: "Which data structure is naturally suited for checking whether parentheses in an expression are balanced?",
              options: { A: "Stack", B: "Queue", C: "Simple integer counter only", D: "Sorted array" },
              correctOptionId: "A",
              correctReason: "A stack lets you push opening brackets and pop-and-match closing brackets, correctly handling nested pairs.",
              wrongReasons: {
                B: "A queue's FIFO order doesn't correctly match nested bracket pairs.",
                C: "A simple counter can check the total count but fails to catch incorrect nesting order.",
                D: "Sorting is irrelevant to matching nested bracket pairs.",
              },
            },
            {
              topic: "Stack Applications",
              questionText: "Why can deep unbounded recursion cause a stack overflow?",
              options: {
                A: "Because recursion doesn't use any memory",
                B: "Because each call adds a frame to the call stack, and too many frames exhaust available memory",
                C: "Because recursive functions run infinitely fast",
                D: "Because the compiler blocks recursion after 10 calls",
              },
              correctOptionId: "B",
              correctReason: "Every recursive call pushes a new stack frame; without a reachable base case, these frames accumulate until memory is exhausted.",
              wrongReasons: {
                A: "Each call does consume stack memory for its local variables and return address.",
                C: "Speed is unrelated to why the call stack overflows; it's about accumulated memory usage.",
                D: "There's no such fixed compiler-imposed call limit — the overflow is a memory limit, not a call-count rule.",
              },
            },
            {
              topic: "Stack Applications",
              questionText: "In undo functionality within an editor, what role does a stack typically play?",
              options: {
                A: "It stores actions so the most recent one can be undone first",
                B: "It sorts all past actions alphabetically",
                C: "It deletes the oldest action first",
                D: "It has no role in undo functionality",
              },
              correctOptionId: "A",
              correctReason: "Each action is pushed onto a stack; undo pops the most recently performed action, matching LIFO order naturally.",
              wrongReasons: {
                B: "Undo history isn't sorted alphabetically; it follows chronological LIFO order.",
                C: "Undoing the oldest action first would describe FIFO (queue) behavior, not typical undo behavior.",
                D: "Stacks are the natural and common structure used to implement undo history.",
              },
            },
          ],
        },
        {
          levelNumber: "L3",
          studyContent:
            "A queue is a linear data structure that follows the First-In-First-Out (FIFO) principle: the first element added is the first one removed, much like a line of people waiting. Queues support enqueue (adding to the rear) and dequeue (removing from the front), both O(1) operations. Queues are widely used for task scheduling, handling requests in order, and breadth-first search traversal.",
          theoryNotes:
            "Queue operations:\n- enqueue(x): adds x to the rear of the queue — O(1)\n- dequeue(): removes and returns the element at the front — O(1)\n- front(): returns the front element without removing it\n- Attempting to dequeue from an empty queue is called queue underflow",
          examples: [
            { title: "Queue behavior (FIFO)", body: "enqueue(1); enqueue(2); enqueue(3);\ndequeue(); // removes 1, the first one added" },
            { title: "Real-world analogy", body: "// A printer queue processes print jobs in the order they were submitted" },
          ],
          practiceQuestion: {
            topic: "Queue Concepts",
            questionText: "Which principle describes how a queue processes its elements?",
            options: { A: "Last-In-First-Out (LIFO)", B: "First-In-First-Out (FIFO)", C: "Random order", D: "Priority order only" },
            correctOptionId: "B",
            correctReason: "A queue processes elements in the exact order they were added, which is the definition of FIFO.",
            wrongReasons: {
              A: "LIFO describes a stack's behavior, not a queue's.",
              C: "Queue order is strictly determined by insertion order, not random.",
              D: "Basic queues use insertion order, not priority — that's a separate structure called a priority queue.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Queue Concepts",
              questionText: "What does the enqueue operation do?",
              options: { A: "Removes the front element", B: "Adds an element to the rear of the queue", C: "Sorts the queue", D: "Clears the queue" },
              correctOptionId: "B",
              correctReason: "enqueue adds a new element to the rear (back) of the queue.",
              wrongReasons: {
                A: "Removing the front element describes dequeue, not enqueue.",
                C: "enqueue only appends an element; it doesn't reorder the queue.",
                D: "enqueue adds data, it does not clear anything.",
              },
            },
            {
              topic: "Queue Concepts",
              questionText: "Which of these is a real-world scenario that models a queue well?",
              options: { A: "A stack of plates, taken from the top", B: "People waiting in a line for a billing counter", C: "Undo history in a text editor", D: "A single unchanging constant" },
              correctOptionId: "B",
              correctReason: "A line of people is served in the order they arrived — the essence of FIFO, matching queue behavior.",
              wrongReasons: {
                A: "Taking plates from the top of a stack is a LIFO scenario, not FIFO.",
                C: "Undo history is LIFO — most recent action undone first — matching a stack, not a queue.",
                D: "A constant value has no ordering behavior at all.",
              },
            },
            {
              topic: "Queue Concepts",
              questionText: "What is the time complexity of dequeue in a properly implemented queue?",
              options: { A: "O(n)", B: "O(1)", C: "O(log n)", D: "O(n^2)" },
              correctOptionId: "B",
              correctReason: "Dequeue removes only the front element and updates a pointer/index, making it constant time.",
              wrongReasons: {
                A: "O(n) would apply if all elements had to shift, which a properly implemented queue avoids.",
                C: "O(log n) applies to structures like balanced trees, not basic queue operations.",
                D: "O(n^2) vastly overstates the actual cost of a single dequeue operation.",
              },
            },
          ],
        },
        {
          levelNumber: "L4",
          studyContent:
            "A circular queue solves a practical inefficiency in simple array-based queues: after several dequeue operations, the front of the usable space moves forward, wasting the array slots at the beginning even though they're empty. A circular queue treats the underlying array as circular, wrapping the rear pointer back to index 0 once it reaches the end, allowing full reuse of the allocated space.",
          theoryNotes:
            "Circular queue mechanics:\n- rear and front indices wrap around using modulo arithmetic: index = (index + 1) % capacity\n- This reuses freed slots at the beginning of the array instead of leaving them permanently wasted\n- The queue is full when (rear + 1) % capacity == front, and empty when front == rear (with a size counter often used to disambiguate the two)",
          examples: [
            { title: "Wrapping the rear index", body: "rear = (rear + 1) % capacity; // wraps back to 0 after reaching the last index" },
            { title: "Checking if full", body: "if ((rear + 1) % capacity == front) {\n    // queue is full\n}" },
          ],
          practiceQuestion: {
            topic: "Circular Queues",
            questionText: "What problem does a circular queue solve compared to a simple linear array-based queue?",
            options: {
              A: "It allows storing more data types",
              B: "It reuses array slots freed by earlier dequeues instead of wasting them",
              C: "It removes the need for a front pointer",
              D: "It sorts elements automatically",
            },
            correctOptionId: "B",
            correctReason: "By wrapping indices with modulo arithmetic, a circular queue reuses space at the beginning of the array that a linear queue would otherwise waste.",
            wrongReasons: {
              A: "This is unrelated to what data types can be stored.",
              C: "A front pointer/index is still needed to track the queue's front position.",
              D: "Circular queues don't perform any automatic sorting.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Circular Queues",
              questionText: "How is the rear index updated when inserting into a circular queue of capacity n?",
              options: { A: "rear = rear + 1 always", B: "rear = (rear + 1) % n", C: "rear = 0 always", D: "rear = rear - 1" },
              correctOptionId: "B",
              correctReason: "Using modulo n wraps the index back to 0 once it passes the last valid index, which is the defining trick of a circular queue.",
              wrongReasons: {
                A: "Without the modulo wraparound, rear would eventually go out of bounds.",
                C: "Resetting to 0 every time would overwrite the queue instead of correctly advancing it.",
                D: "Decrementing would move backward, which is incorrect for adding new elements at the rear.",
              },
            },
            {
              topic: "Circular Queues",
              questionText: "In a simple linear (non-circular) array-based queue, what happens to slots freed by dequeue operations?",
              options: {
                A: "They are automatically reused for new enqueues",
                B: "They remain unused even though enqueue continues to fill later indices",
                C: "They are deleted from the array entirely",
                D: "They cause a compilation error",
              },
              correctOptionId: "B",
              correctReason: "Without wraparound logic, a linear queue simply advances its front index and never revisits earlier freed slots, wasting that space.",
              wrongReasons: {
                A: "This reuse behavior is exactly what a circular queue adds — a plain linear queue does not do this.",
                C: "The array's total size doesn't shrink; the slots just go unused.",
                D: "This is a logical space-efficiency issue, not a compilation error.",
              },
            },
            {
              topic: "Circular Queues",
              questionText: "Which condition commonly indicates a circular queue is full?",
              options: { A: "front == rear only", B: "(rear + 1) % capacity == front", C: "rear == capacity - 1 only", D: "front == 0" },
              correctOptionId: "B",
              correctReason: "This condition detects that advancing rear one more step would collide with front, meaning the queue has no more free slots.",
              wrongReasons: {
                A: "front == rear alone is ambiguous — it can also mean the queue is empty, without an extra size counter.",
                C: "rear reaching the last index doesn't necessarily mean the queue is full since it can wrap around.",
                D: "front being 0 says nothing conclusive about how full the queue is.",
              },
            },
          ],
        },
        {
          levelNumber: "L5",
          studyContent:
            "Beyond the basic FIFO queue, two useful variations exist: the deque (double-ended queue), which allows insertion and removal from both the front and rear, and the priority queue, where each element has an associated priority and the element with the highest priority is served first, regardless of insertion order. Priority queues are commonly implemented using a heap for efficient priority-based access.",
          theoryNotes:
            "Queue variations:\n- Deque: supports insertFront, insertRear, deleteFront, deleteRear — all O(1)\n- Priority queue: elements are served based on priority, not insertion order\n- A min-heap or max-heap is the typical underlying structure for an efficient priority queue\n- Priority queues are used in algorithms like Dijkstra's shortest path and task schedulers",
          examples: [
            { title: "Deque operations", body: "insertFront(1);  // deque: [1]\ninsertRear(2);   // deque: [1, 2]\ndeleteFront();   // deque: [2]" },
            { title: "Priority queue example", body: "// Tasks: {priority: 1, name: 'urgent'}, {priority: 5, name: 'later'}\n// A priority queue serves 'urgent' first despite arriving after other tasks" },
          ],
          practiceQuestion: {
            topic: "Deque and Priority Queue",
            questionText: "What distinguishes a priority queue from a standard FIFO queue?",
            options: {
              A: "Elements are served based on priority value, not arrival order",
              B: "It can only store one element at a time",
              C: "It never removes elements",
              D: "It behaves exactly like a stack",
            },
            correctOptionId: "A",
            correctReason: "A priority queue serves the highest-priority element first, regardless of when it was inserted, unlike a standard FIFO queue.",
            wrongReasons: {
              B: "Priority queues can hold many elements simultaneously, just like regular queues.",
              C: "Removal (extracting the highest-priority element) is a core priority queue operation.",
              D: "It doesn't follow LIFO order like a stack; it follows priority order.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Deque and Priority Queue",
              questionText: "What operations does a deque support that a standard queue does not?",
              options: {
                A: "Insertion and deletion from both ends",
                B: "Only insertion at the rear",
                C: "Only deletion from the front",
                D: "Sorting all elements automatically",
              },
              correctOptionId: "A",
              correctReason: "A deque uniquely allows inserting and deleting from both the front and rear, unlike a standard FIFO-only queue.",
              wrongReasons: {
                B: "Rear-only insertion is a standard queue's behavior, not what makes a deque distinct.",
                C: "Front-only deletion is also standard queue behavior, not the deque's distinguishing feature.",
                D: "Deques don't automatically sort their contents.",
              },
            },
            {
              topic: "Deque and Priority Queue",
              questionText: "Which underlying data structure is most commonly used to implement an efficient priority queue?",
              options: { A: "A plain unsorted array", B: "A heap", C: "A single linked list without ordering", D: "A stack" },
              correctOptionId: "B",
              correctReason: "Heaps efficiently maintain access to the highest (or lowest) priority element in O(log n) for insertions and removals.",
              wrongReasons: {
                A: "An unsorted array would require an O(n) scan to find the highest-priority element each time.",
                C: "An unordered linked list has the same inefficiency as an unsorted array for finding the priority element.",
                D: "A stack maintains LIFO order and has no concept of priority at all.",
              },
            },
            {
              topic: "Deque and Priority Queue",
              questionText: "In a real-world task scheduler using a priority queue, what determines which task runs next?",
              options: { A: "Whichever task was submitted first, always", B: "The task's assigned priority value", C: "Random selection", D: "Alphabetical order of task names" },
              correctOptionId: "B",
              correctReason: "A priority queue always serves the element with the highest priority next, independent of arrival order.",
              wrongReasons: {
                A: "That describes plain FIFO queue behavior, not a priority queue.",
                C: "Selection is deterministic based on priority, not random.",
                D: "Task names and their alphabetical order have nothing to do with priority queue ordering.",
              },
            },
          ],
        },
      ],
      assessmentQuestions: [
        {
          topic: "Stack Concepts",
          questionText: "Which operation removes the most recently added element from a stack?",
          options: { A: "enqueue", B: "dequeue", C: "pop", D: "peek" },
          correctOptionId: "C",
          correctReason: "pop removes and returns the top (most recently added) element of a stack.",
          wrongReasons: {
            A: "enqueue is a queue operation for adding elements, not a stack operation.",
            B: "dequeue is a queue operation for removing elements, not a stack operation.",
            D: "peek only views the top element without removing it.",
          },
        },
        {
          topic: "Stack Applications",
          questionText: "Recursive function calls are managed using which underlying structure?",
          options: { A: "A queue", B: "A stack", C: "A hash table", D: "An array only, never a stack" },
          correctOptionId: "B",
          correctReason: "The call stack tracks active function calls in LIFO order, matching how recursive calls return.",
          wrongReasons: {
            A: "A queue's FIFO order doesn't match how nested calls return in reverse order of invocation.",
            C: "Hash tables are used for key-based lookup, unrelated to managing call frames.",
            D: "The abstract structure used is a stack, regardless of its internal array-based implementation.",
          },
        },
        {
          topic: "Queue Concepts",
          questionText: "Which end of a queue does dequeue remove an element from?",
          options: { A: "The rear", B: "The front", C: "The middle", D: "A random position" },
          correctOptionId: "B",
          correctReason: "dequeue removes the element at the front of the queue, matching FIFO order.",
          wrongReasons: {
            A: "The rear is where enqueue adds elements, not where dequeue removes them.",
            C: "Standard queues don't support removal from the middle.",
            D: "Queue removal is deterministic (front), not random.",
          },
        },
        {
          topic: "Circular Queues",
          questionText: "What technique allows a circular queue's index to wrap back to the start of the array?",
          options: { A: "Recursion", B: "Modulo arithmetic", C: "Sorting", D: "Pointer casting" },
          correctOptionId: "B",
          correctReason: "Using index % capacity wraps the index back to 0 once it passes the last valid position.",
          wrongReasons: {
            A: "Recursion is unrelated to index wraparound logic.",
            C: "Sorting reorders elements; it doesn't control index wraparound.",
            D: "Pointer casting changes a pointer's type, unrelated to circular index math.",
          },
        },
        {
          topic: "Deque and Priority Queue",
          questionText: "In a priority queue, which element is served first?",
          options: { A: "The first one inserted, always", B: "The one with the highest priority", C: "The last one inserted, always", D: "A randomly chosen element" },
          correctOptionId: "B",
          correctReason: "A priority queue always serves the element with the highest priority, regardless of when it was added.",
          wrongReasons: {
            A: "Serving strictly by insertion order describes a plain FIFO queue, not a priority queue.",
            C: "Serving the last one inserted describes LIFO (stack) order, not priority order.",
            D: "Selection is based on priority value, not randomness.",
          },
        },
      ],
    },
    {
      title: "Trees & Graphs",
      order: 3,
      lessons: [
        {
          levelNumber: "L1",
          studyContent:
            "A binary tree is a hierarchical data structure in which each node has at most two children, commonly referred to as the left child and the right child. Trees are used to represent hierarchical relationships efficiently, such as file systems, organizational charts, and expression parsing. The topmost node is called the root, and nodes with no children are called leaves.",
          theoryNotes:
            "Binary tree terminology:\n- Root: the topmost node with no parent\n- Leaf: a node with no children\n- Height: the number of edges on the longest path from root to a leaf\n- Each node has at most two children: left and right\nUnlike linear structures (arrays, lists), trees represent hierarchical, branching relationships.",
          examples: [
            { title: "Binary tree node structure", body: "struct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n};" },
            { title: "A small tree", body: "        10\n       /  \\\n      5    15\n// 10 is the root, 5 and 15 are its children (both leaves here)" },
          ],
          practiceQuestion: {
            topic: "Binary Trees",
            questionText: "What is the maximum number of children a node can have in a binary tree?",
            options: { A: "1", B: "2", C: "3", D: "Unlimited" },
            correctOptionId: "B",
            correctReason: "By definition, a binary tree restricts every node to at most two children (left and right).",
            wrongReasons: {
              A: "A node can have up to two children, not just one.",
              C: "Three or more children would describe a general tree, not a binary tree.",
              D: "Binary trees specifically cap child count at two; unlimited children describe a general tree.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Binary Trees",
              questionText: "What is the term for a node with no children in a tree?",
              options: { A: "Root", B: "Leaf", C: "Parent", D: "Sibling" },
              correctOptionId: "B",
              correctReason: "A leaf node is one with no children — it's a terminal point in the tree.",
              wrongReasons: {
                A: "The root is the topmost node, not defined by having no children.",
                C: "A parent node has at least one child by definition.",
                D: "Siblings are nodes sharing the same parent, unrelated to having no children.",
              },
            },
            {
              topic: "Binary Trees",
              questionText: "What is the root of a tree?",
              options: { A: "Any leaf node", B: "The topmost node with no parent", C: "The node with the most children", D: "The last node inserted" },
              correctOptionId: "B",
              correctReason: "The root is the single topmost node in a tree, from which all other nodes descend, and it has no parent itself.",
              wrongReasons: {
                A: "Leaves are typically at the bottom of the tree, not the root.",
                C: "In a binary tree, all nodes have at most 2 children, so this doesn't uniquely define the root.",
                D: "The root is defined by its structural position, not by insertion order.",
              },
            },
            {
              topic: "Binary Trees",
              questionText: "Which real-world scenario is naturally modeled using a tree structure?",
              options: {
                A: "A single unordered list of numbers",
                B: "A file system with folders containing subfolders and files",
                C: "A fixed constant value",
                D: "A simple counter variable",
              },
              correctOptionId: "B",
              correctReason: "File systems have a natural hierarchical, branching structure — folders contain subfolders and files — which maps directly onto a tree.",
              wrongReasons: {
                A: "An unordered flat list doesn't have the hierarchical/branching relationships trees represent.",
                C: "A single constant has no structure to represent at all.",
                D: "A simple counter is a scalar value, not a hierarchical structure.",
              },
            },
          ],
        },
        {
          levelNumber: "L2",
          studyContent:
            "A Binary Search Tree (BST) is a binary tree with an ordering property: for every node, all values in its left subtree are smaller, and all values in its right subtree are larger. This ordering enables efficient searching, insertion, and deletion, all averaging O(log n) time in a balanced tree — though a poorly balanced (skewed) BST can degrade to O(n), behaving like a linked list.",
          theoryNotes:
            "BST property:\n- Left subtree values < node's value\n- Right subtree values > node's value\n- Search: compare with current node, go left or right accordingly, halving the search space each step\n- Average case: O(log n) for search/insert/delete; Worst case (skewed tree): O(n)",
          examples: [
            { title: "A valid BST", body: "        8\n       / \\\n      3   10\n     / \\    \\\n    1   6    14\n// Left subtree of 8 (1,3,6) are all < 8; right subtree (10,14) are all > 8" },
            { title: "Searching for 6", body: "// Start at 8: 6 < 8, go left to 3\n// At 3: 6 > 3, go right to 6\n// Found 6 in 2 comparisons instead of scanning all nodes" },
          ],
          practiceQuestion: {
            topic: "Binary Search Trees",
            questionText: "In a valid BST, where must all values smaller than a node's value be located?",
            options: { A: "In the right subtree", B: "In the left subtree", C: "Anywhere in the tree", D: "In a separate tree entirely" },
            correctOptionId: "B",
            correctReason: "By the BST property, all values smaller than a given node must reside in that node's left subtree.",
            wrongReasons: {
              A: "The right subtree must contain values larger than the node, not smaller.",
              C: "The BST property strictly constrains their location to the left subtree, not anywhere.",
              D: "The left subtree is still part of the same tree, not a separate structure.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Binary Search Trees",
              questionText: "What is the average time complexity of searching in a balanced BST?",
              options: { A: "O(1)", B: "O(log n)", C: "O(n)", D: "O(n^2)" },
              correctOptionId: "B",
              correctReason: "A balanced BST allows the search space to be halved at each step, giving O(log n) average performance.",
              wrongReasons: {
                A: "O(1) would require direct access without comparisons, which a BST search doesn't provide.",
                C: "O(n) describes the worst case (a skewed tree), not the average, balanced case.",
                D: "O(n^2) is far worse than what a BST search actually achieves.",
              },
            },
            {
              topic: "Binary Search Trees",
              questionText: "What happens to BST search performance if the tree becomes severely skewed (e.g., every node has only a right child)?",
              options: {
                A: "It stays O(log n) regardless",
                B: "It degrades toward O(n), behaving like a linked list",
                C: "It becomes O(1)",
                D: "The tree becomes invalid and unusable",
              },
              correctOptionId: "B",
              correctReason: "A skewed BST loses its branching advantage and search degrades to linear time, similar to traversing a linked list.",
              wrongReasons: {
                A: "The O(log n) guarantee depends on reasonable balance, which a skewed tree lacks.",
                C: "Performance gets worse, not better, when skewed — it does not become constant time.",
                D: "A skewed tree is still a valid BST structurally; it's just inefficient.",
              },
            },
            {
              topic: "Binary Search Trees",
              questionText: "When inserting a new value into a BST, how is its correct position determined?",
              options: {
                A: "It is always inserted as the new root",
                B: "By comparing with existing nodes and moving left or right until an empty spot is found",
                C: "It is inserted at a random empty leaf position",
                D: "It replaces the existing root's value",
              },
              correctOptionId: "B",
              correctReason: "Insertion follows the same comparison logic as search, moving left or right based on value comparisons until reaching a NULL spot.",
              wrongReasons: {
                A: "New values aren't automatically made the root; the existing structure is preserved and extended.",
                C: "Placement is determined by value comparisons, not randomness.",
                D: "Insertion adds a new node; it doesn't overwrite the existing root's value.",
              },
            },
          ],
        },
        {
          levelNumber: "L3",
          studyContent:
            "Tree traversal refers to visiting every node in a tree systematically. The three classic depth-first traversal orders for a binary tree are inorder (left, node, right), preorder (node, left, right), and postorder (left, right, node). Inorder traversal of a BST specifically visits nodes in ascending sorted order, which is a particularly useful property.",
          theoryNotes:
            "Traversal orders:\n- Inorder (Left, Node, Right): produces sorted order for a BST\n- Preorder (Node, Left, Right): useful for copying/serializing a tree structure\n- Postorder (Left, Right, Node): useful for safely deleting a tree, since children are processed before the parent",
          examples: [
            { title: "Inorder traversal function", body: "void inorder(struct Node *root) {\n    if (root == NULL) return;\n    inorder(root->left);\n    printf(\"%d \", root->data);\n    inorder(root->right);\n}" },
            { title: "Traversal orders on a small tree", body: "//      2\n//     / \\\n//    1   3\n// Inorder:   1 2 3\n// Preorder:  2 1 3\n// Postorder: 1 3 2" },
          ],
          practiceQuestion: {
            topic: "Tree Traversals",
            questionText: "Which traversal order visits the nodes of a BST in ascending sorted order?",
            options: { A: "Preorder", B: "Postorder", C: "Inorder", D: "None of them" },
            correctOptionId: "C",
            correctReason: "Inorder traversal (left, node, right) naturally produces ascending sorted order for a valid BST.",
            wrongReasons: {
              A: "Preorder visits the node before its subtrees, which does not yield sorted order.",
              B: "Postorder visits the node after both subtrees, which also doesn't yield sorted order.",
              D: "Inorder specifically has this sorted-order property for BSTs.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Tree Traversals",
              questionText: "In preorder traversal, in what sequence is each node processed relative to its subtrees?",
              options: { A: "Left, Right, Node", B: "Node, Left, Right", C: "Left, Node, Right", D: "Right, Node, Left" },
              correctOptionId: "B",
              correctReason: "Preorder visits the current node first, then recursively traverses the left subtree, then the right subtree.",
              wrongReasons: {
                A: "That sequence describes postorder traversal.",
                C: "That sequence describes inorder traversal.",
                D: "This is not one of the three standard depth-first traversal orders.",
              },
            },
            {
              topic: "Tree Traversals",
              questionText: "Which traversal order is commonly used when you need to safely delete an entire tree, freeing children before their parent?",
              options: { A: "Preorder", B: "Inorder", C: "Postorder", D: "Level-order" },
              correctOptionId: "C",
              correctReason: "Postorder visits both children before the node itself, ensuring child nodes are freed before their parent is freed.",
              wrongReasons: {
                A: "Preorder visits the parent first, which would leave you unable to reach freed children's data safely afterward.",
                B: "Inorder doesn't guarantee children are fully processed before the parent in the way deletion requires.",
                D: "Level-order traversal visits nodes breadth-first, not in a parent-after-children order suited for deletion.",
              },
            },
            {
              topic: "Tree Traversals",
              questionText: "For the tree with root 2, left child 1, right child 3, what is the postorder traversal sequence?",
              options: { A: "2 1 3", B: "1 2 3", C: "1 3 2", D: "3 1 2" },
              correctOptionId: "C",
              correctReason: "Postorder visits left, then right, then the node itself: 1 (left), 3 (right), 2 (node) = 1 3 2.",
              wrongReasons: {
                A: "2 1 3 is the preorder sequence (node, left, right), not postorder.",
                B: "1 2 3 is the inorder sequence (left, node, right), not postorder.",
                D: "3 1 2 does not match any of the three standard traversal orders for this tree.",
              },
            },
          ],
        },
        {
          levelNumber: "L4",
          studyContent:
            "A graph is a more general data structure than a tree, consisting of a set of vertices (nodes) connected by edges, without the strict hierarchical parent-child constraint of trees. Graphs can be directed (edges have a direction) or undirected, and weighted (edges carry a cost) or unweighted. The two most common ways to represent a graph in code are the adjacency matrix and the adjacency list.",
          theoryNotes:
            "Graph representations:\n- Adjacency matrix: a 2D array where matrix[i][j] = 1 (or weight) if an edge exists between vertex i and j — O(V^2) space, O(1) edge lookup\n- Adjacency list: each vertex stores a list of its directly connected neighbors — O(V + E) space, more efficient for sparse graphs\nDirected graphs have edges with direction (A -> B does not imply B -> A); undirected graphs treat edges as bidirectional.",
          examples: [
            { title: "Adjacency matrix for 3 vertices", body: "//    A  B  C\n// A [0, 1, 1]\n// B [1, 0, 0]\n// C [1, 0, 0]\n// A-B and A-C are connected" },
            { title: "Adjacency list for the same graph", body: "A: [B, C]\nB: [A]\nC: [A]" },
          ],
          practiceQuestion: {
            topic: "Graph Representations",
            questionText: "Which graph representation is generally more space-efficient for a sparse graph (few edges relative to vertices)?",
            options: { A: "Adjacency matrix", B: "Adjacency list", C: "Both are always identical in space usage", D: "Neither can represent sparse graphs" },
            correctOptionId: "B",
            correctReason: "An adjacency list only stores actual edges (O(V + E) space), whereas an adjacency matrix always uses O(V^2) space regardless of how few edges exist.",
            wrongReasons: {
              A: "Adjacency matrices waste space on non-existent edges, making them inefficient for sparse graphs.",
              C: "Their space usage differs significantly, especially as the number of vertices grows with few edges.",
              D: "Both representations can represent sparse graphs; the list is just more space-efficient for them.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Graph Representations",
              questionText: "In a directed graph, if there is an edge from A to B, does that guarantee an edge from B to A?",
              options: { A: "Yes, always", B: "No, direction matters and the reverse edge may not exist", C: "Only if the graph has 2 vertices", D: "Only in weighted graphs" },
              correctOptionId: "B",
              correctReason: "In a directed graph, edges have direction — an edge A -> B does not imply a corresponding B -> A edge exists.",
              wrongReasons: {
                A: "This describes undirected graphs, where edges are inherently bidirectional.",
                C: "The number of vertices doesn't determine whether edges are bidirectional; direction is a separate graph property.",
                D: "Whether a graph is weighted is unrelated to whether it's directed.",
              },
            },
            {
              topic: "Graph Representations",
              questionText: "What does matrix[i][j] = 1 typically represent in an unweighted adjacency matrix?",
              options: { A: "Vertex i has value 1", B: "An edge exists between vertex i and vertex j", C: "Vertex j is the root", D: "There are 1 total vertices" },
              correctOptionId: "B",
              correctReason: "In an unweighted adjacency matrix, a 1 at position [i][j] indicates a direct edge connects vertices i and j.",
              wrongReasons: {
                A: "The matrix entry represents a connection between two vertices, not a value stored at a single vertex.",
                C: "Graphs don't have a 'root' concept the way trees do; adjacency matrices don't encode this.",
                D: "The matrix entry describes a single edge's presence, not a total vertex count.",
              },
            },
            {
              topic: "Graph Representations",
              questionText: "What is the space complexity of an adjacency matrix for a graph with V vertices?",
              options: { A: "O(V)", B: "O(V + E)", C: "O(V^2)", D: "O(log V)" },
              correctOptionId: "C",
              correctReason: "An adjacency matrix always allocates a V x V grid, regardless of how many edges actually exist, giving O(V^2) space.",
              wrongReasons: {
                A: "O(V) would undercount the matrix's actual 2D storage requirement.",
                B: "O(V + E) describes the more space-efficient adjacency list representation instead.",
                D: "O(log V) is far smaller than what a full V x V matrix actually requires.",
              },
            },
          ],
        },
        {
          levelNumber: "L5",
          studyContent:
            "Graph traversal algorithms visit all reachable vertices starting from a given source. Breadth-First Search (BFS) explores all neighbors at the current depth before moving deeper, using a queue, and is ideal for finding the shortest path in an unweighted graph. Depth-First Search (DFS) explores as far as possible along one branch before backtracking, typically implemented using a stack or recursion.",
          theoryNotes:
            "BFS vs DFS:\n- BFS: uses a queue, explores level by level, finds shortest path in unweighted graphs\n- DFS: uses a stack (or recursion), explores deeply before backtracking, useful for detecting cycles and exploring all paths\n- Both mark visited vertices to avoid processing the same vertex twice and getting stuck in cycles",
          examples: [
            { title: "BFS using a queue", body: "queue.enqueue(start);\nvisited[start] = true;\nwhile (!queue.isEmpty()) {\n    v = queue.dequeue();\n    for (neighbor in adj[v]) {\n        if (!visited[neighbor]) {\n            visited[neighbor] = true;\n            queue.enqueue(neighbor);\n        }\n    }\n}" },
            { title: "DFS using recursion", body: "void dfs(int v) {\n    visited[v] = true;\n    for (neighbor in adj[v]) {\n        if (!visited[neighbor]) dfs(neighbor);\n    }\n}" },
          ],
          practiceQuestion: {
            topic: "Graph Traversals",
            questionText: "Which data structure does Breadth-First Search (BFS) rely on to explore level by level?",
            options: { A: "A stack", B: "A queue", C: "A binary tree", D: "A hash table" },
            correctOptionId: "B",
            correctReason: "BFS uses a queue to process vertices in the order they were discovered, ensuring level-by-level exploration.",
            wrongReasons: {
              A: "A stack is used by DFS, not BFS, and would produce depth-first order instead.",
              C: "A binary tree is a different structure being possibly traversed, not the mechanism BFS itself uses.",
              D: "A hash table isn't the core structure driving BFS's traversal order.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Graph Traversals",
              questionText: "Why is BFS well-suited for finding the shortest path in an unweighted graph?",
              options: {
                A: "It explores vertices randomly",
                B: "It explores all vertices at the current distance before moving farther, guaranteeing the first time a vertex is reached is via the shortest path",
                C: "It only works on trees, not graphs",
                D: "It always visits every vertex exactly once regardless of connectivity",
              },
              correctOptionId: "B",
              correctReason: "Because BFS processes vertices level by level, the first time it reaches any vertex is guaranteed to be via the fewest possible edges.",
              wrongReasons: {
                A: "BFS exploration order is systematic (queue-based), not random.",
                C: "BFS works on general graphs, not just trees.",
                D: "If a graph is disconnected, BFS from one source won't reach vertices in a separate component at all.",
              },
            },
            {
              topic: "Graph Traversals",
              questionText: "What is the purpose of a 'visited' array/set during graph traversal?",
              options: {
                A: "To sort the vertices",
                B: "To avoid revisiting the same vertex repeatedly, which is essential in graphs with cycles",
                C: "To count the total number of edges",
                D: "To store the final shortest path length only",
              },
              correctOptionId: "B",
              correctReason: "Marking vertices as visited prevents infinite loops in graphs with cycles and avoids redundant processing.",
              wrongReasons: {
                A: "The visited array tracks traversal state, not vertex ordering.",
                C: "It tracks which vertices have been processed, not a count of edges.",
                D: "While path length can be derived using additional bookkeeping, the visited array itself just tracks traversal state.",
              },
            },
            {
              topic: "Graph Traversals",
              questionText: "Which traversal, DFS or BFS, is more naturally implemented using recursion?",
              options: { A: "BFS", B: "DFS", C: "Neither can use recursion", D: "Both require recursion" },
              correctOptionId: "B",
              correctReason: "DFS naturally maps to recursion, since each recursive call explores one neighbor deeply before returning to try the next.",
              wrongReasons: {
                A: "BFS is naturally implemented with an explicit queue and iteration, not recursion.",
                C: "DFS is commonly and naturally implemented using recursion.",
                D: "BFS is typically implemented iteratively with a queue, not recursion.",
              },
            },
          ],
        },
      ],
      assessmentQuestions: [
        {
          topic: "Binary Trees",
          questionText: "What is the maximum number of children any node can have in a binary tree?",
          options: { A: "1", B: "2", C: "Unlimited", D: "0" },
          correctOptionId: "B",
          correctReason: "A binary tree restricts every node to at most two children by definition.",
          wrongReasons: {
            A: "Nodes can have up to two children, not just one.",
            C: "Unlimited children would describe a general tree, not a binary tree.",
            D: "Only leaf nodes have zero children; internal nodes can have up to two.",
          },
        },
        {
          topic: "Binary Search Trees",
          questionText: "What ordering property must every node in a valid BST satisfy?",
          options: {
            A: "Left subtree values are smaller, right subtree values are larger",
            B: "All values must be even numbers",
            C: "Left subtree values are always larger",
            D: "There is no ordering requirement",
          },
          correctOptionId: "A",
          correctReason: "This left-smaller, right-larger property is the defining characteristic of a Binary Search Tree.",
          wrongReasons: {
            B: "BSTs work with any comparable values, not specifically even numbers.",
            C: "This reverses the actual BST ordering rule.",
            D: "The BST ordering property is mandatory; without it, the tree is just a regular binary tree.",
          },
        },
        {
          topic: "Tree Traversals",
          questionText: "Which traversal order produces ascending sorted output for a BST?",
          options: { A: "Preorder", B: "Postorder", C: "Inorder", D: "Level-order only" },
          correctOptionId: "C",
          correctReason: "Inorder traversal (left, node, right) visits BST nodes in ascending sorted order.",
          wrongReasons: {
            A: "Preorder does not produce sorted output.",
            B: "Postorder also does not produce sorted output.",
            D: "Level-order traversal visits by depth level, not in sorted value order.",
          },
        },
        {
          topic: "Graph Representations",
          questionText: "Which graph representation uses O(V^2) space regardless of the number of edges?",
          options: { A: "Adjacency list", B: "Adjacency matrix", C: "Linked list", D: "Binary search tree" },
          correctOptionId: "B",
          correctReason: "An adjacency matrix always allocates a full V x V grid, giving O(V^2) space regardless of actual edge count.",
          wrongReasons: {
            A: "Adjacency lists scale with O(V + E), the actual number of edges, not a fixed V^2.",
            C: "A linked list is not a standard graph representation technique in this context.",
            D: "A BST is unrelated to graph representation; it's a different data structure entirely.",
          },
        },
        {
          topic: "Graph Traversals",
          questionText: "Which traversal algorithm is best suited for finding the shortest path in an unweighted graph?",
          options: { A: "DFS", B: "BFS", C: "Inorder traversal", D: "Postorder traversal" },
          correctOptionId: "B",
          correctReason: "BFS explores level by level, guaranteeing the shortest path (fewest edges) is found first in an unweighted graph.",
          wrongReasons: {
            A: "DFS explores deeply first and does not guarantee the shortest path is found first.",
            C: "Inorder traversal is specific to binary trees, not general graphs.",
            D: "Postorder traversal is also specific to trees, not applicable to general graph shortest-path finding.",
          },
        },
      ],
    },
  ],
};

export default dataStructures;
