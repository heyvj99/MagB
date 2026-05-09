import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

// ── Variant & Size Definitions ────────────────────────────────────────────────
//
//   SHADCN VARIANTS (internal UI components — keep these unchanged)
//   ├── default       Blue primary — used by shadcn dialogs, popovers, forms
//   ├── outline       Bordered — secondary actions in shadcn components
//   ├── secondary     Muted fill — tertiary actions
//   ├── ghost         Transparent hover — nav items, toolbars
//   ├── destructive   Red — delete / irreversible actions
//   └── link          Inline text link — underline on hover
//
//   MAGB PORTFOLIO VARIANTS (portfolio sections, CTAs, case study links)
//   ├── magb-primary    Ink fill → signal blue on hover, pill shape
//   ├── magb-secondary  Ink border → signal border+text on hover, pill shape
//   └── magb-ghost      Text only, animated underline on hover, pill padding
//
//   SIZES
//   ├── Shadcn sizes:  xs | sm | default | lg | icon | icon-xs | icon-sm | icon-lg
//   └── MagB pill sizes (padding-based, no fixed height):
//       ├── pill-sm    Compact — nav CTA, inline CTAs          (12px × 24px)
//       ├── pill-md    Standard — section CTAs                  (14px × 28px)  ← default for magb
//       └── pill-lg    Large — hero and footer CTAs             (16px × 36px)
//
const buttonVariants = cva(
  // Base: shared across all variants — layout, focus ring, disabled, SVG sizing
  'group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4',
  {
    variants: {
      variant: {
        // ── Shadcn variants ─────────────────────────────────────────────────
        default:
          'bg-primary text-primary-foreground [a]:hover:bg-primary/80',
        outline:
          'border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',
        ghost:
          'hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50',
        destructive:
          'bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40',
        link:
          'text-primary underline-offset-4 hover:underline',

        // ── MagB portfolio variants ─────────────────────────────────────────
        // Pill shape (rounded-full overrides the base rounded-lg via tailwind-merge).
        // Active press scales down slightly for tactile feedback.

        // Ink-filled, paper text → signal blue on hover
        'magb-primary':
          'rounded-full bg-ink text-paper border-transparent hover:bg-signal active:scale-[0.97] active:translate-y-0',

        // Transparent with ink border → signal border + text on hover
        'magb-secondary':
          'rounded-full bg-transparent text-ink border border-ink hover:border-signal hover:text-signal active:scale-[0.97] active:translate-y-0',

        // Text only — animated underline via ::after pseudo-element via after: utilities
        // The underline grows from left on hover.
        'magb-ghost':
          'rounded-full bg-transparent text-ink border-transparent relative after:absolute after:bottom-3 after:left-5 after:right-5 after:h-px after:bg-signal after:scale-x-0 after:origin-left after:transition-transform after:duration-150 hover:after:scale-x-100 active:scale-[0.97] active:translate-y-0',
      },

      size: {
        // ── Shadcn sizes (fixed height) ─────────────────────────────────────
        default: 'h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        xs:      'h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*=\'size-\'])]:size-3',
        sm:      'h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*=\'size-\'])]:size-3.5',
        lg:      'h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        icon:    'size-8',
        'icon-xs': 'size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*=\'size-\'])]:size-3',
        'icon-sm': 'size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg',
        'icon-lg': 'size-9',

        // ── MagB pill sizes (padding-based, no fixed height) ─────────────────
        // Used with magb-primary / magb-secondary / magb-ghost variants.
        // Heights are set naturally by line-height + padding.

        // Compact — nav CTA, inline actions, small cards
        'pill-sm': 'py-3 px-6 text-[14px] font-medium leading-none',

        // Standard — section-level CTAs, card links
        'pill-md': 'py-3.5 px-7 text-[15px] font-medium leading-none',

        // Large — hero headline CTAs, footer contact buttons
        'pill-lg': 'py-4 px-9 text-[16px] font-medium leading-none',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

// ── Component ─────────────────────────────────────────────────────────────────

function Button({
  className,
  variant = 'default',
  size = 'default',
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
