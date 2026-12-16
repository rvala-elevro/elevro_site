import type { ResourceDetail, ResourceSection } from "./resource-details";
import type { ServiceSlug } from "./service-catalog";
import { caseStudyArtwork } from "./case-study-artwork";
import { siteConfig } from "./site-config";

export const studiesPath = "/resources/case-studies";

// One record drives the collection, article, metadata, search and cross-links.
// Examples describe how to exercise a design, never measured customer results.
type Study = {
  slug: string;
  anchor: string;
  topic: string;
  category: string;
  title: string;
  metaTitle: string;
  summary: string;
  excerpt: string;
  photoAlt: string;
  diagramAlt: string;
  illustrationNote: string;
  tools: string[];
  challenge: [heading: string, text: string];
  implementation: { title: string; text: string }[];
  example: {
    title: string;
    setup: string;
    checks: [observation: string, inspection: string, interpretation: string][];
    conclusion: string;
  };
  outcome: string;
  serviceSlugs: ServiceSlug[];
  industrySlugs: string[];
  relatedPostSlugs: string[];
  relatedCase: string;
};

const studies: Study[] = [
  {
    slug: "cloud-iot-development",
    anchor: "cloud-iot-development-case-study",
    topic: "Cloud & IoT",
    category: "Device management",
    title: "Cloud & IoT development",
    metaTitle: "Cloud & IoT Development for Device Fleets | Elevro",
    summary: "Track group commands and firmware updates across connected devices, including sensors that go offline during a rollout.",
    excerpt: "A firmware rollout can look complete while an offline sensor still runs the previous version. Elevro connected cloud commands, device telemetry and update tracking so the team could follow each target from request to reported state.",
    photoAlt: "A laptop and phone show controls for a camera, contact sensor and air sensor beside a gateway.",
    diagramAlt: "Device events travel through a gateway to cloud services and apps. Commands return through an API. The cloud reconciles each device’s update status on reconnection.",
    illustrationNote: "The connected home, MQTT messaging and app screens illustrate one possible deployment.",
    tools: ["FOTA", "Terraform", "Azure DevOps", "IoT telemetry", "Group commands", "Device APIs"],
    challenge: [
      "What happened to each device in the group?",
      "The cloud can accept a request before a device has even received it. A sleeping sensor may reconnect hours later. A camera may download the update, restart and report the previous version. The operations team needs to distinguish a device that is unreachable from one that tried to install the update and failed.",
    ],
    implementation: [
      {
        title: "Keep the group request and individual targets together",
        text: "A group command represents one user action with many independent outcomes. The cloud associates the original request with its target devices. Each response updates the corresponding target, so one quick reply cannot close the entire operation. Investigators can start from a group and narrow the search to an individual device.",
      },
      {
        title: "Reconcile telemetry with the requested state",
        text: "Real-time ingestion brings device events, command responses and firmware stages into the same operational view. The cloud exposes what the device last reported alongside the requested change. After a disconnect, engineers can compare the next report with the outstanding request and inspect any mismatch before issuing another command.",
      },
      {
        title: "Separate firmware delivery from cloud deployment",
        text: "Firmware over the air (FOTA) changes software on a physical device. Terraform defines the infrastructure that supports the cloud services, and Azure DevOps delivers changes to those services. The release workflow checks the device-to-cloud interface so older firmware can still report its state while a fleet moves between versions.",
      },
    ],
    example: {
      title: "A sensor reconnects after a group update",
      setup: "In the connected-home example, issue an update to a compatible group of sensors while one is offline. Follow the same request from the mobile app to the cloud and back to the web view.",
      checks: [
        ["The app accepts the update", "Compare the requested group with the individual target records.", "A device without a reply remains unresolved, even if every other target has finished."],
        ["The sensor reconnects", "Match the device identity and outstanding operation to the new report.", "A delayed response from an earlier operation must not close the current update."],
        ["The device restarts", "Compare the reported running version with the version intended for this device.", "A download acknowledgement alone cannot establish which firmware booted."],
      ],
      conclusion: "If the device reports the new version while the app still shows the old one, trace the event through ingestion and the read API before retrying the firmware update.",
    },
    outcome: "Operations can identify which devices still need attention and why. The release team can investigate a cloud deployment independently of a device rollout while retaining a common history of the commands and responses.",
    serviceSlugs: ["cloud-engineering", "digital-engineering", "product-enablement", "product-strategy-architecture"],
    industrySlugs: ["smart-home-iot-matter", "cloud-saas-platforms"],
    relatedPostSlugs: ["continuous-testing-in-devops", "ci-cd-pipeline-best-practices", "aiops-vs-devops"],
    relatedCase: "matter-iot-test-automation-framework",
  },
  {
    slug: "embedded-sdk-ci-cd-wifi-ble",
    anchor: "ci-cd-for-low-power-wi-fi-ble-iot-module-sdk",
    topic: "Embedded systems",
    category: "Firmware delivery",
    title: "CI/CD for a low-power Wi-Fi and BLE SDK",
    metaTitle: "Embedded CI/CD for Wi-Fi and BLE Module SDKs | Elevro",
    summary: "Connect source checks, target-specific builds and radio regression tests to the exact SDK package under review.",
    excerpt: "A shared firmware change can compile for every board and still break connectivity on a single module. Elevro built a GitLab CI workflow that links each SDK variant to its quality checks, physical-device tests and release artifacts.",
    photoAlt: "A technician seats a radio module in an open test fixture beside a second enclosure.",
    diagramAlt: "GitLab checks a change, builds each SDK target and triggers Pytest on hardware. The build identity ties stored artifacts to regression reports.",
    illustrationNote: "The RF enclosures illustrate a possible hardware regression setup.",
    tools: ["GitLab CI", "Pytest", "Coverity", "MISRA C:2012", "Clang-format", "Python", "Bash", "Jira", "Xray", "S3", "Nexus"],
    challenge: [
      "Which build did the hardware actually run?",
      "The SDK combines firmware, libraries and sample applications for different module configurations. A test report that names only the branch leaves a release engineer guessing which build reached the board. Rebuilding the branch later can introduce another change and make a radio failure difficult to reproduce.",
    ],
    implementation: [
      {
        title: "Give developers feedback before merge",
        text: "GitLab CI runs formatting and coding-convention checks alongside builds and unit tests. Coverity analysis and MISRA C:2012 checks surface issues that compilation can miss. The review can separate a source-level finding from a failure that requires a physical target.",
      },
      {
        title: "Build by target and test the resulting package",
        text: "After merge and on the daily schedule, multiple runners generate the target-specific SDK packages. Python and Bash coordinate the jobs. On build completion, Pytest runs regression against the corresponding module configuration. The target and build identifiers travel with the test logs so the failing combination can be reproduced.",
      },
      {
        title: "Link the release record to the binary",
        text: "S3 and Nexus retain the versioned artifacts. Jira and Xray connect the test execution to issues and review records. The daily change list gives the release owner a starting point for comparing two builds, while the stored SDK lets an engineer repeat a failed test without recompiling a moving branch.",
      },
    ],
    example: {
      title: "Wi-Fi reconnects, but BLE discovery fails",
      setup: "Consider a daily build that changes a shared radio library. The Wi-Fi example reconnects on both targets, while one BLE example disappears from the scanner after reset.",
      checks: [
        ["Only one target fails", "Verify the module configuration, package identity and firmware loaded by the runner.", "A package mismatch invalidates the run before the product behavior can be evaluated."],
        ["The failure repeats", "Replay the same reset and discovery sequence with the previous stored artifact on that fixture.", "A change in behavior on the same hardware narrows the investigation to the build delta."],
        ["The reference build also fails", "Check fixture availability and scanning conditions, then repeat on another suitable runner.", "The release owner can track an environment issue separately from an SDK defect."],
      ],
      conclusion: "The useful review record includes the failing target, exact package, comparison build, radio logs and linked Xray execution. A pipeline status by itself loses those distinctions.",
    },
    outcome: "Developers can resolve source-quality findings early. Release engineers can retrieve the SDK a customer would receive and inspect the hardware evidence for that specific target before deciding whether to ship it.",
    serviceSlugs: ["product-enablement", "intelligent-quality-engineering", "digital-engineering", "embedded-iot-engineering"],
    industrySlugs: ["smart-home-iot-matter", "consumer-electronics"],
    relatedPostSlugs: ["building-cicd-quality-gates-for-embedded-sdks", "ci-cd-pipeline-best-practices", "continuous-testing-in-devops"],
    relatedCase: "boardfarm-hardware-automation",
  },
  {
    slug: "boardfarm-hardware-automation",
    anchor: "boardfarm-hardware-automation",
    topic: "Embedded systems",
    category: "Hardware automation",
    title: "Boardfarm hardware automation",
    metaTitle: "Boardfarm Automation with Jenkins and LSF | Elevro",
    summary: "Schedule jobs on real boards and distinguish an unavailable test fixture from a firmware regression.",
    excerpt: "Physical boards are shared resources. Elevro integrated Jenkins with Linux and Windows LSF clusters so hardware tests can request a compatible target and use the same device utilities across different boards.",
    photoAlt: "Two lab bays each contain four target boards, interface adapters and a controller.",
    diagramAlt: "Jenkins sends work to Linux and Windows LSF clusters. In each cluster boards A and B use UART, C uses SPI and D uses I²C. Both use common control and logging utilities.",
    illustrationNote: "The two clusters and their interface assignments follow the automation design. Rack mechanics and cable paths are illustrative.",
    tools: ["Jenkins", "LSF", "UART", "SPI", "I²C", "GPIO", "PMBus", "INA226", "Linux", "Windows"],
    challenge: [
      "A missing response can have two very different causes",
      "A board can stop responding because its firmware has stalled. The same symptom appears when a serial adapter disappears or a previous job holds a port open. Tests that assume a fixed bench and a known starting state can attribute either failure to the new firmware.",
    ],
    implementation: [
      {
        title: "Schedule work against hardware capabilities",
        text: "Jenkins submits jobs to the shared execution platform. LSF distributes them across available resources on Linux and Windows. Each cluster exposes four board profiles. A and B communicate over UART, C uses SPI, and D uses I²C. A suite that needs SPI must wait for a compatible resource even if a UART target is idle.",
      },
      {
        title: "Separate board configuration from device control",
        text: "Board-specific code resolves ports, baud rates where applicable and attached peripherals. Common device interfaces provide GPIO operations, PMBus access and INA226 monitoring. A test can request a measurement without encoding which adapter or host exposes that monitor on every board revision.",
      },
      {
        title: "Give every job a defined start and finish",
        text: "Shared utilities coordinate serial communication, configuration, logging and exception handling. Setup establishes the target state, the board suite exercises the firmware, and cleanup releases the resources. Unit tests cover the common libraries so an error in a helper can be reproduced outside a full hardware run.",
      },
    ],
    example: {
      title: "A UART board is silent after reset",
      setup: "A job reserves board B and waits for a boot message. The timeout alone cannot show whether the runner, fixture or firmware caused the silence.",
      checks: [
        ["The port cannot open", "Inspect the host assignment, configured port and resource ownership.", "Resolve lab availability before retrying the board test."],
        ["The port opens but receives no data", "Check baud settings and correlate the reset action with available power measurements.", "An absent reset or power transition points to the fixture or its control path."],
        ["A reference image boots", "Repeat with the candidate on the same board and retain the serial output from both runs.", "A repeatable difference gives firmware engineers a focused comparison."],
      ],
      conclusion: "Release the reservation after cleanup. If the fixture cannot return to a known state, record an infrastructure exception so another job does not inherit the same fault.",
    },
    outcome: "Teams can share the lab without duplicating board-specific scripts for each host. The job record gives the owner of a failed run a way to decide whether to investigate the board, its fixture or the software under test.",
    serviceSlugs: ["hardware-system-engineering", "intelligent-quality-engineering", "product-enablement"],
    industrySlugs: ["consumer-electronics", "smart-home-iot-matter"],
    relatedPostSlugs: ["building-cicd-quality-gates-for-embedded-sdks", "protocol-automation-for-connected-devices", "continuous-testing-in-devops"],
    relatedCase: "embedded-sdk-ci-cd-wifi-ble",
  },
  {
    slug: "matter-iot-test-automation-framework",
    anchor: "matter-iot-test-automation-framework",
    topic: "Cloud & IoT",
    category: "Smart home interoperability",
    title: "Matter IoT test automation",
    metaTitle: "Matter IoT Test Automation Across Apps and Hubs | Elevro",
    summary: "Verify that a Matter command changes the physical device across mobile apps, smart home hubs and voice assistants.",
    excerpt: "A smart home app can display “On” while the lamp stays dark. Elevro built an automation framework that follows a Matter command from a mobile or voice interaction to the endpoint and checks the physical result.",
    photoAlt: "A lamp, three voice hubs and two phones share a test bench with a GPIO fixture and optical sensor.",
    diagramAlt: "Mobile commissioning starts over BLE. Operational commands reach the On/Off cluster over Wi-Fi or Thread. A GPIO fixture compares the physical lamp output with the reported state.",
    illustrationNote: "The lamp and optical sensor demonstrate one way to check a physical output.",
    tools: ["Matter", "Appium", "FreeRTOS", "BLE", "Wi-Fi", "Thread", "Raspberry Pi", "GPIO", "Android", "iOS"],
    challenge: [
      "Commissioning is only the first test",
      "A successful setup shows that the controller could add a device to its Matter fabric. It leaves several questions open. Can another supported hub address the right endpoint? Does a voice action reach the same cluster as a tap in the app? After a network interruption, does the app show the state the device is actually in?",
    ],
    implementation: [
      {
        title: "Start each run from a known commissioning state",
        text: "Appium drives the Android or iOS setup flow. BLE provides an initial path for onboarding. The commissioning process establishes device trust and fabric membership, then the controller uses the operational IP network over Wi-Fi or Thread. Capturing these stages separately helps locate a failure before the first control command.",
      },
      {
        title: "Exercise the same endpoint through several controllers",
        text: "The framework runs supported combinations of mobile app, hub and voice assistant, including Alexa, Google Home and Apple HomePod. An equivalent action targets the same capability in each run. Device logs reveal whether the endpoint received the request and how its cluster state changed.",
      },
      {
        title: "Check the device independently of the controller",
        text: "A Raspberry Pi fixture provides GPIO-based hardware interaction. In the lamp example, an optical pickup observes the output while the test reads the reported On/Off state. On the embedded side, the investigation can follow the Matter cluster through the FreeRTOS event path to the board driver. The report brings those observations together for the same action.",
      },
    ],
    example: {
      title: "The app says the lamp is on, but the room is dark",
      setup: "Start with the lamp off. Send the same On command in separate mobile and voice runs. Record the controller action, device log, attribute report and observed output for each run.",
      checks: [
        ["No command reaches the endpoint", "Check fabric membership, the selected endpoint and operational connectivity.", "A controller or network problem can prevent delivery even after commissioning succeeds."],
        ["The attribute changes but the lamp stays dark", "Compare the firmware event with the driver action and confirm the fixture can detect light.", "The investigation moves to the output path or the measurement fixture."],
        ["The lamp changes but one app stays stale", "Compare the device’s attribute report with the affected controller’s view.", "The physical action succeeded. State reporting or controller refresh needs investigation."],
      ],
      conclusion: "Repeat after a network interruption. The important recovery check is whether the controller and device agree again without a new setup procedure.",
    },
    outcome: "A failure report can identify the controller combination and the last layer that behaved as expected. Firmware, mobile and integration teams can reproduce the same action and compare evidence without relying on a screenshot alone.",
    serviceSlugs: ["intelligent-quality-engineering", "product-enablement", "digital-engineering", "embedded-iot-engineering"],
    industrySlugs: ["smart-home-iot-matter", "consumer-electronics"],
    relatedPostSlugs: ["protocol-automation-for-connected-devices", "building-cicd-quality-gates-for-embedded-sdks", "ai-based-testing-for-modern-product-teams"],
    relatedCase: "cloud-iot-development",
  },
  {
    slug: "wireless-audio-product-engineering-tool",
    anchor: "wireless-audio-product-engineering-support-tool",
    topic: "Audio",
    category: "Production tooling",
    title: "Wireless audio programming and configuration",
    metaTitle: "Wireless Audio Module Programming with Web Serial | Elevro",
    summary: "Program audio modules from a browser, map speaker channels and trace each unit from firmware flashing to Wi-Fi playback.",
    excerpt: "A production operator has to configure the right module for the right speaker position before locking its license. Elevro built a browser-based engineering tool that brings firmware, channel assignment, provisioning and playback checks into one workflow.",
    photoAlt: "A soundbar sits under a scanner beside a 5.1 channel selector, a clamped module and a serial bridge.",
    diagramAlt: "Scan the unit, flash firmware, assign a role, set the layout, map channels, write the license, lock the eFuse and test playback. A serial bridge connects the web application to I²C.",
    illustrationNote: "The production fixture and browser screen illustrate a 5.1 configuration.",
    tools: ["Web Serial", "I²C", "Python", "MySQL", "Logic analyzer", "eFuse", "Docker", "TeamCity", "Bitbucket", "Wi-Fi"],
    challenge: [
      "One wrong channel can survive a successful write",
      "A receiver can accept a configuration and still play the wrong surround channel. The problem may be the selected layout, a mismatch between the scanned unit and the connected board, or a command that differs from what the browser intended. An irreversible eFuse lock makes the order of the checks especially important.",
    ],
    implementation: [
      {
        title: "Tie programming to the physical unit",
        text: "The station reads the QR code or MAC address, flashes firmware and sets the module’s transmitter, receiver or master role. The operator selects the supported speaker layout, from 2.1 through 7.2, then maps the channels to the relevant receivers. That sequence gives the programming tool the product context for each write.",
      },
      {
        title: "Follow a command from the browser to the bus",
        text: "The web application uses Web Serial to communicate with a bridge that controls the module over I²C. Firmware investigation and logic analyzer captures help engineers compare a requested setting with the actual bus transaction and module response. The browser interaction and the hardware transfer can therefore be examined independently.",
      },
      {
        title: "Keep provisioning and playback in the same record",
        text: "After configuration, the workflow writes the license, locks the eFuse and validates audio streaming over Wi-Fi. A Python web service and MySQL associate serial, MAC and license records with production activity. Python automation exercises module behavior. Bitbucket, TeamCity and Docker support releases of the station software independently of the firmware it programs.",
      },
    ],
    example: {
      title: "The left surround test tone plays on the right",
      setup: "For a 5.1 layout, verify left, right, center, surround left, surround right and subwoofer assignments. Use an unlocked test unit to investigate a suspect mapping before final provisioning.",
      checks: [
        ["A receiver has the wrong identity", "Compare the scanned identifier with the module selected for the surround-left position.", "Correct the unit association before writing any permanent configuration."],
        ["The selected role is correct", "Compare the serial request, I²C transaction and returned setting for that receiver.", "The first discrepancy separates a browser mapping error from bridge or firmware behavior."],
        ["The setting reads back correctly", "Play an isolated channel and identify the physical speaker that responds.", "A channel-routing or physical pairing error can remain even when the stored value is correct."],
      ],
      conclusion: "Channel verification and final playback answer different questions. One checks the intended assignment before locking. The other confirms the provisioned system produces the expected sound.",
    },
    outcome: "Operators follow one sequence across product variants. When a unit fails validation, engineers can connect the physical identity to the selected layout, the command sent to the module and the production record.",
    serviceSlugs: ["hardware-system-engineering", "digital-engineering", "product-enablement", "intelligent-quality-engineering", "embedded-iot-engineering"],
    industrySlugs: ["consumer-electronics"],
    relatedPostSlugs: ["protocol-automation-for-connected-devices", "ci-cd-pipeline-best-practices"],
    relatedCase: "smart-audio-device-test-automation",
  },
  {
    slug: "smart-audio-device-test-automation",
    anchor: "smart-audio-device-test-automation",
    topic: "Audio",
    category: "System validation",
    title: "Smart audio device test automation",
    metaTitle: "Smart Audio Test Automation for HDMI eARC and Bluetooth | Elevro",
    summary: "Check playback during input switching and reconnection, then compare the sound with API, firmware and kernel events.",
    excerpt: "An audio device can pass separate HDMI and Bluetooth tests and still go silent when a listener switches between them. Elevro brought input selection, network recovery, voice control and playback into the same system tests.",
    photoAlt: "A soundbar and measurement microphone face a TV in an acoustic lab with a source rack and voice controllers.",
    diagramAlt: "Wired and wireless audio, network and voice controls exercise a soundbar. Playback after source changes is checked against application, firmware and Android kernel logs.",
    illustrationNote: "The acoustic room and microphone show an example playback check. The diagram contains no measured audio results.",
    tools: ["HDMI eARC", "Bluetooth", "Optical", "Aux", "Ethernet", "Wi-Fi", "Android kernel", "Product APIs", "Alexa", "Google"],
    challenge: [
      "The active input and the audible output can disagree",
      "When a user selects a source, the application may acknowledge the request before the device has routed audio. A network reconnection or voice command can arrive during that transition. Testing each port in isolation misses defects that depend on the previous input, the order of events or the product’s recovery behavior.",
    ],
    implementation: [
      {
        title: "Build a matrix around supported transitions",
        text: "The test plan covers optical, HDMI eARC, auxiliary and Bluetooth inputs, with Ethernet and Wi-Fi as separate network conditions. Each scenario defines the starting source, action and expected output. This keeps the previous mode in the test record, which matters when a defect only appears after a particular switch.",
      },
      {
        title: "Exercise control and playback together",
        text: "Product APIs and supported Alexa and Google voice workflows initiate actions such as choosing a source or resuming playback. Automation checks the resulting device state and the expected audio behavior. Reconnection scenarios repeat the checks after a link interruption, including cases where the product should stay paused.",
      },
      {
        title: "Correlate software events with the listening experience",
        text: "Engineers compare the control request with the firmware’s source selection and the Android kernel’s interface events. Keeping the triggering action and the playback observation together gives them a way to distinguish an unhandled request from a transport problem or an output route that did not recover.",
      },
    ],
    example: {
      title: "Bluetooth reconnects but playback stays silent",
      setup: "Begin with TV sound over HDMI eARC. Switch to a paired Bluetooth source, start media, then interrupt and restore that source. Use the expected playback policy for this product.",
      checks: [
        ["The app reports Bluetooth", "Compare the API response with the input selected by firmware.", "If they differ, inspect command handling before testing the speaker output."],
        ["The device reconnects", "Confirm that the source starts a media stream and inspect the associated interface events.", "An established connection does not guarantee that media is flowing."],
        ["The stream is active", "Check the selected output route, mute state and observed playback against the source.", "If the stream is present and the device stays silent, focus on routing or output recovery."],
      ],
      conclusion: "Replay the transition in reverse. A failure confined to one direction points the investigation toward how the previous source releases the audio path.",
    },
    outcome: "The team can reproduce a listening problem as a sequence of product actions and identify which layer diverged first. Regression coverage now includes the transitions a listener makes between working inputs.",
    serviceSlugs: ["intelligent-quality-engineering", "digital-engineering"],
    industrySlugs: ["consumer-electronics", "smart-home-iot-matter"],
    relatedPostSlugs: ["protocol-automation-for-connected-devices", "continuous-testing-in-devops"],
    relatedCase: "wireless-audio-product-engineering-tool",
  },
  {
    slug: "android-auto-automation",
    anchor: "android-auto-automation",
    topic: "Automotive",
    category: "Phone projection",
    title: "Android Auto projection testing",
    metaTitle: "Android Auto Automation for Calls and Media | Elevro",
    summary: "Test phone projection over USB and wireless connections through incoming calls, media interruptions and reconnection.",
    excerpt: "When a call interrupts music, the phone and the car’s head unit must agree on what happens next. Elevro automated these user journeys across wired and wireless Android Auto sessions and connected them to CI.",
    photoAlt: "A mounted camera observes an incoming call on a dashboard display beside a connected Android phone.",
    diagramAlt: "An Android phone projects to a head unit over USB or with Bluetooth pairing and Wi-Fi projection. The test checks media interruption, call termination, playback and reconnection.",
    illustrationNote: "The camera and switched USB fixture illustrate one way to observe a parked test setup.",
    tools: ["Android Auto", "USB", "Bluetooth", "Wi-Fi", "UI automation", "Jenkins", "GitLab CI"],
    challenge: [
      "The phone can recover before the head unit does",
      "The Android phone hosts the projected experience. The head unit presents controls and audio in the vehicle. After a call or a dropped connection, the phone can return to media while the dashboard still shows the call screen. A test that checks only one display can miss the mismatch.",
    ],
    implementation: [
      {
        title: "Establish the projection session first",
        text: "The harness separates USB projection from the wireless setup path. In the wireless case, Bluetooth pairing helps establish the relationship and Wi-Fi carries projection. The test verifies session readiness before it starts a media or calling scenario. A startup failure can then be investigated independently of a feature failure.",
      },
      {
        title: "Follow the user action across both displays",
        text: "UI automation drives a repeatable sequence of playback, incoming call, call handling and return to media. The expected state depends on what was playing before the interruption. The test checks whether the projected controls reflect the current phone state and whether playback follows the intended policy.",
      },
      {
        title: "Repeat the journey after a transport interruption",
        text: "Jenkins and GitLab CI coordinate runs for supported phone, head unit and transport combinations. Reconnection is a separate checkpoint. The test records whether the session came back, whether the correct app became active and whether its controls respond after recovery.",
      },
    ],
    example: {
      title: "The call ends but the head unit still shows it",
      setup: "Start a track in a parked test setup, accept an incoming call and end it. Compare the connected phone, the projected call screen and media behavior before repeating the sequence on the other transport.",
      checks: [
        ["The phone still reports a call", "Check whether the end-call action was accepted by the phone.", "The projected UI may still be displaying a valid call state."],
        ["The phone returns to media", "Inspect session continuity and the head unit’s active view.", "A live projection session with a stale call view narrows the issue to state propagation."],
        ["The display recovers after reconnect", "Send a media control action and observe the response on both devices.", "A restored image alone cannot establish that the new session accepts input."],
      ],
      conclusion: "If the same sequence succeeds on USB and fails wirelessly, compare the connection events around the interruption before changing the media test.",
    },
    outcome: "The CI record distinguishes projection setup, feature behavior and recovery. Engineers can reproduce a user-visible failure with its original connection mode and starting media state.",
    serviceSlugs: ["intelligent-quality-engineering", "product-enablement"],
    industrySlugs: ["automotive-infotainment"],
    relatedPostSlugs: ["protocol-automation-for-connected-devices", "continuous-testing-in-devops"],
    relatedCase: "android-automotive-os-automation",
  },
  {
    slug: "android-automotive-os-automation",
    anchor: "android-automotive-os-automation",
    topic: "Automotive",
    category: "Vehicle integration",
    title: "Android Automotive OS validation",
    metaTitle: "Android Automotive OS Testing with CAN and VHAL | Elevro",
    summary: "Trace a vehicle event from the CAN bus through the Vehicle HAL to the embedded Android display.",
    excerpt: "Android Automotive OS runs on the vehicle’s own computer. Elevro combined controlled vehicle inputs, platform diagnostics and Android instrumentation to verify that a change at the vehicle interface reaches the right part of the display.",
    photoAlt: "A latch, CAN interface and two embedded displays form a bench showing a door-open event.",
    diagramAlt: "A test interface supplies a CAN stimulus. The Vehicle HAL exposes a property change to CarService, and the embedded UI displays it. Android instrumentation checks the result.",
    illustrationNote: "The door state is a bench example. Vehicle-specific signal mappings and physical wiring vary.",
    tools: ["Android Automotive OS", "AAOS", "CAN bus", "Vehicle HAL", "VHAL", "ADB", "Logcat", "Fastboot", "Android instrumentation"],
    challenge: [
      "Where did the vehicle event stop?",
      "An icon can stay unchanged because the bench never produced the expected input, because the platform mapped the wrong property or because the app missed an update. A screenshot shows the symptom. Diagnosing it requires a chain of observations from the test interface through the Android platform.",
    ],
    implementation: [
      {
        title: "Control the starting image and platform state",
        text: "The test workflow uses Fastboot for image preparation when required. Once Android is running, Android Debug Bridge (ADB) provides access to the target and launches instrumentation. The run starts with a known build and an expected initial property state so a stale display cannot satisfy the first assertion.",
      },
      {
        title: "Follow the vehicle property through the stack",
        text: "A controlled bench input exercises the supported CAN interface. The vehicle integration layer maps the relevant signal into a property exposed by the Vehicle Hardware Abstraction Layer (VHAL). CarService makes vehicle information available to Android clients. The test checks the expected property, its area where applicable, and the value presented by the application.",
      },
      {
        title: "Correlate diagnostics with a visible state change",
        text: "The automation compares the input sequence with platform events, Logcat output and the instrumentation assertion. It then restores the initial state and checks the reverse transition. This catches an indicator that lights correctly but never clears, as well as a UI that only looked correct when the test began.",
      },
    ],
    example: {
      title: "The wrong door appears open",
      setup: "On a bench configured for a door-state property, change one door input while the others stay closed. Observe both the vehicle property and the indicator for that location.",
      checks: [
        ["The input changes", "Confirm that the bench generated the intended event for the selected door.", "An incorrect stimulus makes downstream UI comparisons inconclusive."],
        ["The property changes for another door", "Compare the event with the expected property area and value for this vehicle configuration.", "A mismatch here points to the signal mapping or platform integration."],
        ["The property is correct but the graphic is wrong", "Compare the service event with the application’s handling and the UI assertion.", "Investigate how the app associates the area with its displayed door."],
      ],
      conclusion: "Return the input to the closed state and verify that the same indicator clears. A second transition distinguishes a live update from an old value left on screen.",
    },
    outcome: "A failed display assertion comes with the vehicle input and platform context needed for investigation. The team can identify whether to start with the test fixture, the vehicle integration layer or the Android application.",
    serviceSlugs: ["intelligent-quality-engineering", "digital-engineering", "product-enablement"],
    industrySlugs: ["automotive-infotainment"],
    relatedPostSlugs: ["protocol-automation-for-connected-devices", "continuous-testing-in-devops"],
    relatedCase: "android-auto-automation",
  },
  {
    slug: "ble-module-sdk-validation",
    anchor: "fda-approved-ble-module-sdk-validation",
    topic: "Connected health",
    category: "Bluetooth interoperability",
    title: "BLE module and SDK validation for connected health",
    metaTitle: "BLE Module and SDK Validation for Connected Health | Elevro",
    summary: "Follow a physical device action through a Bluetooth exchange and check how Android and iOS decode the measurement.",
    excerpt: "A phone can connect to a Bluetooth Low Energy device and still display the wrong information. Elevro combined a GPIO-controlled test bench, SDK unit tests and mobile interoperability checks to follow each interaction from the device to the app.",
    photoAlt: "An actuator above a cuff monitor sits alongside a GPIO controller, BLE board and two phones.",
    diagramAlt: "A mobile GATT client discovers the blood pressure service and enables indications. A fixture triggers the device, the module sends an indication and the client confirms it.",
    illustrationNote: "The blood pressure profile is a protocol example using test inputs. The fixture provides no clinical measurements or patient data.",
    tools: ["BLE", "GATT", "Raspberry Pi", "GPIO", "Android", "iOS", "SDK unit testing", "Bluetooth interoperability"],
    challenge: [
      "Did the app receive and interpret the same data?",
      "A successful connection establishes only the link. The mobile client still has to discover the right service, enable the correct characteristic behavior and decode the fields that the SDK supplies. Manual button presses and inconsistent device state make it hard to compare two phone platforms when their behavior differs.",
    ],
    implementation: [
      {
        title: "Make the physical trigger repeatable",
        text: "A Raspberry Pi test bed controls equipment through GPIO and reusable device interaction utilities. The fixture provides a consistent action at the right point in a scenario. In the illustrated setup, a driver operates an actuator over the measurement button after the mobile client has completed setup.",
      },
      {
        title: "Check the Bluetooth exchange one step at a time",
        text: "The test identifies the service and characteristic through the Generic Attribute Profile (GATT). It then verifies the subscription and transfer behavior required by the selected profile. The Bluetooth Blood Pressure Measurement characteristic uses indications, which require client confirmation. That confirmation establishes protocol receipt. The app still needs to interpret the fields correctly.",
      },
      {
        title: "Compare mobile behavior with SDK-level expectations",
        text: "Unit checks isolate the SDK’s handling of known inputs. Separate Android and iOS regression runs repeat the physical interaction and compare the decoded result with those inputs. Execution reports bring the platform, device condition and observed exchange together for engineering review and approval.",
      },
    ],
    example: {
      title: "Both phones connect, but only one displays the measurement",
      setup: "Use a known test payload for the blood pressure profile and repeat the run on each platform. Keep the module firmware and stimulus constant. The test concerns data transport and interpretation.",
      checks: [
        ["The service is visible", "Verify that the client enabled indications in the Client Characteristic Configuration Descriptor (CCCD).", "Discovery alone does not subscribe the client to measurements."],
        ["The fixture triggers the device", "Check for a measurement indication and its confirmation on the active connection.", "A missing indication and an unconfirmed indication lead to different investigations."],
        ["The client confirms receipt", "Compare flags, units and optional fields in the test payload with the values the app decoded.", "If the payload matches but one app omits the result, inspect its decoding and display logic."],
      ],
      conclusion: "Retain the fixture action, protocol observations and decoded fields together. A reviewer can then distinguish a subscription issue from a parsing defect without using patient records.",
    },
    outcome: "The team can repeat an interoperability issue on the relevant mobile platform and review it alongside SDK unit coverage. The evidence supports an engineering release decision about communication behavior.",
    serviceSlugs: ["intelligent-quality-engineering", "digital-engineering", "embedded-iot-engineering"],
    industrySlugs: ["healthcare-medtech", "consumer-electronics", "smart-home-iot-matter"],
    relatedPostSlugs: ["protocol-automation-for-connected-devices", "ai-based-testing-for-modern-product-teams"],
    relatedCase: "matter-iot-test-automation-framework",
  },
];

