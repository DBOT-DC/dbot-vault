interface Review {
  rating: number;
  createdAt?: string | Date;
}

interface RatingDistribution {
  [key: number]: number;
}

/**
 * Calculate the average rating from an array of reviews
 */
export function calculateAverageRating(reviews: Review[]): number {
  if (!reviews || reviews.length === 0) {
    return 0;
  }

  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
  return totalRating / reviews.length;
}

/**
 * Get the distribution of ratings (how many 5-star, 4-star, etc.)
 */
export function getRatingDistribution(reviews: Review[]): RatingDistribution {
  const distribution: RatingDistribution = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };

  if (!reviews || reviews.length === 0) {
    return distribution;
  }

  reviews.forEach((review) => {
    const rating = Math.round(review.rating) as 1 | 2 | 3 | 4 | 5;
    if (rating >= 1 && rating <= 5) {
      distribution[rating]++;
    }
  });

  return distribution;
}

/**
 * Format a review date for display
 * - If today: "Today"
 * - If yesterday: "Yesterday"
 * - If within 7 days: "X days ago"
 * - If within 30 days: "X weeks ago"
 * - Otherwise: "MMM D, YYYY"
 */
export function formatReviewDate(date: string | Date): string {
  const reviewDate = new Date(date);
  const now = new Date();
  
  // Reset time for date comparison
  reviewDate.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);

  const diffTime = now.getTime() - reviewDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return 'Today';
  }

  if (diffDays === 1) {
    return 'Yesterday';
  }

  if (diffDays < 7) {
    return `${diffDays} days ago`;
  }

  if (diffDays < 14) {
    return '1 week ago';
  }

  if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `${weeks} weeks ago`;
  }

  // Format as "Mar 16, 2026"
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const month = months[reviewDate.getMonth()];
  const day = reviewDate.getDate();
  const year = reviewDate.getFullYear();

  return `${month} ${day}, ${year}`;
}

/**
 * Get percentage of reviews that are 5-star
 */
export function getFiveStarPercentage(reviews: Review[]): number {
  if (!reviews || reviews.length === 0) {
    return 0;
  }

  const fiveStarCount = reviews.filter((r) => Math.round(r.rating) === 5).length;
  return (fiveStarCount / reviews.length) * 100;
}

/**
 * Sort reviews by date (newest or oldest first)
 */
export function sortReviewsByDate(
  reviews: Review[],
  order: 'newest' | 'oldest' = 'newest'
): Review[] {
  return [...reviews].sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime();
    const dateB = new Date(b.createdAt || 0).getTime();
    return order === 'newest' ? dateB - dateA : dateA - dateB;
  });
}

/**
 * Filter reviews by minimum rating
 */
export function filterReviewsByRating(
  reviews: Review[],
  minRating: number
): Review[] {
  return reviews.filter((review) => review.rating >= minRating);
}
