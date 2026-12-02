import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "Become a Distributor" };

/** TEMPORARY — full page is built in Milestone 3. */
export default function Page() {
  return <PageStub titleKey="nav.distributor" />;
}
