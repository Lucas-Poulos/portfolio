import type { Project } from "@/lib/types";

/**
 * Sources: https://github.com/Lucas-Poulos/rtk-gps-module
 * README, CLAUDE.md, docs/plan.md, docs/impedance.md, docs/editing.md,
 * manufacturing/BOM.md. Commits 2026-09-28 through 2026-11-06, author
 * Lucas-Poulos. No GitHub issues. No image files in the tree.
 * README and CLAUDE.md status lines still say layout has not started;
 * the board file and the 6 November 2026 commits are ahead of those lines.
 */
export const rtkGpsModule: Project = {
  title: "RTK GPS Module",
  slug: "rtk-gps-module",
  description:
    "A castellated dual-band L1+L5 RTK GNSS module around a Quectel LC29H (DA), with a discrete 50 Ω antenna path and USB-C.",
  goal: "A solder-down LC29H (DA) rover: L1 and L5 through a discrete 50 Ω front end, RTCM3 corrections from the host, and no radio on the module.",
  year: "2026",
  featured: true,
  tags: ["GNSS", "RTK", "RF", "KiCad", "USB-C"],
  role: "Sole author of the public design",
  tools: ["KiCad 10", "Python"],
  technicalAreas: ["pcb", "rf", "power"],
  hero: {
    kind: "pcb-render",
    label: "RTK GPS module — board",
    caption:
      "TODO (Luca): export a render. The KiCad board is in the repo; there are no images.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "rtk-gps-module is a solder-down RTK GNSS module. A Quectel LC29H (DA) dual-band rover takes an active L1+L5 antenna through a discrete 50 Ω front end, and a host feeds it RTCM3 corrections over UART. The README's point is that the radio stays off the board: corrections come from whatever the host can reach, including a phone, a Raspberry Pi, or a PC running an NTRIP client. Twenty-four castellated pads on 1.27 mm let it drop onto a carrier, and a USB-C port with a CH340N lets the same board run on its own.",
      "The README states the LC29H (DA) RTK accuracy as about 1–2 cm CEP in open sky, against 2–3 m for an ordinary GPS fix, and it quotes Quectel's application note that this variant fixes at 1 Hz only. The ordinary position rate, with RTK off, is up to 10 Hz. The same page says the board has not been fabricated, so none of those figures are measurements of this hardware.",
    ],
    systemArchitecture: [
      "The RF chain, as drawn in the README, is u.FL to an ESD diode (0.25 pF), a bias tee, a DC block, a series 0 Ω, and a dual-band L1+L5 SAW, then into the LC29H RF pin. The bias tee is a 68 nH choke, a 100 pF block, and an AO3401A / MMBT3904 pair switched by ANT_ON, with a 10 Ω resistor that limits a shorted antenna to about 330 mA. The SAW's matching inductors are part of the impedance, because the filter ports are 50 Ω in parallel with 5.1 nH rather than a pure 50 Ω.",
      "Power is 5 V from USB-C or 5 V from the carrier, ORed by a BAT54C into an AP2112K-3.3 LDO. A second BAT54C ORs the 3.3 V rail with an optional backup cell so the ephemeris cache can survive and the module can hot-start. The README quotes hot-start around 1 s and cold-start around 30 s. USB data goes through a USBLC6-2SC6 into the CH340N, and the CH340N's UART crosses a 1 kΩ / 10 kΩ divider because RXD1 is specified at a VIH max of 3.08 V. 1PPS drives an LED through an MMBT3904, because the pulse is only guaranteed 2.1 V high.",
      "For use in the United States the README names MaCORS, MassDOT's 22-station network, as a free source of RTCM 3.1 and RTCM 3.2 MSM4, which it says the DA accepts directly. It also notes that the LC29HBS base-station variant shares the footprint, so a second board from the same fab can be the base outside network coverage.",
    ],
    myContribution: [
      "All 26 commits on main are authored by Lucas-Poulos, from the schematic on 28 September 2026 through the layout commits on 6 November 2026. The project started as a Python-generated schematic. CLAUDE.md records that on 28 September it was converted to a normal KiCad project, with the generators frozen under tools/bootstrap/ and tools/ restricted to read-only checks.",
      "TODO (Luca): add a photo or a measured fix once a board exists. The README says nothing here has been confirmed on hardware.",
    ],
    technicalChallenges: [
      "The antenna track is the part the impedance note treats as load-bearing. A GNSS signal arrives near −130 dBm, and RTK needs carrier phase, which the note says falls off faster than pseudorange as carrier-to-noise drops. The track is a conductor-backed coplanar waveguide on JLCPCB's JLC04161H-3313 stackup (Shengyi S1000-2M, εr taken as 4.3 near 1.5 GHz, 0.2104 mm prepreg). tools/calc_impedance.py solves the conformal-mapping model at 0.38 mm width and 0.2 mm gap for 50.19 Ω. The same note says treating the geometry as microstrip would call for 0.41 mm and land near 47 Ω. make check fails if the RF netclass drifts off that width.",
      "The LC29H (DA) pinout is contested by its own datasheet. The README says Figure 4 and Table 6 disagree on pins 15–19, the V1.3 revision history is read in favor of Table 6, and the design follows Table 6. Those four pins only reach the castellated edge through unfitted links, so a wrong reading does not connect them to a 3.3 V host. Pads 5–8 on the right edge are a separate 1.8 V domain with a VIH max of 2.1 V, and they are also behind unfitted links.",
      "RXD1's 3.08 V VIH max is called out in docs/editing.md as one of four traps KiCad will not warn about, along with the 1.8 V pin domain, two supply pins that are outputs, and three pins that must float.",
    ],
    engineeringDecisions: [
      "The receiver does the carrier-phase work. The README says there is no way to build an RTK correlator out of discrete parts, so the LC29H and the SAW are modules and everything around them is transistors and passives. The frozen BOM prices that choice at $27.10 for one board on 28 September 2026, of which the LC29HDAMD is $23.94. docs/plan.md, written 6 November 2026, says that snapshot is stale and the receiver was no longer purchasable from LCSC.",
      "The DA is the part stuffed in the schematic (LC29HDAMD, LCSC C20748061). The plan still treats an AA, which outputs raw observations for a host-side RTKLIB solve and is pin-compatible, as an open product decision rather than a layout change. It also says a faster RTK rate means the EA variant, not a firmware setting.",
      "The LDO is an AP2112K-3.3. CLAUDE.md's reason is PSRR: a buck's ripple lands in the GNSS band. I2C and the second UART reach the edge only through do-not-populate links, so their pull-ups are left off the board.",
    ],
    schematicDesign: [
      "Five sheets: power, GNSS, RF, USB, and I/O. design/ is edited in KiCad directly. tools/check.py reads it and does not write it. The check covers ERC, the exported netlist and netclasses, the RF chain and the RXD1 divider pin by pin, the LC29H pin rules (grounds grounded, three reserved pins still floating, VDD_EXT not tied to 3.3 V), an LCSC code on every fitted part, and the impedance width.",
      "The BOM counts 53 fitted parts in 29 lines and 9 parts not fitted. docs/plan.md records the schematic at that date as 64 parts, ERC at 0 errors and 4 warnings, and check.py at 31 of 32. A later commit the same day says three of those ERC warnings were cleared and the fourth was kept on purpose. TODO (Luca): re-run make check and replace this paragraph if the counts have moved.",
    ],
    pcbDesign: [
      "The board file is a 40.64 × 40.64 mm outline with 1.5 mm corner radii, 1.6 mm thick, on the four-layer JLC04161H-3313 stackup the impedance note assumes. Footprints are placed. A 6 November 2026 commit poured ground on L1, L2, and L4 and left L3 free; a later commit the same day made In2.Cu a +3.3 V plane. Three fiducials were added, the castellated pads were exempted from edge clearance so DRC can be used as a gate, and the USB-C connector was moved to the board edge so a cable can reach it.",
      "The only routed copper recorded in the commit history is the antenna path: 8 track segments, 9.9 mm, and 12 stitching vias. That commit says DRC reported zero clearance or shorting errors on the pass, and that routing exposed a placement fault in the series parts first. The rest of the board is unrouted. README.md and CLAUDE.md still say PCB layout has not started. Those two status lines are behind the board file.",
      "docs/plan.md flags the surface finish as JLCPCB's default HASL lead-free, chosen because nothing in the repo had specified one, and says the finest pad on the board is 0.30 mm, which argues for ENIG. That choice is listed as an owner decision, not as a recorded finish.",
    ],
    firmwareSoftware: [
      "There is no firmware tree. The module's receiver runs Quectel's own firmware. The host is expected to send RTCM3 (MSM4 or MSM7, plus 1005/1006) and read NMEA or PQTM on UART1. The README lists the message numbers the DA accepts for GPS, GLONASS, Galileo, QZSS, and BeiDou.",
      "TODO (Luca): host-side correction software is not in this repository.",
    ],
    bringUpValidation: [
      "docs/plan.md says nothing in the project has been confirmed against hardware, and that this stays true until a board is built. The README's bring-up advice is to test open sky first, and to separate whether the board works from whether it works in the multipath of the place it will be used. It names downtown Boston as a hard case for carrier phase.",
      "The antenna the README requires is an active dual-band L1+L5 antenna with noise figure under 1.5 dB, gain under 17 dB, and its SAW ahead of its LNA.",
    ],
    results: [
      "The checked results in the repo are the schematic verification and the impedance calculation: 0.38 mm at a 0.2 mm gap, 50.19 Ω nominal, and a tolerance table from 51.25 Ω at εr 4.1 to 49.19 Ω at εr 4.5. The 1–2 cm figure is the README's statement of the LC29H's open-sky RTK specification, not a fix from this board.",
      "TODO (Luca): a surveyed fix, a C/N0 reading, or a photo of the module.",
    ],
    revision2: [
      "docs/plan.md is the route from the current files to a working module. After the antenna route, what it still names is the unrouted board, VBUS ESD and decoupling at the USB-C connector (the USBLC6-2SC6 covers the data lines only), a declared source for V1P8_SEL, the stale BOM, and the owner decisions on receiver variant, who assembles the LC29H, and the surface finish.",
      "TODO (Luca): the plan asked for those three decisions to be written into CLAUDE.md. They are not recorded there as closed.",
    ],
  },
  specs: [
    { label: "Receiver", value: "Quectel LC29H (DA), LC29HDAMD" },
    { label: "Bands", value: "L1 / E1 / B1 / G1 and L5 / E5a / B2a" },
    { label: "RTK rate", value: "1 Hz (DA, per Quectel note)" },
    { label: "Position rate", value: "Up to 10 Hz without RTK" },
    { label: "Corrections", value: "RTCM3 on UART1, no radio on board" },
    { label: "RF geometry", value: "0.38 mm CPWG, 0.2 mm gap, 50.19 Ω" },
    { label: "SAW", value: "B39162B8389P810, L1+L5" },
    { label: "Interface", value: "USB-C (CH340N) and 24 castellations" },
    { label: "Supply", value: "5 V USB or carrier, 3.3 V LDO" },
    { label: "Board", value: "40.64 mm square, 4-layer, 1.6 mm" },
    { label: "Parts cost", value: "$27.10 qty-1, LCSC 2026-09-28" },
    { label: "Status", value: "Schematic checked; RF path routed" },
  ],
  gallery: [
    {
      kind: "pcb-render",
      label: "Module outline",
      caption: "TODO (Luca): a board render. No image is committed in the repository.",
      aspect: "1/1",
    },
    {
      kind: "schematic",
      label: "RF chain",
      caption:
        "TODO (Luca): export the RF sheet. docs/schematic.pdf is in the repo and is not shown here.",
      aspect: "4/3",
    },
    {
      kind: "block-diagram",
      label: "Antenna path",
      caption:
        "TODO (Luca): a dimensioned drawing of the 0.38 mm coplanar waveguide.",
      aspect: "16/9",
    },
  ],
  links: [
    {
      label: "github.com/Lucas-Poulos/rtk-gps-module",
      href: "https://github.com/Lucas-Poulos/rtk-gps-module",
    },
  ],
  references: [
    { label: "README", href: "https://github.com/Lucas-Poulos/rtk-gps-module/blob/main/README.md" },
    { label: "CLAUDE.md", href: "https://github.com/Lucas-Poulos/rtk-gps-module/blob/main/CLAUDE.md" },
    { label: "Plan", href: "https://github.com/Lucas-Poulos/rtk-gps-module/blob/main/docs/plan.md" },
    { label: "Impedance", href: "https://github.com/Lucas-Poulos/rtk-gps-module/blob/main/docs/impedance.md" },
    { label: "Editing notes", href: "https://github.com/Lucas-Poulos/rtk-gps-module/blob/main/docs/editing.md" },
    { label: "BOM", href: "https://github.com/Lucas-Poulos/rtk-gps-module/blob/main/manufacturing/BOM.md" },
    { label: "Board", href: "https://github.com/Lucas-Poulos/rtk-gps-module/blob/main/design/rtk-gps-module.kicad_pcb" },
    { label: "Makefile", href: "https://github.com/Lucas-Poulos/rtk-gps-module/blob/main/Makefile" },
  ],
};
