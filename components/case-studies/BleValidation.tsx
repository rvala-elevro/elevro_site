import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronDown, CircuitBoard, ClipboardCheck, FileCode2, GitPullRequest, Radio, Smartphone } from "lucide-react";
import AuthorBio from "@/components/AuthorBio";
import { formatArticleDate } from "@/lib/article-date";
import type { CaseStudyDetail } from "@/lib/case-studies";
import styles from "./BleValidation.module.css";

const outline = [
  ["overview", "Executive summary"],
  ["pipeline", "End-to-end CI/CD"],
  ["challenge", "Product and scope"],
  ["architecture", "Open board farms"],
  ["mobile-lab", "Android and iOS lab"],
  ["implementation", "Implementation"],
  ["scenario", "Health · Optional fields"],
  ["fitness", "Fitness · Step counter"],
  ["decisions", "Engineering decisions"],
  ["validation", "Release review"],
  ["reliability", "Reliability and privacy"],
  ["tools", "Technology stack"],
  ["outcome", "Business impact"],
  ["questions", "Engineering FAQs"],
  ["author", "About the author"],
  ["related", "Related work"],
];

const bench = [
  {
    icon: CircuitBoard, label: "Board input", name: "Raspberry Pi", signal: "GPIO button press",
    inspection: "Check serial activity around the stimulus. A command accepted by the test controller does not prove the board registered the press.",
  },
  {
    icon: Radio, label: "Wireless transfer", name: "Evaluation board", signal: "Sniffer capture",
    inspection: "Find the intended connection and the relevant characteristic in the trace. The sniffer observes the exchange without relaying it to the phone.",
  },
  {
    icon: Smartphone, label: "App result", name: "Android or iOS", signal: "Appium check",
    inspection: "Compare a fresh result with the expected values. Check whether the app preserved the unit and cleared fields that are absent from the new sample.",
  },
];

const decisions = [
  ["Review SDK changes", "Source checks and hardware tests answer different questions.", "Check the code early.", "Pull requests ran coding convention checks.", "Developers could address findings during review."],
  ["Test the right build", "One SDK change can produce different binaries.", "Match each output to its target.", "Makefiles built the binaries. Automation flashed the intended modules.", "Tests exercised the selected builds on hardware."],
  ["Repeat a physical action", "Manual timing varies between runs.", "Control the input.", "The Pi simulated a button press via GPIO.", "Engineers could repeat a board action across mobile runs."],
  ["Verify module behavior", "A trigger alone says little about the response.", "Check local communication.", "Serial checks and AT command observations informed review.", "Engineers had local evidence alongside radio traffic."],
  ["Verify sensor data", "A displayed value can hide a payload error.", "Check the transfer independently.", "The team compared BLE captures with expected profile data.", "Reviewers could inspect what crossed the link."],
  ["Compare mobile platforms", "A successful connection can mask missing data.", "Exercise the same user task.", "Appium checked connection and transfer on Android and iOS.", "The team had platform-specific interoperability results."],
  ["Operate a larger lab", "Initial equipment state can vary across runs.", "Control equipment power.", "Automation reached 40+ device farms.", "The team could manage power without a manual switch at each farm."],
];

