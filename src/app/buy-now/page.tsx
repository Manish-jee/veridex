import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import BuyNowClient from "@/components/BuyNowClient";

export const metadata: Metadata = pageMetadata("/buy-now");

export default function Page() {
  return <BuyNowClient />;
}
