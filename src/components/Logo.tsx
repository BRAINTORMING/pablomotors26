import type { ImgHTMLAttributes } from "react";

import logoUrl from "../assets/abstract.svg";
import { cn } from "../lib/utils";

// The logo is the file src/assets/abstract.svg: edit that file and the logo changes everywhere.
// The file is #131619 (light mode). In dark mode a CSS filter turns it into pure white.
// Always use this component to show the logo; never draw it in code or repeat the <img>.
//   <Logo className="h-8 w-8" />
//   <Logo className="h-8 w-8 opacity-50" />   softer logo (text-* colors do not apply to an image)
export function Logo({
  className = "h-6 w-6",
  alt = "Abstract",
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src={logoUrl}
      alt={alt}
      draggable={false}
      className={cn("object-contain dark:brightness-0 dark:invert", className)}
      {...props}
    />
  );
}
