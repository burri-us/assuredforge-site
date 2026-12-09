import Link from "next/link";
import { useRouter } from "next/router";
import { Layout, Section, Title } from "../components/Layout";
import { AI } from "../components/AiWording";

export default function Security() {
  const { basePath } = useRouter();   // a plain file, not a page, so next/link doesn't apply
  return (
    <Layout title="Security | AssuredForge" description="How AssuredForge approaches security, and how to report a vulnerability.">
      <Title lead="AssuredForge is built for individuals, teams and organizations that must show how their software was delivered, and we hold ourselves to the same standard.">
        Security
      </Title>
      <Section title="In the platform">
        <ul className="list-disc space-y-2 pl-6">
          <li>Signed approvals and a tamper-evident audit chain you can check in the Portal. AssuredForge does not edit or delete its entries, except in an approved erasure of your organization's data. Connector records are kept in a separate chain that the Portal does not check.</li>
          <li>Roles are granted for the whole Tenant (your organization&apos;s account), a Workspace (a separate space inside it, for example for one client) or a Portfolio (a long-lived product line or initiative), and enforced by the platform.</li>{/* CL-13 */}
          <li>Local accounts can use two-step verification, and an organization can require it for its local accounts. The organization&apos;s requirement does not apply to accounts that sign in through a provider.</li>
          <li>The database keeps each organization&apos;s working records apart: row-level security is forced on the tables that hold them, and their keys include the Tenant.</li>{/* CL-33 (DEC-954, item 102) */}
          <li>Dependency and container image scanning (automatic checks of the third-party software AssuredForge is built with, and of its container images, for known security problems) on every change to the platform.</li>
        </ul>
      </Section>
      <Section title="Reporting a vulnerability">
        <p>
          Email <a href="mailto:security@assuredforge.com">security@assuredforge.com</a> with the steps to reproduce. We
          acknowledge reports and keep you informed. Our{" "}
          <a href={`${basePath}/.well-known/security.txt`}>security.txt</a> (a standard file on a website that tells security researchers how to report a vulnerability) has the details.
        </p>
        <p>
          This address is for vulnerability reports and security incidents only. For questions and support, write to{" "}
          <a href="mailto:support@assuredforge.com">support@assuredforge.com</a>.
        </p>
      </Section>
      <Section title="Data flow of the desktop edition">
        {/* CL-53 (Being validated until W8), replacing the earlier unverified statement (assessor, sweep item 4). */}
        <p>
          In the desktop edition your records are stored on your own PC, under your control. {AI.securityFlow}{" "}
          Tierra receives your installation id (a code that identifies your AssuredForge installation; it does not contain your records) when you ask for a license, and prompts or project content only in what you choose to send us: a support bundle (a short set of details you choose to send us when you ask for help), or feedback with files you attach. This is being validated.
        </p>
      </Section>
      <Section title="Trust Center">
        <p>
          Privacy, the AI use policy, subprocessors and responsible disclosure are in the <Link href="/trust/">Trust Center</Link>. The
          legal texts there are interim versions, pending formal legal review.
        </p>
      </Section>
    </Layout>
  );
}

// No client script: the page has no interactive features (page weight, A11Y-PERF-FINDINGS F-3).
export const config = { unstable_runtimeJS: false };
