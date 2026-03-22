import { ImmersiveHero } from "@/components/sections/ImmersiveHero";
import { StoryBelief } from "@/components/sections/StoryBelief";
import { PathFinder } from "@/components/sections/PathFinder";
import { SignaturePiece } from "@/components/sections/SignaturePiece";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingContact } from "@/components/sections/ClosingContact";

export default function HomePage() {
  return (
    <>
      <ImmersiveHero />
      <StoryBelief />
      <PathFinder />
      <SignaturePiece />
      <FaqSection />
      <ClosingContact />
    </>
  );
}
