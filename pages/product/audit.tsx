import { Layout, Section, Title } from "../../components/Layout";
import { Bullets, ShotSlot, Status } from "../../components/Blocks";

export default function Audit() {
  return (
    <Layout title="Audit and evidence | AssuredForge" description="A tamper-evident audit chain you can check, and a signed export of your organization's records.">
      <Title lead="Show how your software was delivered, to an auditor, without reconstructing it.">Audit and evidence</Title>
      <p className="mt-4"><Status kind="today" /></p>
      <Section title="What you can show">
        <Bullets items={[
          "Governed actions are written to tamper-evident audit records. You can check your organization's audit chain in the Portal. Connector records are kept in a separate chain that the Portal does not check. They are included in your organization's export. (The Portal is the AssuredForge web application you sign in to in your browser.) AssuredForge does not edit or delete its entries, except in an approved erasure of your organization's data.", // CL-06 verbatim; explanation: glossary (Audit Chain), CL-34
          "A Tenant can be exported as a signed file.", // CL-07
          "A change creates a new version. An approved erasure deletes the organization’s records and produces a deletion certificate.", // CL-34
          "The database keeps each organization's working records apart: row-level security is forced on the tables that hold them, and their keys include the Tenant.", // CL-33 (DEC-954, item 102)
        ]} />
      </Section>
      <p className="text-sm text-muted">No certification or external audit is claimed.</p>
      <ShotSlot title="The audit chain check and the export" />
    </Layout>
  );
}

// No client script: the page has no interactive features (page weight, A11Y-PERF-FINDINGS F-3).
export const config = { unstable_runtimeJS: false };
