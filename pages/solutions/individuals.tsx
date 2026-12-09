import Link from "next/link";
import { Layout, Section, Title } from "../../components/Layout";
import { Bullets, Status } from "../../components/Blocks";
import { AI } from "../../components/AiWording";
import { POSITION } from "../../components/Positioning";
import { LearnerLine, LearnerRoutes, ROUTES_SHOWN } from "../../components/Learning";

// Wording is quoted from the claims register: CL-51, CL-52, CL-54, CL-55.
// CL-52 age line: "You must be at least 18", matching the interim design-partner agreement §2 (DEC-462); recorded in
// COUNSEL-LIST.md. CL-54 requirements are maintained on Editions and deployment.
export default function Individuals() {
  return (
    <Layout title="Individuals and small teams | AssuredForge" description="The desktop edition for individuals and small teams is being evaluated with invited design partners.">
      <Title lead={POSITION.desktop}>Individuals and small teams</Title>
      <p className="mt-4"><Status kind="partners" /> The desktop edition is being evaluated with invited design partners.{/* CL-51 */}</p>
      <p className="mt-4 max-w-3xl text-muted">{POSITION.hosted}{/* CL-51 */}</p>
      <Section title="Who the program is for">
        {/* CL-52 (age line as in the interim agreement §2, DEC-462) */}
        <p className="max-w-[70ch]">
          The Founding Design Partner Program has a track for individuals and small teams on the desktop edition. You must be at least 18, use a Windows 11 Home or Pro PC that meets the system requirements, and set up and use the evaluation yourself or with your small team. {AI.ownKeyBilling ? "You use your own model key; your provider bills you for its usage. " : ""}You commit to using it on your own PC during the six-month program, sharing feedback and reporting problems in short working sessions, and sending a support bundle (a short set of details you choose to send us when you ask for help) only when you choose to.
        </p>
      </Section>
      <Section title="System requirements">
        <p className="max-w-[70ch]">
          The desktop evaluation runs on one Windows 11 workstation. Check <Link href="/deployment/">Editions and deployment</Link> for the kit requirements.
        </p>
      </Section>
      {AI.available && (
        <Section title="Model usage">
          {/* CL-55; shown only with the AI switch on (assessor, sweep item 11) */}
          <p className="max-w-[70ch]">Model usage is billed to you by your own provider; Tierra does not resell, bill or mark up model usage.</p>
        </Section>
      )}
      {ROUTES_SHOWN ? (
        <Section title="Learning with AssuredForge">
          {/* CL-89 to CL-92 (components/Learning.tsx), each held until its row allows it */}
          <LearnerLine />
          <LearnerRoutes />
        </Section>
      ) : null}
      <Section title="Cost">
        <p className="max-w-[70ch]">There is no software license fee during the program.</p>
      </Section>
      <p className="mt-6"><Link href="/deployment/">Editions and deployment</Link>, <Link href="/design-partners/">Design partners</Link>, <Link href="/faq/">FAQ</Link></p>
    </Layout>
  );
}

// No client script: the page has no interactive features (page weight, A11Y-PERF-FINDINGS F-3).
export const config = { unstable_runtimeJS: false };
