// Mostrador do octante (DESIGN.md §6). Decorativo.
type Props = { animate?: boolean; caption?: boolean };

export function HeroDial({ animate = true, caption = true }: Props) {
  return (
    <svg viewBox="0 0 480 480" className="h-auto w-full" aria-hidden="true" focusable="false">
      {/* escala de graus: marcas a cada 3° e maiores a cada 45° */}
      <circle cx="240" cy="240" r="232" fill="none" stroke="rgba(242,240,234,0.22)" strokeWidth="10" strokeDasharray="1.2 10.95" transform="rotate(-90 240 240)" />
      <circle cx="240" cy="240" r="232" fill="none" stroke="#F2F0EA" strokeWidth="18" strokeDasharray="2 180.2" transform="rotate(-90.25 240 240)" />
      {/* anéis e cruz */}
      <circle cx="240" cy="240" r="200" fill="none" stroke="rgba(242,240,234,0.14)" />
      <circle cx="240" cy="240" r="140" fill="none" stroke="rgba(242,240,234,0.10)" />
      <circle cx="240" cy="240" r="80" fill="none" stroke="rgba(242,240,234,0.10)" />
      <line x1="240" y1="20" x2="240" y2="460" stroke="rgba(242,240,234,0.10)" />
      <line x1="20" y1="240" x2="460" y2="240" stroke="rgba(242,240,234,0.10)" />
      {/* o octante: 45° */}
      <path
        className={animate ? "dial-sector" : undefined}
        d="M240 240 L240 40 A200 200 0 0 1 381.42 98.58 Z"
        pathLength={1}
        fill="rgba(255,122,69,0.14)"
        stroke="#FF7A45"
        strokeWidth="1.5"
      />
      <g className={animate ? "dial-mark" : undefined}>
        <rect x="325" y="124" width="16" height="16" fill="#FF7A45" transform="rotate(45 333 132)" />
        <rect x="317" y="116" width="32" height="32" fill="none" stroke="#FF7A45" strokeOpacity="0.5" transform="rotate(45 333 132)" />
      </g>
      <text x="392" y="88" fill="#FF7A45" fontFamily="var(--font-geist-mono), monospace" fontSize="13">045°</text>
      <text x="252" y="36" fill="#8FA3AC" fontFamily="var(--font-geist-mono), monospace" fontSize="12">000°</text>
      {caption && (
        <text x="40" y="466" fill="#8FA3AC" fontFamily="var(--font-geist-mono), monospace" fontSize="12">
          posição → rota → resultado
        </text>
      )}
    </svg>
  );
}
