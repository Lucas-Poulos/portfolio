import type { Project } from "@/lib/types";

export const loraRfBoard: Project = {
  title: "LoRa RF Board",
  slug: "lora-rf-board",
  description:
    "A US915 LoRa radio board built around the SX1262, with a hand-tuned matching network validated on a NanoVNA.",
  year: "2024",
  featured: true,
  tags: ["SX1262", "RF Matching", "US915", "50 Ohm", "NanoVNA", "KiCad"],
  role: "Electrical Engineer — RF design, layout, and validation",
  tools: [
    "KiCad",
    "NanoVNA",
    "Spectrum analyzer",
    "Soldering / rework station",
    "Python (link-budget & tuning scripts)",
  ],
  technicalAreas: ["pcb", "firmware", "rf"],
  hero: {
    kind: "pcb-render",
    label: "LoRa RF Board — PCB Render",
    caption: "RF section and antenna matching network, top copper.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "This board is a compact LoRa radio front-end built around the Semtech SX1262, designed for long-range, low-power telemetry links in the US915 band. It was built as a standalone radio module that a host MCU talks to over SPI, so it needed a clean 50 Ω RF path from the transceiver pins to the antenna connector and nothing else in the way.",
      "The project doubled as an RF design exercise: getting comfortable designing, simulating, and then physically tuning a matching network with real bench equipment rather than trusting the reference design alone.",
    ],
    systemArchitecture: [
      "The SX1262 connects to a host MCU over SPI for configuration and packet I/O, with dedicated GPIOs for TX/RX antenna switching and interrupt signaling on packet events.",
      "The RF chain runs from the transceiver's differential RF pins through a balun, into a pi-network impedance match, through a low-pass harmonic filter, and out to a u.FL/SMA antenna connector — every stage designed as its own 50 Ω-referenced section so it could be tuned independently.",
      "A separate 3.3 V LDO feeds the RF section from the shared board supply to keep transceiver supply noise isolated from the digital and SPI domains.",
    ],
    myContribution: [
      "I designed the full RF signal chain, selected and tuned the matching network component values, laid out the board with controlled-impedance RF traces, and ran all bench validation including the VNA-based tuning pass.",
    ],
    technicalChallenges: [
      "The as-built matching network's measured impedance didn't line up with the datasheet reference values once real PCB parasitics were accounted for, which meant iterating component values on the bench rather than trusting the simulation alone.",
      "Keeping the RF ground return path continuous under the pi-network components required careful via placement — a single missed stitching via near the balun measurably shifted the return-loss curve.",
      "US915 frequency-hopping operation meant the matching network needed acceptable return loss across the full band, not just at a single center frequency, which narrowed the usable component tolerance window.",
    ],
    engineeringDecisions: [
      "Used a discrete pi-network match instead of an integrated balun-filter module to keep bill-of-materials cost down and to have full visibility into (and control over) every component in the RF path for tuning.",
      "Placed the antenna connector at the board edge with the shortest possible trace from the filter, accepting a slightly less convenient mechanical layout in exchange for lower insertion loss.",
      "Selected US915 with a hardware layout that keeps the matching network footprint compatible with an EU868 component swap, in case a future revision needs regional variants without a full re-layout.",
    ],
    schematicDesign: [
      "The RF section schematic is drawn as a signal-flow diagram — transceiver, balun, match, filter, connector — with every net labeled with its target impedance so the intent survives into layout review.",
      "Component values for the matching network are called out as nominal design values with a note to verify against bench tuning, rather than being presented as final.",
    ],
    pcbDesign: [
      "50 Ω single-ended microstrip for the filtered RF trace, calculated from the board's dielectric stack and verified against the fab's impedance test coupon.",
      "Continuous ground plane directly under the entire RF path with tight via stitching around the balun and filter to keep the return path unbroken.",
      "RF section physically separated from the digital/SPI domain with a ground moat and single stitching bridge to limit digital noise coupling into the receiver front end.",
    ],
    firmwareSoftware: [
      "Bring-up firmware on the host MCU configures the SX1262 over SPI, runs continuous-wave and packet-mode test transmissions, and reports RSSI/SNR from received test packets back over serial for logging.",
      "A small Python tool on the bench side logs link-quality data during range and matching-network tuning tests so different component values could be compared against the same test packets.",
    ],
    bringUpValidation: [
      "Return loss (S11) of the matching network was measured directly with a NanoVNA at the antenna connector across the US915 band, iterating component values until the in-band return loss cleared the target threshold.",
      "Transmit output power and spectral mask were checked on a spectrum analyzer to confirm the harmonic filter suppressed out-of-band emissions to an acceptable level.",
      "Range and packet-error-rate testing was done outdoors at a fixed transmit power to sanity-check the electrical tuning against real-world link performance.",
    ],
    results: [
      "After one matching-network iteration, measured return loss across the US915 band cleared better than 15 dB, with output power and spectral mask within the target margins.",
      "Outdoor range testing at modest transmit power showed reliable packet delivery well beyond the project's target line-of-sight distance.",
    ],
    revision2: [
      "Add a footprint-compatible option for an integrated front-end module to compare insertion loss and cost against the discrete matching network.",
      "Bring the RF test point out to a dedicated SMA pad so future tuning doesn't require desoldering the antenna connector.",
      "Investigate a shielded can over the RF section for boards that will operate near noisy digital neighbors in the final enclosure.",
    ],
  },
  specs: [
    { label: "Transceiver", value: "Semtech SX1262" },
    { label: "Band", value: "US915 (902–928 MHz)" },
    { label: "Match topology", value: "Discrete pi-network + harmonic filter" },
    { label: "Antenna interface", value: "50 Ω, u.FL / SMA" },
    { label: "Host interface", value: "SPI + IRQ/GPIO" },
    { label: "Measured TX power", value: "Up to +20 dBm" },
  ],
  gallery: [
    { kind: "pcb-render", label: "RF section render, top copper", aspect: "4/3" },
    { kind: "schematic", label: "RF signal-chain schematic", aspect: "4/3" },
    { kind: "vna-plot", label: "S11 return-loss sweep, US915 band", aspect: "4/3" },
    { kind: "vna-plot", label: "Smith chart, pre- and post-tuning", aspect: "4/3" },
    { kind: "test-setup", label: "NanoVNA bench tuning setup", aspect: "4/3" },
    { kind: "photo", label: "Outdoor range-test setup", aspect: "4/3" },
  ],
};
