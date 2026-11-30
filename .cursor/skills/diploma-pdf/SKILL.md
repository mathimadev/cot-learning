---
name: diploma-pdf
description: Issue verifiable course diplomas and generate PDF certificates for COT Learning. Use when implementing diploma issuance, PDF render, or public verification pages.
---

# Diploma + PDF

## Domain rules
- Issue only when course completion rules pass
- Print `User.diplomaName` (editable), not raw Google display name by default
- Each diploma has a public verification code/ID
- Store issuance timestamp + course + user; PDF can be generated on issue or on demand

## Suggested flow
1. Completion detector marks course complete
2. Create `Diploma` row (`id`/`code`, `userId`, `courseId`, `issuedAt`, `recipientName`)
3. Render PDF (react-pdf / PDFKit / server template — pick one library and stick to it)
4. Public page `app/verify/[code]/page.tsx` shows validity without requiring login
5. Learner can download PDF from their diplomas list

## PDF content (minimal)
- Brand / product name (COT Learning)
- Recipient name
- Course title
- Issue date
- Verification URL / code

## Guardrails
- Do not fake completion to test PDF in production paths — use seed/dev helpers
- Verification page must not leak unrelated PII
- Skip payment watermarks / paid-plan checks for now

## Verification checklist
- Completing a course creates one diploma (no duplicates per user+course unless reissue is explicit)
- PDF downloads
- `/verify/[code]` shows valid vs invalid states
