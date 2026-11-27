import { cn } from "@/lib/utils";

export function ArtifactCard({ label, title, children, className }) {
  return (
    <article className={cn("flex h-full flex-col gap-4 rounded-2xl border border-maroon/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg", className)}>
      <p className="text-[10px] font-bold uppercase tracking-widest text-maroon">{label}</p>
      <h4 className="text-2xl font-extrabold tracking-tight">{title}</h4>
      {children}
    </article>
  );
}
