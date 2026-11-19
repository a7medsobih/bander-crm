import { cn } from "@/shared/utils/cn";

export default function Logo({ className, alt = "Bander Holding" }) {
  return (
    <>
      <img
        src="/LogoLight.png"
        alt={alt}
        className={cn("block w-auto object-contain dark:hidden", className)}
      />
      <img
        src="/LogoDark.png"
        alt={alt}
        className={cn("hidden w-auto object-contain dark:block", className)}
      />
    </>
  );
}
