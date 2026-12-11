import { describe, expect, it } from 'vitest'
import { activeFilters } from './filter-summary'

describe('active filter summary', () => {
  it('omits empty selections and whitespace-only searches', () => {
    expect(activeFilters({ query: '  ', variety: '', brew: '', packaging: '' })).toEqual([])
  })
  it('labels selections so each filter can be removed independently', () => {
    expect(activeFilters({ query: ' rose ', variety: 'black', brew: 'hot', packaging: 'loose' })).toEqual([
      { key: 'query', label: 'Search: rose' },
      { key: 'brew', label: 'Hot Brew' },
      { key: 'variety', label: 'Black Tea' },
      { key: 'packaging', label: 'Loose Tea' },
    ])
  })
  it('ignores unknown filter values', () => {
    expect(activeFilters({ query: '', variety: 'unknown', brew: '', packaging: '' })).toEqual([])
  })
})
