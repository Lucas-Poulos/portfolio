import type { Project } from "@/lib/types";

export const affectrumVaultPillDispenser: Project = {
  title: "Affectrum Vault Pill Dispenser",
  slug: "affectrum-vault-pill-dispenser",
  description:
    "An electromechanical pill dispenser with a locking vault mechanism, motorized dispensing, and sensor-verified dose delivery.",
  year: "2023",
  featured: true,
  tags: [
    "Motor Control",
    "Mechanism Design",
    "Dose Sensing",
    "Battery Power",
    "Firmware",
    "Enclosure Design",
  ],
  role: "Electrical Engineer — electronics and firmware for the dispensing mechanism",
  tools: [
    "KiCad",
    "Fusion 360 (mechanism CAD)",
    "3D printer",
    "Bench multimeter / current probe",
    "Oscilloscope",
  ],
  technicalAreas: ["pcb", "firmware", "power", "mechanical"],
  hero: {
    kind: "cad-render",
    label: "Affectrum Vault Pill Dispenser — CAD Render",
    caption: "Dispensing mechanism assembly with locking vault housing.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "The Affectrum Vault is an automated pill dispenser built around a locking 'vault' mechanism: medication is held in a secured compartment and dispensed on a schedule through a motorized carousel, with a sensor confirming that a dose actually left the mechanism rather than assuming success from the motor command alone.",
      "The project's electrical scope centered on the dispensing mechanism itself — driving the motor reliably, detecting jams, verifying dose delivery, and doing all of it on a battery budget that keeps the unit usable for extended periods between charges.",
    ],
    systemArchitecture: [
      "A geared DC motor rotates a carousel that indexes one dose at a time into a dispensing chute; a home-position sensor and an optical dose-detection sensor at the chute confirm both correct indexing and successful dispensing.",
      "A locking solenoid or motorized latch secures the vault housing between scheduled dispenses, controlled by the same MCU that runs the dispensing sequence.",
      "The whole mechanism runs from a rechargeable battery pack managed by a charge-protection circuit, with the MCU spending most of its time in a low-power state between scheduled events.",
    ],
    myContribution: [
      "I designed the driver electronics for the motor and lock mechanism, integrated the position and dose sensors, wrote the firmware for the dispensing sequence and fault detection, and worked closely with the mechanical design of the carousel and housing to make sure the electronics and mechanism matched up.",
    ],
    technicalChallenges: [
      "Confirming a dose actually dispensed — rather than just commanding the motor and hoping — required a sensor solution reliable enough to distinguish a real pill passing the chute from a jam or an empty slot, without false-triggering on vibration or ambient light.",
      "The locking mechanism needed to fail in a safe, predictable state if power was lost mid-cycle, so the vault couldn't be left in an ambiguous half-locked condition.",
      "Battery life targets meant the motor and lock drivers had to be completely off (not just idling) between scheduled events, which pushed the design toward MOSFET load switches on each subsystem rather than leaving anything passively powered.",
    ],
    engineeringDecisions: [
      "Added a dedicated optical dose-detection sensor at the dispensing chute rather than relying solely on motor position feedback, since position alone couldn't distinguish a successful dispense from a jammed or empty slot.",
      "Chose a mechanically fail-secure lock design so that a power interruption mid-cycle leaves the vault locked rather than open, prioritizing safety over convenience in the failure case.",
      "Used MOSFET load switches to fully power down the motor and lock drive circuits between events instead of relying on the MCU's low-power modes alone to hit the battery-life target.",
    ],
    schematicDesign: [
      "Motor drive, lock drive, and sensor front-ends are drawn as separate schematic blocks with load-switch control lines clearly labeled so the power-gating strategy is visible without cross-referencing firmware.",
      "Sensor signal-conditioning circuitry includes the comparator thresholds used for dose detection, documented next to the relevant components for future tuning.",
    ],
    pcbDesign: [
      "Motor and lock drive components grouped together with adequate copper for peak stall current, separated from the low-level sensor and MCU circuitry.",
      "Load-switch placement chosen to minimize the number of nets that stay powered between dispensing events.",
      "Board outline and connector placement coordinated directly with the mechanical carousel design so wiring to the motor, lock, and sensors could be kept short and serviceable.",
    ],
    firmwareSoftware: [
      "Firmware runs the scheduled dispensing sequence: wake from low-power state, unlock the vault, index the carousel to the next dose, confirm dispense via the optical sensor, then re-lock and return to sleep.",
      "Fault handling covers jam detection (motor current or position feedback out of expected range), missed-dose detection (no signal at the dose sensor), and a safe-lock fallback if a fault occurs mid-cycle.",
      "A low-power scheduling routine keeps the MCU asleep between events, waking only for scheduled dispenses or a manual override input.",
    ],
    bringUpValidation: [
      "Motor drive and lock actuation were bench-tested independently with a current probe to characterize normal versus jammed operating current before integrating the full dispensing sequence.",
      "Dose-detection sensor thresholds were tuned against repeated dispense trials, including deliberately empty and jammed slots, to confirm the sensor reliably distinguished successful dispenses from failures.",
      "Battery run-down testing over repeated scheduled cycles validated the low-power sleep strategy against the project's multi-week battery-life target.",
    ],
    results: [
      "The mechanism reliably distinguished successful dispenses from jammed or empty-slot conditions across repeated bench trials, meeting the project's core reliability goal.",
      "Power-gating the motor and lock drive circuits between events brought measured sleep current down to a level consistent with the multi-week battery-life target.",
    ],
    revision2: [
      "Add a secondary confirmation sensor at the dispensing chute for redundancy against a single sensor failure mode.",
      "Investigate a lower-power lock-actuation method to further reduce peak current draw during the unlock/lock sequence.",
      "Move fault and dispense-history logging to non-volatile memory so a power loss doesn't erase the record of recent events.",
    ],
  },
  specs: [
    { label: "Dispensing mechanism", value: "Motorized indexing carousel" },
    { label: "Dose verification", value: "Optical sensor at dispensing chute" },
    { label: "Lock", value: "Fail-secure motorized/solenoid latch" },
    { label: "Power", value: "Rechargeable battery pack, load-switched subsystems" },
    { label: "Fault handling", value: "Jam detection, missed-dose detection, safe-lock fallback" },
  ],
  gallery: [
    { kind: "cad-render", label: "Mechanism assembly, exploded view", aspect: "4/3" },
    { kind: "pcb-render", label: "Driver / sensor board render", aspect: "4/3" },
    { kind: "block-diagram", label: "Dispensing sequence block diagram", aspect: "16/9" },
    { kind: "test-setup", label: "Bench dispense-trial setup", aspect: "4/3" },
    { kind: "oscilloscope", label: "Motor current during dispense cycle", aspect: "4/3" },
    { kind: "photo", label: "Assembled vault housing", aspect: "4/3" },
  ],
};
