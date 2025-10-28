import { Button as BaseButton, TButtonProps } from "@repo/ui/molecules";

export const Button = ({ variant, children }: TButtonProps) => {
  return <BaseButton variant={variant}>{children}</BaseButton>;
};
