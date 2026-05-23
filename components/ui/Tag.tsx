import { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  variant?: "default" | "green" | "outline-green";
}

export default function Tag({ children, variant = "default" }: TagProps) {
  const cls =
    variant === "green"
      ? "tag tag-green"
      : variant === "outline-green"
        ? "tag tag-outline-green"
        : "tag";
  return <span className={cls}>{children}</span>;
}
