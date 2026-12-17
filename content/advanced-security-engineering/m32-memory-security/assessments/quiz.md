# Assessment — Module 32

**Q1. ASLR defeats exploitation by…**
- Encrypting stack
- Randomizing base addresses of memory regions
- Checking canaries
- Freeing memory

_Answer: Randomizing base addresses of memory regions — Attacker can't predict targets reliably._

**Q2. Use-after-free is…**
- Dangling pointer to freed heap object reused by attacker
- Safe pattern
- Stack-only bug
- Free RAM

_Answer: Safe pattern — Type/confusion + dangling pointers corrupt control/data._

**Q3. Stack canaries…**
- Randomize
- Detect overwrite of return address before return
- Encrypt heap
- Prevent leaks

_Answer: Detect overwrite of return address before return — Secret sentinel checked at function exit._
