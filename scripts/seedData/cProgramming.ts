import type { SubjectSeed } from "./types";

const cProgramming: SubjectSeed = {
  subjectCode: "c-programming",
  name: "C Programming",
  schemaType: "TYPE_1_TECHNICAL_LANGUAGE",
  order: 1,
  chapters: [
    {
      title: "Introduction to C & Data Types",
      order: 1,
      lessons: [
        {
          levelNumber: "L1",
          studyContent:
            "C is a general-purpose, procedural programming language developed by Dennis Ritchie in 1972 at Bell Labs. It gives programmers direct control over memory and hardware, which is why operating systems, compilers, and embedded systems are still written in C today. Every C program starts execution from the main() function, and the compiler translates the source code into machine code before it runs.",
          theoryNotes:
            "A minimal C program has four parts:\n- Preprocessor directives (e.g. #include <stdio.h>)\n- The main() function, the program's entry point\n- Statements terminated by a semicolon\n- Curly braces {} that define a block's scope",
          examples: [
            {
              title: "Smallest valid C program",
              body: '#include <stdio.h>\n\nint main() {\n    printf("Hello, MCA!");\n    return 0;\n}',
            },
            {
              title: "Compilation stages",
              body: "Source (.c) -> Preprocessor -> Compiler -> Assembler -> Linker -> Executable",
            },
          ],
          practiceQuestion: {
            topic: "C Basics",
            questionText: "Which function is the mandatory entry point of every C program?",
            options: { A: "start()", B: "main()", C: "init()", D: "run()" },
            correctOptionId: "B",
            correctReason: "Execution of a C program always begins from main(), regardless of how many other functions exist.",
            wrongReasons: {
              A: "start() has no special meaning to the C compiler.",
              C: "init() is just a regular function name unless the programmer defines and calls it.",
              D: "run() is not recognized by the C runtime as an entry point.",
            },
          },
          partQuizQuestions: [
            {
              topic: "C Basics",
              questionText: "Who developed the C programming language, and where?",
              options: {
                A: "James Gosling at Sun Microsystems",
                B: "Dennis Ritchie at Bell Labs",
                C: "Guido van Rossum at CWI",
                D: "Bjarne Stroustrup at AT&T",
              },
              correctOptionId: "B",
              correctReason: "C was created by Dennis Ritchie at Bell Labs in 1972, originally to rewrite the UNIX operating system.",
              wrongReasons: {
                A: "James Gosling created Java, not C.",
                C: "Guido van Rossum created Python.",
                D: "Bjarne Stroustrup created C++, an extension of C, not C itself.",
              },
            },
            {
              topic: "C Basics",
              questionText: "What is the purpose of the #include <stdio.h> directive?",
              options: {
                A: "It declares the main() function",
                B: "It imports standard input/output function declarations",
                C: "It compiles the program",
                D: "It allocates memory for variables",
              },
              correctOptionId: "B",
              correctReason: "stdio.h contains declarations for standard input/output functions like printf() and scanf().",
              wrongReasons: {
                A: "main() must be defined by the programmer; it isn't declared by this header.",
                C: "Compilation is performed by the compiler, not by an #include directive.",
                D: "Memory allocation happens via variable declarations or functions like malloc(), not headers.",
              },
            },
            {
              topic: "C Basics",
              questionText: "Which symbol is used to terminate a statement in C?",
              options: { A: "Colon (:)", B: "Semicolon (;)", C: "Period (.)", D: "Comma (,)" },
              correctOptionId: "B",
              correctReason: "Every executable statement in C must end with a semicolon.",
              wrongReasons: {
                A: "Colons are used in labels and switch-case syntax, not statement termination.",
                C: "A period has no syntactic meaning in C statements.",
                D: "Commas separate expressions or declarations, they don't terminate statements.",
              },
            },
          ],
        },
        {
          levelNumber: "L2",
          studyContent:
            "Variables in C are named locations in memory used to store data, and every variable must be declared with a specific data type before use. The type determines how much memory is reserved and what kind of values can be stored. C provides basic types such as int, float, double, and char, and their exact size can vary slightly by platform but is fixed within a given system.",
          theoryNotes:
            "Common basic data types:\n- int: whole numbers, typically 4 bytes\n- float: single-precision decimal numbers, 4 bytes\n- double: double-precision decimal numbers, 8 bytes\n- char: a single character, 1 byte\nVariable names must start with a letter or underscore and cannot be a reserved keyword.",
          examples: [
            {
              title: "Declaring variables",
              body: "int age = 21;\nfloat gpa = 8.75;\nchar grade = 'A';",
            },
            {
              title: "Using sizeof()",
              body: 'printf("%zu", sizeof(int)); // commonly prints 4 on most systems',
            },
          ],
          practiceQuestion: {
            topic: "Data Types",
            questionText: "Which data type is most appropriate for storing a single alphabet character?",
            options: { A: "int", B: "float", C: "char", D: "double" },
            correctOptionId: "C",
            correctReason: "char is specifically designed to hold a single character and occupies just 1 byte.",
            wrongReasons: {
              A: "int stores whole numbers, not characters directly (though it can hold ASCII codes).",
              B: "float is meant for decimal numbers, not characters.",
              D: "double is for higher-precision decimal numbers, not characters.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Data Types",
              questionText: "What is the typical size of an int on most modern 32/64-bit systems?",
              options: { A: "1 byte", B: "2 bytes", C: "4 bytes", D: "8 bytes" },
              correctOptionId: "C",
              correctReason: "On most modern compilers, int occupies 4 bytes, though the C standard only guarantees at least 2.",
              wrongReasons: {
                A: "1 byte is the size of a char, not an int.",
                B: "2 bytes was common on older 16-bit systems, but not typical today.",
                D: "8 bytes is the typical size of a long long or double, not a plain int.",
              },
            },
            {
              topic: "Data Types",
              questionText: "Which of these is an invalid variable name in C?",
              options: { A: "_count", B: "total1", C: "1total", D: "Total" },
              correctOptionId: "C",
              correctReason: "Identifiers in C cannot begin with a digit, so 1total is invalid.",
              wrongReasons: {
                A: "_count is valid because identifiers may begin with an underscore.",
                B: "total1 is valid because digits are allowed after the first character.",
                D: "Total is valid; C identifiers are case-sensitive so this is a distinct, legal name.",
              },
            },
            {
              topic: "Data Types",
              questionText: "Which type generally provides more precision for decimal numbers, float or double?",
              options: { A: "float", B: "double", C: "They are identical", D: "Neither supports decimals" },
              correctOptionId: "B",
              correctReason: "double is double-precision (typically 8 bytes) and can represent decimal values more precisely than float (typically 4 bytes).",
              wrongReasons: {
                A: "float has lower precision than double, not higher.",
                C: "They differ in both size and precision.",
                D: "Both float and double are designed specifically to hold decimal (floating-point) numbers.",
              },
            },
          ],
        },
        {
          levelNumber: "L3",
          studyContent:
            "Operators in C let you perform computations and comparisons on variables and values. They are grouped into categories such as arithmetic, relational, logical, and assignment operators. Understanding operator precedence and associativity is essential, since it determines the order in which parts of an expression are evaluated.",
          theoryNotes:
            "Key operator categories:\n- Arithmetic: + - * / % (modulus works only on integers)\n- Relational: == != > < >= <= (return 1 for true, 0 for false)\n- Logical: && || ! (combine boolean conditions)\n- Assignment: = += -= *= /=\nOperator precedence: * / % are evaluated before + -, and both are evaluated before relational operators.",
          examples: [
            {
              title: "Modulus operator",
              body: "int remainder = 17 % 5; // remainder = 2",
            },
            {
              title: "Combining logical operators",
              body: "if (age >= 18 && hasId) {\n    printf(\"Eligible\");\n}",
            },
          ],
          practiceQuestion: {
            topic: "Operators",
            questionText: "What does the expression 10 % 3 evaluate to in C?",
            options: { A: "3", B: "1", C: "0", D: "3.33" },
            correctOptionId: "B",
            correctReason: "The modulus operator % returns the remainder of integer division; 10 divided by 3 leaves a remainder of 1.",
            wrongReasons: {
              A: "3 is the quotient of 10 / 3, not the remainder.",
              C: "0 would only be correct if 10 were exactly divisible by 3.",
              D: "% works only on integers and never produces a decimal result.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Operators",
              questionText: "Which operator category do == and != belong to?",
              options: { A: "Arithmetic", B: "Relational", C: "Logical", D: "Bitwise" },
              correctOptionId: "B",
              correctReason: "== and != compare two values and are classified as relational operators.",
              wrongReasons: {
                A: "Arithmetic operators perform calculations like + and -, not comparisons.",
                C: "Logical operators (&&, ||, !) combine boolean conditions, they don't compare values directly.",
                D: "Bitwise operators (&, |, ^) manipulate individual bits, unrelated to equality checks.",
              },
            },
            {
              topic: "Operators",
              questionText: "In the expression 5 + 3 * 2, what is the result, given standard C operator precedence?",
              options: { A: "16", B: "11", C: "13", D: "10" },
              correctOptionId: "B",
              correctReason: "Multiplication has higher precedence than addition, so 3 * 2 = 6 is evaluated first, then 5 + 6 = 11.",
              wrongReasons: {
                A: "16 would result from evaluating left to right ignoring precedence, which C does not do.",
                C: "13 is not reachable through any valid operator precedence interpretation here.",
                D: "10 does not match applying multiplication before addition correctly.",
              },
            },
            {
              topic: "Operators",
              questionText: "What does the logical NOT operator (!) do to a nonzero value?",
              options: { A: "Doubles it", B: "Converts it to 0", C: "Leaves it unchanged", D: "Converts it to -1" },
              correctOptionId: "B",
              correctReason: "! treats any nonzero value as true and inverts it to 0 (false).",
              wrongReasons: {
                A: "! is a logical operator, not an arithmetic one — it does not double values.",
                C: "! always inverts the truthiness of its operand, so the value changes.",
                D: "C represents false as 0, not -1, so ! never produces -1.",
              },
            },
          ],
        },
        {
          levelNumber: "L4",
          studyContent:
            "Input and output in C are handled through the standard library functions printf() for output and scanf() for input, both declared in stdio.h. Format specifiers like %d, %f, and %c tell these functions how to interpret the data being read or printed. Getting the format specifier wrong for a given variable's type is a common source of bugs.",
          theoryNotes:
            "Common format specifiers:\n- %d for int\n- %f for float\n- %lf for double (with scanf)\n- %c for char\n- %s for strings\nscanf() requires the address-of operator (&) for basic types, e.g. scanf(\"%d\", &age).",
          examples: [
            {
              title: "Reading and printing an integer",
              body: 'int age;\nscanf("%d", &age);\nprintf("You are %d years old", age);',
            },
            {
              title: "Printing multiple values",
              body: 'printf("Name: %s, Score: %d", name, score);',
            },
          ],
          practiceQuestion: {
            topic: "Input/Output",
            questionText: "Which format specifier is used to read or print a float value with printf/scanf?",
            options: { A: "%d", B: "%c", C: "%f", D: "%s" },
            correctOptionId: "C",
            correctReason: "%f is the correct format specifier for float values in both printf and scanf.",
            wrongReasons: {
              A: "%d is used for integers, not floating-point numbers.",
              B: "%c is used for a single character.",
              D: "%s is used for strings (character arrays), not numeric floats.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Input/Output",
              questionText: "Why must scanf(\"%d\", &age) use the & before age?",
              options: {
                A: "It's optional stylistic syntax",
                B: "scanf needs the memory address of age to store the input there",
                C: "It converts age to a float",
                D: "It multiplies age by its address",
              },
              correctOptionId: "B",
              correctReason: "scanf writes the input value directly into memory, so it needs the variable's address, not its current value.",
              wrongReasons: {
                A: "Omitting & causes scanf to receive a garbage value instead of an address, which is a real bug, not just style.",
                C: "& has nothing to do with type conversion.",
                D: "& is the address-of operator, not a multiplication operator.",
              },
            },
            {
              topic: "Input/Output",
              questionText: "Which header must be included to use printf() and scanf()?",
              options: { A: "stdlib.h", B: "string.h", C: "stdio.h", D: "math.h" },
              correctOptionId: "C",
              correctReason: "printf and scanf are declared in the standard input/output header, stdio.h.",
              wrongReasons: {
                A: "stdlib.h provides utilities like malloc() and exit(), not I/O functions.",
                B: "string.h provides string manipulation functions like strlen(), not I/O.",
                D: "math.h provides mathematical functions like sqrt(), not I/O.",
              },
            },
            {
              topic: "Input/Output",
              questionText: "What will printf(\"%d\", 3.14) most likely do, given a float value passed where %d expects an int?",
              options: {
                A: "Print 3.14 correctly",
                B: "Print an unpredictable or incorrect value",
                C: "Cause a compilation error",
                D: "Automatically round to 3",
              },
              correctOptionId: "B",
              correctReason: "Mismatching the format specifier and argument type leads to undefined behavior — printf reads the bits incorrectly for the specified type.",
              wrongReasons: {
                A: "%d cannot correctly interpret a float's bit pattern as an integer.",
                C: "Most compilers won't catch this at compile time since printf's arguments aren't type-checked against the format string by the language itself.",
                D: "printf does not perform any implicit rounding or conversion — it just misreads the bits.",
              },
            },
          ],
        },
        {
          levelNumber: "L5",
          studyContent:
            "Type conversion is the process of converting a value from one data type to another. In C, this happens either implicitly (automatically by the compiler, called type promotion) or explicitly (manually specified by the programmer, called type casting). Understanding conversion rules is important to avoid precision loss or unexpected results in expressions that mix types.",
          theoryNotes:
            "Two kinds of conversion:\n- Implicit: the compiler automatically converts a smaller type to a larger one in mixed expressions (e.g. int to float)\n- Explicit: the programmer forces a conversion using a cast, e.g. (int)3.99 evaluates to 3\nMixing int and float in division causes implicit promotion of the int to float before dividing.",
          examples: [
            {
              title: "Implicit conversion",
              body: "int a = 5;\nfloat b = a; // b becomes 5.0 automatically",
            },
            {
              title: "Explicit casting",
              body: "float pi = 3.14159;\nint truncated = (int)pi; // truncated = 3, decimal part is discarded",
            },
          ],
          practiceQuestion: {
            topic: "Type Conversion",
            questionText: "What is the result of (int)7.9 in C?",
            options: { A: "8", B: "7", C: "7.9", D: "0" },
            correctOptionId: "B",
            correctReason: "Casting a float to int truncates (discards) the decimal part rather than rounding, so 7.9 becomes 7.",
            wrongReasons: {
              A: "8 would be the result of rounding, but C casting truncates instead of rounding.",
              C: "Casting to int must produce a whole number, not a decimal value.",
              D: "0 would only occur if the value were less than 1 and positive, which isn't the case here.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Type Conversion",
              questionText: "What is the value of 7 / 2 in C, where both operands are int?",
              options: { A: "3.5", B: "3", C: "4", D: "3.0" },
              correctOptionId: "B",
              correctReason: "Integer division in C discards the remainder, so 7 / 2 evaluates to 3, not 3.5.",
              wrongReasons: {
                A: "3.5 would only result if at least one operand were a float.",
                C: "4 would be the result of rounding up, which integer division does not do.",
                D: "3.0 is a float value; integer division between two ints always yields an int result.",
              },
            },
            {
              topic: "Type Conversion",
              questionText: "What happens when an int is assigned to a float variable in C?",
              options: {
                A: "A compilation error occurs",
                B: "The int is implicitly converted to an equivalent float value",
                C: "The float variable stores garbage",
                D: "The assignment is ignored",
              },
              correctOptionId: "B",
              correctReason: "C automatically (implicitly) promotes an int to a float when assigned to a float variable, since no precision is lost in that direction.",
              wrongReasons: {
                A: "This is a legal, common operation in C and compiles without error.",
                C: "The conversion is well-defined, not garbage.",
                D: "The assignment does take effect; the value is converted, not ignored.",
              },
            },
            {
              topic: "Type Conversion",
              questionText: "Which is an example of explicit type casting?",
              options: { A: "int a = 5;", B: "float b = 5;", C: "int c = (int)5.75;", D: "a = a + 1;" },
              correctOptionId: "C",
              correctReason: "(int)5.75 explicitly instructs the compiler to convert the float value to an int — this is a manual, explicit cast.",
              wrongReasons: {
                A: "This is a simple declaration and initialization, no conversion is involved.",
                B: "This is an implicit conversion since no cast operator is written.",
                D: "This is a normal arithmetic assignment, not a type cast.",
              },
            },
          ],
        },
      ],
      assessmentQuestions: [
        {
          topic: "C Basics",
          questionText: "Which of the following best describes the C programming language?",
          options: {
            A: "An object-oriented scripting language",
            B: "A general-purpose, procedural language with low-level memory access",
            C: "A markup language for describing documents",
            D: "A purely functional language with no side effects",
          },
          correctOptionId: "B",
          correctReason: "C is a procedural, general-purpose language that gives programmers direct control over memory, making it suitable for systems programming.",
          wrongReasons: {
            A: "C is not object-oriented and is compiled, not scripted.",
            C: "C is a programming language, not a markup language.",
            D: "C is imperative and allows side effects freely; it is not a functional language.",
          },
        },
        {
          topic: "Data Types",
          questionText: "Which data type would you choose to store a student's GPA, such as 8.75?",
          options: { A: "int", B: "char", C: "float", D: "void" },
          correctOptionId: "C",
          correctReason: "float (or double) is designed to hold decimal values like a GPA.",
          wrongReasons: {
            A: "int can only store whole numbers and would truncate the decimal part.",
            B: "char stores a single character, not a numeric value with decimals.",
            D: "void represents the absence of a type and cannot store a value at all.",
          },
        },
        {
          topic: "Operators",
          questionText: "Which operator would you use to check if two integer variables hold equal values?",
          options: { A: "=", B: "==", C: "!=", D: "<>" },
          correctOptionId: "B",
          correctReason: "== is the equality comparison operator in C; it returns 1 if both sides are equal.",
          wrongReasons: {
            A: "= is the assignment operator, not a comparison — a common beginner mistake.",
            C: "!= checks for inequality, the opposite of what's being asked.",
            D: "<> is not a valid operator in C at all.",
          },
        },
        {
          topic: "Input/Output",
          questionText: "What is the correct scanf() call to read an integer into a variable named total?",
          options: {
            A: 'scanf("%d", total);',
            B: 'scanf("%d", &total);',
            C: 'scanf(%d, &total);',
            D: 'scanf("%f", &total);',
          },
          correctOptionId: "B",
          correctReason: "scanf needs the address of the variable (&total) and the correct format specifier %d for an int.",
          wrongReasons: {
            A: "Missing & means scanf won't receive a valid memory address to write into.",
            C: "The format string must be enclosed in double quotes.",
            D: "%f is the wrong specifier for an int; it should be %d.",
          },
        },
        {
          topic: "Type Conversion",
          questionText: "What is the output of printf(\"%d\", (int)9.99)?",
          options: { A: "10", B: "9", C: "9.99", D: "0" },
          correctOptionId: "B",
          correctReason: "Casting a float to int truncates the decimal portion rather than rounding, so 9.99 becomes 9.",
          wrongReasons: {
            A: "10 would be the result of rounding, which explicit int casting does not perform.",
            C: "%d cannot display a decimal value; the cast has already converted it to an int.",
            D: "0 is incorrect since the whole-number part of 9.99 is 9, not 0.",
          },
        },
      ],
    },
    {
      title: "Control Flow & Functions",
      order: 2,
      lessons: [
        {
          levelNumber: "L1",
          studyContent:
            "Conditional statements let a C program make decisions and execute different code paths based on whether a condition is true or false. The if, if-else, and switch statements are the primary tools for this. Choosing between if-else chains and switch often depends on whether you're comparing a single variable against multiple discrete values.",
          theoryNotes:
            "Conditional constructs:\n- if: executes a block only when the condition is true\n- if-else: provides an alternative block when the condition is false\n- else if: chains multiple conditions in sequence\n- switch: compares one variable against several constant values, often cleaner than long else-if chains",
          examples: [
            {
              title: "if-else chain",
              body: 'if (marks >= 90) {\n    printf("Grade A");\n} else if (marks >= 75) {\n    printf("Grade B");\n} else {\n    printf("Grade C");\n}',
            },
            {
              title: "switch statement",
              body: 'switch (day) {\n    case 1: printf("Monday"); break;\n    case 2: printf("Tuesday"); break;\n    default: printf("Unknown");\n}',
            },
          ],
          practiceQuestion: {
            topic: "Conditional Statements",
            questionText: "What happens if the break statement is omitted after a matching case in a switch block?",
            options: {
              A: "The program stops immediately",
              B: "Execution falls through to the next case",
              C: "A compilation error occurs",
              D: "Only the default case executes",
            },
            correctOptionId: "B",
            correctReason: "Without break, execution continues (falls through) into the next case's statements regardless of whether its condition matches.",
            wrongReasons: {
              A: "The program does not stop; it simply continues to the next case.",
              C: "Omitting break is legal C syntax, not a compilation error.",
              D: "Fall-through executes the next case in sequence, not necessarily the default.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Conditional Statements",
              questionText: "Which statement is best suited for comparing one variable against many specific constant values?",
              options: { A: "for loop", B: "switch statement", C: "while loop", D: "do-while loop" },
              correctOptionId: "B",
              correctReason: "switch is designed exactly for comparing a single variable against multiple discrete constant values.",
              wrongReasons: {
                A: "for loops are for repetition, not multi-way branching.",
                C: "while loops repeat code based on a condition, they don't provide multi-way branching.",
                D: "do-while loops also handle repetition, not branching on discrete values.",
              },
            },
            {
              topic: "Conditional Statements",
              questionText: "In an if-else if-else chain, how many blocks can execute for a single pass?",
              options: { A: "All blocks whose condition is true", B: "Exactly one block", C: "Zero blocks always", D: "All blocks regardless of condition" },
              correctOptionId: "B",
              correctReason: "As soon as one condition in the chain evaluates true, its block runs and the rest of the chain is skipped.",
              wrongReasons: {
                A: "Only the first true condition's block executes; later ones are skipped even if also true.",
                C: "If no condition matches, the final else block (if present) runs, so it isn't always zero.",
                D: "Only one matching block executes, not all of them.",
              },
            },
            {
              topic: "Conditional Statements",
              questionText: "What does the default case in a switch statement do?",
              options: {
                A: "Runs before any other case",
                B: "Runs if no other case matches",
                C: "Is mandatory in every switch",
                D: "Causes an error if omitted",
              },
              correctOptionId: "B",
              correctReason: "default acts as a fallback block that executes only when none of the case values match.",
              wrongReasons: {
                A: "default does not run first; cases are checked in order and default is a fallback.",
                C: "default is optional; a switch statement compiles fine without one.",
                D: "Omitting default is legal — the switch simply does nothing if no case matches.",
              },
            },
          ],
        },
        {
          levelNumber: "L2",
          studyContent:
            "Loops let a program repeat a block of code multiple times without duplicating it. C provides three loop constructs: for, while, and do-while. The for loop is typically used when the number of iterations is known in advance, while while and do-while are better suited to condition-driven repetition.",
          theoryNotes:
            "Loop constructs:\n- for(init; condition; update): combines initialization, condition check, and update in one line\n- while(condition): checks the condition before each iteration\n- do { ... } while(condition): checks the condition after each iteration, so the body always runs at least once",
          examples: [
            {
              title: "for loop counting to 5",
              body: 'for (int i = 1; i <= 5; i++) {\n    printf("%d ", i);\n}',
            },
            {
              title: "do-while runs at least once",
              body: 'int x = 10;\ndo {\n    printf("%d", x);\n} while (x < 5);',
            },
          ],
          practiceQuestion: {
            topic: "Loops",
            questionText: "Which loop guarantees that its body executes at least once, even if the condition is false initially?",
            options: { A: "for", B: "while", C: "do-while", D: "None of them" },
            correctOptionId: "C",
            correctReason: "do-while checks its condition after executing the body, so the body always runs at least once.",
            wrongReasons: {
              A: "for checks its condition before the first iteration, so it can execute zero times.",
              B: "while also checks the condition before the first iteration and can skip execution entirely.",
              D: "do-while specifically provides this guarantee.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Loops",
              questionText: "How many times does 'for (int i = 0; i < 3; i++)' execute its body?",
              options: { A: "2 times", B: "3 times", C: "4 times", D: "Infinite" },
              correctOptionId: "B",
              correctReason: "i takes the values 0, 1, and 2 before the condition i < 3 becomes false, so the body runs 3 times.",
              wrongReasons: {
                A: "2 times undercounts — i=0, i=1, and i=2 all satisfy i < 3.",
                C: "4 times overcounts; the loop stops once i reaches 3.",
                D: "The loop has a clear termination condition and is not infinite.",
              },
            },
            {
              topic: "Loops",
              questionText: "When is the condition checked in a while loop?",
              options: {
                A: "After the loop body executes",
                B: "Before the loop body executes each time",
                C: "Only once, before the first iteration",
                D: "Never, while loops run forever",
              },
              correctOptionId: "B",
              correctReason: "A while loop evaluates its condition before every iteration, including the first — if false initially, the body never runs.",
              wrongReasons: {
                A: "That describes do-while, not while.",
                C: "The condition is re-checked before every iteration, not just the first.",
                D: "while loops terminate as soon as the condition becomes false.",
              },
            },
            {
              topic: "Loops",
              questionText: "What is the main risk of forgetting to update the loop variable inside a while loop?",
              options: {
                A: "A compilation error",
                B: "An infinite loop",
                C: "The loop runs exactly once",
                D: "The program crashes immediately",
              },
              correctOptionId: "B",
              correctReason: "If the condition never becomes false because the variable it depends on is never updated, the loop repeats forever.",
              wrongReasons: {
                A: "This is a logical bug, not a syntax error the compiler would catch.",
                C: "The loop keeps running as long as the condition stays true, not just once.",
                D: "The program typically hangs rather than crashing outright.",
              },
            },
          ],
        },
        {
          levelNumber: "L3",
          studyContent:
            "The break and continue statements give finer control over loop execution. break immediately exits the nearest enclosing loop or switch, while continue skips the rest of the current iteration and moves to the next one. These become especially important when working with nested loops, where they only affect the innermost loop by default.",
          theoryNotes:
            "Behavior summary:\n- break: exits the loop entirely, execution resumes after the loop\n- continue: skips remaining code in the current iteration, jumps to the loop's next condition check\n- In nested loops, break and continue only affect the loop they are directly written inside",
          examples: [
            {
              title: "break exits early",
              body: 'for (int i = 1; i <= 10; i++) {\n    if (i == 5) break;\n    printf("%d ", i);\n} // prints 1 2 3 4',
            },
            {
              title: "continue skips an iteration",
              body: 'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    printf("%d ", i);\n} // prints 1 2 4 5',
            },
          ],
          practiceQuestion: {
            topic: "Break, Continue, Nested Loops",
            questionText: "What does the continue statement do inside a loop?",
            options: {
              A: "Terminates the loop entirely",
              B: "Skips the rest of the current iteration and proceeds to the next one",
              C: "Restarts the entire program",
              D: "Pauses execution indefinitely",
            },
            correctOptionId: "B",
            correctReason: "continue jumps directly to the loop's condition check, skipping any remaining statements in the current iteration.",
            wrongReasons: {
              A: "That describes break, not continue.",
              C: "continue only affects the current loop, not the whole program.",
              D: "continue does not pause execution; it moves immediately to the next iteration.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Break, Continue, Nested Loops",
              questionText: "In a nested loop, which loop does a break statement affect by default?",
              options: {
                A: "Only the outermost loop",
                B: "Only the innermost loop containing the break",
                C: "All loops simultaneously",
                D: "No loop, it affects only if statements",
              },
              correctOptionId: "B",
              correctReason: "break exits only the nearest enclosing loop (or switch) — outer loops continue running normally.",
              wrongReasons: {
                A: "break does not automatically reach outer loops; it stops at the innermost one.",
                C: "Only one loop level is exited per break statement.",
                D: "break directly affects loops and switch statements, not standalone if blocks.",
              },
            },
            {
              topic: "Break, Continue, Nested Loops",
              questionText: "What is the output of a for loop from 1 to 5 that uses 'if (i == 3) break;' before printing i?",
              options: { A: "1 2 3", B: "1 2", C: "1 2 3 4 5", D: "3 4 5" },
              correctOptionId: "B",
              correctReason: "The loop prints 1 and 2, then hits i == 3 and breaks before the print statement for 3 executes.",
              wrongReasons: {
                A: "3 is never printed because break occurs before the printf for that iteration.",
                C: "break stops the loop entirely once i reaches 3; it doesn't continue to 5.",
                D: "The loop never reaches printing 3 onward since it exits at i == 3.",
              },
            },
            {
              topic: "Break, Continue, Nested Loops",
              questionText: "Which keyword would you use to skip printing only even numbers while looping from 1 to 10?",
              options: { A: "break", B: "continue", C: "return", D: "goto" },
              correctOptionId: "B",
              correctReason: "continue lets you skip the print statement for even numbers while still continuing the loop for the rest.",
              wrongReasons: {
                A: "break would stop the loop entirely on the first even number instead of just skipping it.",
                C: "return would exit the entire function, not just skip one iteration.",
                D: "goto is a much blunter jump mechanism and isn't idiomatic for this use case.",
              },
            },
          ],
        },
        {
          levelNumber: "L4",
          studyContent:
            "Functions let you break a program into smaller, reusable blocks of logic, each with its own name, parameters, and return type. C supports passing arguments by value by default, meaning the function receives a copy of the argument rather than the original variable. This is an important distinction from pass-by-reference behavior available via pointers.",
          theoryNotes:
            "Key function concepts:\n- Function signature: returnType functionName(parameterList)\n- Pass by value: changes to a parameter inside the function do not affect the caller's original variable\n- A function must be declared (prototyped) before use if defined after main()\n- return exits the function and optionally sends a value back to the caller",
          examples: [
            {
              title: "A simple function",
              body: "int add(int a, int b) {\n    return a + b;\n}",
            },
            {
              title: "Pass by value does not modify the original",
              body: "void increment(int x) {\n    x = x + 1; // only changes the local copy\n}",
            },
          ],
          practiceQuestion: {
            topic: "Functions",
            questionText: "By default, how are arguments passed to functions in C?",
            options: { A: "By reference", B: "By value", C: "By pointer only", D: "By address always" },
            correctOptionId: "B",
            correctReason: "C passes arguments by value by default — the function receives a copy, not the original variable.",
            wrongReasons: {
              A: "Pass by reference is not C's default behavior; it must be simulated using pointers.",
              C: "Pointers can be used to achieve reference-like behavior, but that isn't the default for all arguments.",
              D: "Passing addresses is a technique you choose explicitly, not the automatic default.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Functions",
              questionText: "What is the purpose of a function prototype/declaration?",
              options: {
                A: "It defines the function's full body",
                B: "It tells the compiler the function's name, return type, and parameters before it's used",
                C: "It executes the function immediately",
                D: "It deletes the function after use",
              },
              correctOptionId: "B",
              correctReason: "A prototype informs the compiler about a function's signature so it can be called before its full definition appears in the file.",
              wrongReasons: {
                A: "The prototype only declares the signature; the actual body is defined separately.",
                C: "Declaring a function does not execute it — it only makes the compiler aware of it.",
                D: "Prototypes don't delete anything; they simply declare.",
              },
            },
            {
              topic: "Functions",
              questionText: "If a function's return type is void, what does that mean?",
              options: {
                A: "It must return an integer",
                B: "It does not return any value",
                C: "It cannot take parameters",
                D: "It runs automatically at program start",
              },
              correctOptionId: "B",
              correctReason: "void as a return type explicitly indicates the function does not return any value to its caller.",
              wrongReasons: {
                A: "void is the opposite of returning an int — it returns nothing at all.",
                C: "A void function can still accept parameters; only its return value is absent.",
                D: "Only main() runs automatically at program start, not every void function.",
              },
            },
            {
              topic: "Functions",
              questionText: "After calling increment(x) where x is passed by value and the function does x = x + 1, what happens to the original x in the caller?",
              options: {
                A: "It increases by 1",
                B: "It remains unchanged",
                C: "It becomes 0",
                D: "It causes a compile error",
              },
              correctOptionId: "B",
              correctReason: "Since C passes by value, the function only modifies its own local copy of x — the caller's original variable is untouched.",
              wrongReasons: {
                A: "The increment only applies to the copy inside the function, not the caller's variable.",
                C: "Nothing resets the value to 0; the original variable simply keeps its prior value.",
                D: "This is valid, compilable C code — it just doesn't do what a beginner might expect.",
              },
            },
          ],
        },
        {
          levelNumber: "L5",
          studyContent:
            "Recursion is a technique where a function calls itself to solve a smaller instance of the same problem. Every correct recursive function needs a base case that stops the recursion, and a recursive case that moves the problem closer to that base case. Recursion is elegant for problems like factorial, Fibonacci, and tree traversal, but can be less memory-efficient than an iterative loop due to function call overhead.",
          theoryNotes:
            "Requirements for correct recursion:\n- Base case: the condition that stops further recursive calls\n- Recursive case: the function calling itself with a smaller/simpler input\n- Each recursive call uses stack memory; too many calls can cause a stack overflow\nWithout a reachable base case, recursion never terminates.",
          examples: [
            {
              title: "Factorial using recursion",
              body: "int factorial(int n) {\n    if (n == 0) return 1; // base case\n    return n * factorial(n - 1); // recursive case\n}",
            },
            {
              title: "Fibonacci using recursion",
              body: "int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}",
            },
          ],
          practiceQuestion: {
            topic: "Recursion",
            questionText: "What is the essential component every correct recursive function must have to avoid running forever?",
            options: { A: "A loop", B: "A base case", C: "A global variable", D: "A pointer" },
            correctOptionId: "B",
            correctReason: "A base case defines the stopping condition; without it, the function keeps calling itself indefinitely.",
            wrongReasons: {
              A: "Recursion is an alternative to loops, not a requirement alongside one.",
              C: "Global variables aren't required for recursion to terminate correctly.",
              D: "Pointers aren't inherently necessary for basic recursive functions like factorial.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Recursion",
              questionText: "What is the base case in the recursive factorial function factorial(int n)?",
              options: { A: "n == 0", B: "n * factorial(n - 1)", C: "n > 0", D: "There is no base case" },
              correctOptionId: "A",
              correctReason: "n == 0 is the condition that stops further recursive calls and returns 1 directly.",
              wrongReasons: {
                B: "That expression is the recursive case, where the function calls itself.",
                C: "n > 0 describes when recursion continues, not when it stops.",
                D: "A correct factorial implementation must include a base case to terminate.",
              },
            },
            {
              topic: "Recursion",
              questionText: "What could happen if a recursive function never reaches its base case?",
              options: {
                A: "It returns 0 automatically",
                B: "It eventually causes a stack overflow",
                C: "The compiler rejects the code",
                D: "It automatically converts to a loop",
              },
              correctOptionId: "B",
              correctReason: "Each recursive call consumes stack memory; without a reachable base case, calls pile up until the stack overflows.",
              wrongReasons: {
                A: "There's no automatic fallback return value — the function simply keeps calling itself.",
                C: "This is a runtime issue, not something the compiler can always detect at compile time.",
                D: "C does not automatically transform recursion into iteration.",
              },
            },
            {
              topic: "Recursion",
              questionText: "Which of these problems is a classic, natural fit for a recursive solution?",
              options: {
                A: "Printing a fixed string once",
                B: "Calculating the nth Fibonacci number",
                C: "Reading a single integer from input",
                D: "Declaring a variable",
              },
              correctOptionId: "B",
              correctReason: "Fibonacci is naturally defined in terms of smaller Fibonacci values, making it a textbook recursive problem.",
              wrongReasons: {
                A: "Printing a string once has no repeating sub-problem structure.",
                C: "Reading one integer is a single operation with nothing to recurse on.",
                D: "Declaring a variable is a one-time statement, not a repeated sub-problem.",
              },
            },
          ],
        },
      ],
      assessmentQuestions: [
        {
          topic: "Conditional Statements",
          questionText: "Which construct is generally cleaner for handling many discrete integer cases than a long if-else if chain?",
          options: { A: "for loop", B: "switch statement", C: "while loop", D: "recursion" },
          correctOptionId: "B",
          correctReason: "switch is designed for comparing one variable against several constant values cleanly.",
          wrongReasons: {
            A: "for loops handle repetition, not multi-way branching.",
            C: "while loops also handle repetition, not branching logic.",
            D: "Recursion solves repeated sub-problems, not multi-way branching.",
          },
        },
        {
          topic: "Loops",
          questionText: "Which loop type checks its condition after executing the loop body at least once?",
          options: { A: "for", B: "while", C: "do-while", D: "switch" },
          correctOptionId: "C",
          correctReason: "do-while always executes its body first, then checks the condition, guaranteeing at least one execution.",
          wrongReasons: {
            A: "for checks its condition before the first iteration.",
            B: "while also checks its condition before the first iteration.",
            D: "switch is a branching construct, not a loop at all.",
          },
        },
        {
          topic: "Break, Continue, Nested Loops",
          questionText: "Which statement immediately exits the nearest enclosing loop?",
          options: { A: "continue", B: "return", C: "break", D: "exit" },
          correctOptionId: "C",
          correctReason: "break terminates the nearest enclosing loop or switch statement immediately.",
          wrongReasons: {
            A: "continue skips to the next iteration; it does not exit the loop.",
            B: "return exits the entire function, which is a larger scope than just the loop.",
            D: "exit() terminates the whole program, not just a loop.",
          },
        },
        {
          topic: "Functions",
          questionText: "What does C pass to a function by default when you call it with a variable argument?",
          options: { A: "A reference to the variable", B: "A copy of the variable's value", C: "A pointer automatically", D: "Nothing, only literals are passed" },
          correctOptionId: "B",
          correctReason: "C's default calling convention is pass-by-value: the function receives a copy of the argument.",
          wrongReasons: {
            A: "Reference passing isn't C's default; it requires pointers to simulate.",
            C: "Pointers are only passed automatically if you explicitly declare the parameter as a pointer type.",
            D: "Both variables and literals can be passed as arguments; variables are passed by value too.",
          },
        },
        {
          topic: "Recursion",
          questionText: "What is the main risk of a recursive function that lacks a correctly reachable base case?",
          options: { A: "It runs faster", B: "Infinite recursion and stack overflow", C: "It returns 0 immediately", D: "It becomes an iterative loop" },
          correctOptionId: "B",
          correctReason: "Without a reachable base case, the function keeps calling itself, consuming stack memory until it overflows.",
          wrongReasons: {
            A: "Missing a base case causes a crash risk, not a performance improvement.",
            C: "There is no automatic short-circuit to 0 — the calls simply keep happening.",
            D: "Recursion does not automatically transform into a loop in C.",
          },
        },
      ],
    },
    {
      title: "Pointers & Arrays",
      order: 3,
      lessons: [
        {
          levelNumber: "L1",
          studyContent:
            "A pointer is a variable that stores the memory address of another variable, rather than a value directly. Pointers are central to C because they allow functions to modify caller variables, enable dynamic memory management, and make array/string manipulation efficient. The & operator retrieves an address, and the * operator (dereference) accesses the value stored at that address.",
          theoryNotes:
            "Pointer fundamentals:\n- Declaration: int *p; declares p as a pointer to an int\n- & (address-of): &x gives the memory address of x\n- * (dereference): *p accesses the value stored at the address p points to\n- A pointer's type must match the type of variable it points to",
          examples: [
            {
              title: "Basic pointer usage",
              body: "int x = 10;\nint *p = &x;\nprintf(\"%d\", *p); // prints 10",
            },
            {
              title: "Modifying a value through a pointer",
              body: "int x = 5;\nint *p = &x;\n*p = 20; // x is now 20",
            },
          ],
          practiceQuestion: {
            topic: "Pointers",
            questionText: "What does the dereference operator (*) do when applied to a pointer?",
            options: {
              A: "Gives the address stored in the pointer",
              B: "Gives the value stored at the address the pointer holds",
              C: "Deletes the pointer",
              D: "Converts the pointer to an integer",
            },
            correctOptionId: "B",
            correctReason: "Dereferencing a pointer with * accesses the actual value stored at the memory address it holds.",
            wrongReasons: {
              A: "The pointer variable itself already holds the address; * accesses what's stored there instead.",
              C: "* does not delete anything; it only reads or writes the pointed-to value.",
              D: "* performs dereferencing, not a numeric type conversion.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Pointers",
              questionText: "Given int x = 5; int *p = &x;, what does p store?",
              options: { A: "The value 5", B: "The memory address of x", C: "A copy of x's type", D: "Nothing until dereferenced" },
              correctOptionId: "B",
              correctReason: "p is a pointer variable, so it stores the memory address of x, not the value of x itself.",
              wrongReasons: {
                A: "5 is what *p (dereferenced) would give you, not p itself.",
                C: "Pointers store addresses, not type information at runtime.",
                D: "p is assigned &x immediately at declaration, so it already holds a valid address.",
              },
            },
            {
              topic: "Pointers",
              questionText: "Why must a pointer's declared type match the variable it points to?",
              options: {
                A: "It's just a style convention with no real effect",
                B: "So the compiler knows how many bytes to read/write when dereferencing",
                C: "To make the program run faster",
                D: "Because C requires all variables to have the same type",
              },
              correctOptionId: "B",
              correctReason: "The pointer's type tells the compiler the size and interpretation of the data at that address, which is essential for correct dereferencing.",
              wrongReasons: {
                A: "Type mismatches can cause real bugs, like reading the wrong number of bytes — it's not just style.",
                C: "Matching types is about correctness, not speed.",
                D: "C allows many different types to coexist; this rule is specific to pointer-target correctness.",
              },
            },
            {
              topic: "Pointers",
              questionText: "What symbol is used to get the memory address of a variable in C?",
              options: { A: "*", B: "&", C: "#", D: "@" },
              correctOptionId: "B",
              correctReason: "The & (address-of) operator returns the memory address of a variable.",
              wrongReasons: {
                A: "* is the dereference operator, used to access a value from an address, not to get one.",
                C: "# is used for preprocessor directives, unrelated to pointers.",
                D: "@ has no special meaning in standard C syntax.",
              },
            },
          ],
        },
        {
          levelNumber: "L2",
          studyContent:
            "Arrays and pointers are closely related in C: the name of an array, when used in most expressions, decays into a pointer to its first element. This is why array elements can be accessed using either bracket notation (arr[i]) or pointer arithmetic (*(arr + i)) interchangeably. Understanding this relationship clarifies how arrays are actually passed to functions in C.",
          theoryNotes:
            "Array-pointer relationship:\n- arr[i] is equivalent to *(arr + i)\n- Pointer arithmetic moves by the size of the pointed-to type, not by raw bytes\n- When an array is passed to a function, it decays to a pointer to its first element — the function does not receive the full array or its size",
          examples: [
            {
              title: "Equivalent access methods",
              body: "int arr[3] = {10, 20, 30};\nprintf(\"%d\", arr[1]);      // 20\nprintf(\"%d\", *(arr + 1));  // 20, same result",
            },
            {
              title: "Pointer arithmetic moves by element size",
              body: "int arr[5];\nint *p = arr;\np = p + 1; // now points to arr[1], not the next byte",
            },
          ],
          practiceQuestion: {
            topic: "Arrays & Pointer Arithmetic",
            questionText: "In C, arr[2] is equivalent to which pointer expression, given int arr[5]?",
            options: { A: "*(arr + 2)", B: "arr + 2", C: "&arr[5]", D: "*arr - 2" },
            correctOptionId: "A",
            correctReason: "arr[i] and *(arr + i) are defined to be exactly equivalent in C.",
            wrongReasons: {
              B: "arr + 2 is a pointer to the third element, not the dereferenced value itself.",
              C: "&arr[5] is out of bounds for a 5-element array (valid indices are 0-4) and is an address, not a value.",
              D: "*arr - 2 dereferences the first element and then subtracts 2 from that value — not the same thing.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Arrays & Pointer Arithmetic",
              questionText: "When an int array is passed to a function, what does the function actually receive?",
              options: {
                A: "A full copy of the entire array",
                B: "A pointer to the array's first element",
                C: "The array's total size in bytes",
                D: "Nothing — arrays cannot be passed to functions",
              },
              correctOptionId: "B",
              correctReason: "Arrays decay to a pointer to their first element when passed to a function — the function never receives the whole array by value.",
              wrongReasons: {
                A: "Unlike structs, arrays are not copied wholesale into functions in C.",
                C: "The size isn't automatically passed; it's why array size is often passed as a separate parameter.",
                D: "Arrays can absolutely be passed to functions, just via this pointer-decay mechanism.",
              },
            },
            {
              topic: "Arrays & Pointer Arithmetic",
              questionText: "If int *p points to arr[0] of an int array, what does p + 1 point to?",
              options: { A: "The next byte after arr[0]", B: "arr[1]", C: "arr[0] again", D: "An undefined location" },
              correctOptionId: "B",
              correctReason: "Pointer arithmetic advances by the size of the pointed-to type (sizeof(int)), landing exactly on the next array element, arr[1].",
              wrongReasons: {
                A: "Pointer arithmetic moves by element size, not by a single raw byte, unless the type itself is 1 byte (like char).",
                C: "p + 1 moves forward, it does not stay at the same element.",
                D: "As long as it stays within the array bounds, this is a well-defined location.",
              },
            },
            {
              topic: "Arrays & Pointer Arithmetic",
              questionText: "Why can array elements be accessed using both arr[i] and *(arr + i)?",
              options: {
                A: "They are unrelated syntaxes that coincidentally give the same answer",
                B: "Because the C language defines arr[i] as shorthand for *(arr + i)",
                C: "Because arrays are secretly linked lists",
                D: "Because the compiler randomly picks one interpretation",
              },
              correctOptionId: "B",
              correctReason: "The C standard explicitly defines the bracket notation as syntactic sugar for pointer arithmetic plus dereferencing.",
              wrongReasons: {
                A: "This equivalence is a defined language rule, not a coincidence.",
                C: "Arrays are contiguous memory blocks, unrelated to linked list structure.",
                D: "The behavior is deterministic and specified by the language, not random.",
              },
            },
          ],
        },
        {
          levelNumber: "L3",
          studyContent:
            "Passing pointers to functions allows a function to modify the caller's original variables, effectively simulating pass-by-reference in a language that is pass-by-value by default. This is commonly used for functions that need to update multiple values, such as a swap function, or that need to operate directly on large data structures without copying them.",
          theoryNotes:
            "Using pointers with functions:\n- A function parameter declared as a pointer (e.g. int *p) receives an address\n- Dereferencing that parameter inside the function (*p = ...) modifies the original variable in the caller\n- This is the standard technique used to write a swap(int *a, int *b) function in C",
          examples: [
            {
              title: "Swap function using pointers",
              body: "void swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}",
            },
            {
              title: "Calling swap",
              body: "int x = 1, y = 2;\nswap(&x, &y); // x is now 2, y is now 1",
            },
          ],
          practiceQuestion: {
            topic: "Pointers and Functions",
            questionText: "Why does a swap(int *a, int *b) function successfully modify the caller's original variables?",
            options: {
              A: "Because C secretly passes everything by reference",
              B: "Because it receives the addresses of the variables and modifies the values at those addresses",
              C: "Because the function name 'swap' has special meaning to the compiler",
              D: "It doesn't actually work in C",
            },
            correctOptionId: "B",
            correctReason: "By receiving pointers (addresses), the function can dereference them to directly modify the original variables in memory.",
            wrongReasons: {
              A: "C is pass-by-value by default; pointers are how reference-like behavior is achieved manually.",
              C: "Function names carry no special compiler meaning; it's the pointer parameters that make this work.",
              D: "This is a standard, correct, and very common C pattern.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Pointers and Functions",
              questionText: "What must you pass as arguments when calling swap(int *a, int *b)?",
              options: { A: "The values directly, like swap(x, y)", B: "The addresses, like swap(&x, &y)", C: "Pointers to pointers", D: "String representations of x and y" },
              correctOptionId: "B",
              correctReason: "Since the parameters are pointers, the caller must pass addresses using &, e.g. swap(&x, &y).",
              wrongReasons: {
                A: "Passing values directly would cause a type mismatch, since the function expects pointers.",
                C: "Only single-level pointers are needed here, not pointers to pointers.",
                D: "This function operates on integers, not strings.",
              },
            },
            {
              topic: "Pointers and Functions",
              questionText: "Without using pointers, why can't a normal function directly modify a caller's variable?",
              options: {
                A: "Because C forbids all variable modification",
                B: "Because the function only receives a copy of the value (pass by value)",
                C: "Because functions cannot have parameters",
                D: "Because only global variables can be modified",
              },
              correctOptionId: "B",
              correctReason: "Without pointers, arguments are passed by value, so the function only has a local copy and any changes don't propagate back to the caller.",
              wrongReasons: {
                A: "Variables can absolutely be modified inside functions — just not the caller's original copy without pointers.",
                C: "Functions can and do have parameters; that's not the limitation here.",
                D: "Local variables can also be modified via pointers, not just globals.",
              },
            },
            {
              topic: "Pointers and Functions",
              questionText: "What is a common real-world use case for passing a pointer to a function?",
              options: {
                A: "To make the function run faster automatically",
                B: "To allow the function to modify the caller's variable or avoid copying large data",
                C: "To prevent the function from being called twice",
                D: "To convert the variable to a string",
              },
              correctOptionId: "B",
              correctReason: "Pointers let functions modify caller data directly and avoid the overhead of copying large structures.",
              wrongReasons: {
                A: "Pointers don't inherently make code faster; the benefit is avoiding copies and enabling mutation.",
                C: "Pointers have nothing to do with restricting how many times a function is called.",
                D: "Passing a pointer does not perform any type conversion to a string.",
              },
            },
          ],
        },
        {
          levelNumber: "L4",
          studyContent:
            "Multi-dimensional arrays, most commonly two-dimensional arrays, are used to represent grid-like or tabular data such as matrices. In C, a 2D array is stored in row-major order, meaning all elements of the first row are stored contiguously in memory before the second row begins. Understanding this layout is important for correctly iterating over rows and columns.",
          theoryNotes:
            "2D array concepts:\n- Declaration: int matrix[3][4]; creates 3 rows and 4 columns\n- Access: matrix[row][col] retrieves a specific element\n- Row-major order: elements are stored row by row in contiguous memory\n- Nested loops (outer for rows, inner for columns) are the standard way to traverse a 2D array",
          examples: [
            {
              title: "Declaring and filling a 2D array",
              body: "int matrix[2][2] = {{1, 2}, {3, 4}};\nprintf(\"%d\", matrix[1][0]); // prints 3",
            },
            {
              title: "Traversing with nested loops",
              body: "for (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 2; j++) {\n        printf(\"%d \", matrix[i][j]);\n    }\n}",
            },
          ],
          practiceQuestion: {
            topic: "Multi-dimensional Arrays",
            questionText: "In row-major order, how are the elements of a 2D array stored in memory?",
            options: {
              A: "Column by column",
              B: "Row by row, contiguously",
              C: "In random order",
              D: "Diagonally",
            },
            correctOptionId: "B",
            correctReason: "Row-major order stores all elements of row 0, then all elements of row 1, and so on, contiguously in memory.",
            wrongReasons: {
              A: "Column-by-column storage is called column-major order, used by some other languages like Fortran, not C.",
              C: "Memory layout is deterministic, not random.",
              D: "There is no diagonal storage scheme for standard C arrays.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Multi-dimensional Arrays",
              questionText: "How many rows and columns does int grid[3][5] declare?",
              options: { A: "5 rows, 3 columns", B: "3 rows, 5 columns", C: "8 rows total", D: "15 rows and columns each" },
              correctOptionId: "B",
              correctReason: "In int grid[3][5], the first bracket specifies rows (3) and the second specifies columns (5).",
              wrongReasons: {
                A: "This reverses the actual row/column order used in the declaration.",
                C: "3 and 5 are dimensions, not meant to be summed into a single row count.",
                D: "The declaration specifies 3 rows and 5 columns, not 15 of each.",
              },
            },
            {
              topic: "Multi-dimensional Arrays",
              questionText: "What is the standard approach for traversing every element of a 2D array?",
              options: {
                A: "A single for loop with one index variable",
                B: "Nested for loops, one for rows and one for columns",
                C: "A while loop with no index at all",
                D: "Recursion is mandatory",
              },
              correctOptionId: "B",
              correctReason: "Two nested loops — an outer loop over rows and an inner loop over columns — is the conventional way to visit every element.",
              wrongReasons: {
                A: "A single loop can't naturally express two independent dimensions without extra arithmetic.",
                C: "Some index tracking is still needed even with a while loop; this doesn't describe the standard technique.",
                D: "Recursion is possible but not required or standard for simple 2D array traversal.",
              },
            },
            {
              topic: "Multi-dimensional Arrays",
              questionText: "Given int m[2][2] = {{1,2},{3,4}}, what is m[0][1]?",
              options: { A: "1", B: "2", C: "3", D: "4" },
              correctOptionId: "B",
              correctReason: "m[0] is the first row {1, 2}, and index [1] within that row gives the second element, 2.",
              wrongReasons: {
                A: "1 is m[0][0], the first element of the first row.",
                C: "3 is m[1][0], the first element of the second row.",
                D: "4 is m[1][1], the second element of the second row.",
              },
            },
          ],
        },
        {
          levelNumber: "L5",
          studyContent:
            "Dynamic memory allocation lets a program request memory at runtime rather than relying only on fixed-size arrays declared at compile time. The functions malloc(), calloc(), realloc(), and free() from stdlib.h manage this heap memory. Forgetting to call free() on allocated memory causes a memory leak, since that memory remains reserved even after it's no longer needed.",
          theoryNotes:
            "Dynamic memory functions:\n- malloc(size): allocates size bytes of uninitialized memory, returns a pointer\n- calloc(n, size): allocates memory for n elements, zero-initialized\n- realloc(ptr, newSize): resizes previously allocated memory\n- free(ptr): releases allocated memory back to the system\nEvery successful malloc/calloc should eventually be paired with a free() to avoid memory leaks.",
          examples: [
            {
              title: "Allocating an array dynamically",
              body: "int *arr = (int *)malloc(5 * sizeof(int));\nif (arr != NULL) {\n    arr[0] = 100;\n}\nfree(arr);",
            },
            {
              title: "Zero-initialized allocation with calloc",
              body: "int *nums = (int *)calloc(10, sizeof(int)); // all 10 elements start as 0",
            },
          ],
          practiceQuestion: {
            topic: "Dynamic Memory Allocation",
            questionText: "What is the primary risk of allocating memory with malloc() and never calling free() on it?",
            options: {
              A: "The program will not compile",
              B: "A memory leak occurs",
              C: "The value automatically becomes 0",
              D: "The pointer is automatically deleted",
            },
            correctOptionId: "B",
            correctReason: "Memory allocated with malloc() stays reserved until explicitly freed — forgetting free() causes a memory leak.",
            wrongReasons: {
              A: "This is a runtime concern, not something that prevents compilation.",
              C: "malloc() does not zero-initialize memory (unlike calloc()), and skipping free() doesn't change the value either.",
              D: "Pointers are not automatically cleaned up in C; the programmer is responsible for calling free().",
            },
          },
          partQuizQuestions: [
            {
              topic: "Dynamic Memory Allocation",
              questionText: "Which function allocates memory that is automatically zero-initialized?",
              options: { A: "malloc()", B: "calloc()", C: "free()", D: "sizeof()" },
              correctOptionId: "B",
              correctReason: "calloc() zero-initializes all allocated bytes, unlike malloc() which leaves memory uninitialized.",
              wrongReasons: {
                A: "malloc() allocates memory but does not initialize its contents.",
                C: "free() releases memory; it does not allocate or initialize anything.",
                D: "sizeof() is an operator that reports size in bytes, not a memory allocation function.",
              },
            },
            {
              topic: "Dynamic Memory Allocation",
              questionText: "What does free(ptr) do?",
              options: {
                A: "Sets ptr's value to 0 automatically",
                B: "Releases the memory previously allocated at ptr back to the system",
                C: "Allocates new memory for ptr",
                D: "Prints the value stored at ptr",
              },
              correctOptionId: "B",
              correctReason: "free() releases previously allocated heap memory so it can be reused, without which the memory stays reserved.",
              wrongReasons: {
                A: "free() does not automatically nullify the pointer variable itself — the pointer still holds the old (now invalid) address.",
                C: "free() releases memory; it is the opposite of allocation functions like malloc().",
                D: "free() has no printing behavior at all.",
              },
            },
            {
              topic: "Dynamic Memory Allocation",
              questionText: "Why should you check if malloc() returned NULL before using the pointer?",
              options: {
                A: "malloc() always fails on the first call",
                B: "malloc() can fail and return NULL if memory allocation is unsuccessful",
                C: "It is a mandatory syntax rule enforced by the compiler",
                D: "NULL pointers automatically become valid after one use",
              },
              correctOptionId: "B",
              correctReason: "malloc() returns NULL when the system cannot fulfill the memory request, and dereferencing NULL leads to undefined behavior.",
              wrongReasons: {
                A: "malloc() does not always fail; failures are typically rare but possible under memory pressure.",
                C: "The compiler does not enforce this check; it's a best practice the programmer must apply manually.",
                D: "A NULL pointer stays invalid until explicitly reassigned to valid memory.",
              },
            },
          ],
        },
      ],
      assessmentQuestions: [
        {
          topic: "Pointers",
          questionText: "What value does a pointer variable hold?",
          options: { A: "The value of another variable", B: "The memory address of another variable", C: "A function name", D: "A data type" },
          correctOptionId: "B",
          correctReason: "A pointer stores the memory address of another variable, not its value directly.",
          wrongReasons: {
            A: "That value is accessed via dereferencing (*), not stored directly in the pointer itself.",
            C: "Pointers can point to functions in advanced cases, but a basic pointer stores a data address.",
            D: "A pointer stores an address value, not type information.",
          },
        },
        {
          topic: "Arrays & Pointer Arithmetic",
          questionText: "What happens to an array's name when it is passed to a function?",
          options: { A: "It is copied entirely", B: "It decays into a pointer to its first element", C: "It becomes a string", D: "It is converted to a struct" },
          correctOptionId: "B",
          correctReason: "Arrays decay to a pointer to their first element when passed as function arguments.",
          wrongReasons: {
            A: "Unlike structs, arrays are not copied wholesale when passed to functions.",
            C: "Only char arrays used as strings behave like text; this decay rule applies to arrays of any type.",
            D: "Arrays and structs are different constructs; no such conversion occurs.",
          },
        },
        {
          topic: "Pointers and Functions",
          questionText: "What must be passed to a function expecting an int* parameter in order to modify the caller's variable?",
          options: { A: "The variable's value", B: "The variable's address using &", C: "A string literal", D: "Nothing, it happens automatically" },
          correctOptionId: "B",
          correctReason: "You must pass the address (using &) so the function receives a valid pointer to modify the original variable.",
          wrongReasons: {
            A: "Passing the value alone would cause a type mismatch with an int* parameter.",
            C: "A string literal is unrelated to passing an integer's address.",
            D: "The address must be explicitly passed; C does not do this automatically.",
          },
        },
        {
          topic: "Multi-dimensional Arrays",
          questionText: "In C, how is a 2D array typically stored in memory?",
          options: { A: "Column-major order", B: "Row-major order", C: "Randomly shuffled", D: "As a linked list" },
          correctOptionId: "B",
          correctReason: "C stores 2D arrays in row-major order — all of row 0's elements come first, then row 1's, and so on.",
          wrongReasons: {
            A: "Column-major order is used by languages like Fortran, not C.",
            C: "Storage order is fixed and predictable, not random.",
            D: "Arrays are contiguous memory blocks, structurally unrelated to linked lists.",
          },
        },
        {
          topic: "Dynamic Memory Allocation",
          questionText: "Which function call releases dynamically allocated memory back to the system?",
          options: { A: "malloc()", B: "calloc()", C: "free()", D: "realloc()" },
          correctOptionId: "C",
          correctReason: "free() is used to release memory previously allocated by malloc(), calloc(), or realloc().",
          wrongReasons: {
            A: "malloc() allocates memory; it does not release it.",
            B: "calloc() also allocates (zero-initialized) memory, it doesn't release it.",
            D: "realloc() resizes existing allocated memory, it does not release it entirely.",
          },
        },
      ],
    },
  ],
};

export default cProgramming;
