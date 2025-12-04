"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
    variant?: "primary" | "secondary" | "accent" | "alert" | "ghost";
    size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
        const variants = {
            primary: "bg-primary text-white hover:bg-primary/90 shadow-[0_4px_0_0_#6BC3DB]",
            secondary: "bg-secondary text-foreground hover:bg-secondary/90 shadow-[0_4px_0_0_#E6D675]",
            accent: "bg-accent text-white hover:bg-accent/90 shadow-[0_4px_0_0_#DB8B2A]",
            alert: "bg-alert text-white hover:bg-alert/90 shadow-[0_4px_0_0_#DB4545]",
            ghost: "bg-transparent hover:bg-black/5 text-foreground shadow-none",
        };

        const sizes = {
            sm: "px-3 py-1 text-sm rounded-xl",
            md: "px-6 py-3 text-base rounded-2xl",
            lg: "px-8 py-4 text-lg rounded-3xl",
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95, y: 4, boxShadow: "0 0px 0 0 transparent" }}
                className={cn(
                    "font-bold transition-all active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 cursor-pointer",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);
Button.displayName = "Button";
