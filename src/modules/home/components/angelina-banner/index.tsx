"use client"

import { Button } from "@medusajs/ui"
import { motion } from "framer-motion"

export default function AngelinaBanner() {
  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
      <img
        src="/angelina-banner.jpg"
        alt="Angelina Scussel"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent" />

      <div className="relative z-10 h-full flex items-center">
        <motion.div
          className="max-w-xl px-8 md:px-16"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-semibold text-[#b89377] mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Angelina Scussel
          </motion.h2>

          <motion.p
            className="text-neutral-700 text-base md:text-lg mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Uma seleção curada para levar o luxo e o conforto da hotelaria
            para dentro do seu lar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Button
              as="a"
              href="/tags/angelina-scussel"
              className="bg-[#b89377] text-white border border-[#b89377] hover:bg-transparent hover:text-[#b89377] rounded-full px-8 py-3 transition-colors"
            >
              Saiba mais
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}