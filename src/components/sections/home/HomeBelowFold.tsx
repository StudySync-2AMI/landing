"use client";

import dynamic from "next/dynamic";

const InteractiveDeskSection = dynamic(() =>
  import("@/components/sections/home/InteractiveDeskSection").then((m) => m.InteractiveDeskSection)
);
const StoryProblemSection = dynamic(() =>
  import("@/components/sections/home/StoryProblemSection").then((m) => m.StoryProblemSection)
);
const InteractiveDrawerSection = dynamic(() =>
  import("@/components/sections/home/InteractiveDrawerSection").then((m) => m.InteractiveDrawerSection)
);
const AttendanceSection = dynamic(() =>
  import("@/components/sections/attendance-safety/AttendanceSection").then((m) => m.AttendanceSection)
);
const RiskMatrixSection = dynamic(() =>
  import("@/components/sections/attendance-safety/RiskMatrixSection").then((m) => m.RiskMatrixSection)
);
const RolesSection = dynamic(() =>
  import("@/components/sections/home/RolesSection").then((m) => m.RolesSection)
);
const AcademicHeatmapSection = dynamic(() =>
  import("@/components/sections/home/AcademicHeatmapSection").then((m) => m.AcademicHeatmapSection)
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
      <InteractiveDeskSection />
      <StoryProblemSection />
      <InteractiveDrawerSection />
      <AttendanceSection />
      <RiskMatrixSection />
      <RolesSection />
      <AcademicHeatmapSection />
      <AiTrackSection />
      <ObjectivesSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}

