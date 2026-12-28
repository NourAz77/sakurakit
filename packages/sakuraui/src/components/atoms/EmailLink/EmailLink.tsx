import { cn } from "../../../cn";

type EmailLinkProps = {
  /** The e-mail address. It is also the text of the link. */
  email: string;
  /** Extra CSS classes for the component. */
  className?: string;
};

/**
 * A link that opens the visitor's e-mail app.
 * @example
 * <EmailLink email="hello@example.com" />
 */
const EmailLink = ({ email, className }: EmailLinkProps) => (
  <a href={`mailto:${email}`} dir="ltr" className={cn("whitespace-nowrap", className)}>
    {email}
  </a>
);

export default EmailLink;
