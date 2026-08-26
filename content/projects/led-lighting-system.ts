import type { Project } from "@/lib/types";

export const ledLightingSystem: Project = {
  title: "LED / Lighting System",
  slug: "led-lighting-system",
  description:
    "A constant-current LED driver and control system with PWM dimming, thermal management, and an addressable control protocol.",
  year: "2022",
  featured: true,
  tags: [
    "Constant-Current Driver",
    "PWM Dimming",
    "Thermal Design",
    "Addressable Control",
    "KiCad",
  ],
  role: "Electrical Engineer — driver design and firmware",
  tools: [
    "KiCad",
    "Bench power supply",
    "Thermal camera",
    "Oscilloscope",
    "LTspice",
  ],
  technicalAreas: ["pcb", "firmware", "power", "mechanical"],
  hero: {
    kind: "photo",
    label: "LED / Lighting System — Assembled Fixture",
    caption: "Driver board and LED array mounted in the test fixture.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "This project is a constant-current LED driver and control system built to run a multi-channel LED array with smooth, flicker-free dimming and predictable thermal behavior. It started from a simple need — existing off-the-shelf drivers either didn't support the dimming curve wanted or couldn't be controlled the way the rest of the system needed — and grew into a full custom driver, control firmware, and heatsinking solution.",
    ],
    systemArchitecture: [
      "Each LED channel is driven by its own constant-current buck stage, switched at a fixed frequency with PWM dimming layered on top via a gate-level chopper rather than dimming the current-set reference directly, to keep color point stable across brightness levels.",
      "A microcontroller generates the per-channel PWM dimming signals and exposes a simple addressable control protocol over a two-wire bus, so multiple driver boards can be daisy-chained and addressed independently from one controller.",
      "Thermal management is handled passively through a heatsink sized from measured LED and driver losses, with a thermal cutback routine in firmware that reduces duty cycle if a temperature sensor on the heatsink reports an out-of-range reading.",
    ],
    myContribution: [
      "I designed the constant-current driver circuit and PCB, selected and validated the thermal solution, and wrote the firmware handling PWM dimming, the addressable control protocol, and thermal protection.",
    ],
    technicalChallenges: [
      "Getting smooth, flicker-free dimming at low brightness required tuning the PWM frequency and chopper timing so the human eye (and cameras filming the fixture) wouldn't pick up beat frequencies against other light sources in the room.",
      "Constant-current buck converters generate real heat at the currents this array needed; sizing a passive heatsink that kept junction temperatures in a safe range without a fan meant iterating between thermal-camera measurements and heatsink geometry changes.",
      "Running multiple driver boards on a shared addressable bus surfaced a noise-coupling issue between the switching converters and the control bus that only showed up with several boards daisy-chained together, not on a single board on the bench.",
    ],
    engineeringDecisions: [
      "Chose gate-level PWM chopping of a fixed constant-current reference over analog current dimming to keep LED color temperature stable across the full dimming range.",
      "Used a simple two-wire addressable bus instead of a full networked protocol (e.g., DMX) to keep per-board cost and firmware complexity down for a fixture that only needed a handful of independently addressable zones.",
      "Went with a passive heatsink and firmware-level thermal cutback instead of adding a fan, prioritizing silent operation for the fixture's intended use over squeezing out maximum drive current.",
    ],
    schematicDesign: [
      "Each driver channel is schematically identical and clearly labeled by channel number, so the repeated buck-converter blocks are easy to check against each other during review.",
      "The addressable control bus interface is documented with its termination and pull-up values, since those needed to be tuned once multiple boards were chained together.",
    ],
    pcbDesign: [
      "Wide copper pours and thermal relief vias under each buck converter's power components to spread heat toward the heatsink-mounted side of the board.",
      "Control bus traces routed away from the switching converter loops, with a ground guard trace added after an early noise-coupling issue was diagnosed.",
      "Board outline and mounting holes designed around the chosen heatsink's fin geometry rather than an arbitrary rectangle.",
    ],
    firmwareSoftware: [
      "Firmware generates independent PWM dimming signals per channel, parses addressable bus commands to set brightness and channel state, and runs a thermal-cutback loop that reduces duty cycle if the heatsink temperature sensor reports an unsafe reading.",
      "A simple host-side control utility sends brightness and addressing commands over the bus for testing and for driving the fixture during normal use.",
    ],
    bringUpValidation: [
      "Each driver channel's current regulation was verified across the full dimming range with a bench multimeter and current probe before the array was ever powered at full brightness.",
      "Thermal performance was measured with a thermal camera across a sustained full-brightness run to confirm the heatsink kept temperatures within the LED and driver manufacturers' safe operating limits.",
      "The addressable bus was stress-tested with the maximum expected number of daisy-chained boards to confirm the noise-coupling fix held under worst-case bus length and board count.",
    ],
    results: [
      "The finished driver ran the full LED array at target brightness with stable color point across the dimming curve and no visible flicker.",
      "Sustained full-brightness thermal testing stayed within safe limits on the passive heatsink, meeting the no-fan design goal.",
    ],
    revision2: [
      "Move the control bus termination onto a DIP switch or firmware-configurable setting instead of a fixed resistor value, since the correct value depends on how many boards are chained.",
      "Investigate a slightly larger heatsink to open up thermal headroom for a higher-current future revision.",
      "Add local brightness feedback (e.g., a photodiode reference channel) to compensate for LED output drift over operating life.",
    ],
  },
  specs: [
    { label: "Driver topology", value: "Per-channel constant-current buck" },
    { label: "Dimming", value: "Gate-level PWM chopping" },
    { label: "Control bus", value: "Two-wire addressable, daisy-chainable" },
    { label: "Thermal management", value: "Passive heatsink + firmware cutback" },
    { label: "Protection", value: "Over-temperature duty-cycle limiting" },
  ],
  gallery: [
    { kind: "photo", label: "Assembled fixture, full brightness", aspect: "4/3" },
    { kind: "pcb-render", label: "Driver board render", aspect: "4/3" },
    { kind: "schematic", label: "Constant-current channel schematic", aspect: "4/3" },
    { kind: "block-diagram", label: "Control bus / system block diagram", aspect: "16/9" },
    { kind: "test-setup", label: "Thermal camera test setup", aspect: "4/3" },
    { kind: "oscilloscope", label: "PWM dimming waveform capture", aspect: "4/3" },
  ],
};
