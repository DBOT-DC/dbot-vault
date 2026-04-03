'use client';

import StarRating from './StarRating';
import { formatReviewDate } from '@/lib/reviewUtils';

interface ReviewCardProps {
  userName: string;
  avatar?: string;
  rating: number;
  comment: string;
  date: string | Date;
}

export default function ReviewCard({
  userName,
  avatar,
  rating,
  comment,
  date,
}: ReviewCardProps) {
  return (
    <div className="bg-card rounded-lg p-4 border border-gray-800 hover:border-primary/30 transition-colors">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {avatar ? (
            <img
              src={avatar}
              alt={userName}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-primary font-semibold text-sm">
                {userName.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-medium text-white truncate">{userName}</h4>
            <span className="text-gray-500 text-sm flex-shrink-0">
              {formatReviewDate(date)}
            </span>
          </div>

          <div className="mb-2">
            <StarRating rating={rating} size="sm" />
          </div>

          <p className="text-gray-300 text-sm leading-relaxed">{comment}</p>
        </div>
      </div>
    </div>
  );
}
