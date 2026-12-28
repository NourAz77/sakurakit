import Image from "../../../image";
import { cn } from "../../../cn";

type LogoProps = {
  /** Address of the picture. */
  src: string;
  /** Address of the picture for dark mode. Without it, `src` is used in both modes. */
  darkSrc?: string;
  /** Text for screen readers, usually the company name. */
  alt: string;
  /** Real width of the picture in pixels. It sets the proportions. */
  width: number;
  /** Real height of the picture in pixels. It sets the proportions. */
  height: number;
  /**
   * Loads the picture right away. Use it for a logo at the top of the page.
   * @default false
   */
  priority?: boolean;
  /** Extra CSS classes for the component. */
  className?: string;
};

const imageClass = "h-9 w-auto sm:h-10";

/**
 * A logo, with an optional second picture for dark mode.
 * @example
 * <Logo src="/logo.svg" darkSrc="/logo-dark.svg" alt="Company" width={120} height={40} />
 */
const Logo = ({ src, darkSrc, alt, width, height, priority = false, className }: LogoProps) => (
  <span className={cn("inline-flex", className)}>
    <Image src={src} alt={alt} width={width} height={height} priority={priority} className={cn(imageClass, darkSrc && "dark:hidden print:block")} />
    {darkSrc && (
      <Image src={darkSrc} alt={alt} width={width} height={height} priority={priority} className={cn(imageClass, "hidden dark:block print:hidden")} />
    )}
  </span>
);

export default Logo;
