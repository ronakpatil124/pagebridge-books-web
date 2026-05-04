"use client";

import React from "react";
import { SectionTitle } from "../atoms/SectionTitle";
import { Button } from "../atoms/Button";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const ContactForm: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-brand-blue rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Contact Info */}
          <div className="lg:w-2/5 p-12 lg:p-16 bg-brand-blue text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-serif mb-6">Partner with Us</h3>
              <p className="text-white/70 mb-12 leading-relaxed">
                Ready to bridge the gap between publishers and your retail platform? 
                Send us an inquiry and our team will get back to you within 24 hours.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail size={20} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-widest">Email</p>
                    <p className="font-medium">partners@pagebridge.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone size={20} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-widest">Phone</p>
                    <p className="font-medium">+1 (800) BOOK-B2B</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <MapPin size={20} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 uppercase tracking-widest">Headquarters</p>
                    <p className="font-medium">123 Logistics Way, Booktown, BK 56789</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-12 border-t border-white/10 hidden lg:block">
              <p className="text-sm italic text-white/40">
                "Connecting publishers to platforms, one bridge at a time."
              </p>
            </div>
          </div>
          
          {/* Form */}
          <div className="lg:w-3/5 p-12 lg:p-16 bg-gray-50">
            <form 
              className="space-y-6" 
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your inquiry has been sent successfully. Our team will contact you shortly.");
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Business Type</label>
                  <select className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all appearance-none bg-white">
                    <option>Amazon FBA Seller</option>
                    <option>Flipkart Vendor</option>
                    <option>Physical Book Shop</option>
                    <option>Independent E-commerce</option>
                    <option>Other Marketplace</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@business.com"
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your wholesale needs..."
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all resize-none"
                ></textarea>
              </div>
              
              <Button className="w-full py-5 text-lg" variant="secondary">
                <Send className="mr-2" size={20} />
                Send Inquiry
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
