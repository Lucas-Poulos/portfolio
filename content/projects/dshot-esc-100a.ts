import type { Project } from "@/lib/types";

/**
 * Sources: https://github.com/Lucas-Poulos/dshot-esc-100a
 * README, docs/architecture.md, docs/layout.md, docs/power-budget.md,
 * docs/shoot-through.md, docs/gate-driver-config.md, firmware/README.md,
 * manufacturing/BOM.md, manufacturing/dshot-esc-100a/ISSUES.md.
 * Commits 2026-09-25 through 2026-09-28, all authored by Lucas-Poulos.
 * No GitHub issues. The repo contains no image files.
 */
export const dshotEsc100a: Project = {
  title: "DShot ESC 100A",
  slug: "dshot-esc-100a",
  description:
    "A 12 V, 100 A three-phase all-N-channel drone ESC: DRV8323R gate driver, twelve TPHR8504PL MOSFETs, and an STM32G071CBT6 running AM32 for DShot.",
  goal: "A single-motor 3S brushless ESC specified at 100 A continuous and 150 A for 10 s, speaking DShot through AM32, with an all-N-channel bridge whose high side is driven above the battery.",
  year: "2026",
  featured: true,
  tags: ["Motor drive", "DShot", "STM32", "KiCad", "Power"],
  role: "Sole author of the public design",
  tools: ["KiCad 10", "Python"],
  technicalAreas: ["pcb", "firmware", "power"],
  hero: {
    kind: "pcb-render",
    label: "DShot ESC 100A — board floorplan",
    caption:
      "TODO (Luca): export a render. The repository has a KiCad board and no image files.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "dshot-esc-100a is a single-motor brushless ESC for a high-power 12 V drone motor. The public design is a 3S LiPo board (9.0–12.6 V, operating range 6–16 V) specified at 100 A continuous, about 1.2 kW, and 150 A for 10 s. Six switch positions are each two paralleled N-channel MOSFETs, twelve FETs in total, driven by a DRV8323R and commanded by an STM32G071CBT6 running the AM32 open-source firmware so the board speaks DShot150/300/600/1200.",
      "The repository's own status, as of the 28 September 2026 commit, is schematic complete and ERC-clean at 160 components, with the PCB floorplanned and DRC-clean. Routing has not started. The manufacturing issue log says the design has not been fabricated.",
    ],
    systemArchitecture: [
      "Battery current enters on high-current terminals, through a bulk capacitor bank (three 330 µF polymer capacitors and twenty-four 10 µF MLCCs) and an SMBJ20A TVS, into the three-phase bridge. A DRV8323R smart gate driver sits between the MCU and the FETs. It provides the high-side charge pump, the low-side VGLS regulator, a hardware dead-time block, VDS overcurrent, three current-sense amplifiers, and an integrated buck that makes the 3.3 V rail.",
      "The STM32G071CBT6 (LQFP-48) runs AM32. TIM1 generates the six PWM outputs with hardware dead time, COMP2 reads back-EMF against a virtual neutral, and DShot comes in on PB4. Phase current is measured with a single 0.25 mΩ shunt, four 1 mΩ 2512 resistors in parallel, into one of the driver's sense amplifiers. The other two amplifiers are tied off. A sheet of six SN74LVC1G97 gates sits between the timer outputs and the driver inputs as a combinational shoot-through interlock, and nFAULT is wired toward TIM1_BKIN.",
    ],
    myContribution: [
      "Every commit on the repository is authored by Lucas-Poulos, across four commits from 25 to 28 September 2026. The tree is the schematic (six hierarchical sheets, generated from the Python in scripts/), the PCB floorplan, the BOM, the AM32 target header, the DRV8323RS SPI init, and the design notes those files depend on.",
      "TODO (Luca): add anything this repository does not show — a lab measurement, a photo of a built board, or work that lived outside this repo.",
    ],
    technicalChallenges: [
      "The high side has to be N-channel. The architecture note says a P-channel FET with a usable R_DS(on) at this current does not exist in a package the board can use, so the high-side gate has to be driven above the battery. The DRV8323R does that with an on-chip charge pump rather than a bootstrap capacitor, which is what lets the high side stay enhanced at 100% duty.",
      "Shoot-through is treated as the failure that ends the board. The shoot-through note estimates 12 V into 2 × 0.43 mΩ as roughly 14 kA, limited by parasitics, and says no fuse is fast enough. The design stacks four independent preventions: TIM1 hardware dead time of 625 ns (DEAD_TIME 40 at a 64 MHz timer clock), the DRV8323R's own cross-conduction lockout, the six SN74LVC1G97 interlocks, and gate-source pulldowns plus series gate resistors. nFAULT into TIM1 break is a fifth path that drops all six outputs without firmware in the loop. The dead-time budget is derived from the FET's gate charge in docs/shoot-through.md; the note says the 625 ns is margin, because sink current is set higher than source current so the outgoing FET is already off before the incoming one conducts.",
      "The commutation loop sets the stackup. docs/layout.md works di/dt at 150 A and 50 ns as 3 A/ns, and argues that loop inductance is the distance to the return plane. The chosen stack puts all twelve FETs on the top layer over an unbroken ground plane 0.20 mm below, which that note calculates as 0.54 nH and 1.6 V of overshoot. A symmetric 0.5 mm 4-layer stack is called out as something the fab must not substitute.",
    ],
    engineeringDecisions: [
      "Two FETs per switch, not three. The architecture note says two halves the conduction loss of one position while keeping gate charge near 206 nC, which the DRV8323R charge pump can still refresh at 48 kHz. A third FET is described as pushing the charge pump and buying less than the first doubling.",
      "40 V FETs (Toshiba TPHR8504PL, 0.85 mΩ max at 10 V, 25 °C) on a 12 V bus. The note's reason is switch-node ringing: even 5 nH at a 150 A, 100 ns edge is 7.5 V of overshoot on top of a 12.6 V rail.",
      "One low-side shunt, with the driver's three sense amplifiers wired so only one reads bus current. Per-phase current for FOC is described as deferred. The gate driver is a dual build on one VQFN-48 footprint: DRV8323RS, configured over SPI, is the default because source and sink current can be set independently; DRV8323RH is the resistor-programmed alternate. Reverse-polarity protection is omitted on purpose (issue ESC-006). The note says an ideal-diode FET at 100 A would add about 0.5 mΩ, about 5 W, and the mitigation is the polarized XT90 connector.",
    ],
    schematicDesign: [
      "Six sheets: power input, gate driver, power stage, MCU, sense, and protection. The schematics in design/ are generated by scripts/gen_project.py and the symbol generators; the README says the schematic is not hand-saved from the KiCad GUI. scripts/verify_project.py is the check that refuses a broken project, and scripts/calc_deadtime.py and scripts/calc_power.py reproduce the numbers in the docs.",
      "The generated BOM lists 43 lines and 160 placements, with LCSC part numbers, dated 25 September 2026. The MCU symbol value is STM32G071CBT6. Sense covers back-EMF dividers, a virtual neutral, a VBAT divider (100 kΩ / 10 kΩ), and an NCP18XH103F03RB NTC.",
    ],
    pcbDesign: [
      "The floorplan is 80 × 68 mm, 4 layers, 1.6 mm, 2 oz copper on the outer layers. docs/layout.md records the placement as DRC-clean at 0 violations, with 382 unconnected items expected because nothing is routed. All twelve FETs sit on the top copper in three identical columns so each phase commutates the same way. In1.Cu is a solid power ground under the bridge. In2.Cu is reserved for gate and sense routing plus an analog-ground island under the driver. The bottom copper carries the three phase lanes out to the motor terminals and the logic, which is kept at x < 29 mm.",
      "Battery and phase connections use a custom HighCurrentTerminal_8AWG footprint: a 3.6 mm plated hole for 8 AWG, a 9 mm annular pad on both outer layers, and solder mask pulled back so the joint can be flooded. That footprint replaced an earlier 2.5 mm² solder-wire pad that the issue log says was only good for about 25 A (ESC-004, resolved). The driver's thermal-via land pattern was also swapped (ESC-013, resolved) because its 0.2 mm vias are below a realistic 0.3 mm drill on 2 oz copper; the 0.3 mm via array is left for hand placement during routing.",
      "Two layout constraints are written down and not yet in the board. ESC-005 says the 0.25 mΩ shunt needs a Kelvin tap at the pads, because a few milliohms of shared trace is a large fraction of the sense element. ESC-001 says the input ripple budget, on the order of 50 A RMS at 100 A, is not closed against vendor DC-bias and ripple curves.",
    ],
    firmwareSoftware: [
      "The firmware directory is not a standalone image. firmware/README.md says the board runs upstream AM32, and that two additions are required: a target block in am32_target.h, and drv8323.c for the RS build. An RH build is described as running stock AM32 unmodified. The target uses HARDWARE_GROUP_G0_A, sets NO_PA11_PA12_REMAP so the 48-pin package does not drive the high-side PWM onto unbonded pads, sets DEAD_TIME to 40, and sets MILLIVOLT_PER_AMP to 10 for the 0.25 mΩ shunt at 40 V/V.",
      "drv8323.c bit-bangs SPI instead of using SPI2. The firmware note says this is a one-shot transaction at boot, and that the alternate-function numbers for PB10, PB11, and PB2 have not been checked against the STM32G0 datasheet (ESC-002). nFAULT on PB12 is intended as TIM1_BKIN with break polarity low, so a driver fault clears the outputs in hardware. ESC-003 says that pin mapping is still unverified; the fallback written in the note is an EXTI on the same pin.",
      "Flashing is documented as SWD on a 2×5 1.27 mm Cortex debug header with an ST-LINK for the G071 bootloader and the first image, then one-wire updates over the signal wire. The bring-up order in the same file starts with no FETs populated, then FETs on a supply current-limited to 2 A with no motor, then a small motor, and only then the real motor.",
    ],
    bringUpValidation: [
      "No bring-up is recorded. The repository is a design and a written procedure. firmware/README.md says not to put a motor on the board first, and ISSUES.md says ESC-007 (the buck feedback divider, 33.2 kΩ / 10 kΩ, assumed from a 0.765 V reference that has not been read out of the LMR16006 datasheet) has to be checked before first power-on so the MCU rail is inside 1.71–3.6 V.",
      "TODO (Luca): if you have powered a board, replace this with what you actually measured.",
    ],
    results: [
      "What the repository itself claims as done is an ERC-clean schematic and a DRC-clean, unrouted floorplan. docs/power-budget.md, regenerated by scripts/calc_power.py, puts dissipation at about 19 W at 100 A continuous and 24 kHz (12.8 W conduction, 3.0 W switching, 2.5 W in the shunt, plus gate drive and the driver), and about 40 W at the 150 A burst. The README summarizes the 100 A case as roughly 98.5% efficiency. Those are calculations. The same note says 19 W on an 80 × 68 mm board is not passively coolable and assumes propwash or forced air, and that no thermal simulation has been run (ESC-012).",
      "TODO (Luca): measured efficiency, current, and temperature do not exist in this repository.",
    ],
    revision2: [
      "The issue log is the revision list. The items the README tells a builder to read before fabricating are the unclosed input-ripple budget (ESC-001), the Kelvin shunt connection (ESC-005), the unverified buck feedback divider (ESC-007), and the thermal assumption (ESC-012). Also still open: SPI alternate-function numbers, TIM1_BKIN on PB12, a ferrite on VREF+, the DRV8323 propagation delay used in the dead-time budget, the RH resistor values (R203–R206 are placeholder 10 kΩ, so an RH build populated as drawn will not have the intended settings), and the AM32 voltage-divider scaling.",
      "TODO (Luca): reorder that list if your own priority is different.",
    ],
  },
  specs: [
    { label: "Battery", value: "3S LiPo, 9.0–12.6 V" },
    { label: "Operating range", value: "6–16 V" },
    { label: "Continuous current", value: "100 A (design target)" },
    { label: "Burst", value: "150 A, 10 s (design target)" },
    { label: "Bridge", value: "12× TPHR8504PL, 2 per switch" },
    { label: "Gate driver", value: "DRV8323RS default, RH alternate" },
    { label: "Controller", value: "STM32G071CBT6, AM32" },
    { label: "Input", value: "DShot150/300/600/1200" },
    { label: "Shunt", value: "0.25 mΩ (4× 1 mΩ 2512)" },
    { label: "Calculated loss", value: "~19 W at 100 A, 24 kHz" },
    { label: "Board", value: "80 × 68 mm, 4-layer, 2 oz outer" },
    { label: "Status", value: "Schematic and floorplan; unrouted" },
  ],
  gallery: [
    {
      kind: "pcb-render",
      label: "Top-side floorplan",
      caption:
        "TODO (Luca): render the top copper. Placement is generated; routing has not started.",
      aspect: "4/3",
    },
    {
      kind: "block-diagram",
      label: "Stackup",
      caption:
        "TODO (Luca): a stackup drawing. The written stackup is 2 oz outer, 0.20 mm to the ground plane.",
      aspect: "16/9",
    },
    {
      kind: "schematic",
      label: "Power stage",
      caption:
        "TODO (Luca): export a sheet. manufacturing/schematic.pdf is in the repo and is not an image the site can show.",
      aspect: "4/3",
    },
  ],
  links: [
    {
      label: "github.com/Lucas-Poulos/dshot-esc-100a",
      href: "https://github.com/Lucas-Poulos/dshot-esc-100a",
    },
  ],
  references: [
    { label: "README", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/README.md" },
    { label: "Architecture", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/docs/architecture.md" },
    { label: "Shoot-through", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/docs/shoot-through.md" },
    { label: "Gate driver", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/docs/gate-driver-config.md" },
    { label: "Layout", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/docs/layout.md" },
    { label: "Power budget", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/docs/power-budget.md" },
    { label: "BOM", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/manufacturing/BOM.md" },
    { label: "Issue log", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/manufacturing/dshot-esc-100a/ISSUES.md" },
    { label: "calc_power.py", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/scripts/calc_power.py" },
    { label: "Firmware notes", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/firmware/README.md" },
    { label: "AM32 target header", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/firmware/am32_target.h" },
    { label: "DRV8323 SPI init", href: "https://github.com/Lucas-Poulos/dshot-esc-100a/blob/main/firmware/drv8323.c" },
  ],
};
