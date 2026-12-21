"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { TbArrowRight, TbDownload } from "react-icons/tb";
import Link from "next/link";
import { SocialIcons } from "@/components/ui/SocialIcons";

export const HeroSection = React.memo(function HeroSection() {
  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <section
      id="about"
      className="flex flex-col justify-start relative pt-12 md:pt-16 pb-10"
    >
      {/* Background Gradients */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 opacity-50" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-10 opacity-50" />

      <div className="container mx-auto px-4 xl:px-24 z-10">
        <div className="flex flex-col items-center justify-center gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-4xl text-center"
          >
            <p className="text-primary font-medium mb-4 tracking-wide">
              Hi, I am
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-100 mb-6">
              {portfolioData.name}
            </h1>
            <h2 className="text-2xl md:text-4xl text-slate-400 mb-6 bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent font-semibold">
              {portfolioData.role}
            </h2>

            <p className="text-lg text-slate-400 mb-8 leading-relaxed max-w-2xl mx-auto text-center">
              {portfolioData.about}
            </p>

            <div className="flex flex-col items-center gap-8">
              {/* Social Media Icons */}
              <SocialIcons variant="default" />

              {/* Buttons */}
              <div className="flex flex-row flex-wrap items-center justify-center gap-4">
                <Link
                  href="#projects"
                  onClick={handleScrollToProjects}
                  className="w-42 px-8 py-3 border-2 border-primary text-primary font-bold rounded-full hover:bg-primary/10 transition-all flex items-center justify-center gap-2"
                >
                  Projects <TbArrowRight size={20} />
                </Link>

                <Link
                  href="/Jonathan_Duggan.pdf"
                  target="_blank"
                  className="w-42 px-8 py-3 border-2 border-slate-700 text-slate-300 font-bold rounded-full hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                >
                  Resume <TbDownload size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});
