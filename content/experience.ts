import type { ExperienceEntry } from "@/lib/types";

/**
 * Placeholder experience entries.
 *
 * The organizations, roles, and section headings below are real; the dates
 * and bullet copy are generic placeholders emphasizing technical ownership.
 * Replace `start` / `end` and the `highlights` bullets with your actual
 * dates and accomplishments before deploying.
 */
export const experience: ExperienceEntry[] = [
  {
    organization: "GreenSight",
    role: "Electrical Engineering Co-op",
    start: "[Start Date]",
    end: "[End Date]",
    location: "Bedford, MA",
    summary:
      "Supported electrical design and hardware validation for autonomous aviation and environmental sensing systems.",
    highlights: [
      "Owned schematic review, bring-up, and functional test of sensor and payload electronics on the bench.",
      "Built test fixtures and scripted data-collection routines to characterize board-level performance ahead of flight test.",
      "Debugged hardware/firmware integration issues on custom boards using an oscilloscope, logic analyzer, and JTAG debugger.",
      "Documented electrical test procedures and failure findings for use by the wider engineering team.",
    ],
  },
  {
    organization: "SharkNinja",
    role: "Product Testing Engineering Co-op",
    start: "[Start Date]",
    end: "[End Date]",
    location: "Needham, MA",
    summary:
      "Executed and instrumented reliability, performance, and functional test programs for consumer electromechanical products.",
    highlights: [
      "Designed and instrumented test fixtures to capture electrical, thermal, and mechanical performance data on production hardware.",
      "Ran structured test plans across product lifecycle stages and reported root-cause analysis on functional failures.",
      "Automated repetitive test sequences to increase sample throughput and improve measurement repeatability.",
      "Worked directly with electrical and mechanical engineering teams to close out design-validation findings before launch.",
    ],
  },
  {
    organization: "Generate Product Development Studio",
    role: "Project Lead / Hardware Leadership",
    start: "[Start Date]",
    end: "[End Date]",
    location: "Boston, MA",
    summary:
      "Led hardware development for a student-built electromechanical product from concept through working prototype.",
    highlights: [
      "Owned system architecture, schematic capture, and PCB layout for the product's custom electronics.",
      "Directed a small cross-functional team across electrical, firmware, and mechanical workstreams.",
      "Drove design decisions balancing power budget, manufacturability, and mechanical packaging constraints.",
      "Presented technical progress and design trade-offs to studio leadership and outside advisors.",
    ],
  },
];
