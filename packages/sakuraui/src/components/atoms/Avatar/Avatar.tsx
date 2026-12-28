import Image from "../../../image";
import { cn } from "../../../cn";

type AvatarProps = {
  /** The person's name. Used for the initials and for screen readers. */
  name: string;
  /** Address of the picture. Without it, the initials are shown. */
  src?: string;
  /**
   * Size of the circle: 32, 40 or 56 pixels.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /** Extra CSS classes for the component. */
  className?: string;
};

const sizes = { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-14 text-base" };
const pixels = { sm: 32, md: 40, lg: 56 };

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

/**
 * A round picture of a person. Shows their initials when there is no picture.
 * @example
 * <Avatar name="Mia Stone" src="/mia.png" size="lg" />
 */
const Avatar = ({ name, src, size = "md", className }: AvatarProps) => (
  <span
    title={name}
    className={cn("inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-primary-soft font-semibold text-primary-hover ring-2 ring-surface", sizes[size], className)}
  >
    {src ? <Image src={src} alt={name} width={pixels[size]} height={pixels[size]} className="size-full object-cover" /> : <span aria-label={name}>{initialsOf(name)}</span>}
  </span>
);

export default Avatar;
