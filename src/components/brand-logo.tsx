import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandLogo({
  inverse = false,
  className,
}: {
  inverse?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={`/brand/patemon-logo${inverse ? "-reverse" : ""}.svg`}
      alt="Patemon — Wedding Planner Bali"
      width={195}
      height={48}
      data-brand-logo="patemon"
      unoptimized
      className={cn("block h-9 w-auto shrink-0", className)}
    />
  );
}
