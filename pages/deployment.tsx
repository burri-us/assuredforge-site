import Link from "next/link";
import { Layout, Section, Title } from "../components/Layout";
import { Licenses, LICENSES_SHOWN } from "../components/Learning";
import { AI } from "../components/AiWording";
import { POSITION } from "../components/Positioning";
import { Bullets, ShotSlot, Status } from "../components/Blocks";

// Desktop requirements: CL-54, DEC-444 and DEC-954 (item 102). Edition status: CL-20 and CL-35.
export default function Deployment() {
  return (
    <Layout title="Editions and deployment | AssuredForge" description="The desktop evaluation is by invitation. See the system requirements and installation overview. The hosted edition is planned.">
      <Title lead="AssuredForge governs the delivery lifecycle (the steps from a requirement to a release: delivery, checks, approval and push), not the place your software runs. Deployment recording against the approved Release is coming next, starting with the hosted edition. The desktop edition doesn't record deployments today.">
        Editions and deployment
      </Title>

      <Section title="Desktop edition">
        {/* CLAIM-UNVERIFIED: availability for the design-partner evaluation (DEC-430). CL-35 (revised, DEC-469). */}
        <p><Status kind="partners" /> The desktop edition is being evaluated with invited design partners. It runs on one workstation. One product, two editions: the desktop edition and the hosted edition (planned).</p>
        <p>{POSITION.desktop} {POSITION.hosted}{/* CL-51 */}</p>
        <p>One Windows user per PC for this release. Your records are stored on your own PC, under your control. AssuredForge is designed to connect only to the services you set up: if you add them, a model service, your own git remote, connectors, sign-in provider and mail server. Tierra receives your installation id (a code that identifies your AssuredForge installation; it does not contain your records) when you ask for a license, and prompts or project content only in what you choose to send us: a support bundle (a short set of details you choose to send us when you ask for help), or feedback with files you attach. We are validating the Desktop edition’s network behavior on the evaluation kit.{/* CL-53 (DEC-446; feedback wording DEC-459) */}</p>
        {AI.modelPath && <p>{AI.modelPath}{/* CL-48; DEC-439 O-5: Editions and deployment is a technical page, so the provider may be named here */}</p>}
      </Section>

      <Section title="System requirements">
        {/* CL-54: DEC-444 kit scope and DEC-954 Docker memory guidance. */}
        <Bullets items={[
          "64-bit Windows 11 Home or Pro.",
          "Virtualization turned on in the firmware (BIOS or UEFI).",
          "WSL2 (Windows Subsystem for Linux 2).",
          "Docker Desktop, which you install yourself to run AssuredForge on your Windows PC.",
          "Give Docker Desktop at least 8 GB of memory. A PC with 16 GB of RAM is recommended.",
        ]} />
        <p>Check <a href="https://docs.docker.com/desktop/setup/install/windows-install/">Docker Desktop&apos;s Windows requirements</a> and <a href="https://docs.docker.com/subscription-billing/desktop-license/">license terms</a> before installing.</p>
        <p>The desktop kit requires Windows 11. Eligible Windows 10 PCs can <a href="https://support.microsoft.com/en-gb/windows/deployment/install-upgrade/upgrade-to-windows-11-faq">upgrade to Windows 11 for free</a>.{/* CL-54, DEC-444 */}</p>
        <p>Windows 11 now; a Mac version is planned.{/* CL-56 (DEC-444): planned, no date */}</p>
      </Section>

      <Section title="Install path, in outline">
        {/* CLAIM-UNVERIFIED: outline only; the Quick Start (W5/W10) is the authority once published. */}
        <ol className="list-decimal space-y-2 pl-6">
          <li>Check the requirements above and install WSL2 and Docker Desktop.</li>
          <li>Download the kit from the single link we send you, and check its SHA-256 fingerprint against the list in the Quick Start, to confirm that the file you downloaded is exactly the file we published.</li>
          <li>Start the launcher, the program in the kit that checks your PC, installs, starts, updates and stops AssuredForge. Until the kit is code-signed (signed digitally by its publisher), Windows shows its SmartScreen warning, shown before running a program it does not recognize; the Quick Start explains the steps.</li>
          <li>Enter your license and the one-time setup code, then sign in and complete two-step verification.</li>
          <li>{AI.installStep}</li>
        </ol>
        <ShotSlot title="The launcher and first sign-in" />
      </Section>

      {LICENSES_SHOWN ? (
        <Section title="Licenses">
          {/* CL-93 to CL-95 (components/Learning.tsx); minimum PC requirements stay CL-54 (System requirements above) */}
          <Licenses />
        </Section>
      ) : null}

      <Section title="Where else AssuredForge runs">
        <ul className="list-disc space-y-2 pl-6">
          {/* CL-20 */}
          <li><strong className="text-ink">Hosted edition (planned, on Microsoft Azure)</strong> <Status kind="planned" /> AssuredForge&apos;s own internal pilot runs on Microsoft Azure. A hosted edition is planned; the design-partner evaluation is desktop only. IT checklists, proxies (company network servers that internet traffic must pass through), single sign-on and segregated approvers (where the governance requires it, the account that prepared a change cannot approve it) are planned for the hosted edition.</li>{/* CL-20 verbatim; edition name: owner, sweep item 9. Guardrails sentence: DEC-436 (no CL entry), restored unchanged from the folded Regulated page (assessor, 2026-11-21); glossary H explanations (DEC-469) */}
        </ul>
        <p>Dedicated single-tenant hosting (an installation run for one organization only) and air-gapped operation (running with no connection to the internet) are future directions, not offers.</p>
        <p>See <Link href="/trust/product-privacy/">where data goes</Link> and the <Link href="/faq/">FAQ</Link>.</p>
      </Section>
    </Layout>
  );
}

// No client script: the page has no interactive features (page weight, A11Y-PERF-FINDINGS F-3).
export const config = { unstable_runtimeJS: false };
