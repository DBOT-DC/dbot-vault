export interface BundleItem {
  id: string;
  title: string;
  price: number;
  type: 'prompt' | 'skill';
}

/**
 * Calculate the bundle price after applying a discount percentage
 * @param items - Array of bundle items (prompts and/or skills)
 * @param discount - Discount percentage (0-100)
 * @returns The discounted bundle price
 */
export function calculateBundlePrice(items: BundleItem[], discount: number): number {
  if (!items || items.length === 0) return 0;
  
  const originalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const discountAmount = originalPrice * (discount / 100);
  
  return Math.max(0, originalPrice - discountAmount);
}

/**
 * Calculate the savings between original and bundle price
 * @param originalPrice - Total price of items without discount
 * @param bundlePrice - Discounted bundle price
 * @returns The amount saved
 */
export function calculateSavings(originalPrice: number, bundlePrice: number): number {
  return Math.max(0, originalPrice - bundlePrice);
}

/**
 * Validate a bundle to ensure it meets minimum requirements
 * @param items - Array of bundle items to validate
 * @returns Object with isValid boolean and error message if invalid
 */
export function validateBundle(items: BundleItem[]): { isValid: boolean; error?: string } {
  if (!items || items.length === 0) {
    return {
      isValid: false,
      error: 'Bundle must contain at least one item',
    };
  }

  if (items.length < 2) {
    return {
      isValid: false,
      error: 'Bundle must contain at least 2 items (prompts and/or skills)',
    };
  }

  // Check for duplicate items
  const ids = items.map(item => item.id);
  const uniqueIds = new Set(ids);
  
  if (uniqueIds.size !== ids.length) {
    return {
      isValid: false,
      error: 'Bundle cannot contain duplicate items',
    };
  }

  // Validate each item has required properties
  for (const item of items) {
    if (!item.id || typeof item.id !== 'string') {
      return {
        isValid: false,
        error: 'Each item must have a valid id',
      };
    }
    
    if (!item.title || typeof item.title !== 'string') {
      return {
        isValid: false,
        error: 'Each item must have a valid title',
      };
    }
    
    if (typeof item.price !== 'number' || item.price < 0) {
      return {
        isValid: false,
        error: 'Each item must have a valid non-negative price',
      };
    }
    
    if (!['prompt', 'skill'].includes(item.type)) {
      return {
        isValid: false,
        error: 'Each item must have a valid type (prompt or skill)',
      };
    }
  }

  return { isValid: true };
}

/**
 * Calculate the original (full) price of a bundle's items
 * @param items - Array of bundle items
 * @returns The sum of all item prices
 */
export function calculateOriginalPrice(items: BundleItem[]): number {
  if (!items || items.length === 0) return 0;
  
  return items.reduce((sum, item) => sum + item.price, 0);
}

/**
 * Calculate the discount percentage given original and bundle prices
 * @param originalPrice - Total price without discount
 * @param bundlePrice - Discounted price
 * @returns The discount percentage (rounded to 2 decimal places)
 */
export function calculateDiscountPercentage(originalPrice: number, bundlePrice: number): number {
  if (originalPrice <= 0) return 0;
  
  const discount = ((originalPrice - bundlePrice) / originalPrice) * 100;
  return Math.round(discount * 100) / 100;
}

/**
 * Format price for display
 * @param price - Price in dollars
 * @returns Formatted price string
 */
export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
