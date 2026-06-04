interface ProgressBarProps {
  value: number
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'gradient' | 'striped'
}

export default function ProgressBar({ 
  value, 
  showLabel = true, 
  size = 'md',
  variant = 'gradient'
}: ProgressBarProps) {
  const color =
    value >= 80
      ? 'from-emerald-500 to-emerald-400'
      : value >= 50
      ? 'from-blue-500 to-cyan-400'
      : value >= 25
      ? 'from-amber-500 to-amber-400'
      : 'from-red-500 to-red-400'

  const height = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2'
  const barHeight = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2'

  return (
    <div className="flex items-center gap-3 w-full">
      <div className={`flex-1 bg-[rgba(148,163,184,0.15)] rounded-full overflow-hidden ${height}`}>
        <div
          className={`${barHeight} rounded-full bg-gradient-to-r ${color} transition-all duration-700 ease-out relative`}
          style={{ width: `${Math.min(value, 100)}%` }}
        >
          {variant === 'striped' && (
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] bg-[length:1rem_1rem] animate-[slide_1s_linear_infinite]" />
          )}
          {variant === 'gradient' && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          )}
        </div>
      </div>
      {showLabel && (
        <span className="text-xs font-semibold text-[#94a3b8] w-10 text-right tabular-nums">
          {value}%
        </span>
      )}
    </div>
  )
}
