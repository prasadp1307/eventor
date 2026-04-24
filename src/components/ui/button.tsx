import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-500/30 font-semibold",
        destructive: "bg-red-500 text-white hover:bg-red-600 shadow-sm",
        outline: "border border-brand-200 bg-transparent hover:bg-brand-50 text-brand-700 dark:border-brand-800 dark:text-brand-300 dark:hover:bg-brand-950/50",
        secondary: "bg-brand-100 text-brand-900 hover:bg-brand-200 dark:bg-brand-900 dark:text-brand-50 hover:dark:bg-brand-800",
        ghost: "hover:bg-brand-100 hover:text-brand-900 dark:hover:bg-brand-900 dark:hover:text-brand-50",
        link: "text-brand-600 underline-offset-4 hover:underline dark:text-brand-400",
        glass: "glass-panel text-brand-700 dark:text-brand-300 hover:bg-white/40 dark:hover:bg-black/40",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
