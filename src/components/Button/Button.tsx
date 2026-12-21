import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { FiArrowRight } from "react-icons/fi";

type ButtonProps = Omit<ComponentProps<typeof Link>, "href" | "children"> & {
  href?: ComponentProps<typeof Link>["href"];
  children: ReactNode;
  variant?: string;
  theme?: string;
  icon?: ReactNode;
  className?: string;
};

export default function Button({
  href = "/",
  children,
  variant = "default",
  theme = "light",
  icon,
  className = "",
  ...props
}: ButtonProps) {
  const isDefaultVariant = variant === "default";
  const resolvedIcon = icon ?? <FiArrowRight aria-hidden="true" />;
  const isDark = theme === "dark";
  const buttonClass =
    "group/button inline-flex w-max items-center gap-1 no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] " +
    (isDark
      ? "focus-visible:outline-base-300"
      : "focus-visible:outline-base-400");
  const labelClass = `relative isolate inline-flex min-h-12 items-center justify-center overflow-hidden rounded-[0.4rem] px-6 transition-colors duration-300 before:absolute before:inset-0 before:z-1 before:translate-y-full before:rounded-[0.4rem] before:transition-transform before:duration-[350ms] before:ease-[cubic-bezier(0.22,1,0.36,1)] before:content-[''] after:absolute after:inset-0 after:z-0 after:scale-100 after:rounded-[0.4rem] after:transition-transform after:duration-[350ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] group-hover/button:before:translate-y-0 group-hover/button:after:scale-90 ${
    isDark
      ? "text-base-500 before:bg-base-300 after:bg-base-100"
      : "text-base-500 before:bg-base-400 after:bg-base-100 group-hover/button:text-base-100"
  } ${variant === "no-icon" ? "px-8" : ""}`;
  const iconClass = `relative isolate inline-flex aspect-square min-h-12 w-12 items-center justify-center overflow-hidden rounded-[0.4rem] text-xl transition-colors duration-300 before:absolute before:inset-0 before:z-1 before:translate-y-full before:rounded-[0.4rem] before:transition-transform before:duration-[350ms] before:ease-[cubic-bezier(0.22,1,0.36,1)] before:content-[''] after:absolute after:inset-0 after:z-0 after:scale-100 after:rounded-[0.4rem] after:transition-transform after:duration-[350ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] group-hover/button:before:translate-y-0 group-hover/button:after:scale-90 ${
    isDark
      ? "text-base-500 before:bg-base-300 after:bg-base-100"
      : "text-base-500 before:bg-base-400 after:bg-base-100 group-hover/button:text-base-100"
  }`;

  return (
    <Link
      href={href}
      className={`${buttonClass} ${className}`.trim()}
      {...props}
    >
      <span className={`button__label ${labelClass}`}>
        <p className="mono sm relative z-2 m-0 font-dm-mono text-[0.8rem] font-medium uppercase">{children}</p>
      </span>

      {isDefaultVariant && <span className={`button__icon ${iconClass}`}><span className="relative z-2">{resolvedIcon}</span></span>}
    </Link>
  );
}
