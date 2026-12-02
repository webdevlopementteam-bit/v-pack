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
  ["30 BPM machine", "6 rinsing, 6 filling, 3 capping heads; ±1% accuracy"],
  ["Contact parts", "SS 304 / SS 316 food-grade"],
  ["Capping", "PVC / metal caps, up to 1,200 bottles/hour"],
  ["Line options", "PET bottle line, 20 L jar line, or both"],
  ["Space needed", "1,500 – 3,000 sq. ft. covered"],
  ["Installation", "15 – 45 days, with operator training"],
];

const glance = [
  [
    "Company",
    "Vpack Machine Pvt. Ltd., New Delh",
  ],
  ["Experience", "14 years, 3,000+ installations in India"],
  [
    "RO capacity",
    "500 to 10,000+ litres per hour (LPH)",
  ],
  ["Bottling speed", "24, 30, 60 or 90 bottles per minute (BPM)"],
  [
    "Bottle sizes",
    "200 ml to 20-litre jars",
  ],
  ["Contact parts", "Food-grade SS 304"],
  ["Installation time", "15–45 days, including operator training"],
  ["Space needed", "1,500–3,000 sq ft of covered area"],
  ["Service area", "Mangaluru, Udupi, Manipal and coastal Karnataka"],
];

const goodmarket = [
  ["Tourism and pilgrimage", "visitors to Panambur and Tannirbhavi beaches, and to temple towns such as Udupi, Dharmasthala and Kukke Subramanya, buy bottled water on the go."],
  ["Port and industry", "the New Mangalore Port and the Baikampady Industrial Area need bulk 20-litre jars for workers and canteens."],
  ["Colleges and hospitals", "Mangaluru and Manipal have large campuses, hostels and hospitals that order water daily."],
  [
    "Climate",
    "a hot, humid climate for most of the year keeps consumption high.",
  ],
];



const capacity = [
  [
    "24 BPM",
    "about 11,500 bottles",
    "New local brands",
  ],
  [
    "30 BPM",
    "about 14,400 bottles",
    "Brands supplying Mangaluru and Udupi",
  ],
  [
    "60 BPM",
    "about 28,800 bottles",
    "Regional coastal Karnataka brands",
  ],
  [
    "90 BPM",
    "about 43,200 bottles",
    "Institutional and private-label supply",
  ],
];

