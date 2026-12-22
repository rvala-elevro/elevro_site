export const firmwareChallenges = [
  ["Boot stops before the first log", "Check the reset cause and step through clock and memory setup with a debugger before relying on UART output."],
  ["A change drains the battery", "Compare current traces and task timing across builds. Look for extra wakeups or a radio that stays on after a retry."],
  ["Matter commissioning stalls", "Trace discovery, network setup and the first command separately to find where the controller loses the device."],
  ["An update leaves the device offline", "Interrupt the transfer and first boot on a test unit. Verify that it can restart with a working image and report its version."],
  ["Factory setup fails after flashing", "Read back the configuration and run a functional check before the station marks the unit ready."],
];

export const firmwareDeliverables = [
  ["BSP and bring-up software", "Board configuration, drivers and a first-boot checklist", "Hardware and firmware engineers"],
  ["Firmware and SDKs", "Versioned binaries, SDK examples and build instructions", "Embedded and integration teams"],
  ["Connectivity and interface documentation", "Bus settings, message examples and reconnect behavior", "Device, app and cloud developers"],
  ["Flashing and provisioning workflows", "Station scripts, configuration profiles and operator instructions", "Manufacturing and test engineers"],
  ["Test and recovery logs", "Boot traces, hardware test results and rollback records tied to the build", "Quality and release leads"],
] as const;

export const protocolMatrix = [
  ["BLE and NFC", "Pair with a phone or read setup data from a tag.", "Check discovery, bonding and repeat taps during setup."],
  ["Wi-Fi and MQTT", "Connect to the network and exchange commands and telemetry with a broker.", "Drop the connection and verify resubscription and duplicate handling."],
  ["Zigbee and Thread", "Join a mesh and communicate through the appropriate gateway or border router.", "Restart a router and check that the device can reach its peers again."],
  ["Matter", "Commission a device on Wi-Fi or Thread and expose its controls.", "Compare the controller’s reported state with the physical response."],
  ["LoRaWAN", "Send periodic readings through a gateway while conserving battery power.", "Verify network joins, uplinks and retry behavior after a coverage gap."],
  ["I²C, SPI and UART", "Read sensors, control peripheral devices and capture diagnostics.", "Compare bus traces with expected transactions and timing."],
  ["CAN and Modbus", "Exchange CAN frames or read equipment registers over Modbus.", "Check signal scaling, byte order, timeouts and stale readings."],
] as const;

export const firmwareTools = [
  "FreeRTOS", "Embedded Linux", "JTAG/SWD", "UART", "Logic analyzers",
  "GitLab CI", "Coverity", "Pytest", "Jira", "Xray", "S3", "Nexus",
];

export const firmwareFaqs = [
  {
    question: "How does device software engineering differ from hardware engineering?",
    answer: "Hardware engineering covers the electronics, board layout and electrical checks. Device software engineering covers startup, drivers, firmware, connectivity and updates. The teams work together during board bring-up to isolate electrical and software issues.",
  },
  {
    question: "Do you develop firmware for FreeRTOS and Embedded Linux?",
    answer: "Yes. We build FreeRTOS tasks and drivers for microcontrollers and integrate board support, peripherals and services on Embedded Linux. We look at timing, memory, power and application requirements when selecting a platform.",
  },
  {
    question: "How do you test Matter commissioning?",
    answer: "We start with a device in a known state, commission it with a supported controller and send a command. For a light, for example, we check that the lamp actually turns on, then reconnect and confirm the controller still reports the correct state.",
  },
  {
    question: "Can a device roll back after a failed firmware update?",
    answer: "That depends on the bootloader and available storage. If the device can retain a working image, we can test automatic rollback when the new image fails its startup checks. Otherwise, we agree on a recovery procedure and exercise it on the target hardware.",
  },
  {
    question: "Can you start with an existing board or firmware build?",
    answer: "Yes. We can review an existing design and recommend a roadmap, run a focused pilot on one issue or take on ongoing firmware development and validation. A board revision, build identifier and description of the issue help us scope the first step.",
  },
  {
    question: "Where are Elevro’s US and India teams based?",
    answer: "Our offices are in Austin, Texas, and Ahmedabad, India. We plan joint reviews around the teams’ overlap and share build identifiers, test logs and open decisions between sessions.",
  },
];
