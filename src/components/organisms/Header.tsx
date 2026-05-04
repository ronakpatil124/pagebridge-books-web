"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { NavLink } from "../molecules/NavLink";
import { Button } from "../atoms/Button";
import { Menu, X, BookOpen } from "lucide-react";

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Catalogue", href: "#catalogue" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Sell With Us", href: "#sell-with-us" },
    { name: "Channels", href: "#channels" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg py-2" : "bg-white/80 backdrop-blur-md py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-brand-blue p-2 rounded-lg">
              <BookOpen className="text-brand-gold h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-serif text-brand-blue leading-tight">
                PageBridge
              </span>
              <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">
                Books
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink key={link.name} href={link.href}>
                {link.name}
              </NavLink>
            ))}
            <Link href="#contact">
              <Button size="sm" variant="secondary" as="span">
                Partner Login
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-blue focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-brand-blue text-lg font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Button className="w-full" variant="secondary">
                Partner Login
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
