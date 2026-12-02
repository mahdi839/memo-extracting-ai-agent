const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary:
    "bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25 hover:from-indigo-500 hover:to-violet-500 focus-visible:ring-indigo-500/30",
  secondary:
    "border border-zinc-200 bg-white text-zinc-700 shadow-xs hover:bg-zinc-50 hover:text-zinc-900 focus-visible:ring-zinc-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-white",
  danger:
    "bg-red-600 text-white shadow-sm hover:bg-red-500 focus-visible:ring-red-500/30",
  dangerSoft:
    "border border-red-200 bg-white text-red-600 shadow-xs hover:bg-red-50 focus-visible:ring-red-500/20 dark:border-red-500/30 dark:bg-zinc-900 dark:text-red-400 dark:hover:bg-red-500/10",
};

const sizes = {
  md: "h-10 px-4 text-sm",
  sm: "h-8 px-2.5 text-xs",
};

type ButtonStyleOptions = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function buttonStyles({ variant = "primary", size = "md" }: ButtonStyleOptions = {}) {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}
