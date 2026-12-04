# Initial issue register

- P1 NAV-001: global SPA anchor interception swallows independent Next pages such as community rules and account deletion; native routing policy and unit regression tests added, browser validation pending.
- P1 RELEASE-001: nine open PRs include launch gates and design changes; reconcile conflicts and baseline before merge (risk, not confirmed runtime defect).
- P1 EVIDENCE-001: no current production smoke, full route/state inventory or authenticated staging verification in this pass; launch blocked until evidence exists.
- Review DEMO-001: sample and demo routes remain reachable in client routing; determine release eligibility and ensure sample flows never appear as real events.
- Review SEC-001: verify server-only DB role and direct API denial; RLS enabled without policies on 15 tables is not by itself a vulnerability. Password-protection advisor applicability pending.

- SEC-002 (review before launch): broad table grants to anon/authenticated, including TRUNCATE. Confirm direct Data API access is denied and server credentials remain server-only; review revocation in staging. No production change authorized or made.
