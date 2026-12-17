const roundLinks: Record<string, string> = {
  "2": "?round=2&palette=lime&mode=dark&accent=a",
  "3": "?round=3",
  "4": "?round=4",
};

/** The tabs between rounds. Each opens its round at the first option. */
export function RoundSegments({ value }: { value: string }) {
  return (
    <Segments
      label="Round"
      segments={[
        { value: "2", label: "Round 2" },
        { value: "3", label: "Round 3" },
        { value: "4", label: "Round 4 · Backgrounds" },
      ]}
      value={value}
      onChange={(round) => window.history.pushState(null, "", roundLinks[round])}
    />
  );
}

export function Segments({
  label,
  segments,
  value,
  onChange,
}: {
  label: string;
  segments: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="flex h-11 max-w-full min-w-0 items-center gap-0.5 overflow-x-auto rounded-[10px] bg-surface p-1 ring-1 ring-line">
      <legend className="sr-only">{label}</legend>
      {segments.map((segment) => (
        <label
          key={segment.value}
          className="press relative flex-none cursor-pointer rounded-[7px] px-3 py-1.5 text-[0.875rem] whitespace-nowrap text-muted has-checked:bg-accent has-checked:text-accent-fg has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-text"
        >
          <input
            type="radio"
            name={label}
            className="sr-only"
            value={segment.value}
            checked={value === segment.value}
            onChange={() => onChange(segment.value)}
          />
          {segment.label}
        </label>
      ))}
    </fieldset>
  );
}
