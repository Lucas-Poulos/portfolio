import type { ExperienceEntry } from "@/lib/types";

/**
 * Only the facts supplied for this page. Dates, titles, and the club
 * description are those facts. Anything the source did not say is a
 * TODO (Luca), not a guessed responsibility.
 */
export const experience: ExperienceEntry[] = [
  {
    organization: "GreenSight",
    role: "Electrical Engineering Co-op",
    when: "July 2026 — present",
    location: "Boston, MA",
    kind: "Work",
    summary:
      "Electrical engineering co-op at GreenSight in Boston, started July 2026 and still underway.",
    highlights: [
      "TODO (Luca): the boards, tests, or tools this co-op covers. None of that is in the notes this site was written from.",
    ],
  },
  {
    organization: "Forge Silicon Design Team",
    role: "Member",
    when: "Fall 2026",
    location: "Northeastern University, Boston",
    kind: "Involvement",
    summary:
      "Member of Northeastern's analog integrated-circuit club for Fall 2026.",
    highlights: [
      "TODO (Luca): a block you designed, a tapeout, or the part of the team you sit on.",
    ],
  },
  {
    organization: "Generate",
    role: "Project lead",
    when: "TODO (Luca): dates",
    location: "Northeastern University, Boston",
    kind: "Involvement",
    summary:
      "Project lead in Generate at Northeastern. The public GenerateNU repository tied to that group is Sageware. The title is not a list of results.",
    highlights: [
      "TODO (Luca): when the lead role started, and what it covered beyond the commits in GenerateNU/sageware.",
    ],
  },
];
