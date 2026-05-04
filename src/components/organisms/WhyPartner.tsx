import React from "react";
import { SectionTitle } from "../atoms/SectionTitle";
import { CheckCircle2, DollarSign, Book, Truck, Headset, Layers } from "lucide-react";

const benefits = [
  {
    title: "Competitive Pricing",
    description: "Industry-leading wholesale margins designed to maximize your retail profitability.",
    icon: DollarSign,
  },
  {
    title: "Wide Genre Catalogue",
    description: "Access to thousands of titles across Fiction, Business, Education, and more.",
    icon: Book,
  },
  {
    title: "Fast Fulfillment",
    description: "Our optimized logistics network ensures your orders reach you or your customers quickly.",
    icon: Truck,
  },
  {
    title: "Dedicated Support",
    description: "A personal account manager to help you with selection, ordering, and growth.",
    icon: Headset,
  },
  {
    title: "Multi-Platform Ready",
    description: "Compatible with Amazon FBA, Flipkart, and your own e-commerce storefront.",
    icon: Layers,
  },
];

export const WhyPartner: React.FC = () => {
  return (
    <section id="sell-with-us" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
            <SectionTitle subtitle="The Advantage" align="left">
              Why Partner With PageBridge Books?
            </SectionTitle>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We don't just supply books; we empower your business. Our ecosystem is built to handle 
              the complexities of wholesale distribution so you can focus on scaling your sales.
            </p>
            <div className="space-y-4">
              {["Over 15 years of industry experience", "Direct relationships with top publishers", "Advanced inventory tracking systems"].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-brand-gold" size={24} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className={`p-6 rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 ${index === 4 ? 'sm:col-span-2' : ''}`}
              >
                <div className="mb-4 text-brand-blue">
                  <benefit.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-brand-blue">{benefit.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
