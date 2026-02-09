"use client";

interface ComplianceGaugeProps {
  rate: number; // 0-100
}

const RATE_COLORS = {
  high: { stroke: "#22c55e", bg: "#dcfce7", text: "text-green-600" },
  medium: { stroke: "#eab308", bg: "#fef9c3", text: "text-yellow-600" },
  low: { stroke: "#ef4444", bg: "#fee2e2", text: "text-red-600" },
} as const;

function getRateColor(rate: number) {
  if (rate >= 80) return RATE_COLORS.high;
  if (rate >= 50) return RATE_COLORS.medium;
  return RATE_COLORS.low;
}

export function ComplianceGauge({ rate }: ComplianceGaugeProps) {
  const color = getRateColor(rate);
  const circumference = 2 * Math.PI * 45; // radius=45
  const offset = circumference - (rate / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={color.stroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-2xl font-bold ${color.text}`}>{rate}%</span>
        </div>
      </div>
    </div>
  );
}
