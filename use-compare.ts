import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(
        "focus-ring flex h-11 w-full rounded-xl border border-line bg-base px-4 text-sm text-ink placeholder:text-ink-soft",
        className
      )}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
