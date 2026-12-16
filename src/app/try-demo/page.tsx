import type { Metadata } from "next";
import TryDemoClient from "@/components/TryDemoClient";

export const metadata: Metadata = { title: "VeriDex — Try Demo" };

export default function Page() {
  return <TryDemoClient />;
}
