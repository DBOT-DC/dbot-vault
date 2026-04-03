'use client';

import { useState } from 'react';
import StarRating from './StarRating';

interface WriteReviewProps {
  itemId: string;
  itemType: 'course' | 'template' | 'resource';
  onSubmit?: (review: { rating: number; comment: string }) => Promise<void>;
}

export default function WriteReview({ itemId, itemType, onSubmit }: WriteReviewProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation: rating required
    if (rating === 0) {
      setError('Please select a rating before submitting.');
      return;
    }

    if (comment.trim().length < 10) {
      setError('Please write a review with at least 10 characters.');
      return;
    }

    setIsSubmitting(true);

    try {
      if (onSubmit) {
        await onSubmit({ rating, comment });
      } else {
        // Default API submission
        const response = await fetch('/api/reviews', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            itemId,
            itemType,
            rating,
            comment,
          }),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || 'Failed to submit review');
        }
      }

      setSuccess(true);
      setRating(0);
      setComment('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-card rounded-lg p-6 border border-gray-800">
        <div className="text-center">
          <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-6 h-6 text-green-500"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3 className="text-white font-semibold mb-1">Thank you for your review!</h3>
          <p className="text-gray-400 text-sm">Your feedback helps others make better decisions.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg p-6 border border-gray-800">
      <h3 className="text-white font-semibold mb-4">Write a Review</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Rating Selection */}
        <div>
          <label className="block text-gray-400 text-sm mb-2">Your Rating *</label>
          <StarRating
            rating={rating}
            interactive
            size="lg"
            onRatingChange={setRating}
          />
        </div>

        {/* Comment Textarea */}
        <div>
          <label className="block text-gray-400 text-sm mb-2">
            Your Review *
            <span className="text-gray-500 ml-2">
              ({comment.length} characters)
            </span>
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience with this item..."
            className="w-full h-32 bg-background border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
            minLength={10}
            maxLength={1000}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
}
