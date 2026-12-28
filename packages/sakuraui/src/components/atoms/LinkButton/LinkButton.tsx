import type { ComponentProps } from "react";
import { Link } from "../../../link";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "../Button/Button";

type LinkButtonProps = ComponentProps<typeof Link> & {
  /**
   * The look, the same as for `Button`.
   * @default "primary"
   */
  variant?: ButtonVariant;
  /**
   * Height of the button: 32, 40 or 48 pixels.
   * @default "md"
   */
  size?: ButtonSize;
};

/**
 * A link that looks like a button.
 * @example
 * <LinkButton href="/contact" variant="secondary">Contact us</LinkButton>
 */
const LinkButton = ({ variant, size, className, ...props }: LinkButtonProps) => (
  <Link className={buttonClasses(variant, size, className)} {...props} />
);

export default LinkButton;
