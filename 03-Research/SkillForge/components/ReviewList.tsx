'use client';

import { useState } from 'react';
import ReviewCard from './ReviewCard';
import StarRating from './StarRating';
import { calculateAverageRating, getRatingDistribution } from '@/lib/reviewUtils';

interface Review {
  id: string;
  userId: string;
  userName: string;
  avatar?: string;
  rating: number;
  comment: string;
  createdAt: string | Date;
}

interface ReviewListProps {
  itemId: string;
  itemType: 'course' | 'template' | 'resource';
  reviews: Review[];
}

const ITEMS_PER_PAGE = 5;

export default function ReviewList({ itemId, itemType, reviews }: ReviewListProps) {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const averageRating = calculateAverageRating(reviews);
  const distribution = getRatingDistribution(reviews);
  const totalReviews = reviews.length;
  const visibleReviews = reviews.slice(0, visibleCount);
  const hasMore = visibleCount < totalReviews;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  return (
    <div className="space-y-6">
      {/* Summary Section */}
      <div className="bg-card rounded-lg p-6 border border-gray-800">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          {/* Average Rating */}
          <div className="text-center sm:text-left">
            <div className="text-4xl font-bold text-white mb-1">
              {averageRating.toFixed(1)}
            </div>
            <StarRating rating={Math.round(averageRating)} size="md" />
            <p className="text-gray-400 text-sm mt-1">
              {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="flex-1 space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = distribution[stars] || 0;
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;

              return (
                <div key={stars} className="flex items-center gap-2">
                  <span className="text-gray-400 text-sm w-3">{stars}</span>
                  <svg
                    className="w-4 h-4 text-primary flex-shrink-0"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-gray-500 text-sm w-8 text-right">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {visibleReviews.length > 0 ? (
          visibleReviews.map((review) => (
            <ReviewCard
              key={review.id}
              userName={review.userName}
              avatar={review.avatar}
              rating={review.rating}
              comment={review.comment}
              date={review.createdAt}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            No reviews yet. Be the first to review!
          </div>
        )}
      </div>

      {/* Load More Button */}
      {hasMore && (
        <div className="text-center">
          <button
            onClick={handleLoadMore}
            className="px-6 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors font-medium"
          >
            Load More Reviews ({totalReviews - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
