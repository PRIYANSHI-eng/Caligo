"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";

export function HeroImage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springX = useSpring(mouseX, { stiffness: 40, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 25 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const x = useTransform(springX, [-1, 1], [-25, 25]);
  const y = useTransform(springY, [-1, 1], [-25, 25]);

  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden">
      <motion.div
        style={{ x, y }}
        className="w-[110%] h-[110%] min-h-screen absolute -top-[5%] -left-[5%]"
      >
        <Image
          src="/hero.png"
          alt="Premium Atmospheric Background"
          fill
          unoptimized
          className="object-cover animate-pulse-slow mix-blend-lighten opacity-80"
          priority
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-bl from-accent/20 to-transparent mix-blend-overlay pointer-events-none" />
    </div>
  );
}
