import React from "react";
import PackagedDrinkingWaterPage from "./Packaged";
import FaqSchema from "@/components/FaqSchema";
import { faqs } from "./faqs";

export const metadata = {
  title: " Packaged Drinking Water Plant Manufacturer in Mangaluru | Vpack Machine",
  description:
    "Vpack Machine is a packaged drinking water plant manufacturer in Mangaluru. Turnkey RO plants for coastal water, 24–90 BPM bottling and installation in 15–45 days.",
  keywords: [
    "Packaged Drinking Water Plant Manufacturer in Mangaluru",
  ],

  alternates: {
    canonical: "/packaged-drinking-water-plant-manufacturer-in-mangaluru",
  },
};

function page() {
  return (
    <>
      <FaqSchema faqs={faqs} />
      <PackagedDrinkingWaterPage />
    </>
  );
}

export default page;
