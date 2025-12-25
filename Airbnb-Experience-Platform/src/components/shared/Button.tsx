import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "danger" | "ghost";

type ButtonProps = {
  variant?: ButtonVariant;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const v =
    variant === "danger"
      ? "btn btn--danger"
      : variant === "ghost"
      ? "btn btn--ghost"
      : "btn";

  return <button className={`${v} ${className}`} {...props} />;
}
