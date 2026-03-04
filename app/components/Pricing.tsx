"use client";
import { useState } from "react";
import Link from "next/link";

const checkmarks = [
  "New AI features",
  "Responsive design",
  "Individual support",
  "Email tips",
];

type Plan = {
  title: string;
  description: string;
  savePct: string;
  oldPrice: string;
  price: string;
  term: string;
  subTerm: string;
  cta: string;
  highlighted: boolean;
  tag?: string;
  features: { text: string; bold?: boolean }[];
};

const annualPlans: Plan[] = [
  {
    title: "Starter",
    description: "An intuitive editor for beginners who want to get online quickly",
    savePct: "Save 67%",
    oldPrice: "$18",
    price: "6",
    term: "/month",
    subTerm: "with a 1-year term\nThen only $14/month",
    cta: "Add to cart",
    highlighted: false,
    features: [
      { text: "From idea to website in record time with our AI Website Builder" },
      { text: "Intuitive website editing with simple design options" },
      { text: "Free domain for 1 year" },
      { text: "Professional email address with 2 GB Inbox" },
      { text: "Includes 10 GB webspace & 10 pages" },
      { text: "Competitor tracking with marketingRadar" },
      { text: "AI Logo Generator" },
    ],
  },
  {
    title: "Plus",
    description: "A powerful editor to customize your website design",
    savePct: "Save 96%",
    oldPrice: "$24",
    price: "1",
    term: "/month",
    subTerm: "with a 1-year term\nThen only $339/month",
    cta: "Add to cart",
    highlighted: true,
    tag: "Bestselling Plan",
    features: [
      { text: "From idea to website in record time with our AI Website Builder", bold: true },
      { text: "Intuitive website editing with advanced design options", bold: true },
      { text: "Free domain for 1 year", bold: true },
      { text: "Professional email address with 12 GB Inbox", bold: true },
      { text: "Includes 50 GB webspace & 200 pages", bold: true },
      { text: "Competitor tracking with marketingRadar", bold: true },
      { text: "AI Logo Generator", bold: true },
      { text: "AI Page Generator", bold: true },
      { text: "AI Text Generator & AI Text Improver", bold: true },
      { text: "Professional design with AI Image Generator & AI Color Palette Generator", bold: true },
      { text: "AI SEO Text Generator", bold: true },
      { text: "AI Image recognition", bold: true },
      { text: "SiteAnalytics", bold: true },
      { text: "Integrated online booking tool", bold: true },
    ],
  },
  {
    title: "Pro",
    description: "The perfect combo of a powerful editor and SEO Optimization Tool",
    savePct: "Save 47%",
    oldPrice: "$32",
    price: "17",
    term: "/month",
    subTerm: "with a 1-year term",
    cta: "Add to cart",
    highlighted: false,
    features: [
      { text: "From idea to website in record time with our AI Website Builder" },
      { text: "Intuitive website editing with advanced design options" },
      { text: "Free domain for 1 year" },
      { text: "Professional email address with active sync on all devices and 50 GB Inbox" },
      { text: "Unlimited webspace & pages" },
      { text: "Competitor tracking with marketingRadar" },
      { text: "AI Logo Generator" },
      { text: "AI Page Generator" },
      { text: "AI Text Generator & AI Text Improver" },
      { text: "Professional design with AI Image Generator & AI Color Palette Generator" },
      { text: "AI SEO Text Generator" },
      { text: "AI Image recognition" },
      { text: "SiteAnalytics Plus" },
      { text: "Integrated online booking tool" },
      { text: "SEO-optimization with rankingCoach Standard" },
    ],
  },
];

function InfoIcon() {
  return (
    <svg className="w-4 h-4 shrink-0 text-gray-400 ml-1 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8h.01M12 11v5" />
    </svg>
  );
}

