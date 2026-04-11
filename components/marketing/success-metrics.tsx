"use client";

import { useEffect, useState } from "react";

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
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const displayValue =
    value >= 1000 && !suffix.includes("B")
      ? count.toLocaleString()
      : count % 1 === 0
        ? count.toFixed(0)
        : count.toFixed(1);

  return (
    <span className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

export function SuccessMetrics() {
  return (
    <section
      className="border-y border-border bg-secondary/50"
      aria-labelledby="metrics-heading"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="metrics-heading" className="sr-only">
          Our success metrics
        </h2>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
                <AnimatedCounter
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <p className="mt-2 text-sm font-medium text-muted-foreground sm:text-base">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
