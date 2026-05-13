import { motion } from "motion/react";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  className?: string;
  href?: string;
  fullWidth?: boolean;
}

export default function Button({ 
  children, 
  onClick, 
  variant = "primary", 
  className = "", 
  href, 
  fullWidth = false 
}: ButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center px-6 py-3 font-semibold transition-all duration-300 rounded-lg overflow-hidden group " + (fullWidth ? "w-full" : "");
  
  const variants = {
    primary: "bg-primary text-black font-bold shadow-[0_0_20px_rgba(255,196,0,0.3)] hover:bg-primary-dark",
    secondary: "glass text-text hover:bg-white/5",
    outline: "border border-primary/30 text-text font-bold hover:bg-white/5",
    ghost: "text-text hover:bg-white/5"
  };

  const Component = href ? "a" : "button";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={fullWidth ? "w-full" : "inline-block"}
    >
      <Component
        href={href}
        onClick={onClick}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {variant === "primary" && (
          <div className="absolute inset-0 w-1/2 h-full transition-all duration-500 transform skew-x-12 -translate-x-full bg-white/20 group-hover:translate-x-[250%]" />
        )}
        <span className="relative z-10">{children}</span>
      </Component>
    </motion.div>
  );
}