function CheckIcon({ highlighted }: { highlighted?: boolean }) {
  return (
    <svg
      className={`w-4 h-4 shrink-0 ${highlighted ? "text-[#F5A623]" : "text-[#2B2B7E]"}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">("annual");

  return (
    <section id="pricing" className="py-10 bg-[#f0f2f5]">
      <div className="max-w-4xl mx-auto px-4">

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-6">
          Choose your MyWebsite Now plan
        </h2>

        {/* Feature bullets */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {checkmarks.map((item) => (
            <div key={item} className="flex items-center gap-1.5 text-sm text-gray-700">
              {/* Navy filled circle check */}
              <svg className="w-4 h-4 text-[#2B2B7E]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5l-4-4 1.41-1.41L10 13.67l6.59-6.59L18 8.5l-8 8z" />
              </svg>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Billing toggle — navy active */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center border border-gray-200 rounded overflow-hidden text-sm">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 font-medium transition-colors ${
                billingCycle === "monthly"
                  ? "bg-[#2B2B7E] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              Month-to-month
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2 font-medium transition-colors ${
                billingCycle === "annual"
                  ? "bg-[#2B2B7E] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              12 months term
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gray-200 rounded-sm overflow-hidden">
          {annualPlans.map((plan, i) => (
            <div
              key={i}
              className={`flex flex-col relative ${
                plan.highlighted
                  ? "border-x-2 border-[#2B2B7E] z-10 -mx-px shadow-lg"
                  : "border-r border-gray-200 last:border-r-0"
              }`}
            >
              {/* Tag banner — orange gradient for highlighted */}
              {plan.tag ? (
                <div
                  className="text-white text-xs font-bold text-center py-1.5 tracking-wide"
                  style={{ background: "linear-gradient(90deg, #2B2B7E 0%, #4f52e8 100%)" }}
                >
                  {plan.tag}
                </div>
              ) : (
                <div className="h-7" />
              )}

              {/* Card body */}
              <div className={`p-5 flex flex-col flex-1 ${plan.highlighted ? "bg-[#2B2B7E]" : "bg-white"}`}>

                {/* Plan name + desc */}
                <h3 className={`text-lg font-bold mb-1 ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                  {plan.title}
                </h3>
                <p className={`text-xs mb-4 min-h-[32px] ${plan.highlighted ? "text-blue-200" : "text-gray-500"}`}>
                  {plan.description}
                </p>

                {/* Save badge + old price */}
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-[#F5A623] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">
                    {plan.savePct}
                  </span>
                  <span className="text-xs text-gray-400 line-through">{plan.oldPrice}</span>
                </div>

                {/* Price */}
                <div className="flex items-end gap-0.5 mb-1">
                  <span className={`text-xl font-bold self-start mt-1 ${plan.highlighted ? "text-white" : "text-gray-900"}`}>$</span>
                  <span className={`text-5xl font-extrabold leading-none ${plan.highlighted ? "text-white" : "text-gray-900"}`}>{plan.price}</span>
                  <span className={`text-sm mb-1 ${plan.highlighted ? "text-blue-200" : "text-gray-500"}`}>{plan.term}</span>
                </div>

                {/* Sub-term */}
                <p className={`text-[11px] mb-4 whitespace-pre-line ${plan.highlighted ? "text-blue-200" : "text-gray-500"}`}>
                  {plan.subTerm}
                </p>

                {/* CTA button */}
                <button className={`w-full py-2.5 rounded-md font-semibold text-sm mb-4 transition-all duration-200 border ${
                  plan.highlighted
                    ? "bg-violet-600 border-violet-600 text-white hover:bg-transparent hover:text-violet-600"
                    : "bg-transparent border-violet-600 text-violet-600 hover:bg-violet-600 hover:text-white"
                }`}>
                  {plan.cta}
                </button>

                {/* Dropdown */}
                <div className="relative mb-5">
                  <select className={`w-full border rounded-sm text-xs py-2 px-3 appearance-none pr-8 cursor-pointer focus:outline-none ${
                    plan.highlighted ? "border-[#3d3da0] bg-[#1e1e6a] text-white" : "border-gray-300 bg-white text-gray-700"
                  }`}>
                    <option>Easy website builder</option>
                  </select>
                  <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* Divider */}
                <hr className={`mb-4 ${plan.highlighted ? "border-[#3d3da0]" : "border-gray-200"}`} />

                {/* Features */}
                <ul className="space-y-2.5">
                  {plan.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckIcon highlighted={plan.highlighted} />
                      <span className={`text-xs leading-snug flex-1 ${
                        f.bold
                          ? "font-semibold text-white"
                          : plan.highlighted
                          ? "text-blue-200"
                          : "text-gray-600"
                      }`}>
                        {f.text}
                      </span>
                      <InfoIcon />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-6">
          State and local taxes will apply.{" "}
          <Link href="#" className="underline text-gray-600">Click here</Link>{" "}
          for our General Terms and Conditions.
        </p>

        {/* Show all features — navy */}
        <div className="flex justify-center mt-5">
          <button className="border border-violet-600 text-violet-600 hover:bg-violet-600 hover:text-white text-sm font-semibold px-8 py-2.5 rounded-md transition-all duration-200">
            Show all features
          </button>
        </div>
      </div>
    </section>
  );
}