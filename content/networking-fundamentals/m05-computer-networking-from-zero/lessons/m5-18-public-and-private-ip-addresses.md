# Public and private IP addresses

## 1. The Big Picture
What it is: Public and private IP addresses. Why it exists: systems composed of networking fundamentals fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 5, inside Part “NETWORKING FUNDAMENTALS”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Networking from zero: addresses, subnets, ports, and how packets find their way across LANs and WANs. Exceptionally detailed by design.

## 3. Technical Deep Dive
IPv4: 32 bits written as four octets (192.168.1.10), with public vs private ranges and CIDR prefixes (/24 = 24 network bits). IPv6: 128 bits, effectively inexhaustible, no NAT needed. IP addresses route packets; they do NOT prove identity — spoofing is trivial where filters are absent.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Public and private IP addresses sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Use the Subnet Calculator: find network/broadcast/hosts for 192.168.1.130/26.

## 7. Common Misconceptions
- 'An IP address identifies a person.' Reality: shared NAT, VPNs, DHCP churn and spoofing make IPs weak identity — attribute cautiously.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Public and private IP addresses to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Public and private IP addresses is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
