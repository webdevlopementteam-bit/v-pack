import React from "react";
import PackagedDrinkingWaterPage from "./Packaged";
import FaqSchema from "@/components/FaqSchema";
import { faqs } from "./faqs";

export const metadata = {
  title: "Top Packaged Drinking Water Plant Manufacturer in Haryana | Vpack Machine",
  description:
    " Vpack Machine is a packaged drinking water plant manufacturer in Haryana: turnkey RO plants for high-TDS water, 24–90 BPM lines and fast support from Delhi.",
  keywords: [
    "Packaged Drinking Water Plant Manufacturer in Haryana",
  ],

  alternates: {
    canonical: "/packaged-drinking-water-plant-manufacturer-in-haryana",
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
