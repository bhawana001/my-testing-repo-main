import { redirect } from "next/navigation";

// The root redirects to /home; keep ?reset=true.
export default async function BaRoot({ searchParams }) {
  const q = new URLSearchParams(await searchParams).toString();
  redirect("/skylark-airways/home" + (q ? `?${q}` : ""));
}
