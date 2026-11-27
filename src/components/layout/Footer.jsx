import { aiNote, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-maroon px-5 py-8 text-center text-xs text-cream">
      <p className="mx-auto max-w-2xl leading-relaxed opacity-90">{aiNote}</p>
      <p className="mt-4 opacity-70">© {new Date().getFullYear()} {profile.name}. Professional Communication Capstone.</p>
    </footer>
  );
}
