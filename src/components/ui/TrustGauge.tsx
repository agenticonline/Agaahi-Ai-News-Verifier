import { motion } from "motion/react";
import { useMemo } from "react";
import { cn } from "../../lib/utils";

interface TrustGaugeProps {
  score: number;
  size?: number;
  className?: string;
}

export function TrustGauge({ score, size = 120, className }: TrustGaugeProps) {
  const radius = size * 0.4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const gradientClass = useMemo(() => {
    if (score >= 90) return "from-[#10b981] to-[#059669]";
    if (score >= 70) return "from-[#3b82f6] to-[#2563eb]";
    if (score >= 50) return "from-[#f59e0b] to-[#d97706]";
    if (score >= 30) return "from-[#f97316] to-[#ea580c]";
    return "from-[#ef4444] to-[#dc2626]";
  }, [score]);

  return (
    <div className={cn("relative flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="8"
          fill="transparent"
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#trustGradient)"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="trustGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" className="text-current" style={{ stopColor: "var(--tw-gradient-from, currentColor)" }} />
            <stop offset="100%" className="text-current" style={{ stopColor: "var(--tw-gradient-to, currentColor)" }} />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <motion.span
          className="text-2xl font-bold font-sans text-white"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          {score}%
        </motion.span>
      </div>
      {/* Apply the gradient classes to a hidden div to ensure tailwind has them in context for the SVG script if needed, or better, pass hex directly if needed. Using inline style or predefined gradients is safer. */}
      <div className={cn("hidden bg-gradient-to-br", gradientClass)} />
    </div>
  );
}
