# Website redesign release-candidate handoff

Status: **Development — NOT approved for production**.

## Existing assets and controls to retain
- Existing product/company URLs and redirects, including legal and trust routes.
- Verified source-of-truth brand and claims registers. Avoid silently rewriting or bypassing claim checks.
- Existing privacy notices, website terms, acceptable-use rules, security disclosure and third-party licence notices, subject to counsel review and effective dates.
- Existing self-hosted font assets and their licences. Do not redistribute raw font files outside existing licence obligations.
- Current email contact destinations verified from source.
- Existing hosting configuration, metadata, sitemap/robots, CSP, icon assets, deployment and rollback scripts.
- Existing release owner approval, production deploy and read-only live verification discipline.

## Current redesign contents
All designs live under the isolated `redesign-preview/` directory in a separate review branch; `main` and production have not been modified.

## Design-to-release migration
1. Review and approve content and visual direction.
2. Port the approved redesign into the site's existing source framework and components; do not ship the preview directory as the product site.
3. Preserve legacy URLs; add redirects for changed paths. Keep existing legal pages, page-specific notices and claim-state gating.
4. Verify every current product statement against the current release, not prior roadmap documents.
5. Verify and approve product availability/early-access terms and customer-facing commitments.
6. Review website terms, privacy, AI-use, subprocessors and product licensing with counsel. Set appropriate legal effective dates only after approval.
7. Run build, repository's existing claims checks, link/SEO checks, mobile and desktop visual review, keyboard and screen-reader checks, performance and security checks.
8. Prepare stage preview on a dedicated, non-indexed and access-controlled domain; verify it end-to-end.
9. Obtain explicit production approval; prepare tested rollback; deploy and independently verify live URLs, metadata, contact links, trust links and availability.

## No-go conditions
- Unapproved terms or missing regulatory/legal notices.
- Marketing promises exceeding claim-register evidence or release availability.
- Broken historical URLs, incomplete privacy disclosures, unsupported contact channels.
- Failed build, claim checks, links, accessibility, security or staging verification.
- Unapproved production, DNS or hosting changes.

## Change tracking
The previous documents and landing-page concepts remain in git history; do not destroy them. Publish updates through controlled pull requests, with a content/claims matrix and evidence list for each release.

# AssuredForge-specific release blockers

- Existing site is Next.js: preserve its Pages structure, shared components, claims-state switch, generated tokens, legal banners, trust pages, and build checks. A standalone static concept is only the design source.
- Existing source has desktop design-partner evaluation material and hosted edition marked planned. Do not silently replace edition-specific legal text with generic platform/SaaS terms.
- Existing `COUNSEL-LIST.md` explicitly has outstanding counsel review for website terms, privacy, acceptable use, evaluation licence, design partner agreement, AI use and subprocessors.
- Existing approved messaging decision forbids unverified AI availability claims. New customer-operated model and capacity value are a strategic target, not a generally available product assertion.
- New `legal-and-policies.html` is an interim index linking the current source website policies. Final integrated navigation should use stable relative/production legal routes.
- Early-access email info@assuredforge.com is in the existing website privacy and contact materials; no form or analytics are introduced by this branch.
- Validate any model provider, deployment, inference, cost saving, quality or customer claim against the current claim state and counsel approval.
