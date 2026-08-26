import type { Project } from "@/lib/types";

export const cm4CarrierBoard: Project = {
  title: "CM4 Carrier Board",
  slug: "cm4-carrier-board",
  description:
    "An 8-layer carrier board for the Raspberry Pi Compute Module 4 exposing PCIe Gen2, USB, MIPI CSI, and CAN-FD for an embedded vision platform.",
  year: "2024",
  featured: true,
  tags: ["PCIe Gen2", "USB", "MIPI CSI", "CAN-FD", "KiCad", "High-Speed PCB"],
  role: "Electrical Engineer — schematic capture, PCB layout, bring-up",
  tools: [
    "KiCad",
    "PCIe protocol analyzer",
    "Mixed-signal oscilloscope",
    "Logic analyzer",
    "TDR / impedance test coupons",
    "Python (bring-up & test scripts)",
  ],
  technicalAreas: ["pcb", "firmware", "power", "highSpeed"],
  hero: {
    kind: "pcb-render",
    label: "CM4 Carrier Board — PCB Render",
    caption: "Top-side render of the assembled carrier board, CM4 module mounted.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "The CM4 Carrier Board is a custom carrier for the Raspberry Pi Compute Module 4 built to give an embedded vision platform direct access to interfaces the stock Pi ecosystem doesn't expose cleanly: a routed PCIe Gen2 lane, isolated CAN-FD for sensor-bus integration, and a dedicated MIPI CSI-2 camera header alongside the usual USB and Ethernet.",
      "The board was designed to be the electrical backbone of a small run of vision-enabled embedded systems, so it needed to be reliable to assemble, straightforward to bring up on the bench, and tolerant of the kind of abuse a lab prototype takes over its first few months.",
    ],
    systemArchitecture: [
      "The CM4 module sits at the center of the board and fans out to four functional domains: a PCIe Gen2 x1 edge connector for a expansion accelerator, a MIPI CSI-2 connector for a machine-vision camera, dual isolated CAN-FD transceivers for sensor-bus communication, and a USB 2.0/3.0 hub feeding two external ports plus an on-board USB-to-serial bridge for console access.",
      "Power comes in over a wide-input barrel jack (9–24 V) and is stepped down through a multi-rail regulator tree: a high-current buck feeding the CM4's 5 V rail, a secondary buck for 3.3 V peripheral logic, and a low-noise LDO for the MIPI camera's analog rail.",
      "A small supervisory MCU handles power sequencing, watchdog reset of the CM4, and status LEDs — enough logic to make the board self-recovering during unattended test runs without adding a second full application processor.",
    ],
    myContribution: [
      "I owned the electrical design end to end: architecture and interface selection, schematic capture, PCB layout and stackup definition, and the bring-up and validation plan.",
      "I worked from the CM4's reference design but re-derived the power tree, high-speed routing, and connector selection from scratch to fit the target enclosure and the project's interface list.",
    ],
    technicalChallenges: [
      "Routing PCIe Gen2 and USB 3.0 differential pairs through the same 8-layer stack as a MIPI CSI-2 bus and switched-mode power converters meant careful layer assignment to keep high-speed signals referenced to a clean ground plane and away from noisy power rails.",
      "The CM4's edge-castellated footprint has extremely tight keep-out and via placement rules right at the connector; fitting decoupling and ESD protection components in that area without violating the manufacturer's layout guidelines took several iterations in the 3D viewer before layout even reached final review.",
      "CAN-FD required isolated transceivers to protect the board from bus faults on external sensor wiring, which added an isolated DC-DC converter and pushed board area and stackup decisions that rippled back into the high-speed routing.",
    ],
    engineeringDecisions: [
      "Chose an 8-layer stackup with two dedicated ground planes flanking the PCIe/USB routing layer rather than a cheaper 6-layer option, trading board cost for controlled impedance and lower crosstalk risk on the highest-speed nets.",
      "Used isolated CAN-FD transceivers instead of a shared ground bus so a wiring fault on the sensor harness cannot bring down the compute module.",
      "Kept a supervisory MCU on board specifically for watchdog and power sequencing rather than relying on the CM4 alone, so the board can recover from a hung application without a manual power cycle.",
    ],
    schematicDesign: [
      "Schematics are organized by functional block (power, CM4 interface, PCIe, MIPI, CAN-FD, USB, supervisory MCU) with net-class annotations for every differential pair to keep the intent visible to whoever lays out or reviews the board next.",
      "Power-tree schematics carry worst-case current budgets per rail so the regulator selection and copper pour sizing could be checked against real headroom rather than rule-of-thumb margins.",
    ],
    pcbDesign: [
      "8-layer stackup with controlled 90 Ω differential impedance for USB and 85 Ω for PCIe, verified against the stackup's dielectric and copper weights before fab.",
      "Length-matched differential pairs for PCIe and MIPI CSI-2 with via stitching around layer transitions to preserve return-current paths.",
      "Split, star-connected ground scheme separating digital, analog camera, and isolated CAN domains to minimize noise coupling into the MIPI analog rail.",
    ],
    firmwareSoftware: [
      "The supervisory MCU runs a small bare-metal firmware image handling power-rail sequencing, CM4 watchdog monitoring, and status LED patterns for boot/fault states.",
      "Bring-up and validation used a Python-based test harness over the on-board USB-serial console to script rail voltage checks, GPIO toggling, and CAN-FD loopback tests without needing a full Linux boot on the CM4 for every test pass.",
    ],
    bringUpValidation: [
      "First power-on followed a staged rail-by-rail sequence with the board isolated from the CM4 module, confirming each regulator's output voltage and ripple against spec before ever inserting the compute module.",
      "PCIe and USB signal integrity were checked with a protocol analyzer and oscilloscope eye-diagram captures at the connector to confirm link training and margin before committing to the interface for the vision accelerator.",
      "CAN-FD isolation and bus timing were validated with a bench CAN analyzer under induced bus faults to confirm the isolation barrier held and the rest of the board stayed alive.",
    ],
    results: [
      "The board passed bring-up with no rework required on the power tree and one minor rework on a MIPI termination resistor value.",
      "PCIe Gen2 link trained reliably at full lane width and USB 3.0 ports met eye-mask margins across the tested sample set, validating the stackup and routing choices.",
    ],
    revision2: [
      "Move the isolated CAN-FD transceivers and their DC-DC converter further from the MIPI analog rail to further reduce noise margin risk observed during EMI pre-scan.",
      "Add a dedicated test header for the PCIe lane so protocol-analyzer access doesn't require a mid-board probe fixture on future builds.",
      "Reconsider the barrel-jack power input in favor of a locking connector for field deployments where the board sees vibration.",
    ],
  },
  specs: [
    { label: "Compute module", value: "Raspberry Pi CM4 (4GB/32GB)" },
    { label: "PCIe", value: "Gen2 x1 edge connector" },
    { label: "Camera", value: "MIPI CSI-2, 2-lane" },
    { label: "Bus interfaces", value: "CAN-FD ×2, isolated" },
    { label: "USB", value: "USB 3.0 ×1, USB 2.0 ×2" },
    { label: "Layer count", value: "8 layers" },
    { label: "Board size", value: "95 mm × 65 mm" },
    { label: "Input power", value: "9–24 VDC, barrel jack" },
  ],
  gallery: [
    { kind: "pcb-render", label: "Top copper render", aspect: "4/3" },
    { kind: "pcb-render", label: "Bottom copper render", aspect: "4/3" },
    { kind: "schematic", label: "Power-tree schematic", aspect: "4/3" },
    { kind: "block-diagram", label: "System block diagram", aspect: "16/9" },
    { kind: "oscilloscope", label: "USB 3.0 eye-diagram capture", aspect: "4/3" },
    { kind: "test-setup", label: "Bench bring-up setup", aspect: "4/3" },
  ],
};
