import { Layout, Section, Title } from "../../components/Layout";
import { Bullets, ShotSlot, Status } from "../../components/Blocks";

export default function Governance() {
  return (
    <Layout title="Governance and approvals | AssuredForge" description="Release stages, signed approvals recorded under named accounts that hold the required role, and escalations decided by a person.">
      <Title lead="The approvals the governance requires are enforced by the platform, not by convention.">Governance and approvals</Title>
      <p className="mt-4"><Status kind="today" /></p>
      <Section title="Recorded stages">
        {/* CL-08 */}
        <p>A Release (a deployable package of one or more Features) moves through Feature, Release, Delivery (the commits that implement it), Integration (combining the delivered changes), UAT (user acceptance testing), Approval and Push in the Portal. A step its rules do not allow is refused, with the reason.</p>
        <p>Deployment recording against the approved Release is coming next, starting with the hosted edition. The desktop edition doesn&apos;t record deployments today.</p>
      </Section>
      <Section title="Signed approvals">
        <Bullets items={[
          "Release approvals are signed and recorded under the named account of a holder of the required role, within its scope.", // DEC-957: approved account-attribution wording only
          "Roles are scoped to a Tenant, Workspace or Portfolio and enforced by the platform. (A Tenant is your organization's account, a Workspace is a separate space inside it (for example for one client), and a Portfolio is a long-lived product line or initiative inside a Workspace.)", // CL-13; explanation from the glossary (Tenant, Workspace, Portfolio)
          "Escalations, such as a merge conflict at integration, are decided by a person with a signed decision. (An escalation is raised when combining the delivered changes stops on something the platform must not resolve by itself, for example two changes that edit the same lines differently.)", // CL-10; explanation from the glossary (Escalation)
          "Local accounts can use two-step verification, and an organization can require it for its local accounts. The organization's requirement does not apply to accounts that sign in through a provider.", // CL-12
        ]} />
      </Section>
      <ShotSlot title="The approval record" />
    </Layout>
  );
}

// No client script: the page has no interactive features (page weight, A11Y-PERF-FINDINGS F-3).
export const config = { unstable_runtimeJS: false };
