import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full text-[15px] font-bold leading-tight transition-colors focus-visible:outline-3 focus-visible:outline-[#a5320a] focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-65 cursor-pointer border border-transparent",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--orange)] text-white shadow-[inset_0_1px_0_#ffdbb952] hover:bg-[var(--orange-hover)] hover:text-white",
        outline:
          "border-[#b78a70] bg-[#fffaf5cc] text-[var(--ink)] hover:border-[var(--orange)] hover:bg-[#fff0e0]",
        light:
          "bg-[#fff8f0] text-[var(--ink)] hover:bg-[#ffe2bf]",
        onDark:
          "border-[#ffd8b8] bg-transparent text-white hover:bg-[#742004]",
        ghost:
          "bg-transparent text-[var(--ink)] hover:bg-[#fff0e0]",
      },
      size: {
        default: "min-h-[47px] px-5 py-2.5",
        sm: "min-h-[44px] px-3.5 py-1.5 text-sm",
        lg: "min-h-[50px] px-6 py-3 text-base",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