const plantdesigned = [
  [
    "Pre-treatment sized for the monsoon",
    "sand and carbon filters handle seasonal mud, colour and odour.",
  ],
  [
    "RO sized for TDS",
    "recovery is typically 55–60%, so the feed water supply is planned to match your output.",
  ],
  ["Dual disinfection", "ozone and UV keep the water safe through storage and transport in humid weather."],
];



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
          <span className="text-blue-500">Manufacturer In Mangaluru</span>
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
                Vpack Machine is a{" "}
                <Link
                  href="/contact"
                  target="_blank"
                  className="text-blue-400 font-semibold"
                >
                  packaged drinking water plant manufacturer in Mangaluru
                </Link>{" "}
                that supplies complete turnkey plants for coastal Karnataka.
                Each plant covers raw water treatment, RO, ozone and UV
                disinfection, bottle filling, capping, labelling and shrink
                packing. Vpack has 14 years of experience and more than 3,000
                installations in India. Most plants are installed in 15–45 days.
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
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              What is a packaged drinking water plant?
            </h2>
            <p className="mt-3">
              A packaged drinking water plant is a set of machines that treats
              raw water and packs it into sealed bottles or jars for sale. Water
              from a borewell or municipal supply passes through sand, carbon
              and micron filters, then reverse osmosis (RO), mineral dosing, and
              ozone and UV disinfection. The purified water is then filled,
              capped, labelled and packed under hygienic conditions. A complete
              plant can produce anything from 200 ml bottles to 20-litre jars.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Vpack Machine at a glance
            </h2>
            <DataTable headers={["Fact", "Detail"]} rows={glance} />
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
             What does a packaged drinking water plant manufacturer in Mangaluru supply?
            </h2>
            <p className="mb-3">
              A packaged drinking water plant manufacturer in Mangaluru supplies every machine needed to turn raw water into sealed, ready-to-sell bottles. Vpack delivers the full line as one turnkey project:

            </p>
            <ul className="list-disc pl-7">
              <li>SS 304 raw and treated water storage tanks</li>
              <li>Sand and activated carbon filters, plus micron cartridge filters</li>
              <li>An industrial RO plant and a mineral dosing system</li>
              <li>An ozone generator and a UV steriliser</li>
              <li>A bottle rinsing, filling and capping (RFC) machine</li>
              <li>Labelling, batch coding and shrink wrapping machines</li>
              <li>An optional PET blow moulding machine that makes up to 1,200 bottles per hour</li>
            </ul>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
             Why is Mangaluru a good market for packaged drinking water?
            </h2>
            <p className="mb-3">
              Mangaluru has steady, year-round demand from four sources:
            </p>
            <BoldList items={goodmarket} ordered />
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              How does a packaged drinking water plant work?
            </h2>
            <p className="font-medium text-gray-900 mb-4">
              A packaged drinking water plant cleans raw water in stages, then fills and seals it under hygienic conditions. A Vpack plant follows 10 steps:
            </p>
            <ol className="list-decimal pl-7 pb-2 space-y-0.5">
              <li>Raw water intake into an SS 304 tank</li>
              <li>Pre-treatment through sand and activated carbon filters</li>
              <li>Micron filtration to protect the RO membranes</li>
              <li>Reverse osmosis to remove dissolved salts</li>
              <li>Mineral dosing for taste</li>
              <li>Ozonation and UV disinfection</li>
              <li>Optional in-house PET bottle making</li>
              <li>Rinsing, filling and capping</li>
              <li>Labelling and batch coding</li>
              <li>Shrink packing, lab testing and dispatch</li>
            </ol>
            <p>
              For detailed specifications of every machine in these 10 steps, visit our <Link href="/packaged-drinking-water-plant-manufacturer" target="_blank" className="text-blue-400 font-semibold">packaged drinking water plant manufacturer</Link> page.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              How is a plant designed for Mangaluru's coastal water?
            </h2>
            <p className=" mb-4">
              A plant in Mangaluru should be designed around a raw water test report, because coastal water quality varies. Some borewells near the sea carry higher salt content, and monsoon rain raises turbidity.
            </p>
            <p className=" mb-4">
              Vpack plans three things for these conditions:
            </p>
            <BoldList items={plantdesigned} />
             <p className=" mb-4">
              This is why an experienced packaged drinking water plant manufacturer in Mangaluru starts with your water, not a standard drawing.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Which plant capacity should you choose?
            </h2>
            <p className="mb-4">
              Choose capacity based on your daily sales target, not on the largest machine you can afford.
            </p>
            <div className="mb-4">
              <DataTable
                headers={[
                  "Bottling speed",
                  "Output per 8-hour shift",
                  "Suits",
                ]}
                rows={capacity}
              />
            </div>
            <p>
              Every speed is available in semi-automatic or fully automatic setups.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              What licences are needed in 2026?
            </h2>
             <p className="mb-4">
              You need an FSSAI licence and must follow FSSAI's Scheme of Testing. The BIS mark is no longer mandatory. FSSAI removed the BIS requirement through a notification dated 17 October 2024, and its testing scheme applies to all units from 1 January 2026 (FSSAI advisory). Packaged water is a high-risk food category, so inspections and audits apply. Vpack plans lab space and process flow into your layout to support these checks.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Why choose Vpack Machine?
            </h2>
            <p className="mb-4">
              As a packaged drinking water plant manufacturer in Mangaluru, Vpack offers:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>A free plant layout and factory testing before dispatch</li>
              <li>On-site installation, commissioning and operator training</li>
              <li>AMC and spare parts across India</li>
              <li>A machine life of 10–15+ years with routine maintenance</li>
              <li>The option to add juice, soda or soft drink lines later</li>
            </ul>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Which areas around Mangaluru does Vpack serve?
            </h2>
            <p className="mb-4">
             Vpack installs plants in Mangaluru city, Surathkal, Baikampady, Ullal, Bantwal, Puttur, Moodbidri, Udupi, Manipal, Karkala and Kundapura. For inland Karnataka, see our Bengaluru packaged drinking water plant page.
            </p>
            <p className="mb-4">
             <span className="font-semibold">Get a quote:</span> call +91 91356 36541 or +91 84488 68851, or WhatsApp +91 92895 89654. Share your raw water report for a free layout. Tell us your target daily output, bottle sizes and site location in Mangaluru, and our team will suggest the right plant capacity and budget. You can also email suman@vermaprocesspack.com for a detailed proposal.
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
