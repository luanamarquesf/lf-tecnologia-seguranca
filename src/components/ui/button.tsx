import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

export const buttonVariants = cva("button", {
  variants: {
    variant: {
      default: "button-primary",
      outline: "button-outline",
      light: "button-light",
      contact: "button-contact",
      ghost: "button-ghost",
    },
  },
  defaultVariants: { variant: "default" },
});

export function Button({
  asChild,
  variant,
  className,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Element = asChild ? Slot : "button";
  return (
    <Element className={buttonVariants({ variant, className })} {...props} />
  );
}
