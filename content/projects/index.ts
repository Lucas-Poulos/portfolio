import type { Project } from "@/lib/types";
import { uwbRescueLocator } from "./uwb-rescue-locator";
import { rtkGpsModule } from "./rtk-gps-module";
import { dshotEsc100a } from "./dshot-esc-100a";
import { redLightPanel } from "./red-light-panel";
import { sageware } from "./sageware";
import { candleMakerPcb } from "./candle-maker-pcb";

/**
 * All projects, newest first. To add a new project:
 *   1. Copy `content/projects/_template.ts` to a new file named after your slug.
 *   2. Fill in the fields.
 *   3. Import it here and add it to this array.
 * No component changes are required.
 *
 * Order is by latest commit on the public source repo.
 */
export const allProjects: Project[] = [
  uwbRescueLocator,
  rtkGpsModule,
  dshotEsc100a,
  redLightPanel,
  sageware,
  candleMakerPcb,
];
