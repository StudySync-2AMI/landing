"use client";

import dynamic from "next/dynamic";

const StoryProblemSection = dynamic(() =>
  import("@/components/sections/home/StoryProblemSection").then((m) => m.StoryProblemSection)
);
const PlatformShowcaseSection = dynamic(() =>
  import("@/components/sections/home/PlatformShowcaseSection").then((m) => m.PlatformShowcaseSection)
);
const AcademicSafetySection = dynamic(() =>
  import("@/components/sections/home/AcademicSafetySection").then((m) => m.AcademicSafetySection)
);
const RolesSection = dynamic(() =>
  import("@/components/sections/home/RolesSection").then((m) => m.RolesSection)
);
const AiTrackSection = dynamic(() =>
  import("@/components/sections/intelligence/AiTrackSection").then((m) => m.AiTrackSection)
);
const ObjectivesSection = dynamic(() =>
  import("@/components/sections/home/ObjectivesSection").then((m) => m.ObjectivesSection)
);
const TestimonialsSection = dynamic(() =>
  import("@/components/sections/home/TestimonialsSection").then((m) => m.TestimonialsSection)
);
const FaqSection = dynamic(() =>
  import("@/components/sections/home/FaqSection").then((m) => m.FaqSection)
);
const FinalCtaSection = dynamic(() =>
  import("@/components/sections/home/FinalCtaSection").then((m) => m.FinalCtaSection)
);

export function HomeBelowFold() {
  return (
    <>
      <StoryProblemSection />
      <PlatformShowcaseSection />
      <AcademicSafetySection />
      <RolesSection />
      <AiTrackSection />
      <ObjectivesSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
