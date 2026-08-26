import type { Project } from "@/lib/types";

export const wirelessMouse: Project = {
  title: "Wireless Mouse",
  slug: "wireless-mouse",
  description:
    "A battery-powered 2.4 GHz wireless mouse built from scratch: optical sensing, RF link, power management, and a custom enclosure.",
  year: "2023",
  featured: true,
  tags: [
    "2.4 GHz RF",
    "Optical Sensor",
    "Li-Po Power",
    "Low-Power Firmware",
    "Enclosure Design",
    "KiCad",
  ],
  role: "Electrical Engineer — full system design",
  tools: [
    "KiCad",
    "Fusion 360 (enclosure)",
    "3D printer",
    "Oscilloscope",
    "Spectrum analyzer",
    "Bench multimeter / current probe",
  ],
  technicalAreas: ["pcb", "firmware", "rf", "power", "mechanical"],
  hero: {
    kind: "cad-render",
    label: "Wireless Mouse — CAD Render",
    caption: "Enclosure and internal PCB assembly render.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "This project is a fully custom wireless mouse — not a reference design port, but an end-to-end build covering the optical sensor, 2.4 GHz RF link, battery power management, and a 3D-printed enclosure sized to fit all of it. The goal was to touch every discipline in one small, physically constrained product: RF, power, firmware, and mechanical packaging all fighting for the same few cubic centimeters.",
    ],
    systemArchitecture: [
      "A low-power MCU with an integrated 2.4 GHz radio handles optical-sensor polling, button/scroll input, and the wireless link to a USB receiver dongle.",
      "An optical navigation sensor tracks motion over SPI, feeding position deltas to the MCU for RF packetization.",
      "Power comes from a small Li-Po cell managed by a linear charger and a buck-boost regulator, with aggressive sleep states between input events to stretch battery life.",
      "The USB receiver side is a second, simpler board: radio plus USB-HID descriptor emulation, so the host sees a standard mouse with no custom drivers required.",
    ],
    myContribution: [
      "I designed both PCBs (mouse and receiver), selected and integrated the optical sensor and radio, wrote the firmware on both ends of the link, and designed and printed the enclosure.",
    ],
    technicalChallenges: [
      "Fitting the battery, optical sensor, main PCB, and switches inside a hand-comfortable enclosure meant the PCB outline was dictated by mechanical constraints from day one, not the other way around — several component placements were re-done after enclosure clearance checks.",
      "2.4 GHz antenna performance is sensitive to nearby ground copper and the user's hand; getting acceptable range meant iterating antenna placement and keep-out area even after the RF matching itself looked correct on paper.",
      "Battery life targets meant the firmware had to spend the overwhelming majority of its time in a deep-sleep state, which pushed careful design of the wake-on-motion and wake-on-button paths so the mouse felt instantly responsive despite being mostly asleep.",
    ],
    engineeringDecisions: [
      "Chose a proprietary low-latency 2.4 GHz link over Bluetooth to prioritize click-to-cursor latency, accepting the trade-off of needing a dedicated USB receiver dongle.",
      "Used a fuel-gauge-free Li-Po charge/protection IC rather than a full battery-management IC to save board area and cost, given the mouse's modest current draw and non-safety-critical charge profile.",
      "Designed the enclosure in two shells split at the parting line dictated by the PCB's component height, rather than optimizing purely for print orientation, to keep component placement flexible.",
    ],
    schematicDesign: [
      "Schematics separate the RF, power, and sensor/input domains onto their own sheets, with the antenna matching network called out with target impedance and layout notes for the layout pass.",
      "Battery charge and protection circuitry is documented with its charge-current and cutoff-voltage design values next to the relevant components.",
    ],
    pcbDesign: [
      "Compact 2-layer layout driven by the enclosure outline, with the antenna kept clear of ground copper and away from the battery per the module vendor's layout guidelines.",
      "Optical sensor placed and lensed per the sensor vendor's reference height and clearance requirements for reliable tracking on the mouse's under-surface lens.",
      "Battery and charge circuitry isolated to one corner of the board to keep swelling clearance and thermal rise away from the RF and sensor sections.",
    ],
    firmwareSoftware: [
      "Mouse-side firmware polls the optical sensor and input switches, packetizes motion/button deltas, and manages an aggressive sleep/wake power state machine tied to motion and click interrupts.",
      "Receiver-side firmware terminates the RF link and presents a standard USB-HID mouse descriptor to the host, so no custom driver is required on any operating system.",
      "A simple pairing sequence (button-triggered address exchange) links a mouse to a specific receiver without requiring a host-side pairing utility.",
    ],
    bringUpValidation: [
      "RF link range and packet-loss rate were measured across several rooms and against a couple of known-noisy 2.4 GHz environments (Wi-Fi-heavy spaces) to check real-world robustness, not just open-air range.",
      "Battery life was estimated from measured current draw in each firmware state (active tracking, idle, deep sleep) combined with a typical usage duty cycle, then checked against a real multi-day usage test.",
      "Click-to-report latency was measured end-to-end from switch closure to USB HID report using an oscilloscope trigger on the switch and a timestamped USB capture on the host.",
    ],
    results: [
      "The finished mouse met its click-latency target and ran for multiple days of typical use on a single charge of its small Li-Po cell.",
      "RF range and reliability held up in normal desk use, including in rooms with heavy Wi-Fi congestion.",
    ],
    revision2: [
      "Move to a smaller, more efficient buck-boost regulator to claw back a bit more battery life margin.",
      "Revisit antenna placement with a second enclosure revision to see if range can be improved without enlarging the shell.",
      "Add a simple low-battery indicator rather than relying on the mouse simply stopping when the cell is depleted.",
    ],
  },
  specs: [
    { label: "Radio link", value: "Proprietary 2.4 GHz, USB receiver dongle" },
    { label: "Sensor", value: "Optical navigation, SPI" },
    { label: "Battery", value: "Li-Po, linear charge + buck-boost regulation" },
    { label: "Host interface", value: "USB-HID (receiver side)" },
    { label: "Enclosure", value: "3D-printed two-shell design" },
    { label: "Sleep current", value: "Deep-sleep optimized for multi-day battery life" },
  ],
  gallery: [
    { kind: "cad-render", label: "Enclosure CAD render, exploded view", aspect: "4/3" },
    { kind: "pcb-render", label: "Main PCB render", aspect: "4/3" },
    { kind: "pcb-render", label: "Receiver dongle PCB render", aspect: "4/3" },
    { kind: "schematic", label: "RF and power schematic", aspect: "4/3" },
    { kind: "test-setup", label: "Range / packet-loss test setup", aspect: "4/3" },
    { kind: "photo", label: "Assembled prototype", aspect: "4/3" },
  ],
};
