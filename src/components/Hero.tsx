"use client";

import { motion } from "framer-motion";
import { Coffee, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[#FDFBF7] z-0" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#f5ebe1] rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/3 z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#fcf0f0] rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/4 z-0 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="flex flex-col gap-6 lg:pr-12 mt-12 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-3 text-[#5c4033] font-medium tracking-wider text-sm uppercase"
          >
            <span className="w-10 h-[1px] bg-[#5c4033] inline-block"></span>
            Patisserie & Cafe
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-serif text-[#2c2c2c] leading-[1.1]"
          >
            Elegance <br />
            <span className="italic text-[#8c6b5d]">&</span> Old-World Charm
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-[#646464] text-lg md:text-xl leading-relaxed max-w-[500px]"
          >
            Discover artisanal Italian delicacies, fresh in-house bakery, and
            our signature customized coffee in the heart of Navi Mumbai.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 mt-4"
          >
            <Button className="bg-[#5c4033] hover:bg-[#4a332a] text-white px-8 py-6 rounded-full text-lg transition-transform hover:scale-105 duration-300">
              Explore Our Menu
            </Button>
            <Button
              variant="outline"
              className="border-[#5c4033] text-[#5c4033] hover:bg-[#f5ebe1] px-8 py-6 rounded-full text-lg group"
            >
              Order Online
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-8 flex items-center gap-4 text-sm text-[#8c6b5d]"
          >
            <div className="flex -space-x-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-[#FDFBF7] bg-[#f5ebe1] overflow-hidden"
                >
                  <img
                    src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}&backgroundColor=d1d4f9,ffdfbf,ffd5dc`}
                    alt="Customer"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="font-medium text-[#2c2c2c] mt-0.5">
                Highly rated on Swiggy & Zomato
              </span>
            </div>
          </motion.div>
        </div>

        {/* Hero Cards Grid (Images) */}
        <div className="relative h-[450px] md:h-[500px] lg:h-[600px] w-full mt-12 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="absolute top-0 lg:top-10 right-0 w-[260px] md:w-[300px] lg:w-[350px] h-[320px] md:h-[380px] lg:h-[450px] rounded-3xl overflow-hidden shadow-2xl z-20 border-8 border-white"
          >
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80"
              alt="Cafe Interior"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100, x: -50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 1, delay: 0.2, type: "spring" }}
            className="absolute bottom-0 lg:bottom-10 left-0 w-[180px] md:w-[240px] lg:w-[280px] h-[220px] md:h-[280px] lg:h-[320px] rounded-3xl overflow-hidden shadow-xl z-30 border-8 border-white"
          >
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80"
              alt="Artisanal Pastries"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: "spring", bounce: 0.5 }}
            className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/4 md:-translate-x-1/2 z-40 bg-white/90 backdrop-blur-md rounded-2xl p-3 md:p-4 shadow-xl border border-white/50 flex items-center gap-3 md:gap-4 scale-75 md:scale-100 origin-left"
          >
            <div className="bg-[#f5ebe1] p-2 md:p-3 rounded-full text-[#5c4033]">
              <Coffee size={24} />
            </div>
            <div>
              <p className="font-serif font-bold text-sm md:text-base text-[#2c2c2c]">
                Fresh Daily
              </p>
              <p className="text-xs md:text-sm text-[#8c6b5d]">
                In-house Bakery
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
