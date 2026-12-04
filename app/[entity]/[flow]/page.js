import Link from "next/link";
import { notFound } from "next/navigation";
import EvalShell from "@/app/components/eval/EvalShell";
import { FLOWS, getEntityByRoute, getFlow as getRawFlow, PATTERN_LABELS, skinText } from "@/lib/registry";

// The page and its client components get the fictional-skin view of a flow: no real
// brand name, objective or assertion is rendered or serialized into the page source.
function getFlow(entitySlug, flowSlug) {
  const f = getRawFlow(entitySlug, flowSlug);
  if (!f) return null;
  return { ...f, entity: f.skin, useCase: skinText(f.useCase), objective: f.skinObjective, assertion: f.skinAssertion, why: skinText(f.why || "") };
}
import { FLOW_LOADERS } from "@/lib/flow-loaders";

export function generateStaticParams() {
  return FLOWS.map((f) => ({ entity: f.entityRoute, flow: f.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { entity, flow } = await params;
  const f = getFlow(getEntityByRoute(entity)?.slug, flow);
  if (!f) return {};
  return {
    title: `${f.skin}: ${f.useCase} · Entity Evals (${f.uc})`,
    description: `${f.skinObjective}. Key assertion: ${f.skinAssertion}.`,
  };
}

export default async function FlowPage({ params }) {
  const { entity, flow } = await params;
  const f = getFlow(getEntityByRoute(entity)?.slug, flow);
  if (!f) notFound();
  const key = `${f.entitySlug}/${f.slug}`;
  const loader = FLOW_LOADERS[key];
  if (!loader) {
    return (
      <EvalShell flow={f}>
        <main className="ee-main ee-main--narrow">
          <section className="ee-card" data-testid="flow-scheduled">
            <span className="ee-badge">Scheduled · day {f.day}</span>
            <h1 className="ee-page-title" style={{ marginTop: 10 }}>{f.useCase}</h1>
            <p className="ee-muted" style={{ marginBottom: 14 }}>
              {f.skin} · {PATTERN_LABELS[f.pattern]} · this flow ships on day {f.day} of the build plan.
            </p>
            <div className="ee-stack ee-small">
              <div><span className="ee-strong">Objective:</span> {f.skinObjective}</div>
              <div><span className="ee-strong">Key assertion:</span> {f.skinAssertion}</div>
              <div><span className="ee-strong">Why it matters:</span> {f.why}</div>
            </div>
            <div className="ee-divider" />
            <Link href={`/${entity}`} className="ee-btn ee-btn--secondary ee-btn--sm">← All {f.skin} flows</Link>
          </section>
        </main>
      </EvalShell>
    );
  }
  const mod = await loader();
  const Flow = mod.default;
  return (
    <EvalShell flow={f}>
      <Flow flow={f} />
    </EvalShell>
  );
}
