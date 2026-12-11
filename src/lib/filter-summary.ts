import { shopGroups } from '../data/navigation'
import type { TeaFilters } from './tea-filters'

export function activeFilters(filters: TeaFilters): { key: keyof TeaFilters; label: string }[] {
  const selections: { key: keyof TeaFilters; label: string }[] = []
  if (filters.query.trim()) selections.push({ key: 'query', label: `Search: ${filters.query.trim()}` })
  for (const group of shopGroups) {
    const key = group.key as keyof TeaFilters
    const option = group.options.find(option => option.value === filters[key])
    if (option) selections.push({ key, label: option.label })
  }
  return selections
}
