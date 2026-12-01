import type { Project } from "@/lib/types";

/**
 * Sources: https://github.com/Lucas-Poulos/red-light-panel
 * README, CHANGELOG, docs/design_notes.md, docs/block_diagram.md,
 * docs/power_budget.md, docs/pcb_fabrication_rules.md, bom/red-light-panel-bom.csv.
 * Commits all on 2026-08-17, author Lucas Poulos. No GitHub issues.
 * License CERN-OHL-P v2. No image files. Power-budget numbers are marked
 * in the repo as unverified placeholders.
 */
export const redLightPanel: Project = {
  title: "Red Light Panel",
  slug: "red-light-panel",
  description:
    "A battery-powered 660 nm red-light panel: 64 Luminus SST-10-DR LEDs, USB-C PD charging, and an STM32G031, drawn as a KiCad 10 schematic.",
  goal: "A battery-powered 660 nm panel: 64 Luminus SST-10-DR LEDs in two channels, charged from USB-C PD, with the schematic generated rather than drawn by hand.",
  year: "2026",
  featured: true,
  tags: ["LED driver", "USB-C PD", "Battery", "STM32", "KiCad"],
  role: "Sole author of the public design",
  tools: ["KiCad 10", "Python", "kiutils"],
  technicalAreas: ["pcb", "power"],
  hero: {
    kind: "pcb-render",
    label: "Red light panel — board",
    caption:
      "TODO (Luca): a render or a photo. Components are imported onto the board and it is not routed. The repo has no images.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "The red-light panel is a battery-powered 660 nm therapy light. The README describes a 4S2P pack of 18650 cells, USB-C Power Delivery charging, an LED load the project brief calls about 74 W across two PWM-dimmable channels, and an STM32 with a four-button interface. It is a KiCad 10 project. The schematic and the BOM are the work product. Placement and routing are explicitly out of scope for the pass that was committed, and the README says all 153 components are imported onto the board so it can be routed later.",
      "The README also says the schematic's full-hierarchy ERC is 0 errors, with 157 cosmetic off-grid warnings from the auto-placement and 3 expected library-symbol warnings. It then lists a long set of part and topology choices that still need review before fabrication. No build is recorded.",
    ],
    systemArchitecture: [
      "Seven hierarchical sheets, in the order the README gives them. The pack is 4S2P, protected by a BQ76920 AFE and a high-side dual-FET disconnect, with a reverse-polarity guard. USB-C comes in through a TPS25751 PD controller and a BQ25792 buck-boost charger. A TPS563201 buck makes the 3.3 V logic rail. Two LM3409HV P-FET buck LED drivers each feed one channel of the array. The array is 64 Luminus SST-10-DR-B130-K660 LEDs, arranged as two channels of eight parallel strings of four LEDs in series. An STM32G031K8T6 reads four buttons (power, dim up, dim down, mode) and a single-color status LED, and it is brought out to SWD.",
      "docs/power_budget.md is labeled a placeholder. It derives about 2.1 V forward per LED, about 8.4 V per string, and about 5 A per channel from a 0.02 Ω sense resistor, which is about 625 mA per string. Two channels at that current are about 84 W. The note says this is in the same range as the brief's 74 W figure and is not a match, and that the sense resistor or the string count has to be reconciled with a real target and with the Luminus thermal-derating curves. The cell it uses as an example is a Samsung INR18650-30Q, about 3000 mAh, for a pack near 86 Wh, and it sketches about an hour at full brightness. The same file says that runtime is not a substitute for a real power budget.",
    ],
    myContribution: [
      "All 15 commits are authored by Lucas Poulos on 17 August 2026. They add the KiCad 10 project, a Python generator that builds the seven sheets, the hand-drawn symbols for parts KiCad did not have, the SST-10 footprint, the BOM script, and the design notes.",
      "TODO (Luca): the generator comments say several values were calculated during generation and flagged rather than taken from a finished design review. Add which choices you have since confirmed.",
    ],
    technicalChallenges: [
      "The LED current and the pack energy are the open electrical problem. The topology (eight strings of four series LEDs per channel) is derived from forward-voltage and rail math, and the README says it was not specified by an itemized BOM. Until the sense resistor and the Luminus derating are checked, the 74 W brief and the 84 W estimate are two different targets.",
      "The charging front end is incomplete relative to TI's reference. The README says the BQ25792 wants ACFET and RBFET devices on ACDRV1, ACDRV2, BTST1, and BTST2, they were not in the original part list, and they were not added. The TPS25751 power path, from VBUS_IN through the internal switch to PPHV and DRAIN and on to the charger, is described as a best-effort reading of an ambiguous datasheet, not a copy of a TI reference design.",
      "Fine-pitch parts fight the fab rules the board is trying to hold. BQ25792 and TPS25751 are 0.4 mm pitch. docs/pcb_fabrication_rules.md sets board-wide clearance and track width at 0.15 mm, about 1.7× JLCPCB's 0.09 mm standard-service minimum, and says those QFNs may need a local escape-routing exception once layout starts. The surface finish is ENIG rather than HASL, for the same QFN solder-bridging reason.",
    ],
    engineeringDecisions: [
      "The schematics are generated, not drawn. tools/kicad_gen/ builds each sheet with kiutils from a declarative part list, patches two KiCad 10 file-format gaps, and then runs kicad-cli sch upgrade so the files on disk are KiCad's own rewrite. Connectivity is global labels placed on pin coordinates, with no wires. docs/design_notes.md says a local label did not connect to a coincident pin in this KiCad version, and that global labels did. Power rails are real power symbols rather than labels. The root sheet is only the seven sheet symbols.",
      "Several part numbers were corrected while generating, and the changelog records them as corrections rather than silent substitutions. TPS25750, marked not recommended for new designs, became TPS25751DREFR. TPD4S012DBVR became TPD4S012DRYR, and TPD4E001DZDR became TPD4E001DBVR, because the original package suffixes do not exist for those devices. The placeholder fuse became a Bel Fuse 0ZRE0025FF, 0.25 A hold, which the README says still has to be checked against the real current. The status LED became the single-color APT1608LSECK/J4-PRV after the bi-color name did not match a real part. Designators D6, D7, and D8 were renumbered to D69, D70, and D71 because they collided with the LED array's D5–D68.",
      "Symbols for the TPS25751DREFR, the BQ25792RQMR, the LM3409HV, and the two TPD4 devices were built by hand. The README says the pins came from TI's pin tables and that several pins have ambiguous electrical types in those tables.",
    ],
    schematicDesign: [
      "The generator is the source of the sheets, and the resulting .kicad_sch files open in KiCad 10. Project-local library tables point at KiCad 10's stock libraries plus libs/red-light-panel.kicad_sym and a custom SST-10-3535 footprint. The BOM script groups the hierarchical netlist by manufacturer part number, value, and footprint into 48 rows and 153 placed components. The README says every placed component has a footprint and there are no duplicate reference designators.",
      "Calculated values are flagged in the symbol's Value field where a datasheet equation was used instead of an itemized BOM line. The README names R3 (the 3.3 V feedback divider), R13 (the status-LED resistor), and the support passives for COFF, UVLO, bootstrap, ILIM, and the NTC. The GPIO map — I2C on PB6/PB7, PWM on PA6/PA7, buttons on PA0–PA3, the NTC on PA4, NRST on PF2 — is described as a reasonable assignment that has not been checked against the STM32G031 reference manual.",
    ],
    pcbDesign: [
      "The board is set up as a 2-layer, 1.6 mm, 1 oz / 1 oz JLCPCB standard-service design, with the rules stored in the project file and in red-light-panel.kicad_dru. Track and clearance floors are 0.15 mm. Hole-to-copper is 0.3 mm, via drill is 0.3 mm, and the minimum silkscreen is 0.15 mm line width and 1.0 mm text. The core is written as 1.53 mm FR-4, εr 4.6, loss tangent 0.02, which the fab-rules note attributes to JLCPCB's published 2-layer stackup.",
      "High-current nets have their own rule file so the LED and battery traces can be wider than the signal floor. The README says routing itself was not done in this pass. Two inductor footprints are called out as unfinished: L1, a Würth 744031220, uses a size-matched placeholder because KiCad has no exact footprint, and L2/L3, Vishay IHLP2525CZERR10M01, still need a switching-frequency calculation against the LM3409HV and the TPS563201 rather than the default values used here. J6's 2×5 1.27 mm header is electrically the SWD connector and is not the exact Samtec FTSH-105 footprint.",
    ],
    firmwareSoftware: [
      "The repository has no firmware. The schematic gives the STM32G031K8T6 its pins and its SWD header, and the README says that pin map is unverified. Dimming is the LM3409HV enable pin, driven as PWM from the MCU. The four buttons and the single status LED are the whole interface on sheet 7.",
      "TODO (Luca): there is no timer, mode, or current-control code in this repo.",
    ],
    bringUpValidation: [
      "The verification that was run is kicad-cli schematic ERC, reported as 0 errors. The README's bring-up gate is the open-items list: the missing charger FETs, the hand-built symbols, the LED-array current, the GPIO map, the inductor values, the fuse hold current, and the placeholder footprints.",
      "TODO (Luca): optical power, LED current, and temperature are not in the repository.",
    ],
    results: [
      "The committed result is a 153-component schematic with a clean ERC, a grouped BOM of 48 lines, and a 2-layer board file whose design rules are set and whose copper is not routed. The 74 W and 84 W figures, and the one-hour runtime sketch, are the power-budget note's own unverified arithmetic.",
      "TODO (Luca): if you have built a panel, the measured irradiance and runtime belong here.",
    ],
    revision2: [
      "The README already lists the pre-fab review. The electrical gaps are the BQ25792 input FETs, a confirmed TPS25751 power path, a single LED-current target that matches both the brief and the Luminus curves, and inductor values from the controller equations. The layout gaps are a real footprint for the Würth 744031220, a checked Samtec SWD footprint, and a local clearance exception if the 0.4 mm QFNs cannot escape at 0.15 mm.",
      "TODO (Luca): mark which of those you have already decided.",
    ],
  },
  specs: [
    { label: "LEDs", value: "64× SST-10-DR-B130-K660, 660 nm" },
    { label: "Array", value: "2 channels × 8 parallel × 4 series" },
    { label: "LED drivers", value: "2× LM3409HV" },
    { label: "LED load", value: "~74 W brief; ~84 W estimate" },
    { label: "Pack", value: "4S2P 18650 (cell MPN is an example)" },
    { label: "Charge", value: "TPS25751 PD + BQ25792" },
    { label: "Protection", value: "BQ76920, high-side FETs" },
    { label: "Logic", value: "TPS563201, 3.3 V" },
    { label: "MCU", value: "STM32G031K8T6" },
    { label: "Interface", value: "4 buttons, one status LED, SWD" },
    { label: "Board", value: "2-layer, 1 oz, 1.6 mm, ENIG" },
    { label: "Status", value: "ERC-clean schematic; unrouted" },
  ],
  gallery: [
    {
      kind: "block-diagram",
      label: "Power path",
      caption:
        "TODO (Luca): docs/block_diagram.md says the drawing is still a placeholder.",
      aspect: "16/9",
    },
    {
      kind: "schematic",
      label: "LED array",
      caption: "TODO (Luca): export sheet 5. No image is committed.",
      aspect: "4/3",
    },
    {
      kind: "pcb-render",
      label: "Board outline",
      caption:
        "TODO (Luca): the board file has the components imported and no routing to render.",
      aspect: "4/3",
    },
  ],
  links: [
    {
      label: "github.com/Lucas-Poulos/red-light-panel",
      href: "https://github.com/Lucas-Poulos/red-light-panel",
    },
  ],
  references: [
    { label: "README", href: "https://github.com/Lucas-Poulos/red-light-panel/blob/main/README.md" },
    { label: "Design notes", href: "https://github.com/Lucas-Poulos/red-light-panel/blob/main/docs/design_notes.md" },
    { label: "Block diagram notes", href: "https://github.com/Lucas-Poulos/red-light-panel/blob/main/docs/block_diagram.md" },
    { label: "Power budget", href: "https://github.com/Lucas-Poulos/red-light-panel/blob/main/docs/power_budget.md" },
    { label: "Fab rules", href: "https://github.com/Lucas-Poulos/red-light-panel/blob/main/docs/pcb_fabrication_rules.md" },
    { label: "BOM", href: "https://github.com/Lucas-Poulos/red-light-panel/blob/main/bom/red-light-panel-bom.csv" },
    { label: "Changelog", href: "https://github.com/Lucas-Poulos/red-light-panel/blob/main/CHANGELOG.md" },
    { label: "Sheet generator", href: "https://github.com/Lucas-Poulos/red-light-panel/blob/main/tools/kicad_gen/builder.py" },
  ],
};
