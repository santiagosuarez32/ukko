"use client";

import { motion, useInView } from "framer-motion";
import type { ImgHTMLAttributes } from "react";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface LiquidRevealProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "onLoad" | "src" | "alt"> {
  src: string;
  alt: string;
  containerClassName?: string;
  delay?: number;
  onComplete?: () => void;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  quality?: number;
  unoptimized?: boolean;
}

export function LiquidReveal({ 
  src, 
  alt, 
  className, 
  containerClassName,
  delay = 0,
  onComplete,
  ...props 
}: LiquidRevealProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10% 0px" });
  const filterId = `liquid-filter-${useId().replace(/:/g, "")}`;
  const { priority, fill, sizes, quality, unoptimized, ...imageProps } = props;

  const shouldAnimate = isLoaded && isInView;

  return (
    <div 
      ref={containerRef} 
      className={cn("relative overflow-hidden", containerClassName)}
    >
      <svg className="absolute w-0 h-0 invisible" aria-hidden="true">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feTurbulence 
                type="fractalNoise" 
                baseFrequency="0.02" 
                numOctaves="3" 
                result="noise" 
              />
              <motion.feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                initial={{ scale: 100 }}
                animate={shouldAnimate ? { scale: 0 } : { scale: 100 }}
                transition={{ 
                  duration: 1.6, 
                  ease: [0.22, 1, 0.36, 1],
                  delay: delay 
                }}
              />
            </filter>
          </defs>
      </svg>
      
      <motion.div
        initial={{ opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }}
        animate={shouldAnimate ? { 
          opacity: 1, 
          scale: 1,
          filter: "blur(0px) brightness(1)"
        } : { opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }}
        transition={{ 
          duration: 1.4, 
          ease: [0.22, 1, 0.36, 1],
          delay: delay
        }}
        style={filterId ? { filter: `url(#${filterId})` } : {}}
        onAnimationComplete={onComplete}
        className="w-full h-full"
      >
        <img
          src={src}
          alt={alt}
          className={cn("transition-none", className)}
          style={{ position: fill ? "absolute" : "relative", inset: fill ? 0 : undefined, width: fill ? "100%" : imageProps.width, height: fill ? "100%" : imageProps.height, objectFit: fill ? "cover" : undefined }}
          loading={priority ? "eager" : imageProps.loading ?? "lazy"}
          fetchPriority={priority ? "high" : imageProps.fetchPriority}
          onLoad={() => setIsLoaded(true)}
          {...imageProps}
        />
      </motion.div>
      
      {/* Fallback for when not loaded or not in view (prevents layout shift if fill is used) */}
      {!isLoaded && <div className="absolute inset-0 bg-white-gray/5 animate-pulse" />}
    </div>
  );
}
