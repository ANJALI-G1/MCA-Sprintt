/**
 * Worked example — copy this file into content/chapters/, edit the content,
 * and run `npm run import-content`.
 *
 * This file is deliberately kept OUTSIDE content/chapters/ so it is never
 * auto-imported by a bare `npm run import-content` run.
 *
 * `subjectCode` below ("c-programming") must already exist in the `subjects`
 * collection — check with `GET /api/subjects`, or run `npm run seed` first
 * in a fresh dev database to get the three demo subjects.
 */
import type { ChapterContent } from "../types";

const content: ChapterContent = {
  subjectCode: "c-programming",

  chapter: {
    title: "Pointers and Memory",
    order: 10,
  },

  // Any number of levels. Add an L6 block later and re-run the same command
  // to extend this chapter — L1-L5 are left untouched, only L6 gets created.
  levels: [
    {
      // levelNumber is optional — omitted here, so it's auto-derived as "L1"
      // (1st entry in this array). Set it explicitly if you ever need levels
      // out of array order.
      studyContent:
        "A pointer is a variable that stores the memory address of another variable. Declared with a `*`, e.g. `int *p;` declares p as a pointer to an int. The `&` operator gives you the address of a variable, and `*` (dereference) gives you the value stored at an address.",
      theoryNotes:
        "Key rules:\n- An uninitialized pointer holds a garbage address — dereferencing it is undefined behavior.\n- `NULL` is the conventional \"points to nothing\" value; always check before dereferencing.\n- Pointer arithmetic moves by the size of the pointed-to type, not by 1 byte.",
      examples: [
        {
          title: "Basic pointer declaration and dereference",
          body: "int x = 10;\nint *p = &x;\nprintf(\"%d\", *p); // prints 10",
        },
      ],
      practiceQuestions: [
        {
          topic: "Pointers",
          questionText: "What does the `&` operator return when applied to a variable?",
          options: {
            A: "The variable's value",
            B: "The variable's memory address",
            C: "The variable's type",
            D: "A copy of the variable",
          },
          correctOptionId: "B",
          explanation: {
            correctReason: "`&` is the address-of operator — it yields the memory address where the variable is stored.",
            wrongReasons: {
              A: "That's what dereferencing (*) does, not address-of (&).",
              C: "C has no runtime operator for retrieving a variable's type.",
              D: "& never copies data; it only produces an address.",
            },
          },
          codeSnippet: { language: "c", code: "int x = 10;\nprintf(\"%p\", (void*)&x);" },
        },
      ],
      quizQuestions: [
        {
          topic: "Pointers",
          questionText: "What is the output of the following snippet?\n\nint x = 5;\nint *p = &x;\n*p = 20;\nprintf(\"%d\", x);",
          options: { A: "5", B: "20", C: "Compilation error", D: "Undefined behavior" },
          correctOptionId: "B",
          explanation: {
            correctReason: "`*p = 20` writes through the pointer into x's memory, so x becomes 20.",
            wrongReasons: {
              A: "x is modified indirectly via *p, so it does not stay 5.",
              C: "This is valid, well-formed C — it compiles fine.",
              D: "p is properly initialized to &x, so this is well-defined, not UB.",
            },
          },
          codeSnippet: { language: "c", code: "int x = 5;\nint *p = &x;\n*p = 20;\nprintf(\"%d\", x);" },
        },
        {
          topic: "Pointers",
          questionText: "Dereferencing an uninitialized pointer is:",
          options: {
            A: "Always a compile error",
            B: "Guaranteed to print 0",
            C: "Undefined behavior",
            D: "Guaranteed to crash",
          },
          correctOptionId: "C",
          explanation: {
            correctReason: "An uninitialized pointer holds an indeterminate address; dereferencing it is undefined behavior — it might crash, print garbage, or appear to work.",
            wrongReasons: {
              A: "It compiles fine; the problem only shows up at runtime.",
              B: "There's no such guarantee — the value is indeterminate.",
              D: "A crash is one possible outcome, not a guaranteed one.",
            },
          },
        },
      ],
    },
    {
      studyContent:
        "Pointer arithmetic lets you step through arrays: `p + 1` moves to the next element of whatever type p points to, not the next byte. `arr[i]` is defined as `*(arr + i)`, which is why array indexing and pointer arithmetic are interchangeable in C.",
      theoryNotes:
        "- `sizeof(*p)` bytes are added/subtracted per `p + n` / `p - n`.\n- Subtracting two pointers into the same array gives the number of elements between them, not bytes.\n- Pointer arithmetic outside the bounds of the array is undefined behavior.",
      examples: [
        {
          title: "Array traversal via pointer arithmetic",
          body: "int arr[3] = {10, 20, 30};\nint *p = arr;\nfor (int i = 0; i < 3; i++) printf(\"%d \", *(p + i));",
        },
      ],
      practiceQuestions: [
        {
          topic: "Pointer Arithmetic",
          questionText: "Given `int arr[5]` and `int *p = arr`, what does `p + 1` point to?",
          options: {
            A: "The next byte after arr[0]",
            B: "arr[1]",
            C: "arr[0] again",
            D: "Undefined, always",
          },
          correctOptionId: "B",
          explanation: {
            correctReason: "Pointer arithmetic scales by the pointed-to type's size, so `p + 1` on an `int*` moves exactly one `int` forward — to arr[1].",
            wrongReasons: {
              A: "Pointer arithmetic scales by sizeof(int), not by 1 byte.",
              C: "`+ 1` always advances the pointer, never leaves it unchanged.",
              D: "This is well-defined as long as the result stays within (or one-past) the array bounds.",
            },
          },
        },
      ],
      quizQuestions: [
        {
          topic: "Pointer Arithmetic",
          questionText: "For `int arr[4]`, `int *a = &arr[0]`, `int *b = &arr[3]`, what does `b - a` evaluate to?",
          options: { A: "3", B: "12", C: "1", D: "Undefined behavior" },
          correctOptionId: "A",
          explanation: {
            correctReason: "Subtracting two pointers into the same array yields the number of elements between them (3), not the byte offset (12).",
            wrongReasons: {
              B: "12 would be the byte difference (3 * sizeof(int)), but pointer subtraction reports element count.",
              C: "1 is not consistent with the 3-element gap between arr[0] and arr[3].",
              D: "Both pointers are within the same array's bounds, so this is well-defined.",
            },
          },
          codeSnippet: { language: "c", code: "int arr[4];\nint *a = &arr[0];\nint *b = &arr[3];\nprintf(\"%ld\", b - a);" },
        },
      ],
    },
  ],

  chapterAssessment: {
    questions: [
      {
        topic: "Pointers",
        questionText: "Which statement about NULL pointers is correct?",
        options: {
          A: "Dereferencing NULL is always safe",
          B: "NULL is a keyword reserved by the C language",
          C: "Dereferencing NULL is undefined behavior and commonly crashes",
          D: "NULL and 0 are unrelated values",
        },
        correctOptionId: "C",
        explanation: {
          correctReason: "NULL conventionally means \"points to nothing\"; dereferencing it invokes undefined behavior, which on most platforms segfaults.",
          wrongReasons: {
            A: "It is never safe to dereference NULL.",
            B: "NULL is a macro (typically expanding to 0 or (void*)0), not a language keyword.",
            D: "NULL is conventionally defined in terms of 0 / a null pointer constant.",
          },
        },
      },
      {
        topic: "Pointer Arithmetic",
        questionText: "What does `arr[i]` desugar to in terms of pointer arithmetic?",
        options: { A: "*(arr + i)", B: "*(i + 1)", C: "&arr + i", D: "arr * i" },
        correctOptionId: "A",
        explanation: {
          correctReason: "Array indexing in C is defined as pointer arithmetic: `arr[i]` is exactly `*(arr + i)`.",
          wrongReasons: {
            B: "This ignores arr entirely and isn't equivalent.",
            C: "&arr is a pointer to the whole array, a different type from arr + i.",
            D: "Pointers cannot be multiplied in C; this isn't valid pointer arithmetic.",
          },
        },
      },
    ],
  },
};

export default content;
