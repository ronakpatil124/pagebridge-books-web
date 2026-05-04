import React from "react";
import { Store, Globe, ShoppingCart, LayoutGrid, Zap } from "lucide-react";
import { SectionTitle } from "../atoms/SectionTitle";

const channels = [
  {
    name: "Physical Book Shops",
    description: "Reliable bulk supply for brick-and-mortar retailers with flexible stocking options.",
    icon: Store,
  },
  {
    name: "E-commerce Websites",
    description: "Seamless API integration and drop-shipping support for independent online stores.",
    icon: Globe,
  },
  {
    name: "Amazon FBA",
    description: "Specialized prep services and direct-to-warehouse shipping for Amazon sellers.",
    icon: ShoppingCart,
  },
  {
    name: "Flipkart Vendors",
    description: "Optimized fulfillment solutions for Flipkart's multi-category marketplace.",
    icon: LayoutGrid,
  },
  {
    name: "Global Marketplaces",
    description: "Expanding your reach to eBay, Walmart, and other international platforms.",
    icon: Zap,
  },
];

export const Channels: React.FC = () => {
  return (
    <section id="channels" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle subtitle="Wide Reach">Selling Channels Supported</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {channels.map((channel, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-6 p-4 bg-white rounded-xl shadow-sm group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300 w-fit">
                <channel.icon size={32} className="text-brand-blue group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-blue group-hover:text-brand-gold transition-colors duration-300">
                {channel.name}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {channel.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
