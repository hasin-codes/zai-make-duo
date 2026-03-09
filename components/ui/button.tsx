"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-white border-slate-200 text-slate-900 border-b-[3px] hover:bg-slate-50 active:border-b-[1px] active:translate-y-[1px]",
        primary:
          "bg-primary text-primary-foreground border-[oklch(0.6_0.15_145)] border-b-[3px] hover:opacity-90 active:border-b-[1px] active:translate-y-[1px]",
        secondary:
          "bg-secondary text-secondary-foreground border-[oklch(0.55_0.12_250)] border-b-[3px] hover:opacity-90 active:border-b-[1px] active:translate-y-[1px]",
        danger:
          "bg-destructive text-destructive-foreground border-[oklch(0.5_0.22_27)] border-b-[3px] hover:opacity-90 active:border-b-[1px] active:translate-y-[1px]",
        super:
          "bg-super text-super-foreground border-[oklch(0.6_0.18_310)] border-b-[3px] hover:opacity-90 active:border-b-[1px] active:translate-y-[1px]",
        primaryOutline:
          "bg-white border-transparent text-primary hover:bg-slate-50",
        secondaryOutline:
          "bg-white border-transparent text-secondary hover:bg-slate-50",
        dangerOutline:
          "bg-white border-transparent text-destructive hover:bg-slate-50",
        superOutline:
          "bg-white border-transparent text-super hover:bg-slate-50",
        ghost:
          "bg-transparent border-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800",
        locked:
          "bg-slate-200 text-primary-foreground border-slate-300 border-b-[3px] hover:bg-slate-200 active:border-b-[1px] active:translate-y-[1px]",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
        rounded: "rounded-full p-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
