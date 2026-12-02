import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "Quality & Manufacturing" };

/** TEMPORARY — full page is built in Milestone 3. */
export default function Page() {
  return <PageStub titleKey="nav.manufacturing" />;
}
