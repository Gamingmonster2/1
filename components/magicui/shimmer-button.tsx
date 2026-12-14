"use client";
import React from "react";
import { cn } from "@/lib/utils";

export interface ShimmerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  className?: string;
  children?: React.ReactNode;
}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      shimmerColor = "#f0d77a",
      shimmerSize = "0.1em",
      shimmerDuration = "2.5s",
      borderRadius = "999px",
      background = "linear-gradient(135deg, #1f6a4a, #123d2c)",
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        style={
          {
            "--spread": "90deg",
            "--shimmer-color": shimmerColor,
            "--radius": borderRadius,
            "--speed": shimmerDuration,
            "--cut": shimmerSize,
            "--bg": background,
          } as React.CSSProperties
        }
        className={cn(
          "group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap px-6 py-3 text-white [background:var(--bg)] [border-radius:var(--radius)]",
          "transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px",
          "shadow-[0_0_0_1px_rgba(212,175,55,0.25),0_10px_30px_rgba(0,0,0,0.25)]",
          className
        )}
        ref={ref}
        {...props}
      >
        <div className={cn("-z-30 blur-[2px]", "absolute inset-0 overflow-visible [container-type:size]")}>
          <div className="absolute inset-0 h-[100cqh] animate-shimmer-slide [aspect-ratio:1] [border-radius:0] [mask:none]">
            <div className="animate-spin-around absolute -inset-full w-auto rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))] [translate:0_0]" />
          </div>
        </div>
        <span className="relative z-10 flex items-center gap-2 font-medium tracking-wide">
          {children}
        </span>
        <div
          className={cn(
            "absolute inset-0 -z-20 [background:var(--bg)] [border-radius:var(--radius)]",
            "shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
          )}
        />
      </button>
    );
  }
);
ShimmerButton.displayName = "ShimmerButton";
