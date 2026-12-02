"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BoldList,
  DataTable,
  FaqList,
  QuickAnswer,
} from "@/components/ContentBlocks";
import { faqs } from "./faqs";

const specifications = [
  ["Capacity", "24, 30, 60, 90 BPM"],
  ["Pack sizes", "200 ml – 2 L bottles, 20 L jars"],
  ["RO plant", "500 – 10,000 LPH, 55–60% recovery"],
  ["Filling", "Bottle RFC machine — rinse, fill, cap in one pass"],
  [
    "30 BPM machine",
    "6 rinsing, 6 filling, 3 capping heads; ±1% accuracy",
  ],
  ["Contact parts", "SS 304 / SS 316 food-grade"],
  ["Capping", "PVC / metal caps, up to 1,200 bottles/hour"],
  ["Line options", "PET bottle line, 20 L jar line, or both"],
  ["Space needed", "1,500 – 3,000 sq. ft. covered"],
  ["Installation", "15 – 45 days, with operator training"],
];

const processSteps = [
  [
    "Raw water intake",
    "water is stored in an SS 304 tank sized to your output.",
  ],
  ["Pre-treatment", "a multi-grade sand filter and an activated carbon filter remove suspended solids, chlorine, odour and colour."],
  ["Micron filtration", "cartridge filters protect the RO membranes from fine particles."],
  [
    "Reverse osmosis",
    "an industrial RO plant from 500 to 10,000+ LPH removes dissolved salts and impurities.",
  ],
  ["Mineral dosing", "essential minerals are added back for balanced taste."],
  [
    "Ozonation and UV disinfection",
    " these keep the water microbiologically safe inside the sealed bottle.",
  ],
  ["Bottle making (optional)", "a PET blow moulding machine lets you make bottles in-house."],
  ["Rinsing, filling and capping", "an automatic bottle RFC machine handles all three in one cycle."],
  ["Labelling and batch coding", "BOPP or sticker labelling gives you a clean, branded finish."],
  ["Shrink packing and dispatch", "bottles are shrink-wrapped, lab-tested and sent to market."],
];


const capacities = [
  ["24 BPM", "about 1,440 bottles", "about 11,500 bottles", "New local brands"],
  ["30 BPM", "about 1,800 bottles", "about 14,400 bottles", "Growing distributors"],
  ["60 BPM", "about 3,600 bottles", "about 28,800 bottles", "Regional brands across Telangana"],
  ["90 BPM", "about 5,400 bottles", "about 43,200 bottles", "High-volume and institutional supply"],
];


const choose = [
  [
    "Turnkey delivery",
    "a free plant layout, factory testing before dispatch, and on-site installation and commissioning in Hyderabad.",
  ],
  [
    "Quick start",
    "installation is usually done in 15–45 days, including operator training and handover.",
  ],
  [
    "Compact layout",
    "most plants fit into 1,500–3,000 sq ft of covered space, which suits industrial sheds in Jeedimetla, Patancheru or Cherlapally",
  ],
  [
    "Long machine life",
    "with routine maintenance, Vpack machines run for 10–15 years or more.",
  ],
  [
    "Ongoing support",
    "AMC and spare parts are available across India, so your line keeps running in peak season.",
  ],
  ["Room to grow", "the same team builds fruit juice, soda and soft drink plants when you want to expand your product range."],
];

const market = [
  [
    "IT corridors",
    "offices in HITEC City, Gachibowli and the Financial District order bulk 20-litre jars every day.",
  ],
  [
    "Hospitality and events",
    "hotels, restaurants, convention centres and wedding caterers need branded bottles in 200 ml to 1 litre packs.",
  ],
  [
    "Residential demand",
    "gated communities and apartment clusters depend on regular jar delivery.",
  ],
  [
    "Summer peaks",
    " long, hot summers across Telangana push consumption up sharply from March to June.",
  ],
]