const stack = [
  ["Source review", "Bitbucket and CI checks", "Review SDK changes", "Bitbucket held the source. CI checked coding conventions on pull requests."],
  ["Build", "Makefiles", "Build target binaries", "Defined build rules for the different module binaries."],
  ["Hardware delivery", "Automated flashing", "Program each module", "Loaded the intended binary onto the selected board’s BLE module before testing."],
  ["Test execution", "Python and pytest", "Run regression tests", "Integrated developer tests and SDK checks with the wider bench workflow."],
  ["Board control", "Raspberry Pi and GPIO", "Repeat the stimulus", "Simulated a physical button press on the test board."],
  ["Module interface", "Serial communication and AT commands", "Inspect local behavior", "Contributed device-side evidence to the investigation."],
  ["Wireless link", "BLE SDK and sniffer", "Verify the exchange", "Compared captured data with the expected content for each sensor profile."],
  ["Test targets", "BLE evaluation boards", "Exercise the module and SDK", "Provided physical test targets across multiple farms."],
  ["Mobile automation", "Appium on Linux and macOS", "Drive real phones", "The Linux station controls Android phones. The Mac controls iPhones."],
  ["Lab operations", "Automated power control", "Manage equipment state", "Supported power operations across the device farms."],
  ["Test management", "TestLink and Jira", "Track tests and issues", "Supported coverage review, failure investigation and reporting."],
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

function ConsultationLink({ question, action }: { question: string; action: string }) {
  return (
    <div className={styles.consultation}>
      <p>{question}</p>
      <Link href="/contact-us" prefetch={false}>{action} <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
  );
}

function Pipeline() {
  return (
    <section id="pipeline" tabIndex={-1}>
      <span className={styles.kicker}>End-to-end CI/CD</span>
      <h2>From SDK pull request to hardware test results</h2>
      <p>Continuous integration checked the proposed code and built the binaries. Continuous delivery put each binary on its intended test module. Engineers could then compare what the module sent with what the phone received.</p>
      <figure className={styles.pipeline}>
        <div className={styles.phase}>
          <GitPullRequest aria-hidden="true" />
          <div><strong>SDK pull request</strong>Check the proposed change against coding conventions.</div>
        </div>
        <ArrowDown aria-hidden="true" />
        <div className={styles.phase}>
          <FileCode2 aria-hidden="true" />
          <div><strong>Makefile builds</strong>Build the required binaries for the selected targets.</div>
        </div>
        <div className={styles.targets}>
          {["A", "B"].map((target) => (
            <div key={target}>
              <strong>Binary {target}</strong>
              <ArrowDown size={18} aria-hidden="true" />
              <span>Flash module {target}</span>
            </div>
          ))}
        </div>
        <div className={styles.phase}>
          <CircuitBoard aria-hidden="true" />
          <div><strong>Automated hardware and mobile tests</strong>Exercise the flashed module with pytest and check the Android or iOS app with Appium.</div>
        </div>
        <ArrowDown aria-hidden="true" />
        <div className={styles.phase}>
          <ClipboardCheck aria-hidden="true" />
          <div><strong>Engineering review</strong>Use interoperability reports, BLE packets, performance data and AT command responses to decide what to fix, retest or approve.</div>
        </div>
        <figcaption>A and B illustrate how binaries map to modules. Each module sits on an evaluation board in an open device farm.</figcaption>
      </figure>
      <h3>Which results can a reviewer trust?</h3>
      <p><strong>Illustrative example.</strong> Suppose the build for A succeeds but the build for B fails. Module B still runs yesterday’s binary and passes a connection test. That pass tells the reviewer nothing about today’s change on B. Mark B as blocked for this revision. Rebuild and flash B before rerunning its tests. If the fix changes shared SDK code, repeat A’s tests on the new revision too.</p>
      <ConsultationLink
        question="Which SDK changes need a hardware test before you merge?"
        action="Discuss your CI/CD pipeline"
      />
    </section>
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

function MobileLab() {
  return (
    <section id="mobile-lab" tabIndex={-1}>
      <h2>Android and iOS testing on the same bench</h2>
      <p>The Linux workstation ran the Android tests. The Mac ran the iOS tests. Both used real phones as BLE clients to exercise the module and SDK on the evaluation boards.</p>
      <fieldset className={styles.viewPicker}>
        <legend className="sr-only">Choose a view of the representative test bench</legend>
        <label><input type="radio" name="bench-view" value="all" defaultChecked />Full bench</label>
        <label><input type="radio" name="bench-view" value="android" />Android</label>
        <label><input type="radio" name="bench-view" value="ios" />iOS</label>
      </fieldset>
      <div className={styles.stationView}>
        <figure>
          <Image src="/resources/case-studies/ble-module-sdk-validation/linux-android-mac-ios-ble-lab.webp"
            alt="Three Android phones sit in front of a Linux laptop and three iPhones sit in front of a Mac. Two banks of BLE evaluation boards occupy the foreground."
            width={1600} height={900} className="h-auto w-full rounded-2xl" loading="lazy" unoptimized />
          <figcaption>USB carries test commands to the phones. Each client exchanges data with its assigned board over BLE. The layout, counts and screen data are illustrative.</figcaption>
        </figure>
        <div className={styles.stations}>
          <div>
            <h3>Linux and Android</h3>
            <p>For phones on a shared USB hub, <a href="https://developer.android.com/tools/adb">Android Debug Bridge</a> can list the phones by serial number. Use the selected device ID to direct an Appium session to the right phone, then verify which board the app connects to.</p>
          </div>
          <div>
            <h3>Mac and iOS</h3>
            <p>On macOS, target one iPhone by its unique device identifier. In a typical <a href="https://appium.github.io/appium-xcuitest-driver/v9/preparation/real-device-config/">Appium XCUITest setup</a>, Xcode builds and signs WebDriverAgent for that phone. Verify the session before testing the BLE connection.</p>
          </div>
        </div>
      </div>
      <h3>How do you know which board sent the data?</h3>
      <p>Several nearby boards can advertise the same service. For a repeatable comparison, reserve one board and one phone, record their test aliases and trigger a distinctive payload on that board. Match the serial event, captured packet and app update. Release the first phone’s connection before repeating the test on the second platform.</p>
    </section>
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
      <p>In this synthetic test, an evaluation board sends a cumulative step count for one session. Interrupt the BLE connection, advance the counter while the phone is offline and replay the same total twice after reconnecting. The counter never resets during the run.</p>
      <ol className={styles.steps}>
        <li><strong>Save the last shared value.</strong> Start the board and app at 1,240 steps. Record the session and verify that both agree before interrupting the link.</li>
        <li><strong>Keep the session running.</strong> Disconnect the phone while the simulated counter advances by 20. Leave the board powered. A restart could change the session state.</li>
        <li><strong>Reconnect and repeat a value.</strong> Check how the client resumes updates. Deliver 1,260 twice, then advance to 1,267. Compare each received value with the app after it processes that update.</li>
      </ol>
      <Comparison caption="Synthetic workout totals in one session"
        headers={["Test event", "Board value", "New steps", "Expected app total"]}
        rows={[
          ["Last sync", "1,240", "Baseline", "1,240"],
          ["Reconnect", "1,260", "+20", "1,260"],
          ["Same value again", "1,260", "0", "1,260"],
          ["Next update", "1,267", "+7", "1,267"],
        ]} />
      <p>The expected gain is 27 steps. If the app adds 20 twice, compare the radio trace, the mobile callbacks and the saved session total. One callback followed by two writes points to a different investigation than two callbacks for a single update. Preserve the first run before clearing the app’s history. Then repeat on the second platform.</p>
      <h3>Does a live notification resume after reconnecting?</h3>
      <p>The <a href="https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/HRS_v1.0/out/en/index-en.html">Bluetooth Heart Rate Service</a> uses notifications for live measurements. A notification has no <a href="https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/Core-54/out/en/host/attribute-protocol--att-.html">ATT confirmation</a>. Check that the first fresh sample reaches the app after reconnection. A restored step total tells you very little about whether live updates have resumed.</p>
      <p>Check whether the SDK reports totals or increments before reusing this test. Two equal increments can both be legitimate. Suppressing every repeated number would lose activity in that design.</p>
      <ConsultationLink
        question="Which phones, OS versions and BLE profiles should you test first?"
        action="Plan your BLE test coverage"
      />
    </section>
  );
}

export default function BleValidation({ study }: { study: CaseStudyDetail }) {
  const [challenge, implementation, , outcome] = study.sections;
  return (
    <article className={styles.article}>
      <header className={styles.hero}>
        <div>
          <p className={styles.kicker}>End-to-end CI/CD for embedded software<span className="whitespace-nowrap"> · {study.readTime}</span></p>
          <h1>{study.title}</h1>
          <div className={styles.byline}>
            {study.author && <a href="#author">By {study.author.name}</a>}
            {study.datePublished && <span>Published <time dateTime={study.datePublished}>{study.publishedAt}</time></span>}
            {study.dateModified && study.dateModified !== study.datePublished && (
              <span>Updated <time dateTime={study.dateModified}>{formatArticleDate(study.dateModified)}</time></span>
            )}
          </div>
          <p className={styles.lead}>{study.excerpt}</p>
          <p className={styles.credit}>Prior experience of Elevro’s engineering leadership</p>
          <a href="#pipeline" className={styles.pipelineLink}>Explore the CI/CD pipeline <ArrowDown size={17} aria-hidden="true" /></a>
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
            <p>A change to a health and fitness software development kit (SDK) could produce several binaries. To assess the change, engineering leads needed to know which binary ran on each Bluetooth Low Energy (BLE) module and whether Android and iOS clients received the expected data.</p>
            <p>In a prior role, Elevro’s engineering leadership connected SDK development to automated testing across multiple device farms. The CI/CD pipeline checked coding conventions on pull requests, used Makefiles to build the different binaries and flashed each one onto its target module. Every test target was an evaluation board.</p>
            <p>Python and pytest coordinated board tests. Appium drove Android phones from Linux and iPhones from a Mac. Automated app tests covered <strong>15+ Android devices</strong> and automated power control spanned <strong>40+ device farms</strong>.</p>
            <p>Engineers reviewed interoperability results alongside BLE sniffer captures, performance data and AT command responses. That evidence helped them decide where to investigate a discrepancy and which hardware and phone combinations to retest before approval.</p>
          </section>
          <Pipeline />
          <section id="challenge" tabIndex={-1}>
            <h2>{challenge.title}</h2>
            <p>{challenge.paragraphs[0]}</p>
            <p>Coverage included features for heart rate, step count, blood glucose, blood pressure, pulse oximetry, weight, temperature and hearing aids. These describe the SDK’s application areas. The work assessed communication and data handling at board level. It did not evaluate finished products or the accuracy of physical measurements.</p>
            <div className={styles.contexts}>
              <div>
                <h3>Health data</h3>
                <p>Send a synthetic measurement with an optional pulse field. Omit that field in the next payload.</p>
                <a href="#scenario">Inspect the flags byte</a>
              </div>
              <div>
                <h3>Fitness data</h3>
                <p>Interrupt the link and replay a cumulative step count. Check that the app adds each change once.</p>
                <a href="#fitness">Trace the counter</a>
              </div>
            </div>
            <h3>Two platforms, several places to lose the result</h3>
            <p>With the Bluetooth Generic Attribute Profile (GATT), a phone can discover a service before it is ready to receive updates. A board can react to an input while the app still displays a cached value. A screen check alone cannot distinguish these cases.</p>
            <h3>What the team owned</h3>
            <p>The team connected pull request checks and builds to board programming, designed the benches, integrated developer tests and evaluated SDK and app behavior. Engineers investigated failures and prepared results for approval.</p>
          </section>
          <section id="architecture" tabIndex={-1}>
            <h2>Inside the open BLE evaluation board farms</h2>
            <p>Each device farm grouped multiple evaluation boards on open benches without radio-frequency shielding. A Raspberry Pi provided a repeatable input to a selected board. Wireless conditions could vary between runs. Nearby Bluetooth devices and Wi-Fi networks can share the <a href="https://www.bluetooth.com/learn-about-bluetooth/key-attributes/reliability/">2.4 GHz band</a>.</p>
            <figure>
              <Image src="/resources/case-studies/ble-module-sdk-validation/ble-board-gpio-test-bench.webp"
                alt="An engineer works at a laptop beside a Raspberry Pi wired to a BLE evaluation board and a row of additional boards."
                width={1200} height={675} className="h-auto w-full rounded-2xl" loading="lazy" unoptimized />
              <figcaption>Representative GPIO setup. The Raspberry Pi drives the input on one evaluation board. Additional boards share the open bench.</figcaption>
            </figure>
            <h3>Follow the signal from the board to the app</h3>
            <p>Python coordinated the test. GPIO supplied the stimulus and serial checks exposed the board’s local response. The phone communicated directly with the board over BLE. A sniffer observed the exchange independently.</p>
            <Bench />
            <h3>What can a missed packet tell you?</h3>
            <p>Suppose a sniffer trace has a gap, yet the phone logs a fresh result. First check the capture window and the connection being followed. If both the app and the trace lack the update, check local board activity and the client’s subscription. Interference is one possible explanation. Assigning it as the cause would require more evidence than an incomplete capture.</p>
          </section>
          <MobileLab />
          <section id="implementation" tabIndex={-1}>
            <h2>How the team built the automation</h2>
            <p>Follow the SDK change through the build, the bench and the mobile client. Open each question for diagnostic guidance you can apply to a similar workflow.</p>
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
            <p><strong>Start with the build.</strong> Record the SDK revision, Makefile target, binary, programmed board, phone, OS and app version. Compare the expected and observed behavior for each combination. Track blocked builds, failed flashes and skipped tests separately from product failures.</p>
            <p><strong>Find the first disagreement.</strong> Compare the expected board response, AT command evidence, packet content and mobile observation in order. If the content agrees but the update is late, examine timing against an agreed limit. If the trace is incomplete, mark that question unresolved and repeat the necessary observation.</p>
            <p><strong>Retest the boundary.</strong> After a change, rerun the smallest case that reproduces the issue, then check neighboring profiles or phone combinations that share the affected code. Give the reviewer the original failure, the corrected run and any coverage gaps. The release owner can then decide whether the remaining exposure is acceptable.</p>
          </section>
          <section id="reliability" tabIndex={-1}>
            <h2>Reliability, privacy and test boundaries</h2>
            <p>Test a reconnect between two board-generated samples. Check the subscription state, distinguish stored data from a new result and verify that the app follows the product’s rule for duplicates. The <a href="https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/Core_v6.3/out/en/host/generic-attribute-profile--gatt-.html">Bluetooth GATT specification</a> describes how client configuration persists for bonded devices and resets for non-bonded connections.</p>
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
            <h3>Where this experience transfers</h3>
            <p>Teams planning <Link href="/services/product-enablement" prefetch={false}>DevOps and release engineering</Link> for an embedded SDK can check optional fields and counter behavior in small tests. Reserve phone and board time for interactions that depend on both endpoints, such as the first update after a reconnect.</p>
            <p>For larger labs, see how <Link href="/resources/case-studies/boardfarm-hardware-automation" prefetch={false}>boardfarm hardware automation</Link> separates device control from tests, or how <Link href="/resources/case-studies/embedded-sdk-ci-cd-wifi-ble" prefetch={false}>Wi-Fi and BLE SDK release automation</Link> fits validation into a build pipeline.</p>
          </section>
          <section id="questions" tabIndex={-1} className={styles.faq}>
            <h2>Engineering FAQs</h2>
            {study.faqs?.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  <h3>{question}<ChevronDown size={18} aria-hidden="true" /></h3>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
          <AuthorBio resource={study} />
          <section className={styles.contact}>
            <h2>How do you verify each SDK build on hardware?</h2>
            <p>Bring your build targets, phone list and a BLE behavior your team struggles to reproduce. Elevro’s engineering leadership can help map your CI/CD pipeline to the modules, bench controls and interoperability tests your next release needs.</p>
            <Link href="/contact-us" prefetch={false}>Discuss BLE SDK automation <ArrowRight size={18} aria-hidden="true" /></Link>
          </section>
        </div>
      </div>
    </article>
  );
}
