import type { Project } from "@/lib/types";

/**
 * Sources: https://github.com/Lucas-Poulos/Candle-Maker-PCB
 * README (including the four images attached to it), Altium project
 * Sp25-Candle_Maker under altium-project-files/, and the visible part
 * comments in those schematics. Commits 2025-03-20 and 2025-03-21,
 * authors Luca and Lucas-Poulos. No GitHub issues. No firmware.
 *
 * The Rev 1.0.0 render credits five names. This page does not assign
 * the layout to one person.
 */
export const candleMakerPcb: Project = {
  title: "Candle Maker PCB",
  slug: "candle-maker-pcb",
  description:
    "A Spring 2025 Altium board, Candle Maker S25 Rev 1.0.0, with a 24 V power stage, an ESP32-WROOM-32, and motor-driver circuitry.",
  goal: "Rev 1.0.0 of a team board: a 24 V input, two bucks, an ESP32-WROOM-32, and motor-driver circuitry. The README calls it a high-current design. The silkscreen credits five people.",
  year: "2025",
  featured: false,
  tags: ["Altium", "Power", "ESP32", "Motor driver"],
  role: "Repo author; silkscreen credits a five-person team",
  tools: ["Altium Designer"],
  technicalAreas: ["pcb", "power"],
  hero: {
    kind: "pcb-render",
    label: "Candle Maker S25 Rev 1.0.0",
    caption: "Altium 3D view attached to the repository README.",
    aspect: "1/1",
  },
  content: {
    overview: [
      "Candle Maker PCB is an Altium project, Sp25-Candle_Maker, committed on 20 and 21 March 2025. The README titles it as a high-current power layout and says the power stage is two buck converters at 9 A each. The 3D view attached to that README is silkscreened Candle Maker S25 - Rev 1.0.0 and credits L. Poulos, J. Goodwin, R. Chen, N. Varga, and M. Fox.",
      "The repository holds the schematics, a PCB document (Candle_Main_PCB.PcbDoc), a connector STEP file, and those four README images. It does not hold firmware, a BOM export, or a written bring-up note.",
    ],
    systemArchitecture: [
      "The power sheet is drawn from a +24 V input (terminal block comment 1714955) through two Vishay SIC438BED-T1-GE3 synchronous bucks. The schematic image in the README is one of them: 24 V in, inductor marked IHLP4040, feedback divider, and a rail labeled +12 V. The 3D view shows two Vishay buck packages, test points marked +12 V, +5 V, and +3V3, and a green +24 V terminal. The same sheet's part comments include ADP3339AKCZ-3.3-RL and ADP3339AKCZ-5-R7 LDOs.",
      "The MCU sheet's visible parts are an ESP32-WROOM-32, a CP2102-GMR USB-to-UART bridge, AO3400A MOSFETs, a micro-USB receptacle, a tactile switch, and a green LED. Two further sheets each place an MCP23017-E/SS 16-bit I/O expander. A motors sheet and a VNH5019 sheet use the ST VNH5019ATR-E, with the usual current-sense and diagnostic passives and a red and a green LED. The Rev 1.0.0 render shows six large power ICs along the bottom edge. A solenoid sheet is a TIP120, a 1N4007, and a 2.2 kΩ resistor on +24 V, and the render labels a solenoid connector. The heating sheet includes a 74LVC1T45GW,125 level translator, a D2PAK N-channel MOSFET whose library text reads 100 V and 80 A, and an avalanche diode, feeding several 2-pin 1.25 mm headers. The cooling sheet is +12 V and +5 V connectors. A UI sheet has an 8-pin 1.25 mm shrouded header.",
    ],
    myContribution: [
      "The five commits that put this project on GitHub are Luca's (three as Luca, two as Lucas-Poulos). They upload the Altium files and the README images. The silkscreen on the render credits five people, and the repository does not say who owned which sheet.",
      "TODO (Luca): write the sentence that should replace this. The files show a team board and do not show your share of it.",
    ],
    technicalChallenges: [
      "The README frames the work as a high-current layout. The copper screenshot attached to it shows wide pours around the two bucks, from the +24 V terminal into the Vishay packages and out toward the +12 V pour. The repo does not record a current measurement, a temperature, or a voltage drop.",
      "TODO (Luca): the README says 9 A per buck. The SIC438BED library description stored in the Altium file says 8 A. Confirm which rating you want on this page.",
    ],
    engineeringDecisions: [
      "The rails visible on the sheets and on the render are +24 V in, +12 V from the bucks, and +5 V and +3.3 V from the ADP3339 LDOs. Motor current goes through the VNH5019 sheet. The solenoid is a separate +24 V transistor switch rather than another half-bridge. GPIO count is extended with two MCP23017 expanders instead of only the ESP32's own pins.",
      "Notes written on the cover sheet and the power sheet, in the Altium files, are still open questions: add an on/off switch, recheck every GPIO and the ESP32 boot pins, make sure the do-not-populate capacitors on the motor-driver sheets are not fitted, consider tying the LCD backlight to power to save a GPIO, add the missing connectors, and decide whether the motors should move to separate boards.",
    ],
    schematicDesign: [
      "The project file is Sp25-Candle_Maker.PrjPcb. Hierarchical sheets in the tree are CoverPage, power, POWER_SHEET, LDO, MCU, GPIO_EXPANDER_A, GPIO_EXPANDER_B, MOTORS, VNH5019, SOLENOID, HEATING, COOLING, and UI. LDO.SchDoc and power.SchDoc contain notes rather than placed parts; the bucks and the ADP3339 LDOs are on POWER_SHEET. Part comments cited above are the text stored on those sheets, not a separate BOM.",
      "TODO (Luca): a released BOM, with the fitted MOSFET on the heating sheet named. The D2PAK on that sheet has a library description and no manufacturer part number in the text extracted from the file.",
    ],
    pcbDesign: [
      "Candle_Main_PCB.PcbDoc is in the repository. The README images are the public view of it: a finished-looking 3D render of Rev 1.0.0, a closer 3D view of the two bucks, and a copper view of that same region. Layer count, copper weight, and board dimensions are not written down anywhere in the repo, and they are not readable from the PCB file as text.",
      "TODO (Luca): add the layer count, the outline size, and the copper weight from the Altium stackup.",
    ],
    firmwareSoftware: [
      "There is no firmware in the repository. The MCU sheet is an ESP32-WROOM-32 with a CP2102 and a micro-USB connector, and the cover-sheet notes say the boot pins still need a check. The UI sheet and the backlight note imply a display, and no display part is named in the text extracted from the sheets.",
      "TODO (Luca): the ESP32 pin map and the firmware, if they exist elsewhere.",
    ],
    bringUpValidation: [
      "Nothing in the repository describes a powered board. The open notes on the cover sheet are the closest thing to a review list: the on/off switch, the GPIO and boot-pin check, and the do-not-populate motor capacitors.",
      "TODO (Luca): if Rev 1.0.0 was built, say what was measured on the 12 V rail and on a motor output.",
    ],
    results: [
      "The published result is the Rev 1.0.0 Altium project and the four images on the README. No electrical measurement is attached.",
      "TODO (Luca): load current, ripple, or a photo of the assembled board.",
    ],
    revision2: [
      "The notes already in the schematics are the revision list: an on/off switch, a confirmed ESP32 boot-pin assignment, connectors that are still missing, a decision on whether the motor drivers stay on this board, and a check that the motor-driver do-not-populate capacitors stay off the assembly.",
      "TODO (Luca): add anything you learned from the build that those notes do not capture. Also confirm the 9 A versus 8 A buck rating before this page quotes a current.",
    ],
  },
  specs: [
    { label: "Project", value: "Sp25-Candle_Maker, Rev 1.0.0" },
    { label: "Input", value: "+24 V (terminal 1714955 on the sheet)" },
    { label: "Bucks", value: "2× SIC438BED-T1-GE3" },
    { label: "Buck current", value: "9 A each in the README" },
    { label: "LDOs", value: "ADP3339, 3.3 V and 5 V" },
    { label: "MCU", value: "ESP32-WROOM-32" },
    { label: "USB", value: "CP2102-GMR, micro-USB" },
    { label: "GPIO", value: "2× MCP23017-E/SS" },
    { label: "Motors", value: "VNH5019ATR-E sheet" },
    { label: "Solenoid", value: "TIP120 on +24 V" },
    { label: "Tool", value: "Altium Designer" },
    { label: "Credits on silk", value: "Poulos, Goodwin, Chen, Varga, Fox" },
  ],
  gallery: [
    {
      kind: "pcb-render",
      label: "Power stage, 3D",
      caption: "The two Vishay bucks, from the README.",
      aspect: "1/1",
    },
    {
      kind: "pcb-render",
      label: "Power-stage copper",
      caption: "Copper around the bucks, from the README.",
      aspect: "1/1",
    },
    {
      kind: "schematic",
      label: "12 V buck schematic",
      caption: "SIC438BED-T1-GE3 from 24 V to the +12 V rail, from the README.",
      aspect: "16/9",
    },
  ],
  links: [
    {
      label: "github.com/Lucas-Poulos/Candle-Maker-PCB",
      href: "https://github.com/Lucas-Poulos/Candle-Maker-PCB",
    },
  ],
  references: [
    { label: "README", href: "https://github.com/Lucas-Poulos/Candle-Maker-PCB/blob/main/README.md" },
    { label: "Project", href: "https://github.com/Lucas-Poulos/Candle-Maker-PCB/blob/main/altium-project-files/Sp25-Candle_Maker.PrjPcb" },
    { label: "PCB", href: "https://github.com/Lucas-Poulos/Candle-Maker-PCB/blob/main/altium-project-files/Candle_Main_PCB.PcbDoc" },
    { label: "Power sheet", href: "https://github.com/Lucas-Poulos/Candle-Maker-PCB/blob/main/altium-project-files/POWER_SHEET.SchDoc" },
    { label: "MCU sheet", href: "https://github.com/Lucas-Poulos/Candle-Maker-PCB/blob/main/altium-project-files/MCU.SchDoc" },
    { label: "Motors sheet", href: "https://github.com/Lucas-Poulos/Candle-Maker-PCB/blob/main/altium-project-files/MOTORS.SchDoc" },
    { label: "Heating sheet", href: "https://github.com/Lucas-Poulos/Candle-Maker-PCB/blob/main/altium-project-files/HEATING.SchDoc" },
    { label: "Cover page", href: "https://github.com/Lucas-Poulos/Candle-Maker-PCB/blob/main/altium-project-files/CoverPage.SchDoc" },
  ],
};
