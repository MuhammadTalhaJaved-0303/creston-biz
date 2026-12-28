import { UsersRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FoundingMembers } from "@/components/sections/leadership/FoundingMembers";
import { leadership } from "@/lib/content";

/** Navy band introducing the directors, closed by a note on the delivery team. */
export function Leadership() {
  return (
    <section id="leadership" className="relative overflow-clip bg-navy py-[var(--spacing-section)] text-white">
      {/* Mesh glow, footer style, then a faint white dot grid fading towards the edges. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(44rem_26rem_at_10%_0%,rgba(46,107,255,0.28),transparent_60%),radial-gradient(36rem_24rem_at_92%_100%,rgba(43,196,236,0.2),transparent_60%),radial-gradient(30rem_22rem_at_55%_60%,rgba(124,107,255,0.1),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[22px_22px] [mask-image:radial-gradient(70rem_46rem_at_50%_45%,#000_30%,transparent_80%)]"
      />

      <Container className="relative">
        <Reveal>
          <SectionHeader tone="dark" label={leadership.label} title={leadership.heading} />
        </Reveal>

        <FoundingMembers />

        <Reveal className="mt-10">
          <p className="flex max-w-[64ch] items-start gap-2.5 text-caption text-white/70 [text-wrap:pretty]">
            <UsersRound aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-white/60" strokeWidth={1.75} />
            <span>{leadership.teamNote}</span>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
