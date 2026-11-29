import { Layout, Section, Title } from "../../components/Layout";
import { Status } from "../../components/Blocks";

const ROWS: { name: string; kind: "validated" | "planned"; note: string }[] = [
  // CL-17: connectors built; no self-service set-up. Status shown per connector as the review asks.
  { name: "Jira", kind: "validated", note: "Built and checked against sandbox systems. Set up with design partners by agreement." },
  { name: "Confluence", kind: "validated", note: "Built and checked against sandbox systems. Set up with design partners by agreement." },
  { name: "Bitbucket", kind: "validated", note: "Built and checked against sandbox systems. Set up with design partners by agreement." },
  { name: "Azure DevOps", kind: "validated", note: "Built and checked against sandbox systems. Set up with design partners by agreement." },
  { name: "GitHub", kind: "planned", note: "Planned." },
  { name: "GitLab", kind: "planned", note: "Planned." },
  { name: "PTC Windchill", kind: "planned", note: "Planned with design partners." },
];

export default function Integrations() {
  return (
    <Layout title="Integrations | AssuredForge" description="See which optional connectors are being validated and which are planned.">
      <Title lead="AssuredForge is fully usable without third-party connectors (integrations to outside systems such as Jira or Azure DevOps); they extend it and are never required.">Integrations</Title>
      <Section title="Connectors and their status">
        {/* CL-16, CL-17 */}
        <ul className="divide-y divide-rule border-y border-rule">
          {ROWS.map((r) => (
            <li key={r.name} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
              <span className="w-40 font-semibold text-ink">{r.name}</span>
              <Status kind={r.kind} />
              <span>{r.note}</span>
            </li>
          ))}
        </ul>
        {/* CL-18 */}
        <p>Optional connectors for Jira, Confluence, Bitbucket and Azure DevOps are being validated. Connecting a partner&apos;s systems is set up together, by agreement, during the program; there is no self-service connector set-up. A connector write into an external tool needs a signed human decision.</p>{/* CL-17 and CL-18 */}
      </Section>
    </Layout>
  );
}

// No client script: the page has no interactive features (page weight, A11Y-PERF-FINDINGS F-3).
export const config = { unstable_runtimeJS: false };
