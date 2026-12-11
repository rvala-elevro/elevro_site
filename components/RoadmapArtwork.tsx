import type { DiagramNode, EngineeringDiagram, RoadmapStage } from "@/lib/roadmap-types";
import StrategyArtwork from "./StrategyArtwork";

const ink = "var(--diagram-ink)";
const line = "var(--diagram-line)";
const tint = "var(--wash)";

function Node({ node: [label, Icon], x, y }: { node: DiagramNode; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="88" height="67" rx="11" fill="white" stroke={line} />
      <Icon x={32} y={9} width={24} height={24} color={ink} strokeWidth={1.65} />
      <text x="44" y="53">{label}</text>
    </g>
  );
}

function DiagramContents({ diagram }: { diagram: EngineeringDiagram }) {
  switch (diagram.kind) {
    case "path":
    case "loop":
      return (
        <>
          <path d="M93 76h18m-5-5 5 5-5 5m104-5h18m-5-5 5 5-5 5" stroke={line} strokeWidth="2" />
          {diagram.nodes.map((node, i) => <Node key={node[0]} node={node} x={4 + i * 112} y={42} />)}
          {diagram.kind === "loop" && <path d="M272 112v12q0 8-8 8H56q-8 0-8-8v-11m-5 5 5-5 5 5" stroke={line} strokeWidth="1.8" strokeDasharray="4 4" />}
        </>
      );
    case "merge": {
      const [first, second, result] = diagram.nodes;
      return (
        <>
          <path d="M95 42h31l34 38h42m-107 37h31l34-37m37-5 5 5-5 5" stroke={line} strokeWidth="2" />
          <circle cx="160" cy="80" r="3.5" fill="white" stroke={line} />
          <Node node={first} x={6} y={7} /><Node node={second} x={6} y={85} /><Node node={result} x={208} y={46} />
        </>
      );
    }
    case "layers":
      return (
        <>
          <path d="M33 29v101m-5-6 5 6 5-6" stroke={line} strokeWidth="2" />
          {diagram.nodes.map(([label, Icon], i) => (
            <g key={label} transform={`translate(${52 + i * 8} ${9 + i * 46})`}>
              <path d="M0 9 17 1h207l-17 8Z" fill={tint} stroke={line} />
              <path d="M207 9 224 1v29l-17 9Z" fill={tint} stroke={line} />
              <rect x="0" y="9" width="207" height="30" rx="3" fill="white" stroke={line} />
              <Icon x={13} y={15} width={18} height={18} color={ink} strokeWidth={1.7} />
              <text x="44" y="29" textAnchor="start">{label}</text>
            </g>
          ))}
        </>
      );
    case "network":
    case "board": {
      const { left, center, right } = diagram;
      const board = diagram.kind === "board";
      return (
        <>
          {board && <rect x="3" y="12" width="314" height="136" rx="15" fill={tint} stroke={line} strokeDasharray="4 4" />}
          <path d="M85 44h12l24 25m-36 47h12l24-25m78-22 24-25h12m-36 47 24 25h12" stroke={line} strokeWidth="2" />
          {board && [132, 145, 158, 171, 184].map(x => <path key={x} d={`M${x} 51v7m0 44v7`} stroke={ink} strokeWidth="3" />)}
          {[[left[0], 10, 27], [left[1], 10, 99], [right[0], 236, 27], [right[1], 236, 99]].map(([label, x, y]) => (
            <g key={label} transform={`translate(${x} ${y})`}>
              <rect width="74" height="34" rx="8" fill="white" stroke={line} /><text x="37" y="22">{label}</text>
            </g>
          ))}
          <rect x="121" y="58" width="78" height="44" rx={board ? 5 : 10} fill={ink} />
          <text x="160" y="85" fill="white">{center}</text>
        </>
      );
    }
    case "gate":
      return (
        <>
          <path d="M85 80h21m-5-5 5 5-5 5m95-5h14V43h18m-5-5 5 5-5 5m-13 32v37h18m-5-5 5 5-5 5" stroke={line} strokeWidth="2" />
          <rect x="4" y="61" width="81" height="38" rx="8" fill="white" stroke={line} />
          <path d="m154 43 48 37-48 37-48-37Z" fill={ink} />
          <rect x="236" y="24" width="80" height="38" rx="8" fill="#e2efe6" stroke="#78a28a" />
          <rect x="236" y="98" width="80" height="38" rx="8" fill="white" stroke={line} />
          <text x="44" y="85">{diagram.input}</text><text x="154" y="85" fill="white">{diagram.check}</text>
          <text x="276" y="48">{diagram.pass}</text><text x="276" y="122">{diagram.retry}</text>
        </>
      );
    case "instrument":
      return (
        <>
          <Node node={diagram.source} x={4} y={47} />
          <path d="M93 80h27m-5-5 5 5-5 5" stroke={line} strokeWidth="2" />
          <rect x="124" y="18" width="188" height="123" rx="12" fill="white" stroke={line} strokeWidth="1.5" />
          <rect x="135" y="28" width="165" height="20" rx="5" fill={tint} />
          {[145, 154, 163].map(x => <circle key={x} cx={x} cy="38" r="2" fill={line} />)}
          <text x="138" y="74" textAnchor="start">{diagram.channels[0]}</text>
          <text x="138" y="113" textAnchor="start">{diagram.channels[1]}</text>
          <path d="M211 76h11l6-11 7 20 9-18 5 7h43m-81 37h13v-9h14v11h18v-10h18v8h18" stroke={ink} strokeWidth="2" />
        </>
      );
    case "screens":
      return (
        <>
          <rect x="69" y="8" width="182" height="32" rx="8" fill={ink} />
          <text x="160" y="29" fill="white">{diagram.source}</text>
          <path d="M160 40v12H92v10m68-10h87v10" stroke={line} strokeWidth="2" />
          <rect x="11" y="62" width="160" height="68" rx="7" fill="white" stroke={line} />
          <path d="M12 77h158" stroke={line} /><rect x="21" y="85" width="45" height="36" rx="3" fill={tint} />
          <path d="M79 91h71m-71 10h49" stroke={line} strokeWidth="3" /><rect x="77" y="109" width="37" height="9" rx="4" fill={ink} />
          <rect x="213" y="62" width="69" height="72" rx="9" fill="white" stroke={line} />
          <rect x="222" y="71" width="51" height="21" rx="3" fill={tint} />
          <path d="M224 101h44m-44 8h32" stroke={line} strokeWidth="2" /><rect x="223" y="116" width="31" height="8" rx="3" fill={ink} />
          <text x="90" y="151">Web</text><text x="247" y="151">Mobile</text>
        </>
      );
    case "rollout":
      return (
        <>
          <path d="M46 84h225m-6-5 6 5-6 5" stroke={line} strokeWidth="2" />
          {diagram.groups.map((label, i) => {
            const count = [1, 3, 6][i];
            return (
              <g key={label} transform={`translate(${50 + i * 110} 84)`}>
                <circle r={16 + i * 9} fill="white" stroke={line} />
                {Array.from({ length: count }, (_, n) => {
                  const angle = n * 2 * Math.PI / count;
                  const radius = count === 1 ? 0 : 13;
                  return <circle key={n} cx={radius * Math.cos(angle)} cy={radius * Math.sin(angle)} r="4" fill={ink} />;
                })}
                <text y="54">{label}</text>
              </g>
            );
          })}
        </>
      );
  }
}

export default function RoadmapArtwork({ diagram }: { diagram: RoadmapStage["diagram"] }) {
  if (diagram.kind === "strategy") return <StrategyArtwork stage={diagram.stage} />;
  return (
    <svg role="img" aria-label={diagram.alt} viewBox="0 0 320 160" width="320" height="160"
      className="block h-auto w-full max-w-sm [&_text:not([fill])]:fill-current" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g fontSize="14" fontWeight="600" textAnchor="middle" style={{ color: ink }}>
        <DiagramContents diagram={diagram} />
      </g>
    </svg>
  );
}
