import { useState } from "react";
import { cn } from "@/lib/utils";

export function Photo({ src, name, className }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div role="img" aria-label={name} className={cn("flex items-center justify-center bg-gradient-to-br from-[#e8c9a0] to-maroon text-6xl font-extrabold text-cream", className)}>
        {name.charAt(0)}
      </div>
    );
  }
  return <img src={src} alt={name} onError={() => setFailed(true)} className={cn("object-cover", className)} />;
}
