import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef(({ className, type = "text", ...props }, ref) => (
  <input
    type={type}
    ref={ref}
    className={cn(
      "block w-full min-h-[46px] rounded-[10px] border border-[#c7a98d] bg-[#fffaf2] px-2.5 py-2 text-base leading-tight text-[var(--ws-ink,#281a11)] placeholder:text-[#765e50] placeholder:opacity-100 focus-visible:outline-3 focus-visible:outline-[#a5320a] focus-visible:outline-offset-2",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
