import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Hls from "hls.js";

const socialLinks = [
  { name: "LinkedIn", url: "https://linkedin.com" },
  { name: "GitHub", url: "https://github.com/NaveenWebDevloper" },
];

export const Footer: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Initialize inverted HLS Video background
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

  // GSAP Infinite scrolling marquee
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const tween = gsap.to(marquee, {
      xPercent: -50,
      ease: "none",
      duration: 35,
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, []);

  const marqueeText = "BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • BUILDING THE FUTURE • ";

  return (
    <footer
      id="contact"
      className="relative bg-bg pt-20 md:pt-32 pb-8 md:pb-12 select-none overflow-hidden"
    >
      {/* Background flipped video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 opacity-40 scale-y-[-1]"
        />
        {/* Dark overlay & top fade */}
        <div className="absolute inset-0 bg-black/75 z-10" />
        <div className="absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-bg to-transparent z-10" />
      </div>

      {/* Marquee Container */}
      <div className="relative z-20 w-full overflow-hidden border-y border-stroke/30 py-6 md:py-8 bg-black/25 backdrop-blur-xs">
        <div className="whitespace-nowrap flex">
          <div
            ref={marqueeRef}
            className="inline-block text-[4vw] md:text-[3vw] font-display italic font-extrabold tracking-[0.2em] text-text-primary/10 uppercase"
            style={{ willChange: "transform" }}
          >
            {marqueeText + marqueeText}
          </div>
        </div>
      </div>

      {/* Main Footer Container */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 mt-20 md:mt-32">
        <div className="flex flex-col items-center text-center">
          {/* Eyebrow */}
          <span className="text-[10px] text-muted uppercase tracking-[0.3em] font-semibold mb-6">
            Get in touch
          </span>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-text-primary tracking-tight max-w-2xl mb-10 leading-tight">
            Have a project in mind? <br />
            Let's build something <span className="font-display italic font-semibold">extraordinary</span>.
          </h2>

          {/* Email button with gradient hover border */}
          <a
            href="mailto:naveenwebdev14@gmail.com"
            className="group relative inline-flex items-center justify-center rounded-full text-lg sm:text-2xl md:text-3xl font-display italic tracking-tight font-semibold transition-transform duration-300 hover:scale-105"
          >
            <span
              className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift"
              style={{ backgroundSize: "200% 200%" }}
            />
            <span className="relative flex items-center gap-2 px-8 py-4 sm:px-12 sm:py-5 bg-surface border border-stroke rounded-full text-text-primary group-hover:border-transparent transition-all">
              naveenwebdev14@gmail.com
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-base sm:text-lg text-muted group-hover:text-text-primary">
                ↗
              </span>
            </span>
          </a>
        </div>

        {/* Footer Bottom Bar */}
        <div className="border-t border-stroke/50 pt-8 mt-24 md:mt-36 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted font-light">
          {/* Left: copyright */}
          <div>
            &copy; {new Date().getFullYear()} Michael Smith. Made with care.
          </div>

          {/* Center: availability pulsing dot */}
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface/40 border border-stroke/40">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] text-muted tracking-wider uppercase font-semibold">
              Available for projects
            </span>
          </div>

          {/* Right: socials */}
          <div className="flex gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors duration-200"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
