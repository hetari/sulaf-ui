import { cva } from "class-variance-authority";

// Shared by the two buttons of the field.
const buttonColors = {
  default: "",
  success: "text-success hover:bg-success/10 hover:text-success",
  warning: "text-warning hover:bg-warning/10 hover:text-warning",
  danger: "text-destructive hover:bg-destructive/10 hover:text-destructive",
};

export const phoneInputVariants = cva(
  "group/phone-input has-[[data-slot=phone-input-field]:focus-visible]:border-ring has-[[data-slot=phone-input-field]:focus-visible]:ring-ring/50 has-[[data-slot=phone-input-field]:focus-visible]:ring-3",
  {
    variants: {
      variant: {
        default: "",
        success: "border-success/50 bg-success/5 dark:bg-success/10",
        warning: "border-warning/50 bg-warning/5 dark:bg-warning/10",
        danger: "border-destructive/50 bg-destructive/5 dark:bg-destructive/10",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export const phoneInputFieldVariants = cva(
  "h-9 w-full min-w-0 flex-1 bg-transparent px-3 py-1 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 rtl:text-end md:text-sm",
  {
    variants: {
      variant: {
        default: "",
        success: "text-success",
        warning: "text-warning",
        danger: "text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export const phoneInputCountrySelectVariants = cva(
  "h-9 shrink-0 justify-between gap-2 overflow-hidden rounded-none rounded-s-md bg-transparent px-3 shadow-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
  {
    variants: { variant: buttonColors },
    defaultVariants: { variant: "default" },
  },
);

export const phoneInputClearVariants = cva(
  "rounded-none rounded-e-md bg-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
  {
    variants: { variant: buttonColors },
    defaultVariants: { variant: "default" },
  },
);
