import clsx from "clsx";
import { card } from "./styles.css.ts";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div className={clsx(className, card({ type: "default" }))}>{children}</div>
  );
};
