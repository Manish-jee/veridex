import type { Metadata } from "next";
import BuyNowClient from "@/components/BuyNowClient";

export const metadata: Metadata = { title: "VeriDex — Buy Now" };

export default function Page() {
  return <BuyNowClient />;
}
