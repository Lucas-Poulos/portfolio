import type { Project } from "@/lib/types";
import { cm4CarrierBoard } from "./cm4-carrier-board";
import { loraRfBoard } from "./lora-rf-board";
import { automatedHardwareTestRig } from "./automated-hardware-test-rig";
import { wirelessMouse } from "./wireless-mouse";
import { ledLightingSystem } from "./led-lighting-system";
import { affectrumVaultPillDispenser } from "./affectrum-vault-pill-dispenser";

/**
 * All projects, newest first. To add a new project:
 *   1. Copy `content/projects/_template.ts` to a new file named after your slug.
 *   2. Fill in the fields.
 *   3. Import it here and add it to this array.
 * No component changes are required.
 */
export const allProjects: Project[] = [
  cm4CarrierBoard,
  loraRfBoard,
  automatedHardwareTestRig,
  wirelessMouse,
  ledLightingSystem,
  affectrumVaultPillDispenser,
];
