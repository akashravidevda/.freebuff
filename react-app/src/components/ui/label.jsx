import * as React from "react";
import { cn } from "@/lib/utils";

const Label = React.forwardRef(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn("text-[0.8125rem] font-bold text-[var(--ws-ink,#281a11)]", className)}
    {...props}
  />
));
Label.displayName = "Label";

export { Label };
