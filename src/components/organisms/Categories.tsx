import React from "react";
import Link from "next/link";
import { SectionTitle } from "../atoms/SectionTitle";
import { Button } from "../atoms/Button";
import { Briefcase, GraduationCap, BookText, Baby, Heart, School } from "lucide-react";

const categories = [
  { name: "Business", icon: Briefcase, color: "bg-blue-50 text-blue-600", count: "12k+ Titles" },
  { name: "Education", icon: GraduationCap, color: "bg-amber-50 text-amber-600", count: "8k+ Titles" },
  { name: "Fiction", icon: BookText, color: "bg-purple-50 text-purple-600", count: "15k+ Titles" },
  { name: "Children's", icon: Baby, color: "bg-green-50 text-green-600", count: "5k+ Titles" },
  { name: "Self-Help", icon: Heart, color: "bg-rose-50 text-rose-600", count: "7k+ Titles" },
  { name: "Academic", icon: School, color: "bg-cyan-50 text-cyan-600", count: "10k+ Titles" },
];

export const Categories: React.FC = () => {
  return (
    <section id="catalogue" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle subtitle="Bulk Collections">Featured Categories</SectionTitle>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {categories.map((cat, index) => (
            <div 
              key={index}
              className="group cursor-pointer"
            >
              <div className={`aspect-square rounded-3xl ${cat.color} flex flex-col items-center justify-center p-6 transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-2 border border-transparent group-hover:border-white`}>
                <cat.icon size={48} className="mb-4" />
                <h3 className="text-lg font-bold text-gray-900 text-center">{cat.name}</h3>
                <p className="text-xs opacity-70 mt-1 font-medium">{cat.count}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-brand-blue rounded-[2rem] p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold opacity-10 rounded-full blur-3xl -mr-32 -mt-32" />
          <h3 className="text-3xl font-serif mb-4">Can't find a specific genre?</h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Our catalogue is constantly expanding. Contact our procurement team for specialized bulk orders or rare collections.
          </p>
          <Link href="#contact">
            <Button variant="secondary" as="span" className="rounded-full px-8 py-3 font-bold">
              Request Custom Catalogue
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
