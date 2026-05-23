import { ReactNode } from "react";

interface BtnProps {
  children: ReactNode;
  variant?: "primary" | "ghost" | "link";
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
}

export default function Btn({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  target,
  rel,
}: BtnProps) {
  const cls = `btn btn-${variant} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} target={target} rel={rel}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
