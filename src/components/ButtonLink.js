const variants = {
  primary: "bg-mint text-mint-ink hover:bg-mint-light",
  secondary:
    "border border-line-strong text-heading hover:border-line-hover hover:bg-surface-hover hover:text-mint",
};

export function ButtonLink({ variant = "secondary", children, ...props }) {
  return (
    <a
      className={`inline-flex min-h-[44px] items-center rounded-[10px] px-5 font-medium transition-colors ${variants[variant]}`}
      {...props}
    >
      {children}
    </a>
  );
}
