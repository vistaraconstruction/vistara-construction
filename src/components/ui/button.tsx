import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] px-6 py-3 text-base leading-tight font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        gold: "bg-gold text-ink hover:bg-gold-light",
        outline: "border border-white/45 text-white hover:border-gold-light hover:text-gold-light",
        ink: "bg-ink text-white hover:bg-[#2b2925]",
      },
    },
    defaultVariants: { variant: "gold" },
  },
);

type Props = React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, ...props }: Props) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}
