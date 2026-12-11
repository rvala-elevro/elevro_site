import type { StrategyStageId } from "@/lib/strategy-roadmap";

const captions = {
  discover: "User needs, risks and constraints are prioritized into an MVP scope.",
  prototype: "A web wireframe connects to a mobile prototype to test the same user journey.",
  architect: "An app and a device share an API contract with cloud and data services.",
  validate: "A prototype passes through a feasibility check. Findings either refine the prototype or inform the release plan.",
};

export default function StrategyArtwork({ stage }: { stage: StrategyStageId }) {
  return (
    <svg role="img" aria-label={captions[stage]} viewBox="0 0 320 160" width="320" height="160"
      className="block h-auto w-full max-w-sm text-[#512638]" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {stage === "discover" && (
        <>
          <g stroke="#a37c92" strokeWidth="2">
            <path d="M106 36h18q10 0 19 18l10 26m-47 0h47m-47 44h18q10 0 19-18l10-26h28m-7-6 7 6-7 6" />
          </g>
          {[["User needs", 17], ["Constraints", 61], ["Risks", 105]].map(([name, y]) => (
            <g key={name} transform={`translate(6 ${y})`}>
              <rect width="100" height="38" rx="9" fill="white" stroke="#c9aec1" />
              <text x="50" y="24" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600">{name}</text>
            </g>
          ))}
          <rect x="183" y="22" width="128" height="115" rx="12" fill="white" stroke="#a77793" strokeWidth="1.6" />
          <path d="M184 35q0-12 12-12h102q12 0 12 12v20H184Z" fill="#70334f" />
          <text x="247" y="45" textAnchor="middle" fill="white" fontSize="15" fontWeight="650">MVP scope</text>
          {[73, 94, 115].map((y, i) => (
            <g key={y}><rect x="197" y={y - 5} width="10" height="10" rx="2" fill={i < 2 ? "#bfdbc9" : "#eee5ec"} />
              <path d={`M216 ${y}h${[66, 52, 32][i]}`} stroke="#ab899e" strokeWidth="4" /></g>
          ))}
        </>
      )}
      {stage === "prototype" && (
        <>
          <rect x="9" y="24" width="162" height="99" rx="8" fill="white" stroke="#896e90" strokeWidth="1.8" />
          <path d="M10 46h160" stroke="#c9b6d2" />
          {[20, 28, 36].map((x) => <circle key={x} cx={x} cy="35" r="2" fill="#ae8fb5" />)}
          <rect x="20" y="55" width="53" height="55" rx="4" fill="#e4d7ee" />
          <path d="m24 101 15-17 9 9 9-13 12 21" stroke="#8d6e9b" strokeWidth="2" />
          <circle cx="35" cy="67" r="4" fill="#a486b5" />
          <path d="M85 61h66m-66 12h49" stroke="#a794ad" strokeWidth="4" />
          <rect x="84" y="87" width="47" height="14" rx="5" fill="#815682" />
          <path d="M172 76h42m-7-6 7 6-7 6" stroke="#8f6f93" strokeWidth="2" />
          <rect x="221" y="9" width="74" height="119" rx="12" fill="white" stroke="#896e90" strokeWidth="2" />
          <path d="M250 16h16" stroke="#896e90" strokeWidth="3" />
          <rect x="229" y="28" width="58" height="38" rx="4" fill="#e4d7ee" />
          <path d="M232 62l13-15 8 8 12-15 17 22" stroke="#8d6e9b" strokeWidth="2" />
          <path d="M233 78h45m-45 10h31" stroke="#a794ad" strokeWidth="3" />
          <rect x="232" y="99" width="45" height="12" rx="5" fill="#815682" />
          <g textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="600"><text x="90" y="149">Web flow</text><text x="258" y="149">Mobile flow</text></g>
        </>
      )}
      {stage === "architect" && (
        <>
          <path d="M82 42h21v37h22M82 117h21V79m90 0h22V42h20m-20 37v38h20" stroke="#638b82" strokeWidth="2" />
          {[[8, 23, "App"], [8, 98, "Device"], [237, 23, "Cloud"], [237, 98, "Data"]].map(([x,y,name]) => (
            <g key={name} transform={`translate(${x} ${y})`}>
              <rect width="75" height="38" rx="9" fill="white" stroke="#8eb2a7" />
              <text x="37.5" y="24" textAnchor="middle" fill="#234d46" fontSize="15" fontWeight="600">{name}</text>
            </g>
          ))}
          <rect x="125" y="58" width="68" height="43" rx="10" fill="#32665a" />
          <text x="159" y="84" textAnchor="middle" fill="white" fontSize="16" fontWeight="650">API</text>
          <circle cx="103" cy="79" r="3.5" fill="white" stroke="#638b82" /><circle cx="215" cy="79" r="3.5" fill="white" stroke="#638b82" />
        </>
      )}
      {stage === "validate" && (
        <>
          <g stroke="#6883a2" strokeWidth="2">
            <path d="M86 80h22m-6-5 6 5-6 5m92-5h32V42h13m-6-5 6 5-6 5m-13 33v39h13m-6-5 6 5-6 5" />
            <path d="M279 139v9H48v-47" strokeDasharray="4 5" />
          </g>
          <rect x="5" y="61" width="81" height="38" rx="9" fill="white" stroke="#9baec5" />
          <path d="m153 44 40 36-40 36-40-36Z" fill="#385d84" />
          <rect x="242" y="23" width="72" height="38" rx="9" fill="#deeee5" stroke="#95bbaa" />
          <rect x="242" y="100" width="72" height="38" rx="9" fill="white" stroke="#9baec5" />
          <g textAnchor="middle" fill="#304b65" fontSize="14" fontWeight="600">
            <text x="46" y="85">Prototype</text><text x="153" y="85" fill="white">Test</text>
            <text x="278" y="47">Plan</text><text x="278" y="124">Refine</text>
          </g>
        </>
      )}
    </svg>
  );
}
