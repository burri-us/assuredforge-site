import Link from "next/link";
import { Layout, Section, Title } from "../components/Layout";
import { Status } from "../components/Blocks";
import { AI } from "../components/AiWording";
import { NAMES } from "../components/BrandNames";

// Current State only (DEC-262): what the released platform does today. Anything not released is marked "planned".
export default function Platform() {
  return (
    <Layout title="Platform | AssuredForge" description="How AssuredForge governs software delivery today: signed approvals, a connected record from requirement to Release, and a verifiable audit chain.">
      <Title>How AssuredForge governs delivery</Title>
      <Section title="Governance first">
        <p>Every Release (a deployable package of one or more Features) moves through recorded stages: Deliveries (the commits that implement them) recorded, the delivered changes combined and tests run, user acceptance test (UAT) result recorded, approved with a signed decision, pushed to the main line (your main code line, the branch your team treats as the current version). A step that its rules do not allow is refused, with the reason.</p>
        <p>Deployment recording against the approved Release is coming next, starting with the hosted edition. The desktop edition doesn&apos;t record deployments today.</p>
        <p>Each release passes the readiness suite (one shared test suite) on the desktop edition and on the installation that runs our own internal pilot, before it reaches that pilot.</p>{/* CL-30 verbatim (revised, DEC-469); moved from the Regulated page, DEC-472 (2) */}
      </Section>
      <Section title="Human accountability">
        <p>Only people approve: automation never does. Only an account that holds the required role, within its scope, can approve, and each signed Release approval records the account, the role assignment that authorized it and the reason. Roles are granted for the whole Tenant (your organization's account), a Workspace (a separate space inside it, for example for one client) or a Portfolio (a long-lived product line or initiative).</p>
      </Section>
      <Section title="Traceability and the Digital Thread">
        <p>The Digital Thread is one connected record from requirement to Release, approval and push, and back: Visions (business initiatives: the what and why), Requirements (statements of business need that must be satisfied and verified), Features, Releases, their Deliveries, UAT results, approvals and pushes in one connected record.</p>
      </Section>
      <Section title="Audit and evidence">
        <p>Governed actions are written to tamper-evident audit records. You can check your organization's audit chain in the Portal. Connector records are kept in a separate chain that the Portal does not check. They are included in your organization's export. AssuredForge does not edit or delete its entries, except in an approved erasure of your organization's data. A Tenant can be exported as a signed file.</p>
      </Section>
      <Section title="Sign-in">
        <p>Local accounts can use two-step verification, and an organization can require it for its local accounts. The organization&apos;s requirement does not apply to accounts that sign in through a provider. Sign-in with Microsoft Entra ID runs in Tierra&apos;s own internal pilot (an installation&apos;s own directory) and is planned for the hosted edition; sign-in from partner directories is planned. The desktop evaluation uses local accounts with two-step verification.</p>{/* CL-15 as revised (DEC-470 (9)); CL-12, CL-14 */}
      </Section>
      <Section title="Works with your tools, optionally">
        {/* CL-16, CL-17, CL-18 verbatim (assessor, sweep item 8: one connector status from CL-17) */}
        <p>AssuredForge is fully usable without third-party connectors (integrations to outside systems such as Jira or Azure DevOps) and without an assistant. Optional connectors for Jira, Confluence, Bitbucket and Azure DevOps are being validated. Connecting a partner&apos;s systems is set up together, by agreement, during the program. GitHub and GitLab are planned; PTC Windchill is planned with design partners. A connector write into an external tool needs a signed human decision.</p>
      </Section>
      <Section title={NAMES.platformSection}>
        {/* WS-01 switch: components/AiWording.tsx. CL-19, CL-40R, CL-46 (on) / hold wording DEC-439 O-4. CL-46 state: Being validated. */}
        <p><Status kind="validated" /></p>
        <p>{AI.productLead}</p>
        <p>Deeper pages: <Link href="/product/governance/">Governance and approvals</Link>, <Link href="/product/traceability/">Traceability</Link>, <Link href="/product/audit/">Audit and evidence</Link>, <Link href="/product/integrations/">Integrations</Link>, <Link href="/works-with/">Works with</Link>, <Link href="/product/ai-assisted-delivery/">{NAMES.deliveryPage}</Link>.</p>
      </Section>
    </Layout>
  );
}

// No client script: the page has no interactive features (page weight, A11Y-PERF-FINDINGS F-3).
export const config = { unstable_runtimeJS: false };
