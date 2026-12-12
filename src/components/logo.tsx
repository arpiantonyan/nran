import Image from "next/image";

type LogoProps = {
  className?: string;
  size?: number;
  priority?: boolean;
  alt?: string;
};

export function Logo({ className, size = 40, priority = false, alt = "" }: LogoProps) {
  return (
    <Image
      src="/logo.png"
      alt={alt}
      width={size}
      height={size}
      className={className}
      priority={priority}
      quality={95}
      sizes={`${size}px`}
    />
  );
}
