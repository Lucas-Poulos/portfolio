import type { Project } from "@/lib/types";

export const automatedHardwareTestRig: Project = {
  title: "Automated Hardware Test Rig",
  slug: "automated-hardware-test-rig",
  description:
    "An ESP32-based bench rig that drives a motor under load, logs load-cell and electrical data, and automates repeatable pass/fail test sequences.",
  year: "2023",
  featured: true,
  tags: [
    "ESP32",
    "Motor Control",
    "Power Electronics",
    "Load Cell",
    "Data Logging",
    "Test Automation",
  ],
  role: "Electrical Engineer — test fixture design and automation",
  tools: [
    "KiCad",
    "ESP32",
    "HX711 load-cell amplifier",
    "Bench power supply / electronic load",
    "Python (data logging & analysis)",
    "Oscilloscope",
  ],
  technicalAreas: ["pcb", "firmware", "power", "mechanical"],
  hero: {
    kind: "test-setup",
    label: "Automated Hardware Test Rig — Bench Setup",
    caption: "Rig under test with motor-under-load and load-cell fixture mounted.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "This rig automates a repeatable motor-under-load test that was previously run by hand: apply a load, drive the motor through a defined profile, and record torque, current, and speed. Manual runs were slow and inconsistent between operators, so the goal was a self-contained fixture that could run the same test the same way every time and log the results without anyone standing over it.",
    ],
    systemArchitecture: [
      "An ESP32 module is the controller: it drives the motor via a gate-driver and half-bridge power stage, reads back current and bus voltage with in-line sensing, and reads mechanical load from a load cell through an HX711 amplifier.",
      "A mechanical fixture couples the motor under test to a braked or loaded shaft so the rig can apply a controlled mechanical load rather than testing the motor unloaded.",
      "Test sequences (ramp profiles, hold times, pass/fail thresholds) are defined as configuration data the ESP32 reads at boot, and results are streamed over serial/Wi-Fi to a logging host for storage and plotting.",
    ],
    myContribution: [
      "I designed the driver/sensing PCB, built the mechanical load fixture, wrote the ESP32 firmware for motor control and data acquisition, and built the Python-side logging and pass/fail analysis tooling.",
    ],
    technicalChallenges: [
      "Getting clean current measurement on a switching motor drive required careful attention to shunt placement and analog filtering — early prototypes had enough switching noise on the current-sense line to trip false over-current faults.",
      "The load cell's signal is on the order of millivolts and physically close to the motor drive's switching power stage, so keeping analog and power grounds separated was necessary to get usable torque data.",
      "Running unattended for long test sequences meant the firmware needed real fault handling — over-current, stall detection, and a watchdog — rather than the happy-path control loop that's fine for a supervised bench test.",
    ],
    engineeringDecisions: [
      "Chose the ESP32 for the controller specifically for its Wi-Fi radio, so test results and live status could stream to a logging host without adding a separate networking module.",
      "Used an HX711-based load-cell front end rather than a general-purpose ADC to get a proven, low-noise signal path for the mechanical measurement without designing a custom instrumentation amplifier from scratch.",
      "Built the mechanical load fixture to accept multiple motor frame sizes with a bolt-pattern adapter plate, trading a bit of extra machining time for a rig that outlives any single motor project.",
    ],
    schematicDesign: [
      "Power stage, current sensing, and control logic are drawn as separate schematic sheets with the analog ground and power ground explicitly connected at a single star point, so the split is visible to anyone reviewing the design later.",
      "Fault-detection circuitry (over-current comparator, thermal cutoff) is documented with its trip thresholds directly on the schematic.",
    ],
    pcbDesign: [
      "Split ground planes for analog sensing versus motor power switching, joined at one star point near the controller.",
      "Wide copper pours and multiple vias under the half-bridge power stage to manage current density and heat.",
      "Load-cell amplifier placed as far as practical from the switching power stage, with a guard trace around its input pins.",
    ],
    firmwareSoftware: [
      "ESP32 firmware runs a closed-loop speed/torque control routine, executes configurable test profiles (ramp, hold, step), and evaluates pass/fail thresholds in real time against logged current, speed, and load data.",
      "A watchdog timer and hardware over-current comparator provide two independent layers of fault protection so a firmware hang can't leave the motor driven indefinitely.",
      "Results are streamed to a Python logging script over Wi-Fi (with a serial fallback), which timestamps, stores, and plots each run for comparison across test sessions.",
    ],
    bringUpValidation: [
      "Current-sense and load-cell channels were calibrated against a known reference load and a calibrated bench power supply before any motor testing began.",
      "Fault paths (over-current, stall, comms loss) were deliberately triggered on the bench to confirm the rig shuts down safely rather than just verifying the happy path.",
      "The full automated test sequence was run repeatedly against the same motor to check run-to-run repeatability before trusting the rig with comparative testing across different motor samples.",
    ],
    results: [
      "The rig cut a test that previously took a person roughly 30 minutes of manual operation down to an unattended few-minute automated run, with logged data instead of hand-recorded readings.",
      "Run-to-run repeatability on the same motor sample was tight enough to make small design-of-experiment comparisons between motor variants meaningful.",
    ],
    revision2: [
      "Add a second load-cell channel to capture axial load alongside torque for a more complete mechanical picture.",
      "Move from Wi-Fi-only logging to a local SD card fallback so a run isn't lost if the network drops mid-test.",
      "Design a proper enclosure for the driver PCB — the current bench setup has exposed power-stage connections that should be guarded for anything beyond a supervised lab environment.",
    ],
  },
  specs: [
    { label: "Controller", value: "ESP32" },
    { label: "Load sensing", value: "Strain-gauge load cell + HX711" },
    { label: "Drive stage", value: "Gate driver + MOSFET half-bridge" },
    { label: "Current sensing", value: "In-line shunt, analog filtered" },
    { label: "Logging", value: "Wi-Fi streaming, Python host logger" },
    { label: "Test profiles", value: "Configurable ramp / hold / step" },
  ],
  gallery: [
    { kind: "test-setup", label: "Full rig, motor and fixture mounted", aspect: "4/3" },
    { kind: "pcb-render", label: "Driver / sensing board render", aspect: "4/3" },
    { kind: "block-diagram", label: "Control and data-flow block diagram", aspect: "16/9" },
    { kind: "oscilloscope", label: "Current-sense waveform during ramp test", aspect: "4/3" },
    { kind: "photo", label: "Load-cell fixture close-up", aspect: "4/3" },
  ],
};
