"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../atoms/Button";
import { motion } from "framer-motion";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gray-50">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-gold/5 rounded-full blur-3xl -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-brand-blue/5 rounded-full blur-3xl -ml-20 -mb-20" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-4 leading-tight">
              PageBridge Books
            </h1>
            <p className="text-xl md:text-2xl italic text-brand-gold font-medium mb-6">
              Your Wholesale Book Partner — From Publisher to Platform
            </p>
            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              We connect book wholesalers with retail book shops, e-commerce sellers, 
              Amazon FBA & Flipkart vendors, and more. Elevate your inventory with 
              premium titles and seamless fulfillment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link href="#catalogue">
                <Button size="lg" variant="primary" as="span">
                  Browse Catalogue
                </Button>
              </Link>
              <Link href="#contact">
                <Button size="lg" variant="outline" as="span">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right Image Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative w-full max-w-2xl"
          >
            {/* Creative Abstract Shapes Beneath Image */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-brand-gold rounded-2xl z-0" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-brand-blue/10 rounded-full z-0" />
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl z-10 aspect-[4/3]">
              <Image
                src="/hero-image.png"
                alt="PageBridge Books Logistics"
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Floating Info Card */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -bottom-10 -left-10 glass p-6 rounded-xl shadow-lg hidden md:block z-20 max-w-[200px]"
            >
              <p className="text-brand-blue font-bold text-lg">50,000+</p>
              <p className="text-xs text-gray-600 uppercase tracking-wider">Titles Available</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
