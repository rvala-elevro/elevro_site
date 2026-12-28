import {
  Activity, AudioLines, BatteryCharging, Bluetooth, Boxes, ChartNoAxesCombined,
  CircuitBoard, Cloud, CloudCog, Database, Gauge, House, Layers, Monitor,
  PackageCheck, Radio, RefreshCw, Repeat2, ShoppingBag, Smartphone, Truck, Wifi,
  type LucideIcon,
} from "lucide-react";
import type { InlineText } from "@/components/ServiceContent";
import type { IndustryItem } from "@/lib/elevro-data";
import { serviceLinks } from "@/lib/service-catalog";

type Stage = { icon: LucideIcon; title: string; text: InlineText };
type Profile = {
  intro: string;
  heroAlt: string;
  flowTitle: string;
  stages: [Stage, Stage, Stage, Stage];
  workTitle: string;
  examples: { image: string; alt: string; text: string }[];
  disciplines: { service: keyof typeof serviceLinks; text: string }[];
};

// These longer, route-specific descriptions stay out of the shared navigation and search data.
export const profiles: Record<IndustryItem["slug"], Profile> = {
  "consumer-electronics": {
    intro: "Elevro provides consumer electronics product engineering services across hardware, firmware, companion apps and testing. We help product teams find faults where radio, power, audio and software meet. Our teams work from Austin, Texas and Ahmedabad, India.",
    heroAlt: "A listener with wireless headphones, a development board and a speaker beside its companion app.",
    flowTitle: "How design choices shape a device’s useful life",
    stages: [
      {
        icon: CircuitBoard, title: "Component selection",
        text: [
          { text: "The processor, memory, storage and radio limit what future firmware can do. We plan for later releases when selecting components and carry those requirements into " },
          { text: "PCB design", href: serviceLinks.hardware.href },
          { text: "." },
        ],
      },
      {
        icon: BatteryCharging, title: "Power and performance",
        text: "An awake radio responds sooner but drains the battery. We measure power on the board as the radio sleeps, wakes and transfers data under typical use.",
      },
      {
        icon: Smartphone, title: "Companion apps",
        text: "One app may need to support several hardware revisions. Our iOS and Android apps check which setup, preference and update controls each device supports.",
      },
      {
        icon: RefreshCw, title: "Updates in the field",
        text: "A power cut during an over-the-air (OTA) update can prevent a device from starting. We build in a recovery path and test it before rollout.",
      },
    ],
    workTitle: "Wireless audio engineering and test",
    examples: [{
      image: "/industries/consumer-electronics.webp",
      alt: "A wireless soundbar and its mobile controls in a living room.",
      text: "A soundbar plays TV audio over HDMI eARC. The listener switches to Bluetooth. The app shows a connection, but the soundbar stays silent.",
    }],
    disciplines: [
      { service: "hardware", text: "Component selection, PCB design, board bring-up, power measurement and production fixtures." },
      { service: "embedded", text: "Firmware and SDKs for FreeRTOS and embedded Linux, with BLE, Wi-Fi, Zigbee, Thread, LoRaWAN, NFC and Matter." },
      { service: "digital", text: "iOS and Android companion apps for setup, preferences, cloud API integration and device updates." },
      { service: "quality", text: "Hardware-in-the-loop testing, mobile automation and CI/CD checks." },
    ],
  },
  "healthcare-medtech": {
    intro: "Fitness wearables and home health monitors turn signals from integrated sensors into a record people can use. Battery life, onboard storage and Bluetooth Low Energy (BLE) shape how much detail reaches an app.",
    heroAlt: "A runner, a watch’s optical sensors and a home blood pressure monitor beside a mobile health app.",
    flowTitle: "From sensor readings to a health history",
    stages: [
      {
        icon: Activity, title: "Sensor sampling",
        text: "Optical heart-rate sensors and accelerometers capture different signals. Sampling more often can reveal short changes in activity and use more battery power.",
      },
      {
        icon: Database, title: "On-device storage",
        text: "A wearable can store readings while a phone is out of reach. A timestamp and sequence number help preserve the order of samples.",
      },
      {
        icon: Bluetooth, title: "BLE synchronization",
        text: "The phone and wearable can track the last sample received over BLE. After a break in the connection, the transfer resumes without duplicating the workout.",
      },
      {
        icon: ChartNoAxesCombined, title: "Apps and portals",
        text: "The measurement time can differ from the upload time. Keeping the original time and units puts delayed readings in the right place on a trend chart.",
      },
    ],
    workTitle: "Fitness wearables and home monitoring",
    examples: [
      {
        image: "/industries/fitness-wearable.webp",
        alt: "Optical sensors on a fitness watch beside a workout summary on a phone.",
        text: "A workout summary combines heart rate and step counts. A gap in either stream can change how the app represents a training session.",
      },
      {
        image: "/industries/healthcare-medtech.webp",
        alt: "A blood pressure monitor and a phone showing a trend at home.",
        text: "For a connected scale or blood pressure monitor, one stored reading may reach a patient portal hours after the measurement.",
      },
    ],
    disciplines: [
      { service: "embedded", text: "Sensor drivers, battery management and BLE pairing work together in trackers, smartwatches and home monitors." },
      { service: "digital", text: "Mobile apps interpret Bluetooth GATT services. Backend APIs link each measurement to its source device and account." },
      { service: "quality", text: "Elevro’s BLE module and SDK validation covers heart rate, glucose, SpO₂, temperature and weight profiles across mobile devices." },
      { service: "delivery", text: "Regression runs can pair firmware and app versions with test records, including missing samples, reconnections and duplicate transfers." },
    ],
  },
  "ecommerce-retail": {
    intro: "A shopper, a store associate and a warehouse team see different parts of the same order. Their decisions depend on when prices, available stock and payment status change across channels.",
    heroAlt: "A mobile storefront, an inventory dashboard and a retail associate scanning an order for dispatch.",
    flowTitle: "The life of an order across channels",
    stages: [
      {
        icon: ShoppingBag, title: "Catalog and pricing",
        text: "A retail offer and a negotiated business price can apply to the same item. The storefront needs the right terms for the buyer and channel.",
      },
      {
        icon: Boxes, title: "Stock availability",
        text: "A store and a warehouse may both hold stock. The quantity available to promise depends on reservations, pickup orders and returns still in transit.",
      },
      {
        icon: PackageCheck, title: "Checkout and payment",
        text: "A payment confirmation can arrive after checkout times out. Linking each retry to the original order helps prevent a second charge or shipment.",
      },
      {
        icon: Truck, title: "Fulfillment and returns",
        text: "One order can ship in several parcels. Tracking each item separately lets a refund proceed while the rest of the order is still on its way.",
      },
    ],
    workTitle: "Healthcare commerce across three portals",
    examples: [{
      image: "/industries/ecommerce-retail.webp",
      alt: "A retailer scanning a parcel alongside the online product catalog.",
      text: "Elevro’s healthcare eCommerce work covered B2B and B2C orders across buyer, seller and admin portals. Automated checks compared prices, stock changes and order records with the underlying database.",
    }],
    disciplines: [
      { service: "strategy", text: "The architecture defines which system owns the catalog, calculates prices, reserves stock and records each payment." },
      { service: "digital", text: "Web and mobile storefronts share catalog, checkout and order APIs with seller tools and back-office applications." },
      { service: "ai", text: "Product search can use natural language to match a shopper’s intent. Live catalog and pricing services still determine what is available." },
      { service: "quality", text: "Cross-browser tests follow orders across roles. API and database checks reveal where stock, promotions or refund totals diverge." },
    ],
  },
  "automotive-infotainment": {
    intro: "The same dashboard can display an app running on a phone, software installed in the car and information from the vehicle itself. Each source has a different connection, update cycle and behavior when it goes offline.",
    heroAlt: "A driver, a mounted phone and a dashboard displaying navigation and media controls.",
    flowTitle: "Where the phone, vehicle and dashboard meet",
    stages: [
      {
        icon: Smartphone, title: "Phone projection",
        text: "With Android Auto, the phone runs the apps. USB or a wireless connection carries the experience to the head unit and returns the driver’s input.",
      },
      {
        icon: Monitor, title: "Built-in applications",
        text: "Android Automotive OS (AAOS) runs in the vehicle. Local apps can start independently of the driver’s phone and follow the vehicle’s power cycle.",
      },
      {
        icon: Radio, title: "Vehicle signals",
        text: "A vehicle gateway can translate CAN bus signals into properties that Android services read through the Vehicle Hardware Abstraction Layer (Vehicle HAL).",
      },
      {
        icon: AudioLines, title: "Shared controls",
        text: "Calls, media and navigation prompts compete for the same speakers. Audio focus policies determine what pauses, lowers in volume or resumes.",
      },
    ],
    workTitle: "Two perspectives on the same display",
    examples: [{
      image: "/industries/automotive-infotainment.webp",
      alt: "An incoming call alongside a route on a car’s center display.",
      text: "Elevro’s automotive work covers both Android Auto and Android Automotive OS. Comparing what appears on the display with phone logs, head-unit events and vehicle signals helps isolate the source of a delay.",
    }],
    disciplines: [
      { service: "strategy", text: "Infotainment architecture assigns responsibilities to the phone, head unit and vehicle services across different vehicle configurations." },
      { service: "embedded", text: "Platform integration connects the Vehicle HAL and CAN interfaces with USB, Bluetooth and Wi-Fi connectivity." },
      { service: "quality", text: "Appium and Android instrumentation exercise media, navigation and calls. ADB and Logcat capture the events behind each interaction." },
      { service: "delivery", text: "Jenkins or GitLab CI can schedule regression runs against specific phone and head-unit builds, with Fastboot for supported test targets." },
    ],
  },
  "smart-home-iot-matter": {
    intro: "Smart locks, lights and sensors from different manufacturers often share one home. Matter gives them a common way to communicate, while the network and controller influence which features work locally.",
    heroAlt: "A phone controlling lighting beside a thermostat, smart hub, motion sensor and connected door lock.",
    flowTitle: "How a Matter device joins a household",
    stages: [
      {
        icon: Bluetooth, title: "Initial setup",
        text: "During Matter commissioning, a phone can use Bluetooth Low Energy (BLE) to help a new device join the household’s Wi-Fi or Thread network.",
      },
      {
        icon: Wifi, title: "Local control",
        text: "A Matter controller can reach compatible devices over the local network. A Thread border router connects Thread devices to the rest of that network.",
      },
      {
        icon: House, title: "Shared access",
        text: "Matter’s multi-admin feature lets a household add the same device to several ecosystems. Each controller can observe changes made through the others.",
      },
      {
        icon: Cloud, title: "Remote services",
        text: "Remote access, notifications and device updates may also use cloud services. A local routine can keep running when an internet connection drops.",
      },
    ],
    workTitle: "Interoperability across hubs and apps",
    examples: [{
      image: "/industries/smart-home-iot-matter.webp",
      alt: "A phone controlling a living room lamp beside a smart home hub.",
      text: "Elevro’s Matter test framework compares physical device behavior with what hubs, voice assistants and mobile apps report. This separates a delayed status update from a command that never reached the device.",
    }],
    disciplines: [
      { service: "embedded", text: "Firmware handles commissioning, provisioning and updates. Bridges can bring existing Zigbee products into a Matter ecosystem." },
      { service: "digital", text: "Android and iOS apps connect local controls with account access, cloud telemetry and voice integrations." },
      { service: "quality", text: "Multi-hub tests compare commands from Alexa, Google Home and Apple Home with device logs and Raspberry Pi GPIO measurements." },
      { service: "delivery", text: "SDK pipelines combine Coverity analysis, MISRA checks and on-device regression across supported Wi-Fi, BLE, Thread and LTE builds." },
    ],
  },
  "cloud-saas-platforms": {
    intro: "A cloud platform can serve interactive dashboards while it imports data, processes sensor events or runs an AI model. How it divides capacity between these tasks affects response times, operating costs and the impact of a failure.",
    heroAlt: "Engineers reviewing a cloud application dashboard alongside data center infrastructure.",
    flowTitle: "How a shared platform handles different workloads",
    stages: [
      {
        icon: Layers, title: "Applications and APIs",
        text: "Customer portals, admin tools and integrations use different permissions. Carrying the account identity through each API call keeps access tied to the right customer.",
      },
      {
        icon: Repeat2, title: "Background jobs",
        text: "Imports, reports and AI requests can take longer than a browser session. A queue lets them continue while the application shows progress.",
      },
      {
        icon: CloudCog, title: "Capacity and cost",
        text: "A burst of industrial IoT data has different computing needs from a dashboard query. Separate worker pools can scale without competing for the same resources.",
      },
      {
        icon: Gauge, title: "Operational visibility",
        text: "An average response time can hide delays for one customer. Traces, error rates and queue depth help connect those delays to a workload or release.",
      },
    ],
    workTitle: "Following a request through a SaaS platform",
    examples: [{
      image: "/industries/cloud-saas-platforms.webp",
      alt: "Two colleagues examining a spike in a cloud application’s performance dashboard.",
      text: "On a security assessment platform, Elevro traced work from customer and admin portals through the scanning engine to the final report. The checks covered API behavior, scan status and report consistency across SAST and DAST workflows.",
    }],
    disciplines: [
      { service: "digital", text: "Versioned APIs connect web applications, backend services, data pipelines and integrations that release on different schedules." },
      { service: "ai", text: "Generative AI features introduce model latency and variable responses. Evaluation sets help compare answer quality, cost and response time across versions." },
      { service: "cloud", text: "Infrastructure as code, deployment automation and CloudOps monitoring help teams compare environments and investigate production changes." },
      { service: "quality", text: "Selenium, API and performance tests cover browser compatibility, data isolation and release readiness in Jenkins or GitLab CI." },
    ],
  },
};
