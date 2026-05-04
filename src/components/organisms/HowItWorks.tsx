import React from "react";
import { SectionTitle } from "../atoms/SectionTitle";
import { Search, ShoppingBag, TrendingUp } from "lucide-react";

const steps = [
  {
    title: "Browse & Select Titles",
    description: "Explore our extensive catalogue of 50,000+ titles across multiple genres and pick the best for your market.",
    icon: Search,
  },
  {
    title: "Place a Wholesale Order",
    description: "Benefit from competitive bulk pricing and secure payment options with dedicated account management.",
    icon: ShoppingBag,
  },
  {
    title: "Sell Across Your Channels",
    description: "We handle the logistics while you focus on sales across physical stores, Amazon, Flipkart, and more.",
    icon: TrendingUp,
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-brand-blue text-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border-8 border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border-8 border-brand-gold rounded-full" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionTitle subtitle="Simple Process" light>How It Works</SectionTitle>
        
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mt-16">
          {steps.map((step, index) => (
            <div key={index} className="flex-1 relative">
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 border-t-2 border-dashed border-white/20 z-0" />
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-8 shadow-2xl group hover:scale-110 transition-transform duration-300">
                  <step.icon size={40} className="text-brand-blue" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center text-white font-bold border-4 border-brand-blue">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 font-serif">{step.title}</h3>
                <p className="text-white/80 max-w-xs mx-auto leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
