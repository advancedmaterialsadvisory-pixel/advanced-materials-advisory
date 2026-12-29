// Simple schematic drawings for the application cards. The highlighted parts (class "mat")
// show where bonding, sealing, insulating or thermal materials are typically used.
const CAR = "M22 66 Q22 52 40 49 L66 45 Q88 22 116 22 H142 Q166 22 184 45 L206 50 Q218 53 218 66";
const WHEELS = <><circle cx="62" cy="68" r="12" /><circle cx="178" cy="68" r="12" /><path d="M22 66 H48 M76 68 H164 M192 66 H218" /></>;

const DRAWINGS = {
  biw: <>
    <path d={CAR} />{WHEELS}
    <path d="M82 45 Q98 29 116 29 H121 V45 Z M129 29 H141 Q157 30 170 45 H129 Z" />
    <path className="mat" d="M66 45 Q88 22 116 22 H142 Q166 22 184 45 M78 61 H162 M125 29 V61" />
  </>,
  ev: <>
    <path d={CAR} />{WHEELS}
    <path d="M82 45 Q98 29 116 29 H121 V45 Z M129 29 H141 Q157 30 170 45 H129 Z" />
    <rect className="mat" x="80" y="55" width="80" height="12" rx="2" />
    <path d="M96 55 V67 M112 55 V67 M128 55 V67 M144 55 V67" />
  </>,
  battery: <>
    <path d="M36 20 V76 H204 V20" />
    {[46, 72, 98, 124, 150, 176].map((x) => <g key={x}><rect x={x} y="28" width="18" height="32" rx="2" /><path d={`M${x + 5} 28 V24 M${x + 13} 28 V24`} /></g>)}
    <path className="mat" d="M44 65 H196 M30 17 H42 M198 17 H210" />
    <path d="M36 70 H204 M28 13 H212" />
  </>,
  adas: <>
    <rect x="54" y="26" width="52" height="42" rx="5" /><path d="M54 40 H40 M54 54 H40" />
    <circle cx="106" cy="47" r="12" /><circle cx="106" cy="47" r="5" />
    <path d="M136 36 Q142 47 136 58 M152 29 Q162 47 152 65 M168 22 Q182 47 168 72" />
    <path className="mat" d="M60 32 H92 M60 62 H92 M60 32 V62" />
  </>,
  charging: <>
    <rect x="78" y="10" width="46" height="68" rx="6" /><rect x="88" y="20" width="26" height="16" rx="2" />
    <path d="M124 50 H138 Q150 50 150 62 Q150 76 163 76 Q176 76 176 60 V44" /><path d="M168 26 H184 V38 Q184 44 176 44 Q168 44 168 38 Z M172 26 V19 M180 26 V19" />
    <rect className="mat" x="83" y="15" width="36" height="58" rx="3" />
    <path d="M66 80 H136" />
  </>,
  power: <>
    <rect x="92" y="14" width="56" height="16" rx="2" /><path d="M92 22 H70 V34 M148 22 H170 V34" />
    <path className="mat" d="M86 36 H154" />
    <path d="M54 42 H186 V50 H54 Z M62 50 V78 M78 50 V78 M94 50 V78 M110 50 V78 M126 50 V78 M142 50 V78 M158 50 V78 M174 50 V78" />
  </>,
  bess: <>
    <rect x="34" y="16" width="172" height="58" rx="3" /><path d="M46 74 V80 M194 74 V80" />
    {[46, 74, 102].map((x) => <path key={x} d={`M${x} 26 H${x + 20} V66 H${x} Z M${x} 36 H${x + 20} M${x} 46 H${x + 20} M${x} 56 H${x + 20}`} />)}
    <rect className="mat" x="136" y="24" width="58" height="44" rx="2" /><path d="M165 28 V64 M160 42 V50 M170 42 V50" />
  </>,
  composite: <>
    <path d="M120 10 L196 30 L120 50 L44 30 Z" /><path d="M82 20 L158 40 M101 15 L177 35 M158 20 L82 40 M139 15 L63 35" />
    <path className="mat" d="M44 41 L120 61 L196 41" />
    <path d="M44 50 L120 70 L196 50 M44 60 L120 80 L196 60 M44 50 V60 M196 50 V60 M120 70 V80" />
  </>,
};

export default function ApplicationDrawing({ name }) {
  return <svg className="ama-app-drawing" viewBox="0 0 240 90" aria-hidden="true" focusable="false">{DRAWINGS[name]}</svg>;
}
