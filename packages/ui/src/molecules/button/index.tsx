import { Button as HLButton } from "@headlessui/react";
import type { ButtonProps } from "@headlessui/react";
import clsx from "clsx";
import { button } from "./styles.css.ts";

export interface TButtonProps extends ButtonProps {
  variant: "primary" | "secondary";
}

export const Button = ({ variant = "primary", ...props }: TButtonProps) => {
  return (
    <HLButton
      {...props}
      className={clsx(
        button({
          variant,
        })
      )}
    >
      {props.children}
    </HLButton>
  );
};
