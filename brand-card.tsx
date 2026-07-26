"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site.config";
import { buildWhatsAppLink } from "@/lib/utils";

/** Persistent floating action button so customers can reach Sales from anywhere on the site. */
export function WhatsAppFloatButton() {
  const href = buildWhatsAppLink(siteConfig.whatsappNumber, "Halo, saya ingin bertanya tentang produk di Kartika Catalog.");

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 16 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="focus-ring fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-accent-glow"
      aria-label="Chat via WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </motion.a>
  );
}
