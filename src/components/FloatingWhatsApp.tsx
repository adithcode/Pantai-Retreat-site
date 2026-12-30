"use client";

import React from "react";
import { motion } from "framer-motion";
import { whatsappLink } from "@/lib/villa";

export default function FloatingWhatsApp() {

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover-lift active:scale-90"
        title="Chat via WhatsApp"
        aria-label="Chat via WhatsApp"
      >
        <img
          src="/whatsapp.svg?v=4"
          alt="WhatsApp logo"
          className="w-full h-full object-contain"
        />
      </a>
    </motion.div>
  );
}
