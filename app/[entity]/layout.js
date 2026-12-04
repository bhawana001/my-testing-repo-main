import { notFound } from "next/navigation";
import BackToEvals from "../BackToEvals";
import { ENTITIES, getEntityByRoute } from "@/lib/registry";
import "../entity-evals.css";

export function generateStaticParams() {
  return ENTITIES.map((e) => ({ entity: e.route }));
}
export const dynamicParams = false;

export default async function EntityLayout({ children, params }) {
  const { entity } = await params;
  const ent = getEntityByRoute(entity);
  if (!ent) notFound();
  const style = { "--ee-accent": ent.accent, "--ee-accent2": ent.accent2 };
  return (
    <div className="ee" data-mode={ent.mode} data-entity={ent.slug} style={style}>
      <BackToEvals />
      {children}
    </div>
  );
}
