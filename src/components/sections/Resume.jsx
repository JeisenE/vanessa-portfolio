import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { profile } from "@/data/profile";

export function Resume() {
  return (
    <section id="cv" aria-labelledby="cv-title" className="bg-white py-20 text-center">
      <Reveal className="mx-auto flex max-w-xl flex-col items-center gap-5 px-5">
        <SectionHeading id="cv-title">cv / résumé</SectionHeading>
        <p className="text-sm text-ink/75">My current résumé with education, experience, and skills.</p>
        <div className="flex gap-3">
          <Button asChild><a href={profile.cvUrl} target="_blank" rel="noreferrer">View CV</a></Button>
          <Button asChild variant="outline"><a href={profile.cvUrl} download><Download size={12} /> Download</a></Button>
        </div>
      </Reveal>
    </section>
  );
}
