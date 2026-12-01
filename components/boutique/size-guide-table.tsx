import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SizeGuideTableProps = {
  title?: string
  columns: string[]
  rows: { key: string; cells: ReactNode[]; highlight?: boolean }[]
}

export const SizeGuideTable = ({ title, columns, rows }: SizeGuideTableProps) => (
  <div className="overflow-hidden rounded-card bg-white shadow-card">
    {title && <h3 className="px-5 pt-5 font-display text-2xl leading-none sm:px-6 sm:pt-6">{title}</h3>}
    <div className="overflow-x-auto p-2 sm:p-3">
      <table className="w-full text-left text-sm">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="whitespace-nowrap px-3 py-3 text-xs font-semibold text-ink-muted sm:px-4">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className={cn('border-t border-concrete-line', row.highlight && 'bg-cream')}>
              {row.cells.map((cell, index) => (
                <td key={index} className={cn('whitespace-nowrap px-3 py-3 sm:px-4', index === 0 ? 'font-semibold text-ink' : 'text-ink-soft')}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)
