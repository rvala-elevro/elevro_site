import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, CircuitBoard, Radio, Smartphone } from "lucide-react";
import type { CaseStudyDetail } from "@/lib/case-studies";
import styles from "./BleValidation.module.css";

const outline = [
  ["overview", "Executive summary"],
  ["challenge", "Product and scope"],
  ["architecture", "Open test lab"],
  ["implementation", "Implementation"],
  ["scenario", "Health · Cuff reading"],
  ["fitness", "Fitness · Workout sync"],
  ["decisions", "Engineering decisions"],
  ["validation", "Release review"],
  ["reliability", "Reliability and privacy"],
  ["tools", "Technology stack"],
  ["outcome", "Business impact"],
  ["questions", "Engineering FAQs"],
  ["related", "Related work"],
];

const bench = [
  {
    icon: CircuitBoard, label: "Board input", name: "Raspberry Pi", signal: "GPIO button press",
    inspection: "Check serial activity around the stimulus. A command accepted by the test controller does not prove the board registered the press.",
  },
  {
    icon: Radio, label: "Wireless transfer", name: "BLE module", signal: "Sniffer capture",
    inspection: "Find the intended connection and the relevant characteristic in the trace. The sniffer observes the exchange without relaying it to the phone.",
  },
  {
    icon: Smartphone, label: "App result", name: "Android or iOS", signal: "Appium check",
    inspection: "Compare a fresh result with the expected values. Check whether the app preserved the unit and cleared fields that are absent from the new sample.",
  },
];

const decisions = [
  ["Repeat a physical action", "Manual timing varies between runs.", "Control the input.", "The Pi simulated a button press via GPIO.", "Engineers could repeat a board action across mobile runs."],
  ["Verify module behavior", "A trigger alone says little about the response.", "Check local communication.", "Serial checks and AT command observations informed review.", "Engineers had local evidence alongside radio traffic."],
  ["Verify sensor data", "A displayed value can hide a payload error.", "Check the transfer independently.", "The team compared BLE captures with expected profile data.", "Reviewers could inspect what crossed the link."],
  ["Compare mobile platforms", "A successful connection can mask missing data.", "Exercise the same user task.", "Appium checked connection and transfer on Android and iOS.", "The team had platform-specific interoperability results."],
  ["Operate a larger lab", "Initial equipment state can vary across runs.", "Control equipment power.", "Automation reached 40+ device farms.", "The team could manage power without a manual switch at each farm."],
];

const stack = [
  ["Test execution", "Python and pytest", "Run regression tests", "Integrated developer tests and SDK checks with the wider bench workflow."],
  ["Board control", "Raspberry Pi and GPIO", "Repeat the stimulus", "Simulated a physical button press on the test board."],
  ["Module interface", "Serial communication and AT commands", "Inspect local behavior", "Contributed device-side evidence to the investigation."],
  ["Wireless link", "BLE SDK and sniffer", "Verify the exchange", "Compared captured data with the expected content for each sensor profile."],
  ["Mobile client", "Appium, Android and iOS", "Exercise the app", "Checked that the client could connect and receive data."],
  ["Lab operations", "Automated power control", "Manage equipment state", "Supported power operations across the device farms."],
  ["Test management", "TestLink and Jira", "Track tests and issues", "Supported coverage review, failure investigation and reporting."],
  ["Version control", "Bitbucket", "Manage source changes", "Held versioned code for engineering work."],
];

function Contents() {
  return (
    <nav aria-label="In this case study" className={styles.contents}>
      {outline.map(([id, name]) => <a href={`#${id}`} key={id}>{name}</a>)}
    </nav>
  );
}

