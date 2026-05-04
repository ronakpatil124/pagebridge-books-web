import React from "react";
import { SectionTitle } from "../atoms/SectionTitle";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "PageBridge has been our primary supplier for over 2 years. Their Amazon FBA prep service is a lifesaver, allowing us to scale our inventory without worrying about logistics.",
    author: "Sarah Jenkins",
    role: "Amazon FBA Seller (Top Rated)",
    rating: 5,
  },
  {
    quote: "As a small independent bookshop owner, finding reliable wholesale partners is tough. PageBridge offers competitive prices even for smaller bulk orders, which helped us grow.",
    author: "David Chen",
    role: "Owner, The Reading Nook",
    rating: 5,
  },
  {
    quote: "The genre diversity in their catalogue is unmatched. We manage to keep our Flipkart store stocked with the latest business and educational titles with zero downtime.",
    author: "Priya Sharma",
    role: "Flipkart Gold Vendor",
    rating: 4,
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle subtitle="Success Stories">What Our Partners Say</SectionTitle>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative">
              <Quote className="absolute top-6 right-8 text-brand-gold/20" size={60} />
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-brand-gold fill-brand-gold" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 relative z-10 leading-relaxed">
                "{t.quote}"
              </p>
              <div>
                <h4 className="font-bold text-brand-blue">{t.author}</h4>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
