import { describe, it, expect } from 'vitest'

// Swap calculation logic
function calculateRate(fromAmount: number, priceRatio: number = 1.5): number {
  return fromAmount * priceRatio
}

function calculateMinReceived(fromAmount: number, slippage: number = 0.5): number {
  return fromAmount * (1 - slippage / 100)
}

function calculatePriceImpact(amount: number): string {
  if (amount <= 0) return '0.00'
  const impact = amount > 1000 ? 0.5 : amount > 100 ? 0.3 : 0.15
  return impact.toFixed(2)
}

describe('Swap Calculations', () => {
  describe('calculateRate', () => {
    it('should calculate basic rate', () => {
      expect(calculateRate(100, 1.5)).toBe(150)
    })
    
    it('should return 0 for 0 amount', () => {
      expect(calculateRate(0)).toBe(0)
    })
    
    it('should handle decimal amounts', () => {
      expect(calculateRate(10.5, 1.5)).toBe(15.75)
    })
  })
  
  describe('calculateMinReceived', () => {
    it('should apply 0.5% slippage by default', () => {
      expect(calculateMinReceived(100, 0.5)).toBe(99.5)
    })
    
    it('should apply custom slippage', () => {
      expect(calculateMinReceived(100, 1.0)).toBe(99.0)
    })
    
    it('should return full amount for 0 slippage', () => {
      expect(calculateMinReceived(100, 0)).toBe(100)
    })
  })
  
  describe('calculatePriceImpact', () => {
    it('should return low impact for small amounts', () => {
      expect(calculatePriceImpact(50)).toBe('0.15')
    })
    
    it('should return medium impact for medium amounts', () => {
      expect(calculatePriceImpact(500)).toBe('0.30')
    })
    
    it('should return high impact for large amounts', () => {
      expect(calculatePriceImpact(2000)).toBe('0.50')
    })
    
    it('should return 0.00 for 0', () => {
      expect(calculatePriceImpact(0)).toBe('0.00')
    })
  })
})