function Comparison({ caption, headers, rows }: { caption: string; headers: string[]; rows: string[][] }) {
  return (
    <table className={styles.comparison}>
      <caption className="sr-only">{caption}</caption>
      <thead><tr>{headers.map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>
        {rows.map(([title, ...cells]) => (
          <tr key={title}>
            <th scope="row">{title}</th>
            {cells.map((value, i) => (
              <td key={headers[i + 1]}>
                <span aria-hidden="true">{headers[i + 1]}</span>{value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Bench() {
  return (
    <figure className={styles.bench}>
      <div className={styles.runner}>Python + pytest <span>Developer tests and bench automation</span></div>
      <div className={styles.stages}>
        {bench.map(({ icon: Icon, name, signal, label, inspection }) => (
          <details key={name}>
            <summary>
              <Icon size={29} aria-hidden="true" />
              <span>{label}</span>
              <strong>{name}</strong>
              <span>{signal}</span>
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <p>{inspection}</p>
          </details>
        ))}
      </div>
      <div className={styles.review}>Engineering review <span>Interoperability, packet contents, performance and AT commands</span></div>
      <figcaption>Open any stage to inspect its evidence. The phone receives data directly from the module. The sniffer listens to that exchange.</figcaption>
    </figure>
  );
}

function BloodPressureExample({ study }: { study: CaseStudyDetail }) {
  const { caption, headers, rows } = study.sections[2];
  return (
    <section id="scenario" tabIndex={-1}>
      <span className={styles.kicker}>Health · Illustrative scenario</span>
      <h2>{caption}</h2>
      <p>{study.scenario.setup}</p>
      <ol className={styles.steps}>
        <li><strong>Establish a baseline.</strong> Record the board and app builds, the phone’s starting state and a synthetic reading that differs from the last visible one. Start the capture before the connection so the setup exchange is available for inspection.</li>
        <li><strong>Prepare the client.</strong> Use the app to connect and discover the Blood Pressure Service. For this example the client enables indications for the Blood Pressure Measurement characteristic. Verify that configuration before applying the stimulus.</li>
        <li><strong>Request a sample.</strong> Trigger the board using the Pi. Compare the serial activity with the expected local response. If the action never reached the board, investigate the fixture before drawing a conclusion about the radio.</li>
        <li><strong>Follow the indication.</strong> Locate the measurement on the correct link. The client’s Bluetooth stack sends an Attribute Protocol (ATT) confirmation. The screen can still be stale at this point.</li>
        <li><strong>Check the app and report the result.</strong> Compare the updated values with the test input, save the relevant trace interval and record the observed outcome. Repeat on the other platform and retain any difference for a focused rerun.</li>
      </ol>
      <figure>
        <picture>
          <source media="(max-width: 679px)" srcSet="/resources/case-studies/ble-module-sdk-validation/indication-mobile.svg" width={360} height={482} />
          <Image src="/resources/case-studies/ble-module-sdk-validation/indication.svg" alt={study.diagramAlt}
            width={760} height={404} className="h-auto w-full" loading="lazy" unoptimized />
        </picture>
        <figcaption>Illustrative exchange for a connected client. Protocol confirmation and the visible result are separate checks.</figcaption>
      </figure>
      <h3>One optional field can change the verdict</h3>
      <p>The <a href="https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/BLS_v1.1.1/out/en/index-en.html">Bluetooth SIG Blood Pressure Service</a> defines a flags field followed by systolic, diastolic and mean arterial pressure values. Bit 0 selects the pressure unit. Bit 2 indicates whether a pulse rate field follows. A decoder that always expects pulse rate can mishandle a valid shorter value.</p>
      <figure className={styles.payload}>
        <div><strong>Sample A</strong><code>0x04</code><span>Pressure in mmHg</span><b>Pulse present</b></div>
        <div><strong>Sample B</strong><code>0x00</code><span>Pressure in mmHg</span><b>Pulse absent</b></div>
        <figcaption>Synthetic flags for a device without stored records or other optional fields. The hex values describe the flags byte alone.</figcaption>
      </figure>
      <p>For an app that displays the current sample, send A and then B. Change the pressure values as well. If the pressure updates but the pulse from A remains beside B, the screen now combines two samples. Check the incoming bytes, the decoded record and the view state separately. A display that intentionally shows historical pulse data needs a different acceptance rule and a clear timestamp.</p>
      <Comparison caption="How to localize the illustrative failure" headers={headers} rows={rows} />
      <p>{study.scenario.conclusion}</p>
    </section>
  );
}

function FitnessExample() {
  return (
    <section id="fitness" tabIndex={-1}>
      <span className={styles.kicker}>Fitness · Illustrative scenario</span>
      <h2>Did the app count the same steps twice?</h2>
      <p>A runner leaves a phone on the bench for part of a workout. The watch keeps counting. When the runner returns, the app reconnects and the step total jumps. How much of that jump represents new activity?</p>
      <p>For this synthetic test, assume the tracker reports a cumulative step count for one session. The counter never resets during the run. The app shows the session total, and a second copy of the same total should leave it unchanged.</p>
      <ol className={styles.steps}>
        <li><strong>Save the last shared value.</strong> Start the board and app at 1,240 steps. Record the session and verify that both agree before interrupting the link.</li>
        <li><strong>Keep the session running.</strong> Disconnect the phone while the simulated counter advances by 20. Leave the board powered. A restart could change the session state.</li>
        <li><strong>Reconnect and repeat a value.</strong> Check how the client resumes updates. Deliver 1,260 twice, then advance to 1,267. Compare each received value with the app after it processes that update.</li>
      </ol>
      <Comparison caption="Synthetic workout totals in one session"
        headers={["Workout event", "Tracker total", "New steps", "Expected app total"]}
        rows={[
          ["Last sync", "1,240", "Baseline", "1,240"],
          ["Reconnect", "1,260", "+20", "1,260"],
          ["Same value again", "1,260", "0", "1,260"],
          ["Next update", "1,267", "+7", "1,267"],
        ]} />
      <p>The expected gain is 27 steps. If the app adds 20 twice, compare the radio trace, the mobile callbacks and the saved session total. One callback followed by two writes points to a different investigation than two callbacks for a single update. Preserve the first run before clearing the app’s history. Then repeat on the second platform.</p>
      <h3>What if the watch also streams heart rate?</h3>
      <p>The <a href="https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/HRS_v1.0/out/en/index-en.html">Bluetooth Heart Rate Service</a> uses notifications for live measurements. Unlike the cuff indication, a notification has no <a href="https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/Core-54/out/en/host/attribute-protocol--att-.html">ATT confirmation</a>. Check that the first fresh sample reaches the app after reconnection. A restored step total tells you very little about whether live updates have resumed.</p>
      <p>For a different product, first establish whether the tracker sends totals or increments. Two equal increments can both be legitimate. Suppressing every repeated number would lose activity in that design.</p>
    </section>
  );
}

export default function BleValidation({ study }: { study: CaseStudyDetail }) {
  const [challenge, implementation, , outcome] = study.sections;
  return (
    <article className={styles.article}>
      <header className={styles.hero}>
        <div>
          <p className={styles.kicker}>Health &amp; fitness · BLE module and SDK<span className="whitespace-nowrap"> · {study.readTime}</span></p>
          <h1>{study.title}</h1>
          <p className={styles.lead}>{study.excerpt}</p>
          <p className={styles.credit}>Prior experience of Elevro’s engineering leadership</p>
        </div>
        <figure>
          <Image src={study.heroImage} alt={study.heroImageAlt} width={960} height={480} unoptimized
            loading="eager" fetchPriority="high" className="h-auto w-full rounded-2xl" />
          <figcaption>{study.illustrationNote}</figcaption>
        </figure>
      </header>
      <dl className={styles.metrics} aria-label="Verified scope of the test program">
        <div><dt>Android devices in automated app tests</dt><dd>15+</dd></div>
        <div><dt>Device farms with automated power control</dt><dd>40+</dd></div>
        <div><dt>Mobile platforms tested, Android and iOS</dt><dd>2</dd></div>
      </dl>
      <div className={styles.layout}>
        <aside>
          <div className={styles.sticky}>
            <strong>In this case study</strong>
            <Contents />
          </div>
          <details className={styles.mobileContents}>
            <summary>In this case study <ChevronDown size={18} aria-hidden="true" /></summary>
            <Contents />
          </details>
        </aside>
        <div className={styles.copy}>
          <section id="overview" tabIndex={-1}>
            <h2>Executive summary</h2>
            <p>A home monitor may send a single reading. A fitness tracker may keep counting while the phone is out of range. Teams evaluating the same Bluetooth Low Energy module for both applications needed to verify the entire exchange. Could the phone receive the right data and could the app interpret it correctly?</p>
            <p>In a prior role, Elevro’s engineering leadership designed an open test bench and a Python framework to validate the health and fitness module and its SDK. Testing took place without wireless noise isolation. The team integrated developer tests with pytest, used a Raspberry Pi to trigger board inputs, checked serial communication and compared captured BLE packets with expected data. Appium exercised the evaluation app on Android and iOS.</p>
            <p>Automated checks covered 15+ Android devices. The framework also supported automated power control across 40+ device farms. For engineering managers, the practical benefit was the ability to review an app failure alongside device and packet evidence, decide which layer to investigate and specify what needed another test before accepting the result.</p>
          </section>
          <section id="challenge" tabIndex={-1}>
            <h2>{challenge.title}</h2>
            <p>{challenge.paragraphs[0]}</p>
            <div className={styles.contexts}>
              <figure>
                <Image src="/resources/case-studies/ble-module-sdk-validation/health-monitor-at-home.webp"
                  alt="At home, a woman wearing an upper-arm blood pressure cuff looks at a phone next to the monitor."
                  width={800} height={600} className="h-auto w-full rounded-2xl" loading="lazy" unoptimized />
                <figcaption><strong>Health at home</strong> When a new reading arrives without a pulse value, what should the phone show? <a href="#scenario">Trace a cuff reading</a></figcaption>
              </figure>
              <figure>
                <Image src="/resources/case-studies/ble-module-sdk-validation/fitness-watch-and-phone.webp"
                  alt="A runner on a park path compares the activity display on a sports watch with a phone."
                  width={800} height={600} className="h-auto w-full rounded-2xl" loading="lazy" unoptimized />
                <figcaption><strong>Fitness on the move</strong> When a watch reconnects, how should the app account for steps taken offline? <a href="#fitness">Follow a workout sync</a></figcaption>
              </figure>
            </div>
            <p>The team’s coverage included heart rate, step count, blood glucose, blood pressure, pulse oximetry, weight, temperature and hearing aids. A live heart rate stream, an accumulating step count and a single weight measurement can all use the same radio while imposing different requirements on the app.</p>
            <h3>Two platforms, several places to lose the result</h3>
            <p>With the Bluetooth Generic Attribute Profile (GATT), a phone can discover a service before it is ready to receive updates. A board can react to an input while the app still displays a cached measurement. An engineer looking only at the final screen sees the same symptom in both situations. Repeating the entire run without observing the intermediate states can send both firmware and mobile teams back to investigate the wrong component.</p>
            <h3>What the team owned</h3>
            <p>The engagement covered test architecture, bench bring-up, developer test integration, SDK and mobile validation, failure analysis and results review. The module, SDK and evaluation app were the products under test. The team’s responsibility was to establish how they behaved together and provide evidence for engineering approval.</p>
            <p>For a product team selecting a module, this distinction matters. It can evaluate the compatibility of a particular SDK and phone combination while keeping sensor calibration, clinical performance and the design of the finished wearable on their own verification plans.</p>
          </section>
          <section id="architecture" tabIndex={-1}>
            <h2>Inside the open BLE test lab</h2>
            <p>The board and phones sat on an open bench without radio-frequency shielding. Engineers could repeat a button press and check how the module responded. The surrounding radio traffic could change between runs. Nearby Bluetooth devices and Wi-Fi networks can share the <a href="https://www.bluetooth.com/learn-about-bluetooth/key-attributes/reliability/">2.4 GHz band</a>.</p>
            <figure>
              <Image src="/resources/case-studies/ble-module-sdk-validation/open-ble-test-bench.webp"
                alt="An engineer works at an open bench with a Raspberry Pi, a BLE board, two phones, a watch and a cuff monitor beside other workstations."
                width={1200} height={675} className="h-auto w-full rounded-2xl" loading="lazy" unoptimized />
              <figcaption>Representative open bench with a wired board trigger and a wireless link to the phones. The screens show simulated activity.</figcaption>
            </figure>
            <h3>Follow the signal from the board to the app</h3>
            <p>The bench had two distinct paths. On the product path, the module exchanged data with the mobile app over BLE. On the test path, the framework coordinated the stimulus and checks. The team could inspect local communication, capture traffic over the air and observe the app without making the phone the sole source of evidence.</p>
            <Bench />
            <h3>What can a missed packet tell you?</h3>
            <p>Suppose a sniffer trace has a gap, yet the phone logs a fresh result. First check the capture window and the connection being followed. If both the app and the trace lack the update, check local board activity and the client’s subscription. Interference is one possible explanation. Assigning it as the cause would require more evidence than an incomplete capture.</p>
            <p>For a comparable bench, start with a known input that changes between runs. Two consecutive samples with identical values can make an unchanged display look correct. Where timing matters, establish a common time reference or record the uncertainty between instruments before comparing their timestamps.</p>
          </section>
          <section id="implementation" tabIndex={-1}>
            <h2>How the team built the automation</h2>
            <p>The team combined developer tests with physical controls, wireless observations and app automation. Open each question for diagnostic guidance you can apply to a similar lab.</p>
            {implementation.items.map(({ title, text, note }) => (
              <div key={title} className={styles.workstream}>
                <h3>{title}</h3>
                <p>{text}</p>
                {note && (
                  <details>
                    <summary>{note.question} <ChevronDown size={17} aria-hidden="true" /></summary>
                    <p>{note.answer}</p>
                    {note.references?.map(({ href, label }) => (
                      <a key={href} href={href}>{label}</a>
                    ))}
                  </details>
                )}
              </div>
            ))}
          </section>
          <BloodPressureExample study={study} />
          <FitnessExample />
          <section id="decisions" tabIndex={-1}>
            <h2>Engineering challenges and decisions</h2>
            <p>Each layer answers a different question. This comparison connects the implemented controls to the decisions they support.</p>
            <Comparison caption="Engineering challenges, implementation and results"
              headers={["Engineering challenge", "Technical complexity", "Engineering approach", "Implementation", "Result"]} rows={decisions} />
          </section>
          <section id="validation" tabIndex={-1}>
            <h2>What belongs in a release review?</h2>
            <p>The team reviewed coverage and execution results, investigated failures and prepared reports for approval. A useful review distinguishes a product failure from an inconclusive run. A missing capture, for example, leaves a gap in the evidence even if the app showed a plausible value.</p>
            <h3>A practical review sequence for a similar SDK</h3>
            <p><strong>Start with the requirement.</strong> Give each supported combination an expected behavior. Record the SDK revision, board configuration, phone, OS and app version with the run. Track skipped combinations separately from those that passed. A count of phones says little about which features ran on each one.</p>
            <p><strong>Find the first disagreement.</strong> Compare the expected board response, AT command evidence, packet content and mobile observation in order. If the content agrees but the update is late, examine timing against an agreed limit. If the trace is incomplete, mark that question unresolved and repeat the necessary observation.</p>
            <p><strong>Retest the boundary.</strong> After a change, rerun the smallest case that reproduces the issue, then check neighboring profiles or phone combinations that share the affected code. Give the reviewer the original failure, the corrected run and any coverage gaps. The release owner can then decide whether the remaining exposure is acceptable.</p>
          </section>
          <section id="reliability" tabIndex={-1}>
            <h2>Reliability, privacy and test boundaries</h2>
            <p>Health monitors and fitness trackers both need explicit reconnect tests. For example, disconnect after the first measurement and reconnect before generating the next. Check the subscription state, distinguish stored data from a new result and verify that the app follows the product’s rule for duplicates. The <a href="https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/Core_v6.3/out/en/host/generic-attribute-profile--gatt-.html">Bluetooth GATT specification</a> describes how client configuration persists for bonded devices and resets for non-bonded connections.</p>
            <p>Comparable labs should use synthetic values wherever possible. Limit access to captures and reports, remove device identifiers from shared examples and apply a retention policy to raw traces. If link protection limits what a sniffer can show, use authorized endpoint observations to check the data and document the remaining blind spots.</p>
            <p>Authentication, access to sensitive characteristics and firmware integrity require separate acceptance criteria. Functional data transfer alone cannot establish security assurance, regulatory approval or clinical validity. The <a href="https://www.bluetooth.com/specifications/interoperability-tools/">Bluetooth SIG also distinguishes interoperability testing from qualification</a>.</p>
          </section>
          <section id="tools" tabIndex={-1}>
            <h2>Technology stack</h2>
            <Comparison caption="Technologies and responsibilities" headers={["Engineering layer", "Technology", "Purpose", "Role in the solution"]} rows={stack} />
          </section>
          <section id="outcome" tabIndex={-1}>
            <h2>How the evidence guided product decisions</h2>
            <p>{outcome.paragraphs[0]}</p>
            <p>That changes the conversation with a product team evaluating the SDK. Instead of reporting only that a phone failed a test, engineers can describe which interaction succeeded, where the evidence diverged and which combinations still need investigation. The product team can use that information to judge whether a problem affects its intended device range.</p>
            <h3>Where this experience transfers</h3>
            <p>A wearable team can exercise combinations of optional fields and repeated counters in small SDK tests. Reserve time on real phones for the cases that depend on both hardware and app state, such as the next cuff reading after a device change or the first live heart rate update after a runner returns to the phone.</p>
            <p>For larger labs, see how <Link href="/resources/case-studies/boardfarm-hardware-automation" prefetch={false}>boardfarm hardware automation</Link> separates device control from tests, or how <Link href="/resources/case-studies/embedded-sdk-ci-cd-wifi-ble" prefetch={false}>Wi-Fi and BLE SDK release automation</Link> fits validation into a build pipeline.</p>
          </section>
          <section id="questions" tabIndex={-1} className={styles.faq}>
            <h2>Engineering FAQs</h2>
            {study.faqs?.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
          <section className={styles.contact}>
            <h2>Which part of your BLE data path is hardest to verify?</h2>
            <p>Bring a health or fitness use case, a target phone list and one behavior your team struggles to reproduce. Elevro’s engineering leadership can help identify the bench controls, packet checks and mobile tests needed for your next release.</p>
            <Link href="/contact-us" prefetch={false}>Discuss your BLE test strategy <ArrowRight size={18} aria-hidden="true" /></Link>
          </section>
        </div>
      </div>
    </article>
  );
}
