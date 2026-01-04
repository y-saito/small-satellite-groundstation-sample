import type { HTMLAttributes, PropsWithChildren } from "react";

type SpanProps = HTMLAttributes<HTMLSpanElement>;

export function Badge({ children, ...props }: PropsWithChildren<SpanProps>) {
  return (
    <span {...props} className={`badge ${props.className ?? ""}`.trim()}>
      {children}
    </span>
  );
}
