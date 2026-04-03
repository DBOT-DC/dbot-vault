import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'

const TOKENS = [
  { symbol: 'DOGE', name: 'Dogecoin' },
  { symbol: 'WDOGE', name: 'Wrapped DOGE' },
  { symbol: 'OMNOM', name: 'OmniNom' },
]

function TokenSelect({ selected, onChange }: { selected: string; onChange: (s: string) => void }) {
  return (
    <select 
      value={selected} 
      onChange={(e) => onChange(e.target.value)}
      data-testid="token-select"
    >
      {TOKENS.map(t => (
        <option key={t.symbol} value={t.symbol}>{t.symbol}</option>
      ))}
    </select>
  )
}

describe('Token Selection', () => {
  it('should render all tokens', () => {
    render(<TokenSelect selected="DOGE" onChange={() => {}} />)
    TOKENS.forEach(t => {
      expect(screen.getByText(t.symbol)).toBeDefined()
    })
  })
  
  it('should call onChange when selection changes', () => {
    const handleChange = vi.fn()
    render(<TokenSelect selected="DOGE" onChange={handleChange} />)
    const select = screen.getByTestId('token-select')
    fireEvent.change(select, { target: { value: 'OMNOM' } })
    expect(handleChange).toHaveBeenCalledWith('OMNOM')
  })
})
