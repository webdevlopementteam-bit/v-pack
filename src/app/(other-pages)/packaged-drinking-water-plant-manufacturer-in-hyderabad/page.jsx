import React from "react";
import PackagedDrinkingWaterPage from "./Packaged";
import FaqSchema from "@/components/FaqSchema";
import { faqs } from "./faqs";

export const metadata = {
  title: "Best Packaged Drinking Water Plant Manufacturer in Hyderabad | Vpack Machine",
  description:
    " Vpack Machine, a packaged drinking water plant manufacturer in Hyderabad, offers turnkey RO and UV plants, 24–90 BPM bottling, installation and AMC. Get a free quote.",
  keywords: [
    "Packaged Drinking Water Plant Manufacturer in Hyderabad",
  ],

  alternates: {
    canonical: "/packaged-drinking-water-plant-manufacturer-in-hyderabad",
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
