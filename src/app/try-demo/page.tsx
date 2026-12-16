import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TryDemoClient from "@/components/TryDemoClient";

export const metadata: Metadata = pageMetadata("/try-demo");

export default function Page() {
  return <TryDemoClient />;
}
