import type { Project } from "@/lib/types";

/**
 * Sources, combined into one case study:
 * - https://github.com/GenerateNU/sageware (Zephyr tree, created from
 *   CharlieA3/zephyr-template). Commits Oct–Dec 2025. Authors on main:
 *   Chitraksha13 (8), Charles Amante (2), Luca (2).
 *   README is the template text. No GitHub issues.
 * - https://github.com/Lucas-Poulos/SagewareV1, description
 *   "Non Zephyr Repository". PlatformIO tree, Nov 2025. Authors: Luca (4),
 *   gsahithi-119 (1, an empty motor.h).
 * Neither repository contains a schematic, a PCB, or an image.
 */
export const sageware: Project = {
  title: "Sageware",
  slug: "sageware",
  description:
    "GenerateNU Zephyr firmware for four stepper axes (laminate, mold, cut, dispense), plus an earlier PlatformIO tree on a NUCLEO-H753ZI.",
  goal: "Firmware for four named motions — laminate, mold, cut, and dispense. The Zephyr tree is the later one. What the machine is for is not written in either repository.",
  year: "2025",
  featured: false,
  tags: ["Zephyr", "Stepper", "ESP32", "STM32", "GenerateNU"],
  role: "Firmware contributor; author of the SagewareV1 tree",
  tools: ["Zephyr", "PlatformIO", "Arduino framework"],
  technicalAreas: ["firmware"],
  hero: {
    kind: "block-diagram",
    label: "Sageware firmware",
    caption:
      "TODO (Luca): a photo of the machine or the board. Neither repository has an image.",
    aspect: "16/9",
  },
  content: {
    overview: [
      "Sageware is split across two public repositories, and neither one says what the machine is. GenerateNU/sageware is the team firmware, a Zephyr application whose README is still the upstream template line, \"Starter repository for generate firmware.\" Lucas-Poulos/SagewareV1 is described only as \"Non Zephyr Repository\" and contains a PlatformIO project.",
      "TODO (Luca): one sentence on what Sageware makes. The firmware names four motions — laminating, molding, cutting, and dispensing — plus a heater, a display, a photoelectric sensor, and buttons. The product itself is not written down.",
    ],
    systemArchitecture: [
      "The Zephyr tree's custom board is named plaitpilot. app/boards/custom/plaitpilot/plaitpilot_procpu.dts includes the ESP32-WROOM-32UE-N4 devicetree and sets the model to \"plaitpilot PROCPU\". The same repository's app/app.overlay maps hardware with STM32-style GPIO nodes: laminating step and direction on PB15 and PG4, molding on PB14 and PD13, cutting on PB12 and PC7, dispensing on PB13 and PD9, and an LCD D/C and reset on PD11 and PD12. west.yml imports the Zephyr STM32 HAL and does not import an Espressif HAL. Those two descriptions of the board are both in the tree, and they do not name the same chip.",
      "SagewareV1 is a different target again. platformio.ini is a NUCLEO-H753ZI board on the ST STM32 platform, using the Arduino framework. main.cpp blinks the LED on pin A3, two seconds on and one second off.",
      "TODO (Luca): say which board the firmware is actually for. The ESP32 board file, the STM32 pin overlay, and the Nucleo project cannot all be the current hardware.",
    ],
    myContribution: [
      "On GenerateNU/sageware, Luca has two commits. On 24 November 2025, \"Modified screen.h and screen.c\" added an SPI LCD driver: 320×240 RGB565, character and text drawing, with the header naming SPI1 SCK on PA5, MOSI on PA7, MISO on PG9, and chip-select on PB8. That driver is not the file in the tree now. The 4 December 2025 commit by Chitraksha13, \"All new code\", replaced screen.h with an ILI9340 API (screen_init, screen_fill, screen_draw_test_pattern) and left screen.c empty.",
      "On 3 December 2025, Luca's other commit, \"4 diffrent motor files\", split a single motor source into four files and updated the overlay: motor_cutting, motor_despensing, motor_laminate, and motor_mold. Chitraksha13 has the most commits on the repo, including the motor work that came before that split and the 4 December rewrite. Charles Amante made the initial commit and updated west.yml. The repository was created from CharlieA3/zephyr-template.",
      "SagewareV1 is Luca's repository. The four commits under Luca's name on 13 November 2025 create the repo, blank it, add the PlatformIO project, and add the blinking LED. gsahithi-119 added include/motor.h on 17 November 2025, and that header is empty.",
    ],
    technicalChallenges: [
      "Each axis is a step-and-direction output, run from its own Zephyr thread. The cutting header defines a 1.8° stepper, 200 full steps per revolution, and a 20:1 gearbox. The other three headers use the same 200 steps per revolution and different ratios: 10:1 laminating, 15.3:1 molding, and 5.18:1 dispensing. All four headers still carry a comment that total steps are 200 × 20 = 4000, which only matches the cutting ratio.",
      "main.c configures a debug pin, toggles it twenty times at 100 ms as a scope check, then calls the cutting motor: three seconds clockwise with an 800 µs step delay, then a stop. The laminate, mold, and dispense drivers are compiled as their own files and are not called from main.",
    ],
    engineeringDecisions: [
      "The two repositories are the decision the commit history shows. SagewareV1 is the non-Zephyr PlatformIO experiment on the Nucleo. GenerateNU/sageware is the later Zephyr tree, and it is where the four axis drivers, the overlay, and the display API live. The board file inside that Zephyr tree is the ESP32 plaitpilot definition, while the pins the motors actually use are written as STM32 ports.",
      "TODO (Luca): why the project moved off the Nucleo, and whether plaitpilot is a board you designed. No schematic is linked from either repo.",
    ],
    schematicDesign: [
      "Neither repository contains a schematic.",
      "TODO (Luca): link the board design if it lives somewhere else, and name the stepper drivers the step and direction pins connect to.",
    ],
    pcbDesign: [
      "Neither repository contains a PCB.",
      "TODO (Luca): the plaitpilot devicetree is a board definition only. Pad geometry, stackup, and a render are not here.",
    ],
    firmwareSoftware: [
      "What runs, in the current main.c, is the cutting axis and a pin toggle. The other application files are stubs. heating.c is the comment \"Heater control logic (startup heating, temperature monitoring, and power limiting via DAC)\". adc.c is the comment \"ADC setup and current sensing logic (including the 2.4A threshold detection for the cutting motor)\". buttons.h is the comment \"button logic for up, down, left, right, and select\". sensor.c is the comment \"Photoelectric sensor handling\". screen.h declares an ILI9340 driver against Zephyr's display API, and screen.c is an empty file. prj.conf enables printk, GPIO, and the UART console, and its own comment says the rest of the configuration comes from the board defaults.",
      "The cutting driver configures the step and direction GPIOs from the overlay aliases, then a thread produces the step pulse. cutting_motor_run takes an on/off flag, a direction, and a delay in microseconds. The same shape is copied into the other three axis files, with the gear-ratio constant changed.",
    ],
    bringUpValidation: [
      "The only bring-up evidence in the source is the comment in main.c: toggle the debug pin so a waveform can be seen on an oscilloscope, then run the cutting motor. There is no log, no capture, and no note of what the scope showed.",
      "TODO (Luca): if the cutting axis or the Nucleo LED was run on hardware, say so here. The repositories do not.",
    ],
    results: [
      "The trees build a picture of an unfinished firmware project and do not report a result. There is no test output, no issue, and no measurement.",
      "TODO (Luca): anything the machine has actually done — a cut, a dispensed amount, a temperature — would be the first result this page can state.",
    ],
    revision2: [
      "From the files themselves, the unfinished pieces are the empty screen implementation, the heater, ADC, button, and sensor stubs, the three axis drivers that main never starts, the stale step-count comments, and the conflict between the ESP32 board file and the STM32 pin overlay.",
      "TODO (Luca): which of those is actually next, and which repository is the one to keep.",
    ],
  },
  specs: [
    { label: "Team repo", value: "GenerateNU/sageware (Zephyr)" },
    { label: "Earlier repo", value: "SagewareV1, PlatformIO" },
    { label: "Board file", value: "plaitpilot, ESP32-WROOM-32UE" },
    { label: "Overlay pins", value: "STM32 ports, four step/dir pairs" },
    { label: "Nucleo target", value: "NUCLEO-H753ZI, LED on A3" },
    { label: "Axes", value: "Laminate, mold, cut, dispense" },
    { label: "Steppers", value: "200 steps/rev in the headers" },
    { label: "Gear ratios", value: "10, 15.3, 20, and 5.18 : 1" },
    { label: "Display API", value: "ILI9340 declared; screen.c empty" },
    { label: "What main runs", value: "Cutting axis, 3 s, then idle" },
  ],
  gallery: [
    {
      kind: "photo",
      label: "Machine",
      caption: "TODO (Luca): a photo of Sageware. No image is in either repository.",
      aspect: "4/3",
    },
    {
      kind: "schematic",
      label: "Motor wiring",
      caption:
        "TODO (Luca): the step and direction pins are in app.overlay. The drivers they connect to are not drawn.",
      aspect: "4/3",
    },
  ],
  links: [
    {
      label: "github.com/GenerateNU/sageware",
      href: "https://github.com/GenerateNU/sageware",
    },
    {
      label: "github.com/Lucas-Poulos/SagewareV1",
      href: "https://github.com/Lucas-Poulos/SagewareV1",
    },
  ],
  references: [
    { label: "Zephyr main.c", href: "https://github.com/GenerateNU/sageware/blob/main/app/src/main.c" },
    { label: "Pin overlay", href: "https://github.com/GenerateNU/sageware/blob/main/app/app.overlay" },
    { label: "Cutting axis", href: "https://github.com/GenerateNU/sageware/blob/main/app/src/motor_cutting.c" },
    { label: "plaitpilot board", href: "https://github.com/GenerateNU/sageware/blob/main/app/boards/custom/plaitpilot/plaitpilot_procpu.dts" },
    { label: "west.yml", href: "https://github.com/GenerateNU/sageware/blob/main/west.yml" },
    { label: "Nucleo blink", href: "https://github.com/Lucas-Poulos/SagewareV1/blob/main/PlatformioV1/src/main.cpp" },
    { label: "platformio.ini", href: "https://github.com/Lucas-Poulos/SagewareV1/blob/main/PlatformioV1/platformio.ini" },
    { label: "Empty motor.h", href: "https://github.com/Lucas-Poulos/SagewareV1/blob/main/PlatformioV1/include/motor.h" },
  ],
};
