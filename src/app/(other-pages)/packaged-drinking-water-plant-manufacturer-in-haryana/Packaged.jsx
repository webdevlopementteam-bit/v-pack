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

const start = [
  [
    "Industrial clusters",
    " IMT Manesar, Bawal, Dharuhera, Bahadurgarh, Kundli, Rai and the Faridabad industrial belt employ large workforces that need bulk 20-litre jars every day.",
  ],
  ["Corporate Gurugram", "offices, malls, hotels and co-working spaces buy branded bottles and dispensers in high volumes."],
  [
    "Highways and transit",
    "NH-44 and the KMP Expressway carry heavy traffic, and dhabas, fuel stations and retailers along them sell bottled water around the clock.",
  ],
  ["Weddings and events", "Haryana's wedding season creates big seasonal orders for 200 ml to 500 ml bottles."],
  [
    "Extreme summers",
    " temperatures in May and June push demand sharply higher.",
  ],,
];


const choose = [
  ["20-litre jar supply to offices and factories", "Semi-automatic jar line with RO, ozone and UV", "Planned to your daily jar orders"],
  ["New local bottle brand", "24 BPM bottle RFC line", "About 11,500 bottles per 8-hour shift"],
  ["Growing district-level brand", "30 BPM line with labelling and shrink packing", "About 14,400 bottles per shift"],
  ["Regional brand across Haryana and NCR", "60 BPM fully automatic line", "About 28,800 bottles per shift"],
  ["Private label and institutional supply", "90 BPM line with in-house PET blow moulding", "About 43,200 bottles per shift"],
];

const whyChoose = [
  [
    "Close to you",
    "our Delhi base is a short drive from Bahadurgarh, Sonipat, Gurugram and Faridabad, so site visits and breakdown support are quick.",
  ],
  [
    "Turnkey execution",
    "a free plant layout, factory testing before dispatch, and on-site installation and commissioning.",
  ],
  ["15–45 day setup", " includes installation and hands-on training for your operators."],
  ["Fits standard industrial sheds", " a complete plant needs about 1,500–3,000 sq ft of covered space."],
  [
    "Long service life",
    "with routine maintenance, our machines run for 10–15 years or more.",
  ],
  ["AMC and spares", "maintenance contracts and spare parts keep your line running through the peak summer season."],
  ["More than water", "we also build juice, soda and soft drink plants and liquid filling plants for Haryana."],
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
          <span className="text-blue-500">Manufacturer In Haryana</span>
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
                Vpack Machine is a packaged drinking water plant manufacturer in Haryana and Delhi NCR, serving every major industrial town from Gurugram and Faridabad to Sonipat, Panipat, Rohtak and Hisar. Our manufacturing base in Pooth Khurd, New Delhi, sits close to the Haryana border. That means quick site visits, fast delivery and faster service support than a distant supplier can give. With 14 years of experience and 3,000+ installations in India, we deliver complete turnkey plants, from RO purification to shrink-packed bottles.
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
              Why start a packaged drinking water plant in Haryana?
            </h2>
            <p className="mt-2">
              Haryana is one of North India's strongest markets for packaged drinking water:
            </p>
            <BoldList items={start} ordered />
            <p className="mt-3">
              Groundwater quality also creates demand. In parts of Haryana, borewell water has high TDS and hardness, and some areas report excess fluoride. Households and businesses there prefer properly treated, sealed water. With the right packaged drinking water plant manufacturer in Haryana behind you, that preference becomes a steady market.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Choose the right plant for your Haryana business
            </h2>
            
            <DataTable headers={["Business model", "Recommended Vpack setup", "Approximate output"]} rows={choose} />
            <p className="mb-4">
              All setups handle bottle sizes from 200 ml up to 20-litre jars. You can upgrade speed and automation later without replacing the whole line.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              What is inside a Vpack plant
            </h2>
            <p className="mb-3">
             A Vpack packaged drinking water plant follows a 10-stage process. Every water-contact part is made of food-grade SS 304:
            </p>
            <ul className="list-disc space-y-1 pl-6 mb-2">
              <li>Raw water storage in an SS 304 tank</li>
              <li>Sand and activated carbon filtration for solids, chlorine, colour and odour</li>
              <li>Micron filtration to protect the RO membranes</li>
              <li>Industrial RO plant (500 to 10,000+ LPH) to bring down high TDS</li>
              <li>Mineral dosing for balanced taste</li>
              <li>Ozonation and UV disinfection</li>
              <li>Optional PET blow moulding, up to 1,200 bottles per hour</li>
              <li>Automatic rinsing, filling and capping</li>
              <li>BOPP or sticker labelling with batch coding</li>
              <li>Shrink wrapping, lab testing and dispatch</li>
            </ul>
            <p className="mt-3">
             For high-TDS Haryana groundwater, we size the RO stage to your raw water test report. That way, output and membrane life stay predictable.
            </p>
            <p className="mt-3">
            You can compare every model, capacity and add-on on our main <Link href="/packaged-drinking-water-plant-manufacturer" target="_blank" className="text-blue-400 font-semibold">packaged drinking water plant manufacturer </Link> page.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Why Haryana manufacturers choose Vpack Machine
            </h2>
            <BoldList items={whyChoose} />
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Licensing for packaged drinking water in Haryana (2026)
            </h2>
            <p className=" mb-4">
              The BIS certification mark is no longer mandatory for packaged drinking water. FSSAI removed that requirement through a notification dated 17 October 2024. From 1 January 2026, every unit must follow FSSAI's Scheme of Testing. Packaged water is also classed as high-risk food, which means inspection before licensing and regular audits. Vpack plans an in-house lab area and a clean process flow into your layout to support these checks.

            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              Locations we serve in Haryana
            </h2>
            <p className=" mb-4">
              As a packaged drinking water plant manufacturer in Haryana, we supply, install and service plants in Gurugram, Manesar, Faridabad, Sonipat, Kundli, Panipat, Karnal, Bahadurgarh, Jhajjar, Rohtak, Hisar, Rewari, Bawal, Dharuhera, Ambala, Yamunanagar, Kurukshetra, Sirsa and Bhiwani.
            </p>
            <p className="font-medium text-gray-900 mb-4">
              <span className="font-semibold">Want a packaged drinking water plant in Haryana?</span> Call +91 91356 36541 or +91 84488 68851, or WhatsApp +91 92895 89654, for a free consultation and a detailed quote.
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
