import { CountUp } from './count-up'

export const StatTile = ({ value, suffix, label }: { value: number; suffix?: string; label: string }) => (
  <div className="flex flex-col gap-1 rounded-2xl bg-white px-4 py-3.5 shadow-card">
    <span className="font-display text-4xl normal-case leading-none text-primary">
      <CountUp to={value} suffix={suffix} />
    </span>
    <span className="text-xs text-ink-soft">{label}</span>
  </div>
)
