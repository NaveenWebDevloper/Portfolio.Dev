import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  projectUrl: string;
}

interface AllProjectsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const allProjects: Project[] = [
  {
    id: 1,
    title: "Patents Planet",
    category: "UX/UI Design",
    imageUrl: "/projects/patents-planet.png",
    projectUrl: "https://patentsplanet.com/",
  },
  {
    id: 2,
    title: "Sundown Studio",
    category: "Front-End Dev",
    imageUrl: "/projects/sundown-studio.png",
    projectUrl: "https://sundown-studio-clone-gamma.vercel.app/",
  },
  {
    id: 3,
    title: "Lazarev. Agency",
    category: "UX/UI Design",
    imageUrl: "/projects/lazarev.png",
    projectUrl: "https://laza-rev-alpha.vercel.app/",
  },
  {
    id: 4,
    title: "CropPlan Platform",
    category: "Fullstack Web App",
    imageUrl: "/projects/cropplan.png",
    projectUrl: "https://demand-based-crop-planning-system-3zqb.onrender.com",
  },
  {
    id: 5,
    title: "Spotify Core Backend",
    category: "Backend Architecture",
    imageUrl: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=800&q=80",
    projectUrl: "https://github.com/NaveenWebDevloper/SpotifyBackend",
  },
  {
    id: 6,
    title: "TheDevDale Studio",
    category: "Front-End Dev",
    imageUrl: "/projects/thedevdale.png",
    projectUrl: "https://www.thedevdale.com/",
  },
];

const categories = ["All", "UX/UI Design", "Front-End Dev", "Fullstack Web App", "Backend Architecture"];

export const AllProjectsOverlay: React.FC<AllProjectsOverlayProps> = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeLightboxItem, setActiveLightboxItem] = useState<Project | null>(null);

  // Manage body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeLightboxItem) {
          setActiveLightboxItem(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, activeLightboxItem]);

  const filteredProjects = selectedCategory === "All"
    ? allProjects
    : allProjects.filter((project) => project.category === selectedCategory);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] bg-bg overflow-y-auto"
          >
            {/* Halftone Overlay on background */}
            <div className="absolute inset-0 halftone-overlay opacity-[0.04] pointer-events-none z-0" />

            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 py-20 relative z-10 flex flex-col min-h-screen">
              
              {/* Header bar */}
              <div className="flex justify-between items-center mb-16 md:mb-24">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-px bg-stroke" />
                    <span className="text-xs text-muted uppercase tracking-[0.3em] font-medium">
                      Archive
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-light text-text-primary tracking-tight">
                    All <span className="font-display italic font-semibold">Works</span>
                  </h2>
                </div>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="group relative inline-flex items-center justify-center rounded-full text-xs uppercase tracking-widest font-semibold transition-transform duration-300 hover:scale-105"
                >
                  <span className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
                  <span className="relative flex items-center justify-center w-12 h-12 bg-bg border border-stroke rounded-full text-text-primary group-hover:border-transparent transition-all text-lg">
                    &times;
                  </span>
                </button>
              </div>

              {/* Categories / Filters bar */}
              <div className="flex flex-wrap gap-2 md:gap-3 mb-12 border-b border-stroke/50 pb-6">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`text-xs uppercase tracking-wider rounded-full px-4 py-2 transition-all duration-300 ${
                      selectedCategory === category
                        ? "text-bg bg-text-primary font-semibold"
                        : "text-muted border border-stroke bg-surface/30 hover:text-text-primary hover:border-white/20"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Grid of Projects */}
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 flex-grow"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <motion.div
                      layout
                      key={project.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                      onClick={() => setActiveLightboxItem(project)}
                      className="group relative bg-surface border border-stroke rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
                    >
                      {/* Halftone overlay */}
                      <div className="absolute inset-0 halftone-overlay opacity-20 mix-blend-multiply z-10 pointer-events-none" />

                      {/* Image */}
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Default state bottom label overlay */}
                      <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent z-15 flex flex-col gap-1 transition-opacity duration-300 group-hover:opacity-0">
                        <span className="text-[9px] text-muted uppercase tracking-[0.2em] font-semibold">
                          {project.category}
                        </span>
                        <h4 className="text-lg font-light text-text-primary tracking-tight">
                          {project.title}
                        </h4>
                      </div>

                      {/* Hover action pill overlay */}
                      <div className="absolute inset-0 bg-bg/60 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center z-20">
                        <div
                          className="relative rounded-full p-[1.5px] accent-gradient animate-gradient-shift"
                          style={{ backgroundSize: "200% 200%" }}
                        >
                          <div className="bg-white text-black px-5 py-2 rounded-full flex items-center gap-1.5 shadow-xl font-medium">
                            <span className="text-[10px] uppercase tracking-wider font-bold">View &mdash;</span>
                            <span className="font-display italic text-xs font-semibold">{project.title}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Bottom footer text inside Archive */}
              <div className="mt-20 border-t border-stroke/30 pt-8 text-center text-xs text-muted font-light">
                Archive &bull; Curating select works from 2020 &mdash; 2026.
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox for archive grid */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLightboxItem(null)}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              onClick={() => setActiveLightboxItem(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-surface border border-stroke flex items-center justify-center text-text-primary hover:bg-stroke transition-colors text-lg"
            >
              &times;
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-stroke shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title}
                className="max-w-full max-h-[80vh] object-contain rounded-t-2xl"
              />
              <div className="bg-surface p-4 border-t border-stroke flex justify-between items-center gap-4">
                <div>
                  <span className="text-sm font-semibold tracking-wide text-text-primary block">
                    {activeLightboxItem.title}
                  </span>
                  <span className="text-[10px] text-muted uppercase tracking-wider block mt-0.5">
                    {activeLightboxItem.category}
                  </span>
                </div>
                <a
                  href={activeLightboxItem.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center rounded-full text-xs font-semibold"
                >
                  <span className="absolute -inset-[1px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
                  <span className="relative flex items-center gap-1.5 px-4 py-2 bg-bg border border-stroke rounded-full text-text-primary group-hover:border-transparent transition-all">
                    {activeLightboxItem.id === 5 ? "View GitHub" : "Visit Project"}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs text-muted group-hover:text-text-primary">
                      ↗
                    </span>
                  </span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AllProjectsOverlay;
