# Integrated website redesign: release candidate guide

**Status: development and release-review ONLY. Do not merge or deploy without owner approval.**

## Scope
The redesigned homepage and companion pages are integrated into the repository's **existing production framework**. Unlike the earlier isolated `redesign-preview/` concepts, this branch is a candidate for controlled deployment once the release gates pass.

## Validation and promotion
1. Review the new homepage and customer-facing content, including the distinction between currently available capabilities and the future vision.
2. Approve the precise capability claims against current product acceptance evidence and the product's claim register.
3. Validate original assets, responsive design at narrow/tablet/desktop sizes, keyboard navigation, contrast, screen readers, semantics and all links.
4. Verify site terms, privacy, AI use, subprocessors, licensing, disclosure, product availability, product names and pricing with the required legal and product authorities.
5. Run the repository's existing checks. Retain the exact framework, dependency, token, claim, privacy, SEO and security requirements.
6. Deploy the exact candidate to a controlled staging address without changing current production hosting.
7. Perform staged user acceptance on actual mobile and desktop browsers, then secure explicit release approval.
8. Preserve the current deployment artifact and rollback path, deploy once, verify the live site and monitor.
9. Do not silently substitute speculative concept images or historical agent catalog counts for current product capabilities.

## Source documents
- The user's historical lifecycle diagrams and agent/catalog spreadsheets inform *future* architectural concepts. They do not certify current AF feature availability.
- Do not use the prior product name associated with the historical diagrams in public website copy; all approved concepts are represented under AssuredForge.
- Tierra Vision 2030 is used where its adopted decisions remain current. Later documented product and marketing decisions take precedence where they explicitly supersede an earlier vision.

## Pending commercial decisions
- Customer-operated subscription SaaS is the newly established target model; older programme documents reference product-led services as an interim cash bridge. Do not imply that the services bridge remains current without founder reconciliation.
- Do not publish numeric cost savings, staffing equivalents, quality improvements, certifications or promised product launch dates without evidence.
- Use the existing verified contact routes; do not silently activate new data-collection forms or tracking.

## Important limitation
This branch has not yet passed every release gate merely because GitHub reports it can merge. Passing CI is necessary but not sufficient.

## AssuredForge release specifics
- Framework: Next.js 16 Pages Router, static export and existing GitHub Pages deployment, not a new server-runtime architecture.
- New pages: `/`, `/operating-model/`, `/delivery-capacity/`, `/future-direction/`. All prior current, trust, legal, edition, evaluation and third-party notice pages remain in place.
- Claim status is controlled by the existing `components/Claim.tsx`, `components/AiWording.tsx`, `content/claims-state.json` and tests. New strategic copy requires corresponding evidence and final owner release review.
- Existing legal pages include interim/counsel-review notes in `COUNSEL-LIST.md`; these remain release approval blockers.
- Test: `npm ci && npm run build`; inspect `out/` in a local HTTP server; current CI on PR #14 must pass.
- The new hero and lifecycle models are conceptual, not real product screenshots. Add release-verified screenshots before publication if available.
