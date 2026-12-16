import Image from "next/image";

/**
 * Renders a blog guide cover image using Next.js Image optimization.
 */
export default function GuideCoverImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );
}
