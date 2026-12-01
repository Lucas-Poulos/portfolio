/**
 * Tools that show up in the public project repositories.
 * Each line names the repo that is the evidence. No proficiency rating.
 */

export interface Skill {
  name: string;
  evidence: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "PCB",
    items: [
      {
        name: "KiCad 10",
        evidence: "DShot ESC, RTK GPS module, UWB rescue locator, red light panel",
      },
      {
        name: "Altium Designer",
        evidence: "Candle Maker PCB, project Sp25-Candle_Maker, Rev 1.0.0",
      },
      {
        name: "kicad-cli",
        evidence: "UWB rescue locator; red light panel schematic upgrade",
      },
    ],
  },
  {
    title: "Firmware",
    items: [
      {
        name: "C, AM32 target",
        evidence: "dshot-esc-100a firmware/am32_target.h and drv8323.c",
      },
      {
        name: "Zephyr",
        evidence: "GenerateNU/sageware, including west.yml and app.overlay",
      },
      {
        name: "PlatformIO, Arduino",
        evidence: "SagewareV1 on a NUCLEO-H753ZI",
      },
      {
        name: "STM32",
        evidence: "STM32G071 on the ESC, STM32G031 on the red light panel, STM32H753 on the Nucleo",
      },
      {
        name: "ESP32",
        evidence: "ESP32-WROOM-32 on the candle board; ESP32-WROOM-32UE in the plaitpilot devicetree",
      },
      {
        name: "nRF52",
        evidence: "nRF52833 in the DWM3001C; nRF52840 on the Fanstel BT840",
      },
    ],
  },
  {
    title: "RF and power, as drawn",
    items: [
      {
        name: "GNSS front ends",
        evidence: "LC29H discrete L1+L5 path; MAX-M10S on the UWB bay station",
      },
      {
        name: "UWB",
        evidence: "DWM3001C wristband and four DW3210 anchors, Channel 5",
      },
      {
        name: "Motor and LED power",
        evidence: "100 A ESC bridge, LM3409 LED drivers, SIC438 bucks on the candle board",
      },
      {
        name: "Python generators",
        evidence: "KiCad generators for the ESC and the red light panel; RTK checks under tools/",
      },
    ],
  },
];
