import { cn } from "@/lib/utils";

export function SectionHeading({ id, as: Tag = "h2", className, children }) {
  return (
    <Tag id={id} className={cn("text-4xl font-extrabold lowercase tracking-tighter sm:text-5xl", className)}>
      {children}
    </Tag>
  );
}
