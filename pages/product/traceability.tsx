import { Layout, Section, Title } from "../../components/Layout";
import { Bullets, ShotSlot, Status } from "../../components/Blocks";

export default function Traceability() {
  return (
    <Layout title="Traceability | AssuredForge" description="One connected record from requirement to Release, approval and push, and back.">
      <Title lead="Requirements, approvals and releases are linked in one record you can trace. Every approval is recorded under a named account.">Traceability</Title>
      <p className="mt-4"><Status kind="today" /></p>
      <Section title="The Digital Thread">
        {/* CL-03 */}
        <p>The Digital Thread is one connected record from requirement to Release, approval and push, and back. Visions (business initiatives: the what and why), Requirements (statements of business need that must be satisfied and verified), Features, Releases (deployable packages of one or more Features), their Deliveries (the commits that implement them), user acceptance test (UAT) results, approvals and pushes are one connected record you can follow in either direction.</p>
      </Section>
      <Section title="What is checked against what was approved">
        <Bullets items={[
          "Deployment recording against the approved Release is coming next, starting with the hosted edition. The desktop edition doesn't record deployments today.", // CL-11
          "Integration runs in an isolated suite runner, and the integration's tree is what the approval is checked against. (Integration combines the delivered changes; the suite runner is a disposable place used only for that test run; the tree is the combined code that was tested.)", // CL-36 verbatim, plain explanation alongside (assessor, sweep item 6)
          "A change creates a new version. AssuredForge does not edit or delete earlier versions, except in an approved erasure of your organization's data.", // CL-34
        ]} />
      </Section>
      <ShotSlot title="The Digital Thread for one Release" />
    </Layout>
  );
}

// No client script: the page has no interactive features (page weight, A11Y-PERF-FINDINGS F-3).
export const config = { unstable_runtimeJS: false };
