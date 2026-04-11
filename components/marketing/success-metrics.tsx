"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

const metrics = [
  { label: "Cases Won", value: 2847, suffix: "+", prefix: "" },
  { label: "Total Recovered", value: 2.5, suffix: "B+", prefix: "$" },
  { label: "Success Rate", value: 98, suffix: "%", prefix: "" },
  { label: "Years Experience", value: 35, suffix: "+", prefix: "" },
];

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  inView,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
}) {
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => {
    let formatted;
    if (value >= 1000 && !suffix.includes("B")) {
      formatted = Math.floor(current).toLocaleString();
    } else if (current % 1 !== 0 || suffix.includes("B")) {
      formatted = current.toFixed(1);
    } else {
      formatted = current.toFixed(0);
    }
    return prefix + formatted + suffix;
  });

  useEffect(() => {
    if (inView) {
      spring.set(value);
    }
  }, [inView, spring, value]);

  return <motion.span className="tabular-nums">{display}</motion.span>;
}

export function SuccessMetrics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <section className="bg-secondary/30 py-20 border-y border-border/50" aria-labelledby="metrics-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="metrics-heading" className="sr-only">Our Firm By The Numbers</h2>
        
        <motion.div 
          ref={containerRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {metrics.map((metric) => (
            <motion.div key={metric.label} variants={itemVariants} className="text-center p-6 bg-card rounded-2xl border border-border shadow-sm">
              <div className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-3">
                <AnimatedCounter
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  inView={isInView}
                />
              </div>
              <p className="text-sm font-semibold tracking-wide text-muted-foreground">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
