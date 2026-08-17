function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill="var(--muted)"
        stroke="var(--border)"
        strokeWidth={1}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 5}
        textAnchor="middle"
        fontSize={13}
        fontFamily="var(--font-mono)"
        fill="var(--foreground)"
      >
        {label}
      </text>
      {sub ? (
        <text
          x={x + w / 2}
          y={y + h / 2 + 13}
          textAnchor="middle"
          fontSize={10}
          fontFamily="var(--font-mono)"
          fill="var(--muted-foreground)"
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="var(--muted-foreground)"
      strokeWidth={1.5}
      markerEnd="url(#arrowhead)"
    />
  );
}

function ArrowMarkerDefs() {
  return (
    <defs>
      <marker
        id="arrowhead"
        markerWidth={8}
        markerHeight={8}
        refX={6}
        refY={4}
        orient="auto"
      >
        <path d="M0,0 L8,4 L0,8 Z" fill="var(--muted-foreground)" />
      </marker>
    </defs>
  );
}

export function QueryPipelineDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 540"
      role="img"
      aria-label="Query pipeline: HTTP API, Request Parser, Query Engine, splitting into Inverted Index and Filters, converging into BM25 Ranking, Result Generation, then Client."
      className={className}
    >
      <ArrowMarkerDefs />
      <Box x={50} y={10} w={260} h={46} label="HTTP API" />
      <Arrow x1={180} y1={56} x2={180} y2={82} />

      <Box x={50} y={82} w={260} h={46} label="Request Parser" />
      <Arrow x1={180} y1={128} x2={180} y2={154} />

      <Box x={50} y={154} w={260} h={46} label="Query Engine" />
      <Arrow x1={140} y1={200} x2={105} y2={228} />
      <Arrow x1={220} y1={200} x2={255} y2={228} />

      <Box x={20} y={230} w={170} h={46} label="Inverted Index" />
      <Box x={190} y={230} w={150} h={46} label="Filters" />
      <Arrow x1={105} y1={276} x2={160} y2={302} />
      <Arrow x1={255} y1={276} x2={200} y2={302} />

      <Box x={50} y={304} w={260} h={46} label="BM25 Ranking" />
      <Arrow x1={180} y1={350} x2={180} y2={376} />

      <Box x={50} y={376} w={260} h={46} label="Result Generation" />
      <Arrow x1={180} y1={422} x2={180} y2={448} />

      <Box x={50} y={448} w={260} h={46} label="Client" />
    </svg>
  );
}

export function StoragePipelineDiagram({ className }: { className?: string }) {
  const stages: { label: string; sub?: string }[] = [
    { label: "Documents" },
    { label: "Indexing", sub: "tokenizer" },
    { label: "Memory Structures", sub: "memtable" },
    { label: "Disk Segments", sub: "mmap + WAL" },
    { label: "Persistence", sub: "tiered merges" },
  ];
  const boxH = 46;
  const gap = 30;
  const top = 10;

  return (
    <svg
      viewBox={`0 0 300 ${top + stages.length * (boxH + gap)}`}
      role="img"
      aria-label="Storage pipeline: Documents, Indexing, Memory Structures, Disk Segments, then Persistence."
      className={className}
    >
      <ArrowMarkerDefs />
      {stages.map((stage, i) => {
        const y = top + i * (boxH + gap);
        return (
          <g key={stage.label}>
            <Box x={20} y={y} w={260} h={boxH} label={stage.label} sub={stage.sub} />
            {i < stages.length - 1 ? (
              <Arrow x1={150} y1={y + boxH} x2={150} y2={y + boxH + gap - 4} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
