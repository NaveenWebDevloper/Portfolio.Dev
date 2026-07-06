import React, { useState } from "react";
import { motion } from "framer-motion";
import AllProjectsOverlay from "./AllProjectsOverlay";

interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  colSpan: string;
  aspectRatio: string;
  projectUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Patents Planet",
    category: "UX/UI Design & Dev",
    imageUrl: "/projects/patents-planet.png",
    colSpan: "md:col-span-7",
    aspectRatio: "aspect-[16/10] md:aspect-[16/10]",
    projectUrl: "https://patentsplanet.com/",
  },
  {
    id: 2,
    title: "Sundown Studio",
    category: "Creative Front-End",
    imageUrl: "/projects/sundown-studio.png",
    colSpan: "md:col-span-5",
    aspectRatio: "aspect-square md:aspect-[4/5]",
    projectUrl: "https://sundown-studio-clone-gamma.vercel.app/",
  },
  {
    id: 3,
    title: "Lazarev. Agency",
    category: "UX/UI Design Agency",
    imageUrl: "/projects/lazarev.png",
    colSpan: "md:col-span-5",
    aspectRatio: "aspect-square md:aspect-[4/5]",
    projectUrl: "https://laza-rev-alpha.vercel.app/",
  },
  {
    id: 4,
    title: "CropPlan Platform",
    category: "Fullstack SaaS Dashboard",
    imageUrl: "/projects/cropplan.png",
    colSpan: "md:col-span-7",
    aspectRatio: "aspect-[16/10] md:aspect-[16/10]",
    projectUrl: "https://demand-based-crop-planning-system-3zqb.onrender.com",
  },
];

export const SelectedWorks: React.FC = () => {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  return (
    <section id="work" className="bg-bg py-20 md:py-32 select-none">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6"
        >
          <div className="max-w-xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
                Selected Work
              </span>
            </div>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary tracking-tight leading-tight mb-4">
              Featured <span className="font-display italic font-semibold">projects</span>
            </h2>

            {/* Subtext */}
            <p className="text-sm md:text-base text-muted max-w-md font-light leading-relaxed">
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>

          {/* Desktop "View all work" Button */}
          <button
            onClick={() => setIsOverlayOpen(true)}
            className="hidden md:inline-flex group relative items-center justify-center rounded-full text-xs uppercase tracking-widest font-semibold transition-transform duration-300 hover:scale-105"
          >
            <span className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
            <span className="relative flex items-center gap-2 px-6 py-3 bg-bg border border-stroke rounded-full text-text-primary group-hover:border-transparent transition-all">
              View all work
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-xs">
                →
              </span>
            </span>
          </button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className={`${project.colSpan} group block relative bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer ${project.aspectRatio}`}
            >
              {/* Halftone dot pattern overlay (rendered behind hover screen but over image) */}
              <div className="absolute inset-0 halftone-overlay opacity-25 mix-blend-multiply z-10 pointer-events-none" />

              {/* Background Image */}
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Dark subtle overlay for card contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 pointer-events-none" />

              {/* Default metadata on card bottom (fades out on hover) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col gap-1 transition-opacity duration-300 group-hover:opacity-0">
                <span className="text-[10px] text-muted uppercase tracking-[0.2em] font-semibold">
                  {project.category}
                </span>
                <h3 className="text-xl md:text-2xl font-light text-text-primary tracking-tight">
                  {project.title}
                </h3>
              </div>

              {/* Hover Screen Overlay */}
              <div className="absolute inset-0 bg-bg/60 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center z-30">
                <div
                  className="relative rounded-full p-[1.5px] accent-gradient animate-gradient-shift"
                  style={{ backgroundSize: "200% 200%" }}
                >
                  <div className="bg-white text-black px-6 py-2.5 rounded-full flex items-center gap-1.5 shadow-xl font-medium">
                    <span className="text-xs uppercase tracking-wider font-bold">Visit &mdash;</span>
                    <span className="font-display italic text-sm font-semibold">{project.title}</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Mobile-only CTA */}
        <div className="flex md:hidden justify-center mt-10">
          <button
            onClick={() => setIsOverlayOpen(true)}
            className="group relative inline-flex items-center justify-center rounded-full text-xs uppercase tracking-widest font-semibold transition-transform duration-300"
          >
            <span className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
            <span className="relative flex items-center gap-2 px-6 py-3 bg-bg border border-stroke rounded-full text-text-primary transition-all">
              View all work
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-xs">
                →
              </span>
            </span>
          </button>
        </div>

      </div>

      {/* Full-screen All Projects Overlay */}
      <AllProjectsOverlay isOpen={isOverlayOpen} onClose={() => setIsOverlayOpen(false)} />
    </section>
  );
};

export default SelectedWorks;
