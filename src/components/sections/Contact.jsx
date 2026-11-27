import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-xl px-5 py-20 text-center">
      <Reveal className="flex flex-col items-center gap-5">
        <SectionHeading id="contact-title">let's connect</SectionHeading>
        <p className="text-sm text-ink/75">Open to internships, collaborations, and conversations.</p>
        <Button asChild><a href={`mailto:${profile.email}`}><Mail size={12} /> {profile.email}</a></Button>
      </Reveal>
    </section>
  );
}
