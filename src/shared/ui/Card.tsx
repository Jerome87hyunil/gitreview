import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  selected?: boolean;
}

export function Card({ children, className = "", onClick, selected = false }: CardProps) {
  return (
    <div
      className={`bg-white rounded-lg border ${selected ? "border-gray-900 ring-2 ring-gray-900" : "border-gray-200"} p-4 ${onClick ? "cursor-pointer hover:border-gray-400 transition-colors" : ""} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
