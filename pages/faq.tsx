import Link from "next/link";
import type { ReactNode } from "react";
import { Layout, Title } from "../components/Layout";
import { AI } from "../components/AiWording";
import { POSITION } from "../components/Positioning";

// DRAFT COPY. Native details/summary: no script. Each answer names its claim source in a comment.
const QA: { q: string; a: ReactNode }[] = [
  {
    q: "Do agents approve releases?",
    a: <>No. Only named people approve; automation, including agents, never approves, accepts risk or authorizes a release.{/* CL-04 */}</>,
  },
  {
    q: "Are agents part of AssuredForge today?",
    a: <>{AI.homeBlock}{/* CL-19, CL-40R, CL-46 (on) / hold wording DEC-439 O-4 */}</>,
  },
  {
    q: "Where does my data live?",
    a: <>In the desktop edition your records are stored on your own PC, under your control. AssuredForge is designed to connect only to the services you set up: if you add them, a model service, your own git remote, connectors, sign-in provider and mail server. Tierra receives your installation id (a code that identifies your AssuredForge installation; it does not contain your records) when you ask for a license, and prompts or project content only in what you choose to send us: a support bundle (a short set of details you choose to send us when you ask for help), or feedback with files you attach. We delete a support bundle 90 days after the issue it was sent for is closed. This is being validated.{/* CL-53 (Being validated until W8 and its network check) */} See the <Link href="/trust/product-privacy/">product privacy notice</Link> (interim).</>,
  },
  {
    q: "What do I need to run the desktop edition?",
    a: <>The evaluation requires Windows 11. See <Link href="/deployment/">Editions and deployment</Link> for the kit requirements.</>,
  },
  {
    q: "Does it run on a Mac?",
    a: <>Not yet. This evaluation runs on Windows 11. A Mac version is planned; we&apos;ll tell design partners when it is ready to test.{/* CL-56 (DEC-444): planned, no date */}</>,
  },
  {
    q: "Can I use a remote desktop or a cloud virtual machine instead?",
    a: <>Not in this program: your records are stored on your own PC. A hosted edition is planned as a separate offering.{/* CL-51, CL-53 (DEC-444) */}</>,
  },
  {
    q: "What does it cost?",
    a: <>There is no software license fee during the program.{/* DEC-438: owner-approved pricing wording */} {AI.faqCost}{/* AI switch; CL-55 */}</>,
  },
  ...(AI.faqModels ? [{ q: AI.faqModels, a: <>{AI.modelPath}{/* CL-48 (FAQ is a permitted page) */} Model execution is off until an administrator turns it on in Setup.</> }] : []),
  {
    q: "Who is the desktop edition for?",
    a: <>{POSITION.desktop} {POSITION.hosted}{/* CL-51 (DEC-439 P-1) */}</>,
  },
  {
    q: "Which tools does it connect to?",
    a: <>It works on its own. Optional connectors for Jira, Confluence, Bitbucket and Azure DevOps are being validated. GitHub, GitLab and PTC Windchill connectors are planned.{/* CL-16, CL-17 */} See <Link href="/product/integrations/">Integrations</Link> and <Link href="/works-with/">Works with</Link>.</>,
  },
  {
    q: "Is it certified?",
    a: <>No certification (such as SOC 2 or ISO 27001) and no external penetration test (a security test in which an outside company tries to break into a system) is claimed. Security practice is described on the <Link href="/security/">Security</Link> page.{/* CL-39; register &quot;must not claim&quot; list */}</>,
  },
  {
    q: "How do I become a design partner?",
    a: <>Email us; see the <Link href="/design-partners/">program page</Link>. Participation is by invitation. You can contact us to express interest.{/* CL-23, CL-27 */}</>,
  },
];

export default function Faq() {
  return (
    <Layout title="FAQ | AssuredForge" description="Answers about agents and models, data, the desktop edition, cost and the design partner program.">
      <Title>Frequently asked questions</Title>
      <div className="mt-8 divide-y divide-rule border-y border-rule">
        {QA.map(({ q, a }) => (
          <details key={q} className="py-3">
            <summary className="min-h-11 cursor-pointer py-2 font-semibold text-ink">{q}</summary>
            <div className="max-w-[70ch] pb-2 text-muted">{a}</div>
          </details>
        ))}
      </div>
    </Layout>
  );
}

// No client script: the page has no interactive features (page weight, A11Y-PERF-FINDINGS F-3).
export const config = { unstable_runtimeJS: false };
