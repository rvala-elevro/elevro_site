import styles from "./FirstNoteQuiz.module.css";

// The stage is decorative. Reuse the silhouettes and light beams in the SVG
// so the invitation doesn't require a video, a font download or a timer.
export default function ConcertTicket({ stage = false }: { stage?: boolean }) {
  return (
    <div className={styles.art} aria-hidden="true">
      <ConcertArtwork stage={stage} />
    </div>
  );
}

// Reuse the same illustration in the browser and on the social PNG.
export function ConcertArtwork({ stage, card = false }: { stage: boolean; card?: boolean }) {
  const prefix = stage ? "game" : "invite";
  return (
      <svg viewBox="0 0 640 350" preserveAspectRatio="xMidYMid slice" focusable="false"
        width={card ? 960 : undefined} height={card ? 525 : undefined}>
        <defs>
          <radialGradient id={prefix + "fnSky"} cx=".52" cy=".74" r=".76">
            <stop stopColor="#fff1bd" />
            <stop offset=".25" stopColor="#ff9468" />
            <stop offset=".47" stopColor="#c33e72" />
            <stop offset=".78" stopColor="#54245c" />
            <stop offset="1" stopColor="#251331" />
          </radialGradient>
          <linearGradient id={prefix + "fnSpot"} x2="0" y2="1">
            <stop stopColor="#fff" stopOpacity=".92" />
            <stop offset=".08" stopColor="#ffdda5" stopOpacity=".56" />
            <stop offset="1" stopColor="#ffd2a8" stopOpacity="0" />
          </linearGradient>
          <g id={prefix + "fnBeam"}>
            <path d="M-4 0 L-78 284 H78 L4 0Z" fill={`url(#${prefix}fnSpot)`} />
            <circle r="5" fill="#fff5d9" />
          </g>
          <g id={prefix + "fnFan"}>
            <circle cy="-14" r="8" />
            <path d="M-18 30 Q-19 -6 -8 -7 Q0 -10 9 -7 Q18 -6 19 30" />
          </g>
          <g id={prefix + "fnWave"}>
            <use href={`#${prefix}fnFan`} />
            <path d="M-7 3 L-20 -18 -24 -42 M9 4 L21 -12 29 -37" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            <path d="M-27 -38 l-3 -12 4 1 2 6 3 -6 2 1 -1 10 M26 -37 l2 -9 4 -4 3 4 -2 11Z" />
          </g>
          <g id={prefix + "fnCrowd"}>
            <use href={`#${prefix}fnFan`} />
            <use href={`#${prefix}fnWave`} x="24" y="2" />
            <use href={`#${prefix}fnFan`} x="51" y="-5" />
            <use href={`#${prefix}fnFan`} x="72" y="4" />
            <use href={`#${prefix}fnWave`} x="98" y="-8" />
            <use href={`#${prefix}fnFan`} x="124" />
            <use href={`#${prefix}fnFan`} x="145" y="-4" />
          </g>
          <path id={prefix + "fnStar"} d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10" fill="#fff5d9" />
        </defs>
        <path fill={`url(#${prefix}fnSky)`} d="M0 0H640V350H0Z" />
        <g fill="none" stroke="#ffc5c9" strokeOpacity=".22">
          <circle cx="320" cy="164" r="146" /><circle cx="320" cy="164" r="154" /><circle cx="320" cy="164" r="163" />
        </g>
        <g className={styles.lights}>
          <use href={`#${prefix}fnBeam`} transform="translate(52 41) rotate(-35)" />
          <use href={`#${prefix}fnBeam`} transform="translate(588 41) rotate(35)" />
          <use href={`#${prefix}fnBeam`} transform="translate(168 18) rotate(19)" />
          <use href={`#${prefix}fnBeam`} transform="translate(472 18) rotate(-19)" />
        </g>
        <g fill="#ffdbad">
          {Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={(i * 167 + 31) % 640} cy={(i * i * 31 + 6) % 240} r={i % 3 === 1 ? 1.8 : 1} />
          ))}
        </g>
        <use href={`#${prefix}fnStar`} x="148" y="102" /><use href={`#${prefix}fnStar`} x="504" y="142" />
        <use href={`#${prefix}fnStar`} x="397" y="45" /><use href={`#${prefix}fnStar`} x="217" y="166" />
        {!stage && <g transform="rotate(-6 320 121)" fill="#fff5de" textAnchor="middle">
          <text x="320" y="127" fontFamily="Arial, sans-serif" fontSize="77" fontWeight="900" fontStyle="italic" letterSpacing="-5">First Note</text>
          <path d="M205 142 Q319 124 460 140 Q339 138 212 149Z" fill="#ffda92" />
        </g>}
        <g fill="#612146" opacity=".68">
          {[26,42,54,32,64,94,66,28,48,37,67,46,25,33,17,25,11,28,52,27,35,58,39,51,67,94,54,65,25,40,68,37].map((height, i) => (
            <path key={i} d={`M${20 * i} 264v-${height}h15v${height}Z`} />
          ))}
        </g>
        <g fill="#27132e">
          <path d="M114 256H526L548 275H90Z" />
          <circle cx="319" cy="190" r="8" />
          <path d="M307 201Q319 193 327 199L339 183 350 163 356 165 347 189 333 209 330 220 339 257H328L319 229 308 257H297L308 218 304 212 294 219 277 210 280 204 293 210Z" />
          <path d="M357 164l6 -9m-6 8 -2 -12" stroke="#27132e" strokeWidth="4" strokeLinecap="round" />
          <circle cx="236" cy="207" r="7" />
          <path d="M208 229l17 -15 19 -1 10 17 -10 4 7 23h-9l-9 -19 -12 19h-9l10 -28Z" />
          <path d="M229 234l35 -18" stroke="#27132e" strokeWidth="5" />
          <circle cx="401" cy="213" r="7" /><circle cx="401" cy="244" r="16" />
          <path d="M389 224q13 -11 24 0v8h-24M371 226h14v12h-14m44 -12h15v12h-15" />
          <path d="M379 256v-40m-12 0h24m31 40v-43m-12 0h24" stroke="#27132e" strokeWidth="3" />
        </g>
        <g fill="#4d1b46" color="#4d1b46">{[0,1,2,3].map(i => <use href={`#${prefix}fnCrowd`} key={i} x={160*i} y={287-i%2*5} />)}</g>
        <g fill="#2a1134" color="#2a1134" transform="translate(636 303) scale(-1.35 1.2)">
          <use href={`#${prefix}fnCrowd`} /><use href={`#${prefix}fnCrowd`} x="160" y="5" /><use href={`#${prefix}fnCrowd`} x="320" y="-3" />
        </g>
        <g fill="#170d25" color="#170d25" transform="translate(-22 330) scale(1.7)">
          <use href={`#${prefix}fnCrowd`} /><use href={`#${prefix}fnCrowd`} x="162" y="6" /><use href={`#${prefix}fnCrowd`} x="320" />
        </g>
        <use href={`#${prefix}fnStar`} x="110" y="296" /><use href={`#${prefix}fnStar`} x="521" y="269" />
        <use href={`#${prefix}fnStar`} x="440" y="318" />
      </svg>
  );
}
