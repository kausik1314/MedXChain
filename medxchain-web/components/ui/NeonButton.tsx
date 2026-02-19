import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary";
}

export function NeonButton({ className, variant = "primary", ...props }: NeonButtonProps) {
    return (
        <button
            className={cn(
                "relative px-6 py-3 rounded-lg font-bold transition-all duration-300 overflow-hidden group",
                variant === "primary"
                    ? "bg-primary text-black hover:shadow-[0_0_20px_rgba(0,207,255,0.6)]"
                    : "bg-transparent border border-primary/50 text-white hover:border-primary hover:shadow-[0_0_15px_rgba(0,207,255,0.3)]",
                className
            )}
            {...props}
        >
            <span className="relative z-10">{props.children}</span>
            {variant === "secondary" && (
                <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            )}
        </button>
    );
}
