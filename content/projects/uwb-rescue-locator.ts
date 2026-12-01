import type { Project } from "@/lib/types";

/**
 * Sources: https://github.com/Lucas-Poulos/uwb-rescue-locator
 * README (status and design-specifications sections, last updated 2026-11-06),
 * docs/system-overview.md, docs/positioning.md, docs/decisions.md,
 * docs/bom-cost.md, firmware/README.md, wristband and bay-station sheets.
 * Open GitHub issue #2. Open PR #7 (Wi-Fi co-processor) is not merged.
 * Commit authors on main: Lucas-Poulos 29, Luca 4, williamjappe 11.
 * No image files in the tree.
 */
export const uwbRescueLocator: Project = {
  title: "UWB Rescue Locator",
  slug: "uwb-rescue-locator",
  description:
    "A two-board UWB positioning system: a DWM3001C wristband tag and a four-anchor DW3210 bay station that reports the tag over Bluetooth LE.",
  goal: "Find a wristband tag from a four-anchor bay station, to a stated target of 10–30 cm at about 10 m on Channel 5, and report the fix over Bluetooth LE to a laptop.",
  year: "2026",
  featured: true,
  tags: ["UWB", "nRF52", "KiCad", "Positioning", "BLE"],
  role: "Primary committer; hardware shared with williamjappe",
  tools: ["KiCad 10.0.5", "kicad-cli"],
  technicalAreas: ["pcb", "rf", "power", "mechanical"],
  hero: {
    kind: "block-diagram",
    label: "UWB rescue locator — wristband and bay station",
    caption:
      "TODO (Luca): a photo or render of either board. The repository has no images.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "The UWB rescue locator is a two-board positioning system for a rescue and safety use case. A person wears a wristband tag. A fixed bay station locates that tag in 3D from four anchors and reports it over Bluetooth LE to a laptop nearby. docs/system-overview.md calls the intended use an outdoor safety and rescue tracker. The same page says an earlier idea, uploading from the station to the internet, was dropped on 19 September 2026 once the team confirmed a laptop would be present.",
      "The README's performance target is 10–30 cm at about 10 m, on UWB Channel 5 (6489.6 MHz). That is a target. The repository records no measured fix. Schematic capture is in progress on both boards, and the README says firmware has not been written.",
    ],
    systemArchitecture: [
      "Positioning is a hybrid of two-way ranging and time-difference of arrival, not four identical ranges. The center anchor, A0, ranges to the tag for distance. The three outer anchors timestamp the same tag transmission and give direction from the arrival-time differences. The README says one tag transmission is supposed to produce all four measurements, because the wristband is the power-constrained side. The four anchors are not interchangeable.",
      "The wristband is one Qorvo DWM3001C. That module contains a DW3110 UWB transceiver, an nRF52833, a LIS2DH12 accelerometer, and both antennas. Around it is a small battery path: a JST-PH cell, an AO3401A reverse-polarity FET, a DW01A with an FS8205 protection MOSFET, an MCP73831 charger from USB-C, and a regulator down to 3.3 V. The current regulator decision, recorded in docs/decisions.md on 23 September 2026 and in the README's design-specifications table, is a TI TPS7A0233PDBVR. Earlier notes and the wristband status table still name the MCP1700T-3302E/TT it replaced.",
      "The bay station is one PCB with four discrete Qorvo DW3210 transceivers (U4 is A0, U5–U7 are A1–A3), a shared 38.4 MHz reference, and a Fanstel BT840 module (nRF52840) as the host that speaks BLE to the laptop. The antennas are not on that PCB. The README says a board-sized baseline would give about 17 degrees of bearing error, so the antennas move out on roughly 1–2 m of coax to a rigid frame, on SMA connectors, because Channel 5 is above the 6 GHz rating of U.FL. The station also carries a u-blox MAX-M10S GNSS receiver, an LIS3MDL magnetometer, and an LIS2DH accelerometer so a fix can be turned into a position and a heading. Power is a barrel jack and a USB-C power input into an MCP73871 power-path charger, a MAX17048 fuel gauge, and a TI TPS62A02PDDCR buck.",
    ],
    myContribution: [
      "This is a team repository, and the README describes it as a university prototype that is not going through FCC or CE certification. On main, 33 commits are authored by Luca (29 as Lucas-Poulos and 4 as Luca) and 11 by williamjappe. Luca's commits include the early sheet scaffolding, the passives reference compiled from datasheets, the power and debug wiring, the bay-station I2C pull-ups, the per-anchor DW3210 decoupling set ported from Qorvo's reference design, the design-specifications section of the README, and landing the wristband branch that carries the DWM3001C, the TPS7A02, and the wristband PCB.",
      "williamjappe's commits include the positioning write-up, the bay station's move to four discrete DW3210s and a Fanstel BT840 host, the GNSS, magnetometer, and tilt parts, the enclosure notes, the 4-layer stackup, and an ERC pass that fixed 71 off-grid pins.",
      "TODO (Luca): replace the commit split above with the role you want on the page. The repository does not state a title.",
    ],
    technicalChallenges: [
      "The clock is the constraint the README treats as structural. A DWM3000 module exposes no clock pin, so four of them cannot share a time base, and the README says 1 ns of clock error is 30 cm of position error. The resolved architecture is four DW3210s on one board, fed from one 38.4 MHz TCXO through a 1:4 low-skew buffer, AC-coupled with 2200 pF into each XTI and 1 pF from each XTO to ground. The TCXO and the buffer do not have part numbers. Issue #2 calls that the linchpin that is still open, and the clock-distribution sheet has the coupling capacitors placed and the oscillator unselected.",
      "Array calibration is called out as required rather than optional. The firmware README says a generic ±6 cm node calibration, from Table 14 of the DW3000 datasheet, is about 85 cm of position error at a 1 m baseline, which misses the 10–30 cm target. The calibration procedure and fixture are still open.",
      "Going discrete also drops the module's pre-certified radio. docs/decisions.md records that as acceptable because the build is a university prototype and is not sold. The README says that assumption has to be reopened if the project is ever marketed.",
    ],
    engineeringDecisions: [
      "The wristband stayed a module. A single transceiver has nothing to synchronize against, so the DWM3001C keeps its integrated antennas and its integrated nRF52833. An external IMU on the wristband was proposed and rejected on 28 September 2026; the decision note says the module's LIS2DH12 covers motion gating, which is left as firmware work. The same note says the module's I2C0 pins are unconnected on the schematic, and that talking to the accelerometer may still need two pull-ups if Qorvo did not fit them inside the module.",
      "The bay-station host is the Fanstel BT840, replacing an ESP32-S3-WROOM-1 after the Wi-Fi and internet requirement was dropped. Programming moved to SWD. A second USB-C that had existed for ESP32 native USB was deleted with that change. Pull request #7, still open, proposes putting an ESP32-C5 back on the board as an SPI Wi-Fi co-processor. The README says that PR needs a team decision and is not part of the current design.",
      "Regulators are sized from the README's own estimates, which it says to recheck once the clock parts exist. The wristband estimate is about 43 mA against the TPS7A02's 200 mA rating, stated as 4.6× headroom, with standby around 2.7 µA. The bay-station estimate is about 347–682 mA against the TPS62A02's 2 A rating, stated as 3–6× headroom.",
    ],
    schematicDesign: [
      "KiCad cannot hold both boards in one project, so the repo has two: wristband/ and bay-station/, sharing symbols and footprints under shared/. The team standard recorded in the README is KiCad 10.0.5. The wristband has seven hierarchical sheets and the bay station has ten. Reference designators are unique per board.",
      "The README's sheet table, updated through 6 November 2026, says the wristband power sheet is wired and ERC-clean aside from one cosmetic warning. The radio, mechanical, regulation, programming, indicator, and test-point sheets are placement only. The bay-station power sheet is wired, with eight known ERC items documented in power_bms_notes.md. Regulation is partially wired: the TPS62A02's VIN, EN, and PG were still unconnected as of the 29 September note. Programming and debug has a ground tie and is otherwise unwired. Connectivity, the UWB array, the clock distribution, indicators, test points, and the GNSS sheet are placement only. The UWB array sheet does carry the four DW3210s, GPIO straps, IRQ pulldowns, and the decoupling set C40–C74, FB1–FB4, and R33–R36 taken from Qorvo's Figure 32.",
      "Footprints are missing for the two modules that matter most. The README says U3 on both boards (the BT840, 65 pins, and the DWM3001C, 48 pins), the bay-station buck inductor L1 (Coilcraft XGL3520-102MEC), and the reset button SW2 have no footprint. The MAX17048 footprint is marked as a placeholder pending one land-pattern dimension. Standard passives for the project are 0603.",
    ],
    pcbDesign: [
      "The bay-station board file has a 4-layer controlled-impedance stackup taken from DW3000 Section 7.3.2 Figure 35, 1.048 mm finished, and is otherwise empty: the README says 0 footprints and no outline, because the schematic is not ready to import.",
      "The wristband board is further along. A correction in the README dated 6 November 2026 says the wristband PCB already has 36 footprints, a routed outline, and real DRC findings: 100 unrouted ratsnest items, plus silkscreen and clearance violations, from the DWM3001C migration. The DWM3001C itself is not among those 36 footprints, because it has no footprint assigned.",
      "The mechanical design of the antenna frame, including A0's 20–30 cm offset out of the A1–A3 plane, is described in the positioning document and is not drawn in this repository. The bay-station mechanical sheet is four M3 mounting holes. The wristband mechanical sheet is four M2 holes.",
    ],
    firmwareSoftware: [
      "firmware/README.md says nothing has been written. The directories exist so the work has a place: bay-station for the nRF52840, wristband for the nRF52833 inside the DWM3001C, common for a shared protocol, and tools for calibration. The toolchain choice between the nRF5 SDK and Zephyr or the nRF Connect SDK is recorded as open.",
      "The same file lists the software the accuracy target depends on. The bay station needs a DW3000 driver that can talk to four chips (the note says the commonly used community driver was trimmed to one device per board), an exchange where A0 ranges and A1–A3 timestamp the same transmission, a position solve, a calibration table, GNSS averaging, and a tilt-compensated magnetometer heading. The wristband's job is to transmit, take part in the ranging exchange with A0, and sleep. Motion gating on the module's accelerometer is described as the largest battery lever, and it is blocked on the unanswered pull-up question above.",
    ],
    bringUpValidation: [
      "No board bring-up is recorded. The checks that do exist are schematic ERC and, on the wristband, PCB DRC. The README tells contributors to run kicad-cli sch erc and pcb drc from a scratch directory, because the tool writes report files into the working directory. It also documents that kicad-cli silently reports an empty schematic when a symbol uses KiCad's extends mechanism, which is why both boards carry a flattened copy of the AO3401A.",
      "TODO (Luca): bench photos, ranging logs, or a current measurement.",
    ],
    results: [
      "The published numbers are design targets and cost estimates, not measurements. The README's quick-reference table lists 10–30 cm at about 10 m, a link budget of 86 dB available on Channel 5 at 850 kbps with a 1024-symbol preamble and about 17 dB of margin at 10 m, and a parts estimate from docs/bom-cost.md of about $67 for the wristband, about $278 for the bay station, and about $345 for one prototype pair at hobbyist quantity-one pricing.",
      "Issue #2, opened from the review of the positioning-architecture change, is still open. It tracks the missing TCXO and fan-out buffer, the four missing footprints, manufacturer part numbers not yet copied onto the symbols, and a missing TVS on the wristband USB-C VBUS net.",
    ],
    revision2: [
      "The README's own next-work list puts the bay-station anchor rework first: four DW3210s, a chosen TCXO and buffer, and the antennas on coax. Wiring the placement-only sheets is next, and the wristband can proceed without the anchor rework. After that it names a real footprint for the XGL3520 inductor, the mechanical frame, the BLE payload the laptop actually receives, and PCB layout.",
      "TODO (Luca): say which of those you own.",
    ],
  },
  specs: [
    { label: "Target accuracy", value: "10–30 cm at ~10 m" },
    { label: "UWB channel", value: "Channel 5, 6489.6 MHz" },
    { label: "Wristband radio", value: "Qorvo DWM3001C (DW3110 + nRF52833)" },
    { label: "Bay-station radios", value: "4× Qorvo DW3210" },
    { label: "Bay-station host", value: "Fanstel BT840 (nRF52840), BLE" },
    { label: "Clock", value: "38.4 MHz TCXO, part unselected" },
    { label: "Antennas", value: "SMA coax to a frame, ~1–2 m" },
    { label: "Wristband regulator", value: "TI TPS7A0233PDBVR, 3.3 V" },
    { label: "Bay-station regulator", value: "TI TPS62A02PDDCR buck, 2 A" },
    { label: "Georeference", value: "MAX-M10S, LIS3MDL, LIS2DH" },
    { label: "Prototype cost", value: "~$345 qty-1, per bom-cost.md" },
    { label: "Firmware", value: "Not started" },
  ],
  gallery: [
    {
      kind: "block-diagram",
      label: "System diagram",
      caption:
        "TODO (Luca): redraw the README's wristband / four-anchor / laptop diagram as an image.",
      aspect: "16/9",
    },
    {
      kind: "schematic",
      label: "Wristband radio sheet",
      caption: "TODO (Luca): export the DWM3001C sheet. No render is in the repo.",
      aspect: "4/3",
    },
    {
      kind: "pcb-render",
      label: "Wristband PCB",
      caption:
        "TODO (Luca): the wristband board has 36 footprints and an outline, and no exported render.",
      aspect: "4/3",
    },
    {
      kind: "cad-render",
      label: "Antenna frame",
      caption:
        "TODO (Luca): the frame, including A0's out-of-plane offset, is described and not drawn.",
      aspect: "4/3",
    },
  ],
  links: [
    {
      label: "github.com/Lucas-Poulos/uwb-rescue-locator",
      href: "https://github.com/Lucas-Poulos/uwb-rescue-locator",
    },
  ],
  references: [
    { label: "README", href: "https://github.com/Lucas-Poulos/uwb-rescue-locator/blob/main/README.md" },
    { label: "System overview", href: "https://github.com/Lucas-Poulos/uwb-rescue-locator/blob/main/docs/system-overview.md" },
    { label: "Positioning", href: "https://github.com/Lucas-Poulos/uwb-rescue-locator/blob/main/docs/positioning.md" },
    { label: "Decisions", href: "https://github.com/Lucas-Poulos/uwb-rescue-locator/blob/main/docs/decisions.md" },
    { label: "BOM cost", href: "https://github.com/Lucas-Poulos/uwb-rescue-locator/blob/main/docs/bom-cost.md" },
    { label: "Firmware notes", href: "https://github.com/Lucas-Poulos/uwb-rescue-locator/blob/main/firmware/README.md" },
    { label: "Wristband project", href: "https://github.com/Lucas-Poulos/uwb-rescue-locator/blob/main/wristband/wristband.kicad_pro" },
    { label: "Bay station project", href: "https://github.com/Lucas-Poulos/uwb-rescue-locator/blob/main/bay-station/bay-station.kicad_pro" },
    { label: "Open issue #2", href: "https://github.com/Lucas-Poulos/uwb-rescue-locator/issues/2" },
  ],
};
