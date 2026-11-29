import Link from "next/link";
import { Layout } from "../components/Layout";
import { AI } from "../components/AiWording";

const lifecycle = ["Product intent", "Requirements", "Architecture", "Engineering", "Independent evaluation", "Release & assurance"];
const cards = [
  {n:"01",title:"More capacity for valuable software",body:"Product ambitions and customer needs can outgrow the specialist delivery capacity an organisation can staff."},
  {n:"02",title:"Operate the platform yourself",body:"Customer Product Owners and authorities retain product ownership, priorities, acceptance and accountability."},
  {n:"03",title:"Govern execution, not just tasks",body:"The product direction connects lifecycle work, policy, validation and evidence rather than stopping at code generation."}
];
export default function Home(){
 return <Layout title="AssuredForge | Governed software delivery operating system" description="AssuredForge is evolving toward a customer-operated software delivery operating system, with human governance and specialist AI execution under development.">
 <section className="relative overflow-hidden rounded-2xl bg-[var(--color-bar)] px-6 py-14 text-[var(--color-bar-ink)] sm:px-10 lg:py-20">
  <div className="grid items-center gap-12 lg:grid-cols-2">
   <div>
    <p className="text-sm font-semibold uppercase tracking-widest text-[var(--gold-dark)]">The future of governed delivery</p>
    <h1 className="mt-5 text-[clamp(2.6rem,5vw,4.9rem)] leading-[1.08] tracking-tight text-[var(--color-bar-ink)]">Your vision.<br/><span className="text-[var(--gold-dark)]">Greater delivery capacity.</span></h1>
    <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-bar-ink)]">AssuredForge is evolving toward a software-delivery operating system that your organisation operates: human authorities set the direction while governed AI workflows perform delivery work within approved boundaries.</p>
    <p className="mt-3 text-sm text-[var(--color-bar-ink)]">A product direction, not a claim that all lifecycle capabilities are available today.</p>
    <div className="mt-9 flex flex-wrap gap-3"><Link className="btn btn-primary" href="/design-partners/">Explore design partnership</Link><Link className="btn btn-secondary" href="/operating-model/">Understand the model</Link></div>
   </div>
   <div className="rounded-xl border border-[var(--color-control-border)] bg-[var(--color-surface)] p-5 text-[var(--color-ink)] shadow-xl" role="img" aria-label="Conceptual operating model: customer product vision leads to governed AssuredForge lifecycle workflows and customer-owned software outcomes">
    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">Conceptual delivery operating model</p>
    <div className="mt-5 rounded-lg border border-[var(--color-rule)] p-4 text-center font-semibold">Your product vision <span className="block text-sm font-normal text-[var(--color-muted)]">Product Owner and human authorities</span></div>
    <p className="my-3 text-center text-xl text-[var(--color-accent)]" aria-hidden="true">↓</p>
    <div className="rounded-lg border-2 border-[var(--color-control-border)] bg-[var(--color-accent-soft)] p-4">
     <p className="text-center font-semibold">AssuredForge</p>
     <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">{lifecycle.map(x=><span key={x} className="rounded-md border border-[var(--color-rule)] bg-[var(--color-surface)] p-2 text-center text-xs">{x}</span>)}</div>
    </div>
    <p className="my-3 text-center text-xl text-[var(--color-accent)]" aria-hidden="true">↓</p>
    <div className="rounded-lg border border-[var(--color-rule)] p-4 text-center font-semibold">Customer-owned, evaluated software outcome</div>
   </div>
  </div>
 </section>
 <section className="py-14 sm:py-20"><p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">Why it matters</p><h2 className="mt-3 max-w-3xl">Your software needs should not be limited by your team size.</h2><p className="mt-5 max-w-3xl text-lg text-[var(--color-muted)]">AF targets a capacity problem: valuable software work can remain undone because specialist teams are expensive to expand and difficult to coordinate. Its long-term answer is governed delivery capability, not an outsourced development team.</p><div className="mt-8 grid gap-4 stack:grid-cols-3">{cards.map(c=><article key={c.n} className="card"><p className="text-sm font-semibold text-[var(--color-accent)]">{c.n}</p><h3 className="mt-4">{c.title}</h3><p className="mt-2 text-[var(--color-muted)]">{c.body}</p></article>)}</div></section>
 <section className="rounded-2xl bg-[var(--color-accent-soft)] px-6 py-14 sm:px-10"><p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">A different operating model</p><h2 className="mt-4">Customer-operated. Human-governed. AI-powered as capabilities are validated.</h2><div className="mt-9 grid gap-6 stack:grid-cols-2"><div className="card"><h3>Your organisation retains</h3><ul className="mt-4 list-disc space-y-2 pl-5"><li>Product vision and business priorities</li><li>Decision rights and governance policy</li><li>Technical and risk acceptance</li><li>Ownership of software and delivery results</li></ul></div><div className="card"><h3>AF is designed to provide</h3><ul className="mt-4 list-disc space-y-2 pl-5"><li>Structured product and requirements context</li><li>Specialist delivery workflows</li><li>Separate evaluation and quality evidence</li><li>Lifecycle coordination, intervention and auditability</li></ul></div></div><Link className="mt-8 inline-block font-semibold" href="/operating-model/">Explore the operating model →</Link></section>
 <section className="py-14 sm:py-20"><p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">What is real and what comes next</p><h2 className="mt-3">Ambition with transparent maturity.</h2><p className="mt-5 max-w-3xl">The current AssuredForge offering has proven governance and traceability foundations. Agent-assisted delivery remains subject to the product&apos;s validation and availability controls. Our wider customer-operated delivery model is the direction we are building toward.</p><div className="mt-8 grid gap-4 stack:grid-cols-3"><div className="card"><h3>Current foundations</h3><p className="mt-2">Signed human approvals, linked delivery records and verifiable audit evidence. Refer to the current product pages for exact supported scope.</p><Link href="/platform/">Current product details →</Link></div><div className="card"><h3>Being validated</h3><p className="mt-2">{AI.available?"The enabled model path is subject to specific edition, workflow and provider restrictions.":"Agent-assisted planning and delivery execution are being validated."}</p><Link href="/product/ai-assisted-delivery/">Delivery capability →</Link></div><div className="card"><h3>Product vision</h3><p className="mt-2">Broader AI-native delivery, self-service adoption, maintenance, continuous assurance and connected operating intelligence.</p><Link href="/future-direction/">Explore the future direction →</Link></div></div></section>
 <section className="mb-12 rounded-2xl border border-[var(--color-rule)] p-8 sm:p-12"><h2>See the product, assess the direction.</h2><p className="mt-4 max-w-3xl">Review the live scope, explore the operating vision, and contact the team about the appropriate evaluation pathway. AssuredForge is a product of Tierra LLC.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/demo/" className="btn btn-primary">Explore the demo</Link><Link href="/trust/" className="btn btn-secondary">Review trust information</Link></div></section>
 </Layout>;
}