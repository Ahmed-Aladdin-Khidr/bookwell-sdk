# SDK security checks

Full-history pinned Gitleaks8.30.1 scans every branch/ref in the checkout and reports metadata only. No blanket exclusions. CodeQL security-extended covers the JavaScript/TypeScript generator/tooling and generated TypeScript client; Dart analysis remains in the required contract validation workflow. CodeQL does not claim Dart coverage.

High/critical/error-level SARIF results block CI. Medium findings remain visible and require review; metadata errors fail closed. The reviewed installer uses fixed official sources, pinned SHA256 verification before writes/extraction and a private random temporary directory. Immutable action pins and minimal permissions apply. Require validate/secret-scan/code-security after their first successful runs, preserving all other branch protections. These checks supplement generated drift, package, Node/Dart and lifecycle tests rather than replacing them.