const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function PackagedDrinkingWaterPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Top Hero Banner */}
      <div className="w-full bg-slate-200 flex items-center justify-center px-4 py-4 min-h-[120px] md:min-h-[140px]">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-4xl font-bold text-slate-900 text-center"
        >
          Packaged Drinking Water Plant{" "}
          <span className="text-blue-500">Manufacturer In Hyderabad</span>
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Main Section: Left & Right split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Part (Moves Left) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 border border-gray-200 rounded-lg p-4 shadow-sm bg-white"
          >
            <div className="relative w-full h-[320px] mb-4">
              <Image
                src="/images/products/packaged.webp"
                alt="Packaged drinking water plant by Vpack Machine, Delhi"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                className="object-contain rounded-md"
                priority
              />
            </div>

            <div className="flex items-center gap-1 text-yellow-400 mb-3 text-lg">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
              Packaged Drinking Water Plant
            </h2>

            <p className="text-[16px] lg:text-[18px] text-gray-600 mb-6">
              RO to shrink packing, 24–90 BPM, for 200 ml bottles to 20-litre
              jars — installed in 15–45 days with operator training and AMC.
            </p>

            <a
              href="tel:+919135636541"
              className="inline-flex items-center justify-center w-full bg-white border border-orange-500 text-orange-600 font-bold py-3 px-6 rounded-lg shadow hover:bg-orange-50 transition-colors"
            >
              Call Now <span className="ml-2">→</span>
            </a>
          </motion.div>

          {/* Right Part (Moves Right) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-8">
              <QuickAnswer>
               Vpack Machine is a <Link href="/contact" className="font-bold text-blue-500" target="_blank">packaged drinking water plant manufacturer in Hyderabad</Link> that builds turnkey plants for businesses across Telangana. A Vpack plant covers every stage: raw water treatment, then filled, capped, labelled and shrink-packed bottles. With 14 years in the industry and over 3,000 installations in India, we design each plant around your water source, your target market and your budget. That holds whether you are starting a 20-litre jar unit in Medchal or a high-speed PET bottle line near Shamshabad.

              </QuickAnswer>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
              Technical Specifications
            </h2>
            <DataTable
              headers={["Specification", "Vpack packaged drinking water plant"]}
              rows={specifications}
            />
          </motion.div>
        </div>

        {/* Detailed Description Content Section */}
        <div className="mt-12 space-y-10 text-[16px] lg:text-[18px] text-gray-700 leading-relaxed">
          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold mb-3">
              Why Hyderabad is a strong market for packaged drinking water
            </h2>
            <p className="font-medium text-gray-900 mb-1">
              Hyderabad's demand for safe, sealed drinking water grows every year. Several groups drive it:
            </p>
            <BoldList items={market} />
            <p className="font-medium mt-1">
              Many parts of the city rely on borewell water whose TDS and hardness vary from one area to the next. Buyers therefore choose brands they trust to treat water properly. For a new entrepreneur, a well-built plant is the base of that trust. Steady quality on every batch is how a local brand wins repeat orders from offices, shops and homes
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              How a Vpack packaged drinking water plant works
            </h2>
            <p className="mb-4">
              Every Vpack plant uses food-grade SS 304 for contact parts and follows a proven 10-stage process:
            </p>
            <BoldList items={processSteps} ordered />
            <p className="mt-2">
              Want the full specifications for each machine in this process? Read our main <Link href="/packaged-drinking-water-plant-manufacturer" className="text-blue-400 font-semibold" target="_blank">packaged drinking water plant manufacturer</Link> page, which covers every model from RO to shrink packing.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Plant capacities for Hyderabad businesses
            </h2>
            <DataTable
                headers={["Bottling speed", "Output per hour", "Output per 8-hour shift", "Best suited for"]}
                rows={capacities}
              />
            <p className="mt-3">
              Plants handle bottle sizes from 200 ml up to 20-litre jars, in semi-automatic or fully automatic setups. As a packaged drinking water plant manufacturer in Hyderabad, we usually advise new brands to start small and add speed or automation as distribution grows.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Why choose Vpack Machine for your Hyderabad plant
            </h2>
           <BoldList items={choose} />
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              FSSAI rules for packaged drinking water in 2026
            </h2>
            <p className=" mb-4">
              Packaged drinking water rules have changed. FSSAI removed the mandatory BIS certification mark through a notification dated 17 October 2024. In its place, a mandatory Scheme of Testing applies to all packaged drinking water units from 1 January 2026. Packaged water is also now a high-risk food category. That means an inspection before you get a licence and regular third-party audits.
            </p>
            <p>
              Vpack plans your plant layout, in-house lab space and process flow so it supports FSSAI licensing, routine testing and record keeping from day one.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Areas we serve in and around Hyderabad
            </h2>
            <p className="mt-2 mb-2">
              As a packaged drinking water plant manufacturer in Hyderabad, we supply and install plants across Hyderabad and Secunderabad, as well as Medchal, Kompally, Uppal, Shamshabad, Patancheru and Jeedimetla. We also serve Telangana towns such as Warangal, Karimnagar, Nizamabad, Khammam and Mahbubnagar.
            </p>
            <p className="mt-2 mb-2">
             <span className="font-semibold">Ready to start your packaged drinking water business in Hyderabad?</span> Call +91 91356 36541 or +91 84488 68851, or WhatsApp +91 92895 89654, for a free consultation and a detailed quote.

            </p>
          </motion.div>

        </div>

        {/* FAQs Section */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            FAQs
          </h2>
          <FaqList faqs={faqs} />
        </div>
      </div>
    </div>
  );
}
