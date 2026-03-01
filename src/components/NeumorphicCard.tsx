import React from "react";
import { cn } from "@/lib/utils";

interface NeumorphicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  pressed?: boolean;
  glowOnHover?: boolean;
}

export default function NeumorphicCard({
  children,
  className,
  pressed = false,
  glowOnHover = false,
  ...props
}: NeumorphicCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6 bg-card transition-all duration-300",
        pressed ? "shadow-neu-pressed" : "shadow-neu",
        glowOnHover && "hover:shadow-glow hover:-translate-y-1",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
