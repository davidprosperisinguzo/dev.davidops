import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    React.ComponentPropsWithoutRef<typeof Slot> {
  variant?: "default" | "outline" | "ghost" | "secondary" | "teal";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      disabled,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const baseStyles =
      "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

    const variants = {
      default:
        "bg-teal text-on-teal hover:bg-teal/90",
      outline:
        "border border-panel-border bg-transparent hover:bg-teal-wash hover:border-teal-dim hover:text-teal",
      ghost:
        "hover:bg-teal-wash hover:text-teal",
      secondary:
        "border border-panel-border bg-transparent hover:bg-teal-wash hover:border-teal-dim hover:text-teal",
      teal:
        "bg-teal/10 text-teal border border-teal-dim hover:bg-teal-wash hover:border-teal",
    };

    const sizes = {
      default: "h-11 px-5",
      sm: "h-9 px-3 text-xs",
      lg: "h-12 px-6",
      icon: "h-11 w-11",
    };

    return (
      <Comp
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        disabled={disabled}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
