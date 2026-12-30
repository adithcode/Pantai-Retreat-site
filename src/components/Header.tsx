"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/villa";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "The Villa", href: "/#estate" },
    { name: "Amenities", href: "/#amenities" },
    { name: "Occasions", href: "/#occasions" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/contact" },
  ];
  const whatsAppUrl = whatsappLink();

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-40 min-h-[64px] flex items-center glass-navbar py-3 border-b border-sand-200/50 shadow-luxury"
      >
        <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
          {/* Logo Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 group cursor-pointer"
            aria-label="Pantai Retreat Villa home"
          >
            <img
              src="/thc-logo.png"
              alt="THC Group Logo"
              className="h-8 w-auto object-contain"
            />
            <span className="hidden sm:inline-block font-serif text-xs md:text-sm tracking-[0.2em] font-light text-ocean-900 transition-colors border-l border-sand-300 pl-3">
              PANTAI RETREAT VILLA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs font-semibold tracking-widest uppercase text-ocean-600 dark:text-sand-300 hover:text-gold-500 dark:hover:text-gold-400 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba59] text-white text-[10px] md:text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              Book Now
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-ocean-900 dark:text-sand-50 bg-sand-100/50 dark:bg-ocean-900/40 hover:bg-sand-200 dark:hover:bg-ocean-900 transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Backdrop & Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[64px] bg-white dark:bg-ocean-950 border-b border-sand-200 dark:border-ocean-900 z-30 shadow-luxury-lg md:hidden glass-light dark:glass-dark"
          >
            <nav className="flex flex-col p-6 gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium tracking-wider text-ocean-800 dark:text-sand-200 hover:text-gold-500 py-1 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors mt-2 text-sm uppercase tracking-wider"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Book via WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
