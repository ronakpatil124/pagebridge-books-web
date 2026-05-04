"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, MessageCircle, Send, Briefcase, Globe, ArrowRight } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-brand-blue p-2 rounded-lg">
                <BookOpen className="text-brand-gold h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold font-serif text-white leading-tight">
                  PageBridge
                </span>
                <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">
                  Books
                </span>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-xs">
              Your trusted partner in wholesale book distribution. Connecting global publishers to the world's leading retail platforms.
            </p>
            <div className="flex space-x-4">
              {[MessageCircle, Send, Briefcase, Globe].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-gold transition-colors duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 font-serif">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              {["Home", "Catalogue", "How It Works", "Sell With Us", "Channels", "Contact"].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-brand-gold transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-lg font-bold mb-8 font-serif">Support Hours</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex justify-between">
                <span>Mon — Fri</span>
                <span className="text-white">9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white">10:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-brand-gold font-bold italic">Closed</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-8 font-serif">Stay Updated</h4>
            <p className="text-gray-400 mb-6 text-sm">
              Subscribe to our wholesale newsletter for new arrival alerts and market insights.
            </p>
            <form 
              className="relative" 
              onSubmit={(e) => {
                e.preventDefault();
                alert("Subscription successful! You'll receive our next newsletter shortly.");
              }}
            >
              <input 
                type="email" 
                placeholder="Your work email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-brand-gold transition-all pr-12"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-brand-gold p-2 rounded-lg hover:bg-brand-gold-dark transition-colors">
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6 text-sm text-gray-500">
          <p>© 2024 PageBridge Books. All Rights Reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
