export const StatTile = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col gap-1 rounded-2xl bg-white px-4 py-3.5 shadow-card">
    <span className="font-display text-4xl normal-case leading-none text-primary">{value}</span>
    <span className="text-xs text-ink-soft">{label}</span>
  </div>
)
