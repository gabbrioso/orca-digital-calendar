import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Pressable({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children?: ReactNode }) {
  return (
    <button className={className} type="button" {...props}>
      {children}
    </button>
  );
}
