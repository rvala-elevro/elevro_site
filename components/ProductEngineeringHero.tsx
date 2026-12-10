import {
  Layers3, CircuitBoard, Smartphone, CloudCog, BrainCircuit,
  ShieldCheck, ArrowRight, CheckCircle2,
} from "lucide-react";
import styles from "./ProductEngineeringHero.module.css";

const capabilities = [
  { id: "architecture", number: "01", title: "Product Architecture", detail: "Concept • Design • PoC", icon: Layers3 },
  { id: "embedded", number: "02", title: "Embedded & IoT", detail: "Hardware • Firmware • Wireless", icon: CircuitBoard },
  { id: "applications", number: "03", title: "Web & Mobile", detail: "Applications • UX • Platforms", icon: Smartphone },
  { id: "cloud", number: "04", title: "Cloud & APIs", detail: "Backend • Data • Integration", icon: CloudCog },
  { id: "intelligence", number: "05", title: "AI & Automation", detail: "Intelligence • Engineering workflows", icon: BrainCircuit },
  { id: "delivery", number: "06", title: "Quality & DevOps", detail: "Validation • CI/CD • Release", icon: ShieldCheck },
] as const;

const connections = [
  "M 158 57 H 202 Q 217 57 217 72 V 117 Q 217 132 232 132 H 276",
  "M 158 165 H 276",
  "M 158 273 H 202 Q 217 273 217 258 V 213 Q 217 198 232 198 H 276",
  "M 324 132 H 368 Q 383 132 383 117 V 72 Q 383 57 398 57 H 442",
  "M 324 165 H 442",
  "M 324 198 H 368 Q 383 198 383 213 V 258 Q 383 273 398 273 H 442",
];

export default function ProductEngineeringHero() {
  return (
    <figure className={styles.ecosystem} aria-label="End-to-end product engineering ecosystem, from concept through production">
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>PRODUCT ENGINEERING</p>
          <p className={styles.headingTitle}>Connected capabilities. Complete delivery.</p>
        </div>
        <span className={styles.systemBadge}><span className={styles.statusDot} /> 06 CORE DOMAINS</span>
      </div>

      <div className={styles.diagram}>
        <svg className={styles.connections} viewBox="0 0 600 330" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {connections.map((d, index) => (
            <g key={d}>
              <path d={d} className={styles.trace} />
              <g className={styles.traceSignal}>
                <circle r="3.2" fill="#70334f" opacity="0">
                  <animateMotion
                    path={d}
                    dur="5.6s"
                    begin={`${index * 0.42}s`}
                    repeatCount="indefinite"
                    calcMode="paced"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.9;0.9;0"
                    keyTimes="0;0.16;0.84;1"
                    dur="5.6s"
                    begin={`${index * 0.42}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            </g>
          ))}
          {[57,165,273].map(y => (
            <g key={y}>
              <circle cx="158" cy={y} r="3.1" className={styles.terminal} />
              <circle cx="442" cy={y} r="3.1" className={styles.terminal} />
            </g>
          ))}
        </svg>

        <div className={styles.core}>
          <div className={styles.coreVisual} aria-hidden="true">
            <svg viewBox="0 0 176 176" className={styles.stackSvg} focusable="false">
              <ellipse cx="88" cy="92" rx="83" ry="83" fill="none" stroke="#E9DDE7" strokeDasharray="2 5" />
              <circle cx="88" cy="90" r="70" fill="#FAF6F9" stroke="#E2D4E0" />
              <circle cx="88" cy="90" r="58" fill="none" stroke="#EADFE9" />
              <g className={styles.stackBottom}>
                <path d="M31 107 88 78 145 107 145 122 88 151 31 122Z" fill="#2B1438" />
                <path d="M31 107 88 136 145 107 88 78Z" fill="#EEE3EC" stroke="#896681" strokeWidth="1.3" strokeLinejoin="round" />
                <path d="M88 136V151L145 122V107" fill="#4B2859" stroke="#2B1438" strokeWidth=".8" strokeLinejoin="round" />
                <path d="M44 121 68 133M74 136 78 138" stroke="#D8BAD1" strokeWidth="2" strokeLinecap="round" />
                <path d="M104 139 112 135M118 132 126 128M132 125 138 122" stroke="#DBBFD5" strokeWidth="1.7" strokeLinecap="round" />
              </g>
              <g className={styles.stackMiddle}>
                <path d="M31 77 88 48 145 77 145 92 88 121 31 92Z" fill="#70334F" />
                <path d="M31 77 88 106 145 77 88 48Z" fill="#F2E7EE" stroke="#A87792" strokeWidth="1.3" strokeLinejoin="round" />
                <path d="M88 106V121L145 92V77" fill="#90536F" stroke="#70334F" strokeWidth=".8" strokeLinejoin="round" />
                <path d="M43 90 65 101M72 104 78 107" stroke="#F4DEE9" strokeWidth="2" strokeLinecap="round" />
                <path d="M105 109 113 105M119 102 127 98M133 95 139 92" stroke="#F4DEE9" strokeWidth="1.7" strokeLinecap="round" />
              </g>
              <g className={styles.stackTop}>
                <path d="M31 47 88 18 145 47 145 62 88 91 31 62Z" fill="#4B2859" />
                <path d="M31 47 88 76 145 47 88 18Z" fill="#FFFFFF" stroke="#B59AB1" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M88 76V91L145 62V47" fill="#70334F" stroke="#4B2859" strokeWidth=".8" strokeLinejoin="round" />
                <path d="M59 47 88 32 117 47 88 62Z" fill="#F0E4EE" stroke="#70334F" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M72 46 88 38 104 46 88 54Z" fill="#70334F" />
                <path d="M46 45 53 41M123 52 130 48M82 69 88 66M88 27 94 30" stroke="#A87792" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M44 60 62 69M68 72 78 77" stroke="#E5CDE0" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            </svg>
          </div>
          <p className={styles.coreLabel}>PRODUCT CORE</p>
          <p className={styles.coreDescription}>Hardware · Software · Intelligence</p>
          <div className={styles.ready}><CheckCircle2 size={13} aria-hidden="true" /> Release readiness</div>
        </div>

        {capabilities.map(({ id, number, title, detail, icon: Icon }) => (
          <div key={id} className={`${styles.card} ${styles[id]}`}>
            <div className={styles.cardTop}>
              <span className={styles.icon}><Icon size={19} strokeWidth={1.75} aria-hidden="true" /></span>
              <span className={styles.number}>{number}</span>
            </div>
            <p className={styles.cardTitle}>{title}</p>
            <p className={styles.cardDetail}>{detail}</p>
          </div>
        ))}
      </div>

      <figcaption className={styles.lifecycle}>
        <p className={styles.lifecycleLabel}>FULL PRODUCT LIFECYCLE</p>
        <div className={styles.steps}>
          {["Concept", "Engineer", "Validate", "Deploy & Scale"].map((step, index) => (
            <div className={styles.stepGroup} key={step}>
              {index > 0 && <ArrowRight className={styles.stepArrow} size={13} strokeWidth={1.8} aria-hidden="true" />}
              <span className={styles.step}><span className={styles.stepDot} style={{ animationDelay: `${index * 1.4}s` }} />{step}</span>
            </div>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
