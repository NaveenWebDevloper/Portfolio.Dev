import React, { useEffect, useRef, useState } from "react";
    import { gsap } from "gsap";
    import Hls from "hls.js";

    const roles = ["MERN Stack", "Full-Stack", "Backend", "Frontend"];

    export const Hero: React.FC = () => {
      const videoRef = useRef<HTMLVideoElement>(null);
      const containerRef = useRef<HTMLDivElement>(null);
      const [roleIndex, setRoleIndex] = useState(0);

      // Initialize HLS Video
      useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const src = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";
        let hls: Hls | null = null;

        if (Hls.isSupported()) {
          hls = new Hls({
            maxMaxBufferLength: 10,
          });
          hls.loadSource(src);
          hls.attachMedia(video);
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = src;
        }

        return () => {
          if (hls) {
            hls.destroy();
          }
        };
      }, []);

      // Cycle roles every 2 seconds
      useEffect(() => {
        const interval = setInterval(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2000);
        return () => clearInterval(interval);
      }, []);

      // GSAP Intro animations
      useEffect(() => {
        const ctx = gsap.context(() => {
          const tl = gsap.timeline();

          tl.fromTo(
            ".name-reveal",
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
            0.1
          );

          tl.fromTo(
            ".blur-in",
            { opacity: 0, filter: "blur(10px)", y: 20 },
            {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              duration: 1.0,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.3
          );
        }, containerRef);

        return () => ctx.revert();
      }, []);

      const handleScrollToWork = (e: React.MouseEvent) => {
        e.preventDefault();
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
      };

      const handleScrollToContact = (e: React.MouseEvent) => {
        e.preventDefault();
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      };

      return (
        <section
          id="home"
          ref={containerRef}
          className="relative w-full min-h-screen flex flex-col justify-between items-center bg-bg text-text-primary px-6 md:px-12 py-24 select-none overflow-hidden"
        >
          {/* Background Video element */}
          <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 opacity-75"
            />
            {/* Overlay and bottom fade */}
            <div className="absolute inset-0 bg-black/30 z-10" />
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent z-10" />
          </div>

          {/* Spacer */}
          <div />

          {/* Hero Content */}
          <div className="relative z-20 max-w-4xl text-center flex flex-col items-center mt-12 md:mt-20">
            {/* Eyebrow */}
            <p className="blur-in text-xs font-semibold text-muted uppercase tracking-[0.3em] mb-6">
              COLLECTION '26
            </p>

            {/* Title / Name */}
            <h1 className="name-reveal text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display italic leading-[0.95] tracking-tight text-text-primary mb-6">
              Naveen Vadla
            </h1>

            {/* Role line */}
            <div className="blur-in text-lg sm:text-xl md:text-2xl text-muted font-normal mb-8 h-8 flex items-center justify-center gap-1.5">
              <span>A</span>
              <span
                key={roleIndex}
                className="font-display italic text-text-primary animate-role-fade-in inline-block font-semibold"
              >
                {roles[roleIndex]}
              </span>
              <span>Developer.</span>
            </div>

            {/* Description */}
            <p className="blur-in text-sm md:text-base text-muted max-w-lg mb-10 leading-relaxed font-light">
              Building high-performance full-stack web applications with 3+ years of experience specializing in MongoDB, Express.js, React, Node.js, and clean software architecture.
            </p>

            {/* CTA Buttons */}
            <div className="blur-in flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* Primary button */}
              <a
                href="#work"
                onClick={handleScrollToWork}
                className="group relative inline-flex items-center justify-center rounded-full text-sm font-semibold transition-transform duration-300 hover:scale-105"
              >
                <span className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
                <span className="relative px-7 py-3.5 bg-text-primary text-bg rounded-full group-hover:bg-bg group-hover:text-text-primary transition-all duration-300">
                  See Works
                </span>
              </a>

              {/* Secondary button */}
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="group relative inline-flex items-center justify-center rounded-full text-sm font-semibold transition-transform duration-300 hover:scale-105"
              >
                <span className="absolute -inset-[1.5px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
                <span className="relative px-7 py-3.5 border-2 border-stroke bg-bg text-text-primary rounded-full group-hover:border-transparent group-hover:bg-bg transition-all duration-300">
                  Reach out
                </span>
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="relative z-20 flex flex-col items-center gap-2.5 mt-16 md:mt-24 pointer-events-none">
            <span className="text-[10px] text-muted tracking-[0.25em] font-medium">SCROLL</span>
            <div className="w-[1px] h-10 bg-stroke relative overflow-hidden rounded-full">
              <div className="absolute left-0 top-0 w-full h-1/2 bg-text-primary/70 animate-scroll-down" />
            </div>
          </div>
        </section>
      );
    };

    export default Hero;
