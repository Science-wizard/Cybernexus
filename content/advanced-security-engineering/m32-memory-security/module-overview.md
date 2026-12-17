# Module 32: Memory Security

Memory safety: stack/heap layout, overflows, use-after-free, ASLR/DEP/canaries/CFI and memory-safe languages.

Level: Specialist · Difficulty: Advanced · ~144 min

Prerequisite: Module 31

## Objectives
- Explain the core ideas of Memory Security
- Apply the module practical in a safe lab
- Pass the mastery checkpoint (≥80%)

## Topics
- Memory layout
- Stack and heap
- Buffer overflows
- Integer overflows
- Use-after-free
- Double-free
- Memory corruption
- Address Space Layout Randomization
- Data Execution Prevention
- Stack canaries
- Control-flow integrity
- Memory-safe programming

## Practical
C trusts the programmer with addresses; attackers abuse that trust. Modern mitigations randomize, canary and bounds-check the trust away.
