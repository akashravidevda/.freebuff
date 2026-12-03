import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded-full border font-bold w-fit",
  {
    variants: {
      variant: {
        default:
          "border-[#f3ba7d] bg-[#fff0db] px-3.5 py-1.5 text-sm text-[#812405]",
        eyebrow:
          "border-[#dba24e] bg-[#fff0d6] px-2.5 py-1 text-[0.6875rem] font-extrabold tracking-[0.045em] uppercase text-[#6f2913]",
        eyebrowDark:
          "border-[#9c632e] bg-[#2b190f] px-2.5 py-1 text-[0.6875rem] font-extrabold tracking-[0.045em] uppercase text-[#ffd796]",
        step:
          "border-transparent bg-[#fee4c0] px-2 py-0.5 text-xs font-extrabold text-[#742504]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
