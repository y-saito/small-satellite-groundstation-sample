import type { HTMLAttributes, PropsWithChildren } from "react";

type DivProps = HTMLAttributes<HTMLDivElement>;

export function Card({ children, ...props }: PropsWithChildren<DivProps>) {
  return (
    <div {...props} className={`card ${props.className ?? ""}`.trim()}>
      {children}
    </div>
  );
}

export function CardHeader({ children, ...props }: PropsWithChildren<DivProps>) {
  return (
    <div {...props} className={`card__header ${props.className ?? ""}`.trim()}>
      {children}
    </div>
  );
}

export function CardTitle({ children, ...props }: PropsWithChildren<DivProps>) {
  return (
    <h3 {...props} className={`card__title ${props.className ?? ""}`.trim()}>
      {children}
    </h3>
  );
}

export function CardContent({ children, ...props }: PropsWithChildren<DivProps>) {
  return (
    <div {...props} className={`card__content ${props.className ?? ""}`.trim()}>
      {children}
    </div>
  );
}
