"use client";

import React, { useState } from "react";

import { Project } from "@/data/portfolio";
import { motion } from "framer-motion";
import {
  TbBrandGithub,
  TbChevronLeft,
  TbChevronRight,
  TbExternalLink,
} from "react-icons/tb";
import Link from "next/link";
import Image from "next/image";

export const ProjectCard = React.memo(function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const images = project.images?.length ? project.images : [project.thumbnail];
  const [activeImage, setActiveImage] = useState(0);

  const showPrevious = () => {
    setActiveImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setActiveImage((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-slate-800/30 rounded-2xl overflow-hidden border border-slate-800 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-video w-full overflow-hidden flex-shrink-0 bg-slate-900">
        <motion.div
          key={images[activeImage]}
          initial={{ opacity: 0.45 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0"
        >
          <Image
            src={images[activeImage]}
            alt={`${project.title} - image ${activeImage + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            loading="lazy"
          />
        </motion.div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label={`Previous image for ${project.title}`}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-slate-950/75 text-white border border-white/10 flex items-center justify-center hover:bg-primary transition-colors"
            >
              <TbChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label={`Next image for ${project.title}`}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-slate-950/75 text-white border border-white/10 flex items-center justify-center hover:bg-primary transition-colors"
            >
              <TbChevronRight size={22} />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 rounded-full bg-slate-950/70 px-3 py-2">
              {images.map((image, imageIndex) => (
                <button
                  type="button"
                  key={image}
                  onClick={() => setActiveImage(imageIndex)}
                  aria-label={`Show image ${imageIndex + 1} for ${project.title}`}
                  className={`h-2 rounded-full transition-all ${
                    imageIndex === activeImage
                      ? "w-6 bg-primary"
                      : "w-2 bg-slate-400/70 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm mb-4 line-clamp-6">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4 mt-auto">
          {project.techStack.map((tech, i) => (
            <span
              key={i}
              className="text-xs font-medium text-slate-300 bg-slate-800 px-2 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4">
          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              <TbBrandGithub size={16} /> Code
            </Link>
          )}
          {project.link && (
            <Link
              href={project.link}
              target="_blank"
              className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
            >
              <TbExternalLink size={16} /> Live Demo
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
});
