# Assessment — Module 31

**Q1. Containers share the…**
- Hypervisor
- Host kernel (isolation via namespaces/cgroups)
- Nothing
- Each other's disks

_Answer: Host kernel (isolation via namespaces/cgroups) — Lighter than VMs; isolation relies on kernel features + policy._

**Q2. Kubernetes RBAC controls…**
- Disks
- Who can do what on cluster API objects
- Shell color
- DNS TTLs

_Answer: Who can do what on cluster API objects — Roles/bindings scoped to namespaces._

**Q3. Image scanning (Trivy) finds…**
- Typos
- Vulnerable OS/packages & misconfig in images
- Passwords in RAM
- Lost packets

_Answer: Vulnerable OS/packages & misconfig in images — Shift-left supply-chain checks._
