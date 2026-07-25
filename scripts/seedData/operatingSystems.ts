import type { SubjectSeed } from "./types";

const operatingSystems: SubjectSeed = {
  subjectCode: "operating-systems",
  name: "Operating Systems",
  schemaType: "TYPE_1_TECHNICAL_LANGUAGE",
  order: 3,
  chapters: [
    {
      title: "Process Management",
      order: 1,
      lessons: [
        {
          levelNumber: "L1",
          studyContent:
            "A process is a program in execution — it includes the program's code, current activity (represented by the program counter), and its own allocated resources such as memory and open files. The operating system tracks every process using a Process Control Block (PCB), which stores information like the process ID, state, and register values. A process moves through several states during its lifetime: new, ready, running, waiting, and terminated.",
          theoryNotes:
            "Process states:\n- New: process is being created\n- Ready: waiting to be assigned to a CPU\n- Running: instructions are being executed\n- Waiting: waiting for an event (like I/O) to complete\n- Terminated: process has finished execution\nThe PCB stores: process ID, state, program counter, CPU registers, and memory management information.",
          examples: [
            { title: "A process lifecycle", body: "New -> Ready -> Running -> Waiting -> Ready -> Running -> Terminated" },
            { title: "What the PCB tracks", body: "// PCB fields: PID=204, State=Running, ProgramCounter=0x4A2, Priority=3" },
          ],
          practiceQuestion: {
            topic: "Process Concepts",
            questionText: "What is a Process Control Block (PCB) used for?",
            options: { A: "Storing the program's source code only", B: "Storing all information the OS needs to manage a process", C: "Compiling the program", D: "Displaying output to the user" },
            correctOptionId: "B",
            correctReason: "The PCB holds essential process metadata like state, PID, program counter, and registers, letting the OS manage and switch between processes.",
            wrongReasons: {
              A: "The PCB stores management metadata, not the source code itself.",
              C: "Compilation is a separate step handled before execution, unrelated to the PCB.",
              D: "Displaying output is handled by I/O operations, not the PCB.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Process Concepts",
              questionText: "Which process state indicates the process is waiting for an I/O operation to complete?",
              options: { A: "Running", B: "Ready", C: "Waiting", D: "New" },
              correctOptionId: "C",
              correctReason: "The waiting state specifically represents a process paused until an external event, like I/O completion, occurs.",
              wrongReasons: {
                A: "Running means the process is actively executing on the CPU right now.",
                B: "Ready means the process could run but is waiting for CPU time, not for I/O.",
                D: "New means the process is still being created, before it even starts running.",
              },
            },
            {
              topic: "Process Concepts",
              questionText: "What must happen before a 'new' process can transition to the 'running' state?",
              options: {
                A: "It must first pass through the 'ready' state and be scheduled onto the CPU",
                B: "It must terminate first",
                C: "Nothing, it transitions directly and instantly",
                D: "It must become a thread",
              },
              correctOptionId: "A",
              correctReason: "A newly created process moves to ready, waiting for the scheduler to assign it CPU time before it can actually run.",
              wrongReasons: {
                B: "Termination ends a process; it can't then transition to running.",
                C: "There is a ready state in between; the transition isn't direct.",
                D: "Becoming a thread is unrelated to this basic process state transition.",
              },
            },
            {
              topic: "Process Concepts",
              questionText: "Which of these is typically stored in a process's PCB?",
              options: { A: "The user's keyboard layout", B: "The process's current program counter value", C: "The screen resolution", D: "The compiler version used" },
              correctOptionId: "B",
              correctReason: "The program counter (tracking the next instruction to execute) is essential PCB information needed to resume a process correctly.",
              wrongReasons: {
                A: "Keyboard layout is a system/user setting, not process-specific PCB data.",
                C: "Screen resolution is a display setting, unrelated to individual process state.",
                D: "The compiler version isn't tracked per-process at runtime by the OS.",
              },
            },
          ],
        },
        {
          levelNumber: "L2",
          studyContent:
            "CPU scheduling determines which ready process gets to run on the CPU next. First-Come-First-Served (FCFS) is the simplest algorithm, executing processes strictly in the order they arrive, but it can cause the 'convoy effect' where short processes wait behind long ones. Shortest Job First (SJF) instead selects the process with the smallest execution time, which minimizes average waiting time but requires knowing execution times in advance.",
          theoryNotes:
            "Scheduling basics:\n- FCFS: simple, non-preemptive, but can cause long average waiting times due to the convoy effect\n- SJF: optimal for minimizing average waiting time, but requires predicting burst time, which isn't always possible\n- Both algorithms can be non-preemptive (a running process keeps the CPU until it finishes or blocks)",
          examples: [
            { title: "FCFS example", body: "// Processes arrive in order: P1(24ms), P2(3ms), P3(3ms)\n// FCFS runs P1 first, so P2 and P3 wait 24ms just to start (convoy effect)" },
            { title: "SJF example", body: "// Same processes with SJF: P2(3ms) and P3(3ms) run first, then P1(24ms)\n// Average waiting time is much lower than FCFS" },
          ],
          practiceQuestion: {
            topic: "CPU Scheduling",
            questionText: "What is the main drawback of the First-Come-First-Served (FCFS) scheduling algorithm?",
            options: {
              A: "It is too complex to implement",
              B: "Short processes can be stuck waiting behind long ones (the convoy effect)",
              C: "It requires knowing burst times in advance",
              D: "It only works with a single process",
            },
            correctOptionId: "B",
            correctReason: "Because FCFS strictly follows arrival order, a long process can force many short processes to wait, increasing average waiting time.",
            wrongReasons: {
              A: "FCFS is actually the simplest scheduling algorithm to implement.",
              C: "FCFS does not require burst time knowledge — it only needs arrival order, unlike SJF.",
              D: "FCFS is designed to manage multiple processes in a queue.",
            },
          },
          partQuizQuestions: [
            {
              topic: "CPU Scheduling",
              questionText: "Which scheduling algorithm selects the process with the smallest execution time next?",
              options: { A: "FCFS", B: "SJF", C: "Round Robin", D: "Priority scheduling" },
              correctOptionId: "B",
              correctReason: "Shortest Job First (SJF) specifically picks whichever ready process has the smallest burst (execution) time.",
              wrongReasons: {
                A: "FCFS picks based on arrival order, not execution time.",
                C: "Round Robin gives each process a fixed time slice in rotation, not based on shortest time.",
                D: "Priority scheduling picks based on assigned priority values, not execution time.",
              },
            },
            {
              topic: "CPU Scheduling",
              questionText: "What practical challenge makes SJF difficult to implement perfectly in real systems?",
              options: {
                A: "It requires too much memory",
                B: "Exact future burst times are often unknown in advance",
                C: "It only supports one process at a time",
                D: "It cannot be implemented in software",
              },
              correctOptionId: "B",
              correctReason: "SJF needs to know each process's execution time ahead of time, which is often only estimable, not exactly known.",
              wrongReasons: {
                A: "SJF's challenge is about predicting burst time, not memory usage.",
                C: "SJF manages a queue of multiple ready processes just like other algorithms.",
                D: "SJF absolutely can be and is implemented in real operating systems, often using estimation techniques.",
              },
            },
            {
              topic: "CPU Scheduling",
              questionText: "What does 'non-preemptive' scheduling mean?",
              options: {
                A: "A running process keeps the CPU until it finishes or voluntarily blocks",
                B: "Processes are interrupted every millisecond",
                C: "Only one process can ever exist",
                D: "Scheduling never happens",
              },
              correctOptionId: "A",
              correctReason: "In non-preemptive scheduling, once a process starts running, it retains the CPU until it completes or needs to wait for something, without being forcibly interrupted.",
              wrongReasons: {
                B: "Frequent forced interruption describes preemptive scheduling, the opposite concept.",
                C: "Non-preemptive scheduling still manages multiple processes; it's about how CPU control is handled during execution.",
                D: "Scheduling decisions are still made, just without preempting a running process mid-execution.",
              },
            },
          ],
        },
        {
          levelNumber: "L3",
          studyContent:
            "Priority scheduling assigns each process a priority value, and the CPU is allocated to the process with the highest priority. A risk with priority scheduling is starvation, where low-priority processes may never run if higher-priority ones keep arriving. Round Robin scheduling addresses fairness by giving each process a fixed time quantum in a cyclic order, ensuring no process waits indefinitely.",
          theoryNotes:
            "Priority and Round Robin:\n- Priority scheduling: risk of starvation for low-priority processes; aging is a common fix, gradually increasing a waiting process's priority\n- Round Robin: each process gets a fixed time quantum; if not finished, it goes to the back of the ready queue\n- A very small time quantum in Round Robin increases context-switching overhead; a very large one makes it behave like FCFS",
          examples: [
            { title: "Aging to prevent starvation", body: "// A process's priority value gradually improves the longer it waits,\n// eventually guaranteeing it gets scheduled" },
            { title: "Round Robin with quantum = 4", body: "// P1(6ms), P2(3ms): P1 runs 4ms (2ms left), P2 runs all 3ms, then P1 finishes its last 2ms" },
          ],
          practiceQuestion: {
            topic: "Priority and Round Robin",
            questionText: "What technique is commonly used to prevent starvation in priority scheduling?",
            options: { A: "Aging (gradually increasing waiting processes' priority)", B: "Deleting low-priority processes", C: "Running only one process forever", D: "Disabling the scheduler" },
            correctOptionId: "A",
            correctReason: "Aging gradually raises the priority of processes that have waited a long time, eventually guaranteeing they get CPU time.",
            wrongReasons: {
              B: "Deleting processes isn't a scheduling solution; it would just discard work.",
              C: "Running only one process forever contradicts the goal of multitasking entirely.",
              D: "Disabling the scheduler would prevent any process management at all.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Priority and Round Robin",
              questionText: "What happens to a process in Round Robin scheduling if it doesn't finish within its time quantum?",
              options: {
                A: "It is terminated immediately",
                B: "It is placed back at the end of the ready queue to wait its turn again",
                C: "It gets double the time quantum next time",
                D: "The entire system halts",
              },
              correctOptionId: "B",
              correctReason: "Round Robin preempts the process after its quantum expires and places it back in the ready queue for a future turn.",
              wrongReasons: {
                A: "The process isn't terminated; it simply pauses and waits for its next turn.",
                C: "The quantum size stays fixed for all processes, not doubled for unfinished ones.",
                D: "The system continues normally, cycling to the next process in the queue.",
              },
            },
            {
              topic: "Priority and Round Robin",
              questionText: "What is a risk of setting the Round Robin time quantum too small?",
              options: {
                A: "Processes never get CPU time",
                B: "Excessive context-switching overhead reduces overall efficiency",
                C: "The scheduler stops working",
                D: "All processes get exactly the same priority automatically",
              },
              correctOptionId: "B",
              correctReason: "A very small quantum causes frequent context switches, and the overhead of switching can outweigh the actual useful work done.",
              wrongReasons: {
                A: "Processes still get CPU time; it's just divided into very small, frequent slices.",
                C: "The scheduler continues to function; it's just less efficient with a very small quantum.",
                D: "Time quantum size is unrelated to how priority values are assigned.",
              },
            },
            {
              topic: "Priority and Round Robin",
              questionText: "What is 'starvation' in the context of priority scheduling?",
              options: {
                A: "A process runs out of memory",
                B: "A low-priority process waits indefinitely because higher-priority processes keep arriving",
                C: "The CPU overheats",
                D: "A process is scheduled too frequently",
              },
              correctOptionId: "B",
              correctReason: "Starvation occurs when a low-priority process is continually bypassed in favor of higher-priority arrivals, potentially never running.",
              wrongReasons: {
                A: "Starvation is about CPU scheduling fairness, not memory exhaustion.",
                C: "This is a scheduling fairness issue, unrelated to hardware temperature.",
                D: "Starvation describes a process being scheduled too rarely (or never), not too frequently.",
              },
            },
          ],
        },
        {
          levelNumber: "L4",
          studyContent:
            "A thread is a lightweight unit of execution within a process, sharing the same memory space and resources as other threads in that process, but maintaining its own program counter, stack, and register set. Multithreading allows a program to perform multiple tasks concurrently within a single process, such as a web browser downloading a file while still responding to user clicks, which is more resource-efficient than creating entirely separate processes.",
          theoryNotes:
            "Threads vs processes:\n- Threads within the same process share code, data, and open files\n- Each thread has its own program counter, register set, and stack\n- Creating a thread is generally cheaper (less overhead) than creating a whole new process\n- Multithreading enables concurrency within one process, improving responsiveness and resource utilization",
          examples: [
            { title: "Multithreaded application example", body: "// A word processor: one thread handles typing/UI responsiveness,\n// another thread performs auto-save in the background" },
            { title: "Shared vs private resources", body: "// Shared: code segment, heap, open files\n// Private per thread: program counter, registers, stack" },
          ],
          practiceQuestion: {
            topic: "Threads and Multithreading",
            questionText: "What do threads within the same process typically share?",
            options: { A: "Nothing at all", B: "The same code, data, and open files", C: "Only their own private program counter", D: "A separate operating system instance" },
            correctOptionId: "B",
            correctReason: "Threads of the same process share the code segment, heap/data, and open file handles, which makes communication between them fast.",
            wrongReasons: {
              A: "Threads specifically share significant resources, unlike fully separate processes.",
              C: "The program counter is private to each thread, not shared.",
              D: "Threads run within one process on one OS instance; they don't get separate OS instances.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Threads and Multithreading",
              questionText: "What does each individual thread maintain privately, even though it shares memory with other threads in the process?",
              options: { A: "Its own program counter and stack", B: "Its own copy of the entire heap", C: "Its own separate file system", D: "Its own separate process ID" },
              correctOptionId: "A",
              correctReason: "Each thread has its own program counter, register values, and stack, even while sharing the process's code and heap with sibling threads.",
              wrongReasons: {
                B: "The heap is shared among threads of the same process, not duplicated per thread.",
                C: "Threads don't get separate file systems; they share the process's open files.",
                D: "Threads typically share the same process ID; they have their own thread ID instead.",
              },
            },
            {
              topic: "Threads and Multithreading",
              questionText: "Why is creating a new thread generally cheaper than creating a new process?",
              options: {
                A: "Threads don't require any memory at all",
                B: "Threads share existing resources like code and data with the parent process, avoiding duplication",
                C: "Threads are not managed by the operating system",
                D: "Threads run on a separate physical CPU always",
              },
              correctOptionId: "B",
              correctReason: "Since a thread reuses the process's existing code, data, and file handles, less setup work and memory duplication is needed compared to spawning a whole new process.",
              wrongReasons: {
                A: "Threads still require some memory, such as their own stack.",
                C: "Threads are indeed managed by the OS (or a threading library), just at a finer granularity than processes.",
                D: "Threads don't require a dedicated separate CPU; multiple threads can share CPUs via scheduling.",
              },
            },
            {
              topic: "Threads and Multithreading",
              questionText: "Which scenario best illustrates the benefit of multithreading?",
              options: {
                A: "A calculator app that only ever does one calculation at a time",
                B: "A web browser downloading a file while remaining responsive to user clicks",
                C: "A program that never needs to run concurrently with anything",
                D: "A single-line script that prints one message and exits",
              },
              correctOptionId: "B",
              correctReason: "This scenario needs two things happening at once within the same application — background downloading and UI responsiveness — a textbook multithreading use case.",
              wrongReasons: {
                A: "A single sequential calculation doesn't benefit from concurrent threads.",
                C: "If there's no need for concurrency, multithreading offers little practical benefit.",
                D: "A simple, single, short-lived task has no concurrent work to parallelize.",
              },
            },
          ],
        },
        {
          levelNumber: "L5",
          studyContent:
            "A context switch occurs when the CPU stops executing one process (or thread) and starts executing another, saving the current state so it can be resumed later. This involves saving the current process's PCB (program counter, registers, etc.) and loading the PCB of the next process to run. Context switches are necessary for multitasking but introduce overhead, since no useful work is done for the user during the switch itself.",
          theoryNotes:
            "Context switch details:\n- Triggered by: time quantum expiry, higher-priority process arrival, I/O wait, or interrupt\n- Steps: save current process's state to its PCB, load the next process's state from its PCB\n- Pure overhead: the CPU spends time switching rather than executing useful instructions\n- Frequent context switching (e.g. from a very small Round Robin quantum) can noticeably reduce overall system throughput",
          examples: [
            { title: "A context switch trigger", body: "// Process A's time quantum expires -> OS saves A's PCB -> OS loads Process B's PCB -> B starts running" },
            { title: "Why it's overhead", body: "// While the CPU is saving/loading PCBs, it isn't executing any process's actual instructions" },
          ],
          practiceQuestion: {
            topic: "Context Switching",
            questionText: "What is saved and restored during a context switch?",
            options: { A: "The user's file system", B: "The process's state, including its PCB information like registers and program counter", C: "The entire hard disk", D: "The network configuration" },
            correctOptionId: "B",
            correctReason: "A context switch saves the outgoing process's PCB (registers, program counter, etc.) and loads the incoming process's saved PCB.",
            wrongReasons: {
              A: "The file system isn't part of what's saved/restored during a context switch.",
              C: "Context switching operates on process state in memory, not the entire disk.",
              D: "Network configuration is unrelated to per-process CPU state switching.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Context Switching",
              questionText: "Why is a context switch considered pure overhead?",
              options: {
                A: "Because it deletes the process being switched out",
                B: "Because no actual process instructions are executed while the switch itself happens",
                C: "Because it always crashes the system",
                D: "Because it only happens once per program",
              },
              correctOptionId: "B",
              correctReason: "During the switch, the CPU is busy saving/loading state rather than running any process's actual useful instructions.",
              wrongReasons: {
                A: "The outgoing process is paused and its state saved, not deleted.",
                C: "Context switching is a routine, expected part of multitasking, not a crash.",
                D: "Context switches happen frequently throughout a system's operation, not just once.",
              },
            },
            {
              topic: "Context Switching",
              questionText: "Which of the following can trigger a context switch?",
              options: {
                A: "A process's time quantum expiring",
                B: "The computer being turned off",
                C: "A variable being declared",
                D: "A comment being added to source code",
              },
              correctOptionId: "A",
              correctReason: "When a running process's allotted time quantum runs out, the scheduler performs a context switch to the next ready process.",
              wrongReasons: {
                B: "Turning off the computer halts everything; it isn't a routine context-switch trigger.",
                C: "Declaring a variable is a program-level statement, unrelated to OS-level scheduling decisions.",
                D: "Comments have no effect on program execution or scheduling at all.",
              },
            },
            {
              topic: "Context Switching",
              questionText: "How does frequent context switching (e.g. due to a very small time quantum) affect system performance?",
              options: {
                A: "It has no effect on performance",
                B: "It can reduce overall throughput due to accumulated switching overhead",
                C: "It makes every process run faster",
                D: "It eliminates the need for a scheduler",
              },
              correctOptionId: "B",
              correctReason: "Each switch has a fixed overhead cost; switching too often means more time is spent switching than doing useful work, lowering throughput.",
              wrongReasons: {
                A: "Switching frequency directly impacts how much overhead accumulates.",
                C: "Individual processes don't run faster; the CPU's time is just divided into smaller slices among them.",
                D: "A scheduler is still required to decide when and to what process to switch.",
              },
            },
          ],
        },
      ],
      assessmentQuestions: [
        {
          topic: "Process Concepts",
          questionText: "What does the Process Control Block (PCB) primarily store?",
          options: { A: "The user's saved passwords", B: "Information the OS needs to manage a process, like state and registers", C: "A backup copy of the hard disk", D: "The list of installed applications" },
          correctOptionId: "B",
          correctReason: "The PCB holds all metadata the OS needs to track and resume a process, including its state, PID, and register values.",
          wrongReasons: {
            A: "Passwords are unrelated to process management metadata.",
            C: "The PCB is a small in-memory structure, not a disk backup.",
            D: "Installed applications are tracked separately from any single process's PCB.",
          },
        },
        {
          topic: "CPU Scheduling",
          questionText: "Which scheduling algorithm can cause the 'convoy effect', where short processes wait behind a long one?",
          options: { A: "SJF", B: "FCFS", C: "Round Robin", D: "Priority with aging" },
          correctOptionId: "B",
          correctReason: "FCFS's strict arrival-order execution means a long process at the front can make many shorter processes wait behind it.",
          wrongReasons: {
            A: "SJF specifically avoids this by prioritizing shorter jobs first.",
            C: "Round Robin's time-sliced approach avoids one process monopolizing the CPU for too long.",
            D: "Aging is specifically designed to prevent unfair long waits, addressing a different problem (starvation).",
          },
        },
        {
          topic: "Priority and Round Robin",
          questionText: "What does 'aging' do in a priority scheduling system?",
          options: { A: "Deletes old processes", B: "Gradually increases the priority of processes that have waited a long time", C: "Slows down the CPU clock", D: "Resets all priorities to zero" },
          correctOptionId: "B",
          correctReason: "Aging prevents starvation by ensuring long-waiting processes eventually gain enough priority to be scheduled.",
          wrongReasons: {
            A: "Aging adjusts priority values; it doesn't delete processes.",
            C: "Aging is a scheduling policy concept, unrelated to CPU clock speed.",
            D: "Aging increases priority over time, rather than resetting values.",
          },
        },
        {
          topic: "Threads and Multithreading",
          questionText: "What is a key difference between a thread and a process?",
          options: {
            A: "Threads share memory and resources with other threads in the same process; processes do not share memory by default",
            B: "Threads cannot be scheduled by the OS",
            C: "A process can only have one thread ever",
            D: "There is no difference; the terms are interchangeable",
          },
          correctOptionId: "A",
          correctReason: "Threads within a process share the code, data, and file handles of that process, while separate processes have their own independent memory space.",
          wrongReasons: {
            B: "Threads are scheduled by the OS (or a threading library), just like processes.",
            C: "A process can contain multiple threads — that's the entire premise of multithreading.",
            D: "Threads and processes are distinct concepts with different resource-sharing characteristics.",
          },
        },
        {
          topic: "Context Switching",
          questionText: "What is stored and later restored during a context switch?",
          options: { A: "The process's PCB, including registers and program counter", B: "The entire installed software list", C: "The user's browser history", D: "The keyboard's physical layout" },
          correctOptionId: "A",
          correctReason: "A context switch saves the current process's PCB and later restores the next process's saved PCB to resume it correctly.",
          wrongReasons: {
            B: "Installed software is unrelated to a single process's execution state.",
            C: "Browser history has nothing to do with low-level process scheduling.",
            D: "Keyboard layout is a system setting, not part of a process's execution context.",
          },
        },
      ],
    },
    {
      title: "Memory Management",
      order: 2,
      lessons: [
        {
          levelNumber: "L1",
          studyContent:
            "The memory hierarchy organizes storage in a computer from fastest/smallest/most expensive (CPU registers) to slowest/largest/cheapest (secondary storage like hard disks), with cache and main memory (RAM) in between. Address binding is the process of mapping a program's logical (virtual) addresses to actual physical memory addresses, and it can occur at compile time, load time, or execution time depending on the system.",
          theoryNotes:
            "Memory hierarchy (fastest to slowest):\n- CPU registers\n- Cache (L1, L2, L3)\n- Main memory (RAM)\n- Secondary storage (SSD/HDD)\nAddress binding types:\n- Compile-time binding: addresses fixed when compiled, requires recompilation if relocated\n- Load-time binding: addresses assigned when the program is loaded into memory\n- Execution-time binding: addresses can change during execution, requiring hardware support (like a base/limit register)",
          examples: [
            { title: "Speed vs size tradeoff", body: "// Registers: a few bytes, ~1 cycle access\n// RAM: gigabytes, ~100 cycle access\n// Disk: terabytes, ~100,000+ cycle access" },
            { title: "Logical vs physical address", body: "// A program 'thinks' it's using address 0x1000 (logical),\n// but the MMU translates this to the real physical address in RAM" },
          ],
          practiceQuestion: {
            topic: "Memory Hierarchy",
            questionText: "Which memory type is generally the fastest to access?",
            options: { A: "Hard disk", B: "CPU registers", C: "SSD", D: "RAM" },
            correctOptionId: "B",
            correctReason: "CPU registers sit directly inside the processor and offer the fastest access of any memory type, though in very small quantities.",
            wrongReasons: {
              A: "Hard disks are among the slowest storage types in the hierarchy.",
              C: "SSDs are faster than hard disks but still far slower than registers or cache.",
              D: "RAM is much faster than disk storage but still slower than CPU registers.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Memory Hierarchy",
              questionText: "What is the general relationship between memory speed and memory size in the hierarchy?",
              options: {
                A: "Faster memory is typically larger in capacity",
                B: "Faster memory is typically smaller in capacity and more expensive",
                C: "Speed and size are always identical across memory types",
                D: "There is no relationship at all",
              },
              correctOptionId: "B",
              correctReason: "The memory hierarchy trades off speed against size and cost — the fastest memory (registers, cache) is the smallest and most expensive per byte.",
              wrongReasons: {
                A: "This reverses the actual relationship; faster memory is typically smaller, not larger.",
                C: "Speed and size vary significantly across the different levels of the hierarchy.",
                D: "This tradeoff is a well-established, deliberate hierarchy design principle.",
              },
            },
            {
              topic: "Memory Hierarchy",
              questionText: "What is address binding in the context of operating systems?",
              options: {
                A: "Encrypting memory contents",
                B: "Mapping a program's logical addresses to physical memory addresses",
                C: "Deleting unused memory",
                D: "Compressing files on disk",
              },
              correctOptionId: "B",
              correctReason: "Address binding is precisely the process of associating a program's logical addresses with actual physical memory locations.",
              wrongReasons: {
                A: "Encryption is a security concept, unrelated to address translation.",
                C: "Deleting unused memory relates to memory reclamation, not address binding.",
                D: "File compression is unrelated to logical-to-physical address mapping.",
              },
            },
            {
              topic: "Memory Hierarchy",
              questionText: "Which type of address binding allows a process's physical memory location to change during execution?",
              options: { A: "Compile-time binding", B: "Load-time binding", C: "Execution-time binding", D: "None of them allow this" },
              correctOptionId: "C",
              correctReason: "Execution-time binding uses hardware support (like base/limit registers) to allow addresses to be translated dynamically, even after execution starts.",
              wrongReasons: {
                A: "Compile-time binding fixes addresses at compilation, requiring recompilation to relocate.",
                B: "Load-time binding fixes addresses when the program loads, before execution begins, not during.",
                D: "Execution-time binding specifically supports this kind of dynamic relocation.",
              },
            },
          ],
        },
        {
          levelNumber: "L2",
          studyContent:
            "Paging is a memory management technique that eliminates the need for contiguous physical memory allocation by dividing physical memory into fixed-size blocks called frames, and logical memory into blocks of the same size called pages. A page table maps each page of a process to its corresponding frame in physical memory, allowing a process's memory to be scattered across non-contiguous physical frames transparently.",
          theoryNotes:
            "Paging concepts:\n- Page: a fixed-size block of a process's logical address space\n- Frame: a fixed-size block of physical memory, the same size as a page\n- Page table: maps each page number to a frame number\n- Paging eliminates external fragmentation, since any free frame can hold any page",
          examples: [
            { title: "Page table lookup", body: "// Page 0 -> Frame 5\n// Page 1 -> Frame 2\n// Page 2 -> Frame 9\n// A process's pages don't need to sit in contiguous frames" },
            { title: "Logical address translation", body: "// Logical address = (Page Number, Offset)\n// Physical address = (Frame Number from page table, same Offset)" },
          ],
          practiceQuestion: {
            topic: "Paging",
            questionText: "What problem does paging solve regarding physical memory allocation?",
            options: {
              A: "It eliminates the need for a CPU",
              B: "It removes the requirement that a process's memory be allocated contiguously",
              C: "It makes programs run without any memory at all",
              D: "It increases the physical size of RAM",
            },
            correctOptionId: "B",
            correctReason: "By dividing memory into fixed-size pages/frames, a process's data can be scattered across non-contiguous physical frames without issue.",
            wrongReasons: {
              A: "Paging is a memory management technique, unrelated to whether a CPU is needed.",
              C: "Programs still require memory; paging just organizes how that memory is allocated.",
              D: "Paging is a logical allocation scheme; it doesn't physically add more RAM.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Paging",
              questionText: "What is a 'frame' in the context of paging?",
              options: {
                A: "A fixed-size block of logical memory in a process",
                B: "A fixed-size block of physical memory matching the page size",
                C: "A type of CPU register",
                D: "A single instruction in a program",
              },
              correctOptionId: "B",
              correctReason: "A frame is a fixed-size block of physical memory, sized to exactly match a page, so any page can fit into any free frame.",
              wrongReasons: {
                A: "That describes a 'page', which lives in the logical (virtual) address space, not physical memory directly.",
                C: "Frames are memory blocks, unrelated to CPU registers.",
                D: "A frame holds data/instructions; it isn't itself a single instruction.",
              },
            },
            {
              topic: "Paging",
              questionText: "What does a page table store?",
              options: {
                A: "The mapping from page numbers to frame numbers",
                B: "A list of all installed programs",
                C: "The CPU's clock speed",
                D: "The user's login credentials",
              },
              correctOptionId: "A",
              correctReason: "The page table's core job is translating each logical page number to its corresponding physical frame number.",
              wrongReasons: {
                B: "Installed programs are tracked elsewhere, not in a page table.",
                C: "Clock speed is a hardware property unrelated to page tables.",
                D: "Login credentials are handled by authentication systems, not memory management structures.",
              },
            },
            {
              topic: "Paging",
              questionText: "Why does paging eliminate external fragmentation?",
              options: {
                A: "Because it compresses all data automatically",
                B: "Because any free frame, regardless of location, can hold any page, so there's no need for contiguous free space",
                C: "Because it removes the need for physical memory entirely",
                D: "Because programs stop requesting memory",
              },
              correctOptionId: "B",
              correctReason: "Since pages can be placed in any available frame, memory doesn't need one large contiguous free block, avoiding external fragmentation.",
              wrongReasons: {
                A: "Paging doesn't involve data compression; it's about flexible placement.",
                C: "Physical memory is still very much required; paging just organizes its allocation.",
                D: "Programs continue to request memory normally; paging changes how it's fulfilled.",
              },
            },
          ],
        },
        {
          levelNumber: "L3",
          studyContent:
            "Segmentation is a memory management scheme that divides a program's logical address space into variable-sized segments based on logical units, such as the code segment, data segment, and stack segment, rather than fixed-size blocks. This aligns more naturally with how programmers think about a program's structure, but unlike paging, segmentation can suffer from external fragmentation since segments have varying sizes.",
          theoryNotes:
            "Segmentation concepts:\n- A segment corresponds to a logical unit: code, data, stack, heap, etc.\n- Each segment has a variable length, unlike paging's fixed-size pages\n- A segment table maps segment numbers to base addresses and lengths\n- Because segments vary in size, external fragmentation can occur as segments are allocated and freed",
          examples: [
            { title: "A program's segments", body: "// Code segment: 4KB\n// Data segment: 2KB\n// Stack segment: 1KB (grows dynamically)" },
            { title: "Segment table entry", body: "// Segment 0 (Code): Base=1000, Limit=4000\n// Segment 1 (Data): Base=6000, Limit=2000" },
          ],
          practiceQuestion: {
            topic: "Segmentation",
            questionText: "How does segmentation divide a program's memory, compared to paging?",
            options: {
              A: "Into fixed-size blocks, exactly like paging",
              B: "Into variable-sized logical units like code, data, and stack",
              C: "It doesn't divide memory at all",
              D: "Into single-byte units",
            },
            correctOptionId: "B",
            correctReason: "Segmentation organizes memory around logical program units of varying sizes, unlike paging's uniform fixed-size blocks.",
            wrongReasons: {
              A: "Fixed-size blocks describe paging, not segmentation — this is the key contrast between the two.",
              C: "Segmentation does divide the address space, just along logical rather than fixed boundaries.",
              D: "Segments are much larger and more meaningful units than individual bytes.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Segmentation",
              questionText: "What is a key disadvantage of segmentation compared to paging?",
              options: {
                A: "It cannot represent a program's logical structure",
                B: "It can suffer from external fragmentation due to variable segment sizes",
                C: "It requires no memory hardware support at all",
                D: "It is identical to paging in every way",
              },
              correctOptionId: "B",
              correctReason: "Because segments vary in size, free memory can become fragmented into gaps too small for new segments, unlike paging's uniform frames.",
              wrongReasons: {
                A: "Representing logical structure is actually segmentation's main strength, not a weakness.",
                C: "Segmentation still requires hardware support (like a segment table and registers) for address translation.",
                D: "Segmentation and paging differ specifically in fixed vs. variable sizing and fragmentation behavior.",
              },
            },
            {
              topic: "Segmentation",
              questionText: "What does a segment table entry typically contain?",
              options: { A: "A base address and a length/limit for the segment", B: "The program's source code", C: "The CPU's temperature", D: "A list of user passwords" },
              correctOptionId: "A",
              correctReason: "Each segment table entry records where the segment starts (base) and how large it is (limit), enabling address translation and bounds checking.",
              wrongReasons: {
                B: "Source code isn't stored in the segment table; the table only holds addressing metadata.",
                C: "CPU temperature is unrelated to memory segment management.",
                D: "Passwords are handled by authentication systems, not segment tables.",
              },
            },
            {
              topic: "Segmentation",
              questionText: "Why might segmentation feel more natural to programmers than paging?",
              options: {
                A: "Because segments are always exactly 4KB, like pages",
                B: "Because segments map directly to logical program units like functions, arrays, or the stack",
                C: "Because segmentation doesn't involve memory at all",
                D: "Because segmentation is only used for graphics",
              },
              correctOptionId: "B",
              correctReason: "Segmentation's boundaries align with how a programmer naturally thinks about a program — as distinct logical parts — rather than arbitrary fixed-size chunks.",
              wrongReasons: {
                A: "Fixed 4KB-style sizing describes paging; segments are variable in size, matching logical unit boundaries instead.",
                C: "Segmentation is fundamentally a memory management scheme.",
                D: "Segmentation is a general memory management technique, not specific to graphics.",
              },
            },
          ],
        },
        {
          levelNumber: "L4",
          studyContent:
            "Virtual memory is a technique that allows a program to execute even if its entire memory footprint doesn't fit into physical RAM, by keeping only actively used portions in RAM and the rest on secondary storage (like a swap file/partition on disk). This gives each process the illusion of having a large, contiguous private address space, and allows more processes to run concurrently than physical RAM alone would allow.",
          theoryNotes:
            "Virtual memory benefits:\n- Programs can be larger than physical RAM\n- Each process gets an isolated, private logical address space\n- More processes can run concurrently by keeping only active pages in RAM\n- Implemented commonly via demand paging, where pages are loaded into RAM only when actually needed (referenced)",
          examples: [
            { title: "Demand paging in action", body: "// A process references a page not currently in RAM -> page fault occurs\n// OS loads that page from disk into a free frame, then execution resumes" },
            { title: "Why virtual memory helps", body: "// A 2GB program can run on a system with only 512MB RAM,\n// as long as only the actively used portions are kept in RAM at any time" },
          ],
          practiceQuestion: {
            topic: "Virtual Memory",
            questionText: "What is the main benefit of virtual memory?",
            options: {
              A: "It physically increases the amount of RAM installed",
              B: "It allows programs larger than physical RAM to run by keeping only active portions in memory",
              C: "It eliminates the need for a hard disk",
              D: "It makes the CPU run at a higher clock speed",
            },
            correctOptionId: "B",
            correctReason: "Virtual memory lets a program's total size exceed physical RAM by swapping inactive portions to disk and keeping only active pages in memory.",
            wrongReasons: {
              A: "Virtual memory doesn't add physical RAM; it uses disk space to simulate additional capacity.",
              C: "Virtual memory actually relies on a disk (or SSD) for swap space, rather than eliminating it.",
              D: "CPU clock speed is a hardware property, unrelated to virtual memory's function.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Virtual Memory",
              questionText: "What is a page fault?",
              options: {
                A: "A hardware failure that destroys memory",
                B: "An event triggered when a referenced page is not currently in physical memory",
                C: "A syntax error in a program",
                D: "A network connectivity issue",
              },
              correctOptionId: "B",
              correctReason: "A page fault occurs when a process accesses a page not currently loaded in RAM, prompting the OS to fetch it from disk.",
              wrongReasons: {
                A: "A page fault is a normal, expected, recoverable event, not a hardware failure.",
                C: "Page faults are a memory management event, unrelated to program syntax.",
                D: "Page faults occur in local memory management, unrelated to networking.",
              },
            },
            {
              topic: "Virtual Memory",
              questionText: "What does 'demand paging' mean?",
              options: {
                A: "All pages of a process are loaded into RAM at once, before execution begins",
                B: "Pages are loaded into RAM only when they are actually referenced/needed",
                C: "Pages are never loaded into RAM",
                D: "Only the operating system's pages are ever loaded",
              },
              correctOptionId: "B",
              correctReason: "Demand paging loads a page into memory lazily, only at the moment it's actually accessed, rather than preemptively loading everything.",
              wrongReasons: {
                A: "Loading everything upfront is the opposite of demand paging's lazy-loading approach.",
                C: "Pages must eventually be loaded into RAM to be executed/accessed; demand paging just delays this until needed.",
                D: "Demand paging applies to any process's pages, not just the OS's own pages.",
              },
            },
            {
              topic: "Virtual Memory",
              questionText: "How does virtual memory allow more processes to run concurrently than physical RAM alone would suggest?",
              options: {
                A: "By deleting unused processes automatically",
                B: "By keeping only actively used pages of each process in RAM and the rest on disk",
                C: "By running all processes on a separate physical machine",
                D: "By combining all processes into a single one",
              },
              correctOptionId: "B",
              correctReason: "Since only a process's actively used pages need to occupy RAM at any moment, many processes' active working sets can collectively fit even if their combined total size exceeds physical RAM.",
              wrongReasons: {
                A: "Virtual memory doesn't delete processes; it manages which of their pages are resident in RAM.",
                C: "This all happens within the same physical machine, not by using a separate one.",
                D: "Processes remain distinct and isolated; they aren't merged together.",
              },
            },
          ],
        },
        {
          levelNumber: "L5",
          studyContent:
            "When RAM is full and a new page must be loaded, a page replacement algorithm decides which existing page to evict. First-In-First-Out (FIFO) replaces the oldest loaded page, which is simple but can perform poorly. Least Recently Used (LRU) replaces the page that hasn't been accessed for the longest time, which generally performs better since it approximates a program's actual access patterns, though it requires more overhead to track usage history.",
          theoryNotes:
            "Page replacement algorithms:\n- FIFO: evicts the page that has been in memory the longest, simple but can suffer from Belady's Anomaly (more frames sometimes causing more faults)\n- LRU: evicts the page that hasn't been used for the longest time, generally better performance, more overhead to track\n- Optimal (theoretical): replaces the page that won't be used for the longest time in the future — used as a benchmark, not practically implementable since it requires future knowledge",
          examples: [
            { title: "FIFO replacement", body: "// Frames hold pages [1, 2, 3] in load order\n// New page 4 arrives -> page 1 (oldest) is evicted first" },
            { title: "LRU replacement", body: "// Access order: 1, 2, 3, 1, 2\n// Page 3 hasn't been used the longest -> it gets evicted when a new page arrives" },
          ],
          practiceQuestion: {
            topic: "Page Replacement Algorithms",
            questionText: "Which page replacement algorithm evicts the page that was loaded into memory the longest time ago, regardless of recent usage?",
            options: { A: "LRU", B: "FIFO", C: "Optimal", D: "None, all pages stay forever" },
            correctOptionId: "B",
            correctReason: "FIFO (First-In-First-Out) simply tracks load order and evicts whichever page has been resident the longest, ignoring how recently it was actually used.",
            wrongReasons: {
              A: "LRU considers recency of use, not just load order.",
              C: "The Optimal algorithm looks at future access patterns, a different (theoretical) approach entirely.",
              D: "Pages must eventually be evicted when memory is full and new pages need to load.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Page Replacement Algorithms",
              questionText: "What does the LRU (Least Recently Used) algorithm evict?",
              options: {
                A: "The page loaded first, regardless of recent access",
                B: "The page that has not been accessed for the longest time",
                C: "A randomly chosen page",
                D: "The largest page in memory",
              },
              correctOptionId: "B",
              correctReason: "LRU specifically tracks access recency and evicts whichever page has gone the longest without being used.",
              wrongReasons: {
                A: "That describes FIFO's behavior, which ignores actual access recency.",
                C: "LRU makes a deliberate choice based on usage history, not a random selection.",
                D: "Page size is generally uniform under paging; LRU decisions are based on usage timing, not size.",
              },
            },
            {
              topic: "Page Replacement Algorithms",
              questionText: "Why is the 'Optimal' page replacement algorithm not practically implementable in real systems?",
              options: {
                A: "It requires knowledge of future memory references, which isn't available in advance",
                B: "It is too simple to be useful",
                C: "It only works with FIFO",
                D: "It requires no memory at all",
              },
              correctOptionId: "A",
              correctReason: "The Optimal algorithm needs to know which pages will be used furthest in the future — information a real system doesn't have in advance — so it's used only as a theoretical benchmark.",
              wrongReasons: {
                B: "It's actually considered the best possible (not overly simple) strategy in theory, precisely because it needs unavailable future information.",
                C: "It's a separate, independent algorithm, not dependent on FIFO.",
                D: "Like all page replacement algorithms, it operates within a memory-constrained system.",
              },
            },
            {
              topic: "Page Replacement Algorithms",
              questionText: "Why does LRU generally perform better in practice than FIFO?",
              options: {
                A: "Because it uses less memory than FIFO",
                B: "Because it approximates real program access patterns, which tend to reuse recently accessed data",
                C: "Because it never evicts any page",
                D: "Because it is always the theoretical Optimal algorithm",
              },
              correctOptionId: "B",
              correctReason: "Programs commonly exhibit locality of reference (recently used data is likely to be used again soon), which LRU exploits better than FIFO's simple load-order approach.",
              wrongReasons: {
                A: "LRU actually requires more bookkeeping overhead than FIFO to track access recency, not less.",
                C: "LRU still evicts pages when memory is full; it just chooses differently than FIFO.",
                D: "LRU is a practical heuristic; it isn't the same as the theoretical Optimal algorithm.",
              },
            },
          ],
        },
      ],
      assessmentQuestions: [
        {
          topic: "Memory Hierarchy",
          questionText: "Which memory type in the hierarchy is typically the largest but slowest?",
          options: { A: "CPU registers", B: "Cache", C: "Secondary storage (disk)", D: "RAM" },
          correctOptionId: "C",
          correctReason: "Secondary storage devices like hard disks offer the largest capacity but the slowest access speed in the typical memory hierarchy.",
          wrongReasons: {
            A: "Registers are the smallest and fastest, the opposite extreme.",
            B: "Cache is small and very fast, positioned between registers and RAM.",
            D: "RAM is larger and slower than cache/registers but still much faster than disk.",
          },
        },
        {
          topic: "Paging",
          questionText: "What does a page table map?",
          options: { A: "User names to passwords", B: "Page numbers to frame numbers", C: "File names to file sizes", D: "CPU cores to processes" },
          correctOptionId: "B",
          correctReason: "A page table's core function is mapping each logical page number to its corresponding physical frame number.",
          wrongReasons: {
            A: "Usernames and passwords belong to authentication systems, unrelated to paging.",
            C: "File names/sizes are file system concerns, not page table entries.",
            D: "CPU-to-process mapping is a scheduling concern, not what a page table stores.",
          },
        },
        {
          topic: "Segmentation",
          questionText: "How does segmentation typically divide a program's address space?",
          options: { A: "Into fixed-size 4KB blocks", B: "Into variable-sized logical units like code, data, and stack", C: "It doesn't divide the address space", D: "Into single bytes" },
          correctOptionId: "B",
          correctReason: "Segmentation organizes memory according to logical program components, which naturally vary in size.",
          wrongReasons: {
            A: "Fixed-size blocks describe paging, the contrasting technique.",
            C: "Segmentation explicitly divides memory into segments.",
            D: "Segments represent meaningful logical units, not individual bytes.",
          },
        },
        {
          topic: "Virtual Memory",
          questionText: "What triggers a page fault in a virtual memory system?",
          options: { A: "Successfully accessing a page already in RAM", B: "Accessing a page that is not currently loaded in physical memory", C: "Starting the computer", D: "Closing a program" },
          correctOptionId: "B",
          correctReason: "A page fault specifically occurs when a referenced page isn't currently resident in RAM and must be fetched from disk.",
          wrongReasons: {
            A: "Accessing a page already in RAM is the normal, fault-free case.",
            C: "Startup alone doesn't inherently cause a page fault; it depends on what memory is subsequently accessed.",
            D: "Closing a program doesn't trigger a page fault; that's related to process termination and cleanup.",
          },
        },
        {
          topic: "Page Replacement Algorithms",
          questionText: "Which page replacement algorithm evicts based on how recently a page was used?",
          options: { A: "FIFO", B: "LRU", C: "Random replacement only", D: "None of them consider usage" },
          correctOptionId: "B",
          correctReason: "LRU (Least Recently Used) specifically evicts the page that has gone unused for the longest time.",
          wrongReasons: {
            A: "FIFO only considers load order, not actual usage recency.",
            C: "LRU is a deliberate, usage-based strategy, not random selection.",
            D: "LRU is explicitly designed around tracking recent usage.",
          },
        },
      ],
    },
    {
      title: "Deadlocks & Synchronization",
      order: 3,
      lessons: [
        {
          levelNumber: "L1",
          studyContent:
            "When multiple processes or threads share resources, a critical section is the part of the code where shared data is accessed and potentially modified. Process synchronization ensures that only one process can execute in its critical section at a time (mutual exclusion), preventing race conditions where the final result depends unpredictably on the timing of operations.",
          theoryNotes:
            "Critical section requirements:\n- Mutual exclusion: only one process can be in its critical section at a time\n- Progress: if no process is in its critical section, one of the waiting processes must be allowed in eventually\n- Bounded waiting: a process cannot be forced to wait indefinitely to enter its critical section\nA race condition occurs when multiple processes access shared data concurrently without proper synchronization, and the outcome depends on unpredictable timing.",
          examples: [
            { title: "A race condition scenario", body: "// Two threads both execute: balance = balance + 100\n// Without synchronization, one thread's update can be lost due to overlapping reads/writes" },
            { title: "A basic critical section", body: "enterCriticalSection();\n// access/modify shared data safely here\nexitCriticalSection();" },
          ],
          practiceQuestion: {
            topic: "Process Synchronization",
            questionText: "What is a 'race condition'?",
            options: {
              A: "A CPU running two programs at literally the same instant",
              B: "A situation where the outcome depends unpredictably on the relative timing of concurrent operations on shared data",
              C: "A method for speeding up disk access",
              D: "A type of scheduling algorithm",
            },
            correctOptionId: "B",
            correctReason: "A race condition arises when concurrent access to shared data isn't properly synchronized, making the result depend on unpredictable execution timing.",
            wrongReasons: {
              A: "This describes concurrency generally, not the specific unpredictable-outcome problem of a race condition.",
              C: "Race conditions are a correctness/synchronization concern, not a disk performance technique.",
              D: "Race conditions relate to synchronization bugs, not scheduling policy.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Process Synchronization",
              questionText: "What does 'mutual exclusion' guarantee in the context of critical sections?",
              options: {
                A: "That every process runs at exactly the same speed",
                B: "That only one process can execute in its critical section at any given time",
                C: "That all processes finish simultaneously",
                D: "That no process can ever access shared data",
              },
              correctOptionId: "B",
              correctReason: "Mutual exclusion ensures exclusive access to a critical section, preventing simultaneous conflicting operations on shared data.",
              wrongReasons: {
                A: "Mutual exclusion is about access ordering, not execution speed.",
                C: "It doesn't synchronize completion times, only access to the critical section.",
                D: "Shared data can still be accessed, just one process at a time through the critical section.",
              },
            },
            {
              topic: "Process Synchronization",
              questionText: "What does the 'bounded waiting' requirement for critical sections ensure?",
              options: {
                A: "A process can wait forever to enter its critical section",
                B: "There is a limit on how many times other processes can enter before a waiting process gets its turn",
                C: "Only one process ever needs the critical section",
                D: "Critical sections are always empty",
              },
              correctOptionId: "B",
              correctReason: "Bounded waiting guarantees a process won't be indefinitely bypassed — there's a limit on how many other processes can enter first.",
              wrongReasons: {
                A: "Bounded waiting specifically prevents indefinite waiting, the opposite of this option.",
                C: "Multiple processes may need the same critical section over time; bounded waiting governs fairness among them.",
                D: "Critical sections are actively used when processes need to access shared data.",
              },
            },
            {
              topic: "Process Synchronization",
              questionText: "Why do race conditions typically occur?",
              options: {
                A: "Because the CPU is too slow",
                B: "Because multiple processes/threads access and modify shared data without proper synchronization",
                C: "Because a program has too many comments",
                D: "Because the operating system has crashed",
              },
              correctOptionId: "B",
              correctReason: "Race conditions stem specifically from unsynchronized concurrent access to shared data, where timing determines the (often incorrect) outcome.",
              wrongReasons: {
                A: "CPU speed doesn't cause race conditions; the lack of synchronization does.",
                C: "Comments have no runtime effect and are unrelated to race conditions.",
                D: "Race conditions are a logic bug during normal operation, not a sign of a crashed OS.",
              },
            },
          ],
        },
        {
          levelNumber: "L2",
          studyContent:
            "Semaphores and mutexes are synchronization tools used to control access to shared resources. A mutex (mutual exclusion lock) is a simple binary lock — only one thread can hold it at a time, and it's typically released by the same thread that acquired it. A semaphore is a more general integer-based signaling mechanism that can allow a specified number of threads to access a resource simultaneously, using wait() and signal() operations.",
          theoryNotes:
            "Semaphore vs mutex:\n- Mutex: binary lock (locked/unlocked), owned by the thread that locked it, used purely for mutual exclusion\n- Semaphore: an integer counter; wait() decrements it (blocking if it would go negative), signal() increments it — can allow multiple threads to proceed up to a set limit\n- A binary semaphore (limited to 0 or 1) behaves similarly to a mutex but without ownership semantics",
          examples: [
            { title: "Using a mutex", body: "lock(mutex);\n// critical section\nunlock(mutex);" },
            { title: "Semaphore controlling access to 3 identical resources", body: "semaphore = 3; // 3 threads can proceed\nwait(semaphore);  // decrements; blocks if already 0\n// use resource\nsignal(semaphore); // increments, releasing a waiting thread if any" },
          ],
          practiceQuestion: {
            topic: "Semaphores and Mutex",
            questionText: "What is the key difference between a mutex and a general counting semaphore?",
            options: {
              A: "A mutex allows unlimited threads in at once; a semaphore allows only one",
              B: "A mutex is a binary lock typically owned by the locking thread, while a semaphore is an integer counter that can permit multiple concurrent accesses",
              C: "They are exactly identical in every way",
              D: "Semaphores can only be used for file operations",
            },
            correctOptionId: "B",
            correctReason: "A mutex is specifically a binary, ownership-based lock, whereas a semaphore generalizes this to an integer count that can allow several threads through simultaneously.",
            wrongReasons: {
              A: "This reverses their actual behavior — a mutex allows only one thread, and a semaphore can allow multiple.",
              C: "They serve related but distinct purposes with different semantics.",
              D: "Semaphores are a general synchronization primitive, not limited to file operations.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Semaphores and Mutex",
              questionText: "What does the wait() operation do to a semaphore's value?",
              options: { A: "Increments it", B: "Decrements it, blocking if it would go below zero", C: "Sets it to zero always", D: "Has no effect on its value" },
              correctOptionId: "B",
              correctReason: "wait() (sometimes called P()) decrements the semaphore, and if the result would be negative, the calling thread blocks until it's safe to proceed.",
              wrongReasons: {
                A: "Incrementing describes signal() (or V()), the counterpart operation.",
                C: "wait() decrements relative to the current value; it doesn't simply reset to zero.",
                D: "wait() directly modifies the semaphore's internal counter.",
              },
            },
            {
              topic: "Semaphores and Mutex",
              questionText: "In a binary semaphore, what values can it typically take?",
              options: { A: "Any integer from negative infinity to positive infinity", B: "Only 0 or 1", C: "Only even numbers", D: "Only the value 100" },
              correctOptionId: "B",
              correctReason: "A binary semaphore is restricted to 0 or 1, functioning similarly to a simple lock.",
              wrongReasons: {
                A: "A general counting semaphore can vary more widely, but a binary semaphore is specifically restricted to two values.",
                C: "0 and 1 aren't both even, so this doesn't describe a binary semaphore's range.",
                D: "A binary semaphore doesn't use a fixed constant like 100; it toggles between 0 and 1.",
              },
            },
            {
              topic: "Semaphores and Mutex",
              questionText: "Why is a mutex typically associated with 'ownership' by the thread that locked it?",
              options: {
                A: "Because only the locking thread is expected to unlock it, ensuring clear responsibility",
                B: "Because mutexes can be locked by multiple threads simultaneously",
                C: "Because mutexes don't actually lock anything",
                D: "Because ownership has no practical purpose",
              },
              correctOptionId: "A",
              correctReason: "Mutex ownership conventions help prevent bugs where an unrelated thread accidentally unlocks a mutex it never locked.",
              wrongReasons: {
                B: "A mutex, by definition, allows only one thread to hold the lock at a time.",
                C: "Mutexes do enforce actual mutual exclusion over a critical section.",
                D: "Ownership matters for correctness — it clarifies who is responsible for releasing the lock.",
              },
            },
          ],
        },
        {
          levelNumber: "L3",
          studyContent:
            "A deadlock is a situation where two or more processes are each waiting for a resource held by another, forming a cycle of dependencies that can never resolve on its own. Four conditions must all hold simultaneously for a deadlock to occur: mutual exclusion, hold and wait, no preemption, and circular wait. Understanding these conditions is the foundation for designing strategies to prevent, avoid, or detect deadlocks.",
          theoryNotes:
            "The four necessary deadlock conditions:\n- Mutual exclusion: at least one resource must be held in a non-shareable mode\n- Hold and wait: a process holding at least one resource is waiting to acquire additional resources held by others\n- No preemption: resources cannot be forcibly taken from a process; they must be released voluntarily\n- Circular wait: a closed chain of processes exists, each waiting for a resource held by the next\nAll four conditions must hold simultaneously for a deadlock to be possible.",
          examples: [
            { title: "A classic circular wait", body: "// Process A holds Resource 1, waits for Resource 2\n// Process B holds Resource 2, waits for Resource 1\n// Neither can proceed -> deadlock" },
            { title: "Resource allocation graph idea", body: "// A -> R2 (waiting), R2 -> B (held by)\n// B -> R1 (waiting), R1 -> A (held by)\n// This cycle indicates a deadlock" },
          ],
          practiceQuestion: {
            topic: "Deadlock Conditions",
            questionText: "How many necessary conditions must simultaneously hold for a deadlock to be possible?",
            options: { A: "2", B: "3", C: "4", D: "6" },
            correctOptionId: "C",
            correctReason: "The four necessary conditions are mutual exclusion, hold and wait, no preemption, and circular wait — all must hold together.",
            wrongReasons: {
              A: "Two conditions alone are not sufficient to guarantee a deadlock scenario.",
              B: "Three conditions are still incomplete; all four are required together.",
              D: "There are exactly four classically identified necessary conditions, not six.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Deadlock Conditions",
              questionText: "What does the 'circular wait' condition describe?",
              options: {
                A: "A single process waiting for itself",
                B: "A closed chain of processes, each waiting for a resource held by the next process in the chain",
                C: "A process that never requests any resources",
                D: "A CPU scheduling algorithm",
              },
              correctOptionId: "B",
              correctReason: "Circular wait describes a cycle: process A waits on B, B waits on C, ..., and the last process waits on A, forming a closed loop.",
              wrongReasons: {
                A: "Circular wait involves multiple processes in a cycle, not a single process waiting on itself.",
                C: "A process with no resource requests can't be part of a circular wait.",
                D: "This is a deadlock condition, unrelated to CPU scheduling policy.",
              },
            },
            {
              topic: "Deadlock Conditions",
              questionText: "What does the 'no preemption' condition mean in the context of deadlocks?",
              options: {
                A: "Resources can be forcibly taken away from a process at any time",
                B: "A resource can only be released voluntarily by the process holding it",
                C: "No process can ever hold a resource",
                D: "Preemptive scheduling is disabled system-wide",
              },
              correctOptionId: "B",
              correctReason: "Under 'no preemption', the OS cannot forcibly take a resource away — the holding process must release it on its own.",
              wrongReasons: {
                A: "This is the opposite of 'no preemption' — forcible removal would be preemption, breaking this deadlock condition.",
                C: "Processes do hold resources; this condition concerns whether those resources can be forcibly taken back.",
                D: "This condition specifically concerns resource allocation, not general CPU scheduling preemption.",
              },
            },
            {
              topic: "Deadlock Conditions",
              questionText: "What does 'hold and wait' mean?",
              options: {
                A: "A process releases all resources before requesting new ones",
                B: "A process holds at least one resource while waiting to acquire additional resources held by others",
                C: "A process waits without holding anything at all",
                D: "A process holds resources but never requests more",
              },
              correctOptionId: "B",
              correctReason: "Hold and wait specifically describes a process retaining currently held resources while simultaneously requesting more from others.",
              wrongReasons: {
                A: "Releasing everything first would avoid this condition, since nothing would be held while waiting.",
                C: "Hold and wait requires holding at least one resource while waiting, not holding nothing.",
                D: "This condition specifically involves both holding and actively requesting more resources.",
              },
            },
          ],
        },
        {
          levelNumber: "L4",
          studyContent:
            "Deadlock prevention works by ensuring at least one of the four necessary conditions can never hold, for example by requiring processes to request all needed resources upfront (eliminating hold and wait). Deadlock avoidance takes a more dynamic approach, using algorithms like the Banker's Algorithm to check whether granting a resource request would leave the system in a 'safe state' before actually granting it.",
          theoryNotes:
            "Prevention vs avoidance:\n- Prevention: structurally ensures one of the four deadlock conditions can never occur (e.g. requesting all resources at once, imposing a strict resource ordering)\n- Avoidance: allows the conditions to potentially exist but carefully analyzes each resource request in advance, only granting it if the resulting state is still 'safe' (deadlock cannot occur from there)\n- The Banker's Algorithm is the classic example of deadlock avoidance, requiring advance knowledge of each process's maximum resource needs",
          examples: [
            { title: "A prevention strategy", body: "// Eliminate 'hold and wait' by requiring a process to request\n// ALL resources it will ever need at once, before starting execution" },
            { title: "Avoidance concept", body: "// Before granting a request, the Banker's Algorithm checks:\n// 'If I grant this, can all processes still finish given available resources?'\n// If yes, it's a safe state and the request is granted" },
          ],
          practiceQuestion: {
            topic: "Deadlock Prevention and Avoidance",
            questionText: "What is the fundamental difference between deadlock prevention and deadlock avoidance?",
            options: {
              A: "Prevention structurally eliminates a necessary condition; avoidance dynamically checks each request against a 'safe state'",
              B: "They are identical strategies with different names",
              C: "Avoidance only works after a deadlock has already happened",
              D: "Prevention requires no planning at all",
            },
            correctOptionId: "A",
            correctReason: "Prevention removes the possibility of deadlock structurally (by design), while avoidance allows the conditions to exist but carefully evaluates each request to avoid unsafe states.",
            wrongReasons: {
              B: "They use fundamentally different approaches, even though both aim to avoid deadlock.",
              C: "Avoidance is proactive — it prevents unsafe states before they happen, not after a deadlock occurs.",
              D: "Prevention requires deliberate structural planning, such as strict resource-ordering rules.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Deadlock Prevention and Avoidance",
              questionText: "How does requiring a process to request all its resources upfront help prevent deadlock?",
              options: {
                A: "It eliminates the 'hold and wait' condition, since the process never holds some resources while waiting for others",
                B: "It makes processes run faster",
                C: "It eliminates the need for any resources at all",
                D: "It guarantees more memory for every process",
              },
              correctOptionId: "A",
              correctReason: "If a process gets all its resources at once (or none), it can never be in a state of holding some while waiting for more, directly breaking the hold-and-wait condition.",
              wrongReasons: {
                B: "This strategy targets deadlock prevention, not raw execution speed.",
                C: "Processes still need resources; this strategy just changes when they're requested.",
                D: "This changes the timing of requests, not the total amount of memory available.",
              },
            },
            {
              topic: "Deadlock Prevention and Avoidance",
              questionText: "What information does the Banker's Algorithm require in advance to work correctly?",
              options: {
                A: "The exact final output of every process",
                B: "Each process's maximum possible resource needs",
                C: "The user's password",
                D: "The CPU's manufacturer",
              },
              correctOptionId: "B",
              correctReason: "The Banker's Algorithm needs to know each process's maximum claim on resources in order to evaluate whether granting a request keeps the system in a safe state.",
              wrongReasons: {
                A: "Final program output isn't something the algorithm needs or predicts.",
                C: "Passwords are unrelated to resource allocation algorithms.",
                D: "CPU manufacturer information is irrelevant to deadlock avoidance logic.",
              },
            },
            {
              topic: "Deadlock Prevention and Avoidance",
              questionText: "What does a 'safe state' mean in deadlock avoidance?",
              options: {
                A: "A state where no process holds any resources",
                B: "A state where there exists at least one ordering in which all processes can complete without deadlock",
                C: "A state where the system has crashed",
                D: "A state where only one process exists",
              },
              correctOptionId: "B",
              correctReason: "A safe state guarantees that, even with current allocations, there's some sequence in which every process can eventually get the resources it needs and finish.",
              wrongReasons: {
                A: "Processes can hold resources and the state can still be safe, as long as a completion ordering exists.",
                C: "A safe state is specifically the opposite of a problematic/crashed condition.",
                D: "Safe states apply to systems with multiple concurrent processes, not just a single one.",
              },
            },
          ],
        },
        {
          levelNumber: "L5",
          studyContent:
            "Rather than preventing or avoiding deadlocks proactively, some systems allow deadlocks to occur and instead focus on detecting them after the fact, typically by periodically checking for cycles in a resource allocation graph. Once a deadlock is detected, recovery strategies include forcibly terminating one or more processes involved in the cycle, or preempting resources from some processes to break the circular wait.",
          theoryNotes:
            "Detection and recovery:\n- Deadlock detection: periodically run an algorithm to check for cycles in the resource allocation graph\n- Process termination recovery: kill one or all deadlocked processes to release their resources\n- Resource preemption recovery: forcibly take a resource from one process and give it to another, breaking the cycle\n- This 'detect and recover' approach trades some proactive overhead for simplicity, accepting that deadlocks may occasionally happen",
          examples: [
            { title: "Cycle detection concept", body: "// Periodically build a resource allocation graph\n// If a cycle exists among processes and resources, a deadlock has occurred" },
            { title: "Recovery via termination", body: "// Once detected, the OS may terminate the lowest-priority process\n// in the cycle, releasing its resources so others can proceed" },
          ],
          practiceQuestion: {
            topic: "Deadlock Detection and Recovery",
            questionText: "What is a common way to detect that a deadlock has occurred?",
            options: {
              A: "Checking for a cycle in the resource allocation graph",
              B: "Waiting for the user to report a frozen screen",
              C: "Restarting the computer immediately at all times",
              D: "Deadlocks cannot be detected",
            },
            correctOptionId: "A",
            correctReason: "A cycle in the resource allocation graph is a reliable structural indicator that a deadlock exists among the involved processes and resources.",
            wrongReasons: {
              B: "Systems can detect deadlocks algorithmically, without relying on user reports.",
              C: "Restarting is a drastic last resort, not the standard detection technique itself.",
              D: "Deadlocks can be systematically detected using resource allocation graph analysis.",
            },
          },
          partQuizQuestions: [
            {
              topic: "Deadlock Detection and Recovery",
              questionText: "What is one recovery strategy once a deadlock has been detected?",
              options: {
                A: "Ignore it and hope it resolves itself",
                B: "Forcibly terminate one or more of the deadlocked processes",
                C: "Increase the CPU's clock speed",
                D: "Add more comments to the source code",
              },
              correctOptionId: "B",
              correctReason: "Terminating one or more processes in the deadlock cycle releases their held resources, allowing the remaining processes to proceed.",
              wrongReasons: {
                A: "A true deadlock cannot resolve itself without intervention, since all involved processes remain blocked.",
                C: "Clock speed has no effect on breaking a resource-based deadlock cycle.",
                D: "Comments have no runtime effect and cannot resolve a deadlock.",
              },
            },
            {
              topic: "Deadlock Detection and Recovery",
              questionText: "What is a downside of the 'detect and recover' approach compared to prevention or avoidance?",
              options: {
                A: "It requires no computation at all",
                B: "Deadlocks are allowed to actually occur before being resolved, potentially disrupting affected processes",
                C: "It guarantees deadlocks never happen",
                D: "It only works on single-process systems",
              },
              correctOptionId: "B",
              correctReason: "Unlike prevention/avoidance, this approach tolerates deadlocks actually happening, meaning some processes are disrupted before recovery kicks in.",
              wrongReasons: {
                A: "Periodic detection algorithms do require ongoing computational overhead.",
                C: "This approach specifically accepts that deadlocks can occur, unlike prevention/avoidance.",
                D: "Deadlocks specifically involve multiple processes competing for resources; this applies to multi-process systems.",
              },
            },
            {
              topic: "Deadlock Detection and Recovery",
              questionText: "What does resource preemption as a recovery strategy involve?",
              options: {
                A: "Deleting the resource entirely from the system",
                B: "Forcibly taking a resource away from one process and giving it to another to break the cycle",
                C: "Giving every process unlimited resources",
                D: "Restarting the entire operating system",
              },
              correctOptionId: "B",
              correctReason: "Resource preemption recovery forcibly reallocates a resource from one process to another, breaking the circular wait condition causing the deadlock.",
              wrongReasons: {
                A: "The resource still exists and is reused; it isn't deleted from the system.",
                C: "Unlimited resources for everyone isn't a realistic or targeted recovery mechanism.",
                D: "A full OS restart is far more drastic than the targeted preemption technique described here.",
              },
            },
          ],
        },
      ],
      assessmentQuestions: [
        {
          topic: "Process Synchronization",
          questionText: "What does mutual exclusion guarantee for a critical section?",
          options: { A: "Multiple processes can enter simultaneously", B: "Only one process can execute in the critical section at a time", C: "No process can ever enter", D: "All processes enter in alphabetical order" },
          correctOptionId: "B",
          correctReason: "Mutual exclusion is the core guarantee that exactly one process at a time can be inside its critical section.",
          wrongReasons: {
            A: "Allowing multiple simultaneous entries is precisely what mutual exclusion prevents.",
            C: "The critical section must be enterable, just one process at a time.",
            D: "Entry order isn't determined by alphabetical naming; it's about controlled, exclusive access.",
          },
        },
        {
          topic: "Semaphores and Mutex",
          questionText: "What operation increments a semaphore's value, potentially releasing a waiting thread?",
          options: { A: "wait()", B: "signal()", C: "lock()", D: "terminate()" },
          correctOptionId: "B",
          correctReason: "signal() (also called V()) increments the semaphore's value, potentially unblocking a thread that was waiting.",
          wrongReasons: {
            A: "wait() decrements the semaphore and may block, the opposite operation.",
            C: "lock() is more commonly associated with mutex terminology, not semaphore increment operations.",
            D: "terminate() would end a process, unrelated to semaphore value changes.",
          },
        },
        {
          topic: "Deadlock Conditions",
          questionText: "Which of these is one of the four necessary conditions for a deadlock?",
          options: { A: "Fast CPU speed", B: "Circular wait", C: "Low memory usage", D: "High priority scheduling" },
          correctOptionId: "B",
          correctReason: "Circular wait — a closed chain of processes each waiting on the next — is one of the four classic necessary deadlock conditions.",
          wrongReasons: {
            A: "CPU speed is unrelated to the structural conditions that cause deadlock.",
            C: "Memory usage level isn't one of the four defining deadlock conditions.",
            D: "Scheduling priority isn't one of the four necessary deadlock conditions either.",
          },
        },
        {
          topic: "Deadlock Prevention and Avoidance",
          questionText: "What does the Banker's Algorithm use to decide whether to grant a resource request?",
          options: { A: "Random chance", B: "Whether granting the request keeps the system in a safe state", C: "The process's name alphabetically", D: "The time of day" },
          correctOptionId: "B",
          correctReason: "The Banker's Algorithm only grants a request if doing so leaves the system in a state where all processes can still eventually complete.",
          wrongReasons: {
            A: "Its decisions are deterministic and based on resource analysis, not chance.",
            C: "Process naming has no bearing on this algorithm's decision logic.",
            D: "Time of day is irrelevant to the safe-state analysis performed.",
          },
        },
        {
          topic: "Deadlock Detection and Recovery",
          questionText: "What structural feature indicates a deadlock has occurred in a resource allocation graph?",
          options: { A: "A straight line with no branches", B: "A cycle among processes and resources", C: "An empty graph", D: "A single isolated node" },
          correctOptionId: "B",
          correctReason: "A cycle in the resource allocation graph is the classic structural signal that a deadlock exists among the involved processes and resources.",
          wrongReasons: {
            A: "A simple non-cyclic path doesn't indicate a deadlock.",
            C: "An empty graph implies no resource contention at all, not a deadlock.",
            D: "A single isolated node can't participate in the circular dependency a deadlock requires.",
          },
        },
      ],
    },
  ],
};

export default operatingSystems;