export const caseStudyDetails = studies.map(({
  challenge, implementation, example, outcome, ...study
}) => {
  const artwork = caseStudyArtwork(study.slug);
  const sections = [
    { type: "text", title: challenge[0], paragraphs: [challenge[1]] },
    { type: "status", title: "Engineering approach", items: implementation },
    {
      type: "table", caption: example.title,
      headers: ["Observation", "What to check", "What it tells you"],
      rows: example.checks,
    },
    { type: "text", title: "Engineering outcome", paragraphs: [outcome] },
  ] satisfies [ResourceSection, ResourceSection, ResourceSection, ResourceSection];
  const text = [
    study.excerpt, challenge[1], ...implementation.map(({ text }) => text),
    example.setup, ...example.checks.flat(), example.conclusion, outcome,
  ].join(" ");

  return {
    ...study,
    type: "case-studies" as const,
    metaDescription: study.summary,
    keywords: [study.topic, study.category, ...study.tools],
    publishedAt: "Engineering portfolio",
    readTime: `${Math.ceil(text.split(/\s+/).length / 200)} min read`,
    heroImage: artwork.photo,
    heroImageAlt: study.photoAlt,
    socialImage: { url: artwork.photo, width: 960, height: 480, alt: study.photoAlt },
    artwork,
    articleSeo: {
      section: study.category,
      schemaType: "Article" as const,
      organization: { name: siteConfig.name, url: siteConfig.url, logo: "/apple-icon.png" },
    },
    breadcrumbs: [
      { name: "Home", item: siteConfig.url + "/" },
      { name: "Case studies", item: siteConfig.url + studiesPath },
      { name: study.title, item: siteConfig.url + studiesPath + "/" + study.slug },
    ],
    scenario: { setup: example.setup, conclusion: example.conclusion },
    sections,
  };
}) satisfies ResourceDetail[];

export type CaseStudyDetail = (typeof caseStudyDetails)[number];
