import { CircuitBoard, Factory, Layers3, Radio } from "lucide-react";

export const hardwareDeliverables = [
  { stage: "System design", files: "System block diagram, power budget sheet, bill of materials (BOM) and DFM notes." },
  { stage: "PCB fabrication", files: "Schematics, editable PCB layout, Gerber and drill files, placement data and assembly drawings." },
  { stage: "Prototype validation", files: "Prototype board and bring-up report with measurements, open issues and recommended changes." },
  { stage: "Production test", files: "Test fixtures, programming jigs, end-of-line (EOL) checklists and pass/fail limits." },
];

export const hardwareTools = [
  { group: "Design & layout", items: ["ECAD", "PCB layout", "Design rule checks (DRC)"] },
  { group: "Bench equipment", items: ["Bench power supply", "Oscilloscope", "Logic analyzer", "Test fixtures"] },
  { group: "Wireless & IoT", items: ["BLE", "Wi-Fi", "Zigbee", "LoRaWAN", "NFC", "Matter", "Thread"] },
  { group: "Interfaces & provisioning", items: ["I²C", "SPI", "UART", "Modbus", "CAN", "eFuse security configuration"] },
];

export const hardwareDetail = {
  icon: CircuitBoard,
  short: "We take connected devices from system architecture and PCB design through board bring-up to production readiness. Start at any stage.",
  hero: "Elevro’s electronic product design services combine hardware, firmware, mechanical design, wireless connectivity and audio. We plan how to assemble, program and test each unit before the first PCB layout.",
  highlights: ["PCB & electronics", "System integration", "Manufacturing readiness"],
  capabilities: [
    {
      icon: Layers3,
      title: "System Architecture & Component Selection",
      text: "We compare processors, sensors and radios against cost and availability, then size the power supply for peak loads and estimate battery life.",
    },
    {
      icon: CircuitBoard,
      title: "PCB Design & Bring-Up",
      text: "Our PCB design services cover schematics, routing, RF layout and antenna clearance. We verify power rails, clocks and peripheral timing on the bench.",
    },
    {
      icon: Radio,
      title: "Mechanical, Wireless & Audio Integration",
      text: "We check enclosure and strap fit, antenna placement and acoustic openings, then measure radio range and audio performance after assembly.",
    },
    {
      icon: Factory,
      title: "Production & Test Readiness",
      text: "We reserve probe access, develop firmware diagnostics and define how the line records each unit’s identity, configuration and test results.",
    },
  ],
  deliverables: hardwareDeliverables.map(({ files }) => files),
  outcomes: ["Verified hardware interfaces", "Power and form-factor trade-offs understood", "Repeatable production checks"],
  tools: hardwareTools.flatMap(({ items }) => items),
};

export const hardwareFaqs = [
  {
    question: "Can Elevro take over an existing PCB design?",
    answer: "Yes. Share the schematics, layout files, BOM and any test results you have. We can review a specific issue, update the design or prepare the next board revision for fabrication.",
  },
  {
    question: "What if our first prototype won’t boot?",
    answer: "We check the supply rails, reset sequence and clocks, then compare boot logs and bus traces with the schematic and firmware settings. The bring-up report records the evidence and the next change to test.",
  },
  {
    question: "When should we start a DFM review?",
    answer: "Start while component choices and the board outline can still change. Before fabrication, review the layout and assembly files against the manufacturer’s process limits and confirm that fixtures can reach the test points.",
  },
  {
    question: "Does Elevro handle product certification?",
    answer: "We help plan pre-compliance reviews for RF, electromagnetic compatibility, safety and batteries. External accredited laboratories perform the formal testing. Elevro does not issue certifications.",
  },
  {
    question: "Which wireless technologies can you integrate?",
    answer: "We work with BLE, Wi-Fi, Zigbee, Thread, LoRaWAN and NFC, as well as Matter over Wi-Fi or Thread. The choice depends on range, energy use, data volume and the devices or gateways the product must work with.",
  },
  {
    question: "Can we start with a feasibility study or a single prototype?",
    answer: "Yes. Our IoT hardware design services can start with a single feasibility question, prototype or bring-up project. We also support full product development and later revisions.",
  },
  {
    question: "Where are Elevro’s US and India offices?",
    answer: "Elevro has offices in Austin, Texas, and Ahmedabad, India. We agree on shared hours for design reviews, bench demonstrations and manufacturing decisions with your team.",
  },
];
