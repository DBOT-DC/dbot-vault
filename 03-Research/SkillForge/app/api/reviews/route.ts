import { NextRequest, NextResponse } from 'next/server';

// In-memory storage (replace with actual database in production)
const reviews: Array<{
  id: string;
  itemId: string;
  itemType: string;
  userId: string;
  userName: string;
  avatar?: string;
  rating: number;
  comment: string;
  createdAt: Date;
}> = [];

// Simulated user purchases (replace with actual auth/database)
const purchases: Record<string, string[]> = {
  'user-1': ['course-1', 'course-2', 'template-1'],
};

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

// GET: Fetch reviews for an item
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const itemId = searchParams.get('itemId');
  const itemType = searchParams.get('itemType');

  if (!itemId || !itemType) {
    return NextResponse.json(
      { error: 'itemId and itemType are required' },
      { status: 400 }
    );
  }

  const itemReviews = reviews.filter(
    (review) => review.itemId === itemId && review.itemType === itemType
  );

  // Sort by date, newest first
  itemReviews.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return NextResponse.json({ reviews: itemReviews });
}

// POST: Submit a new review
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { itemId, itemType, rating, comment } = body;

    // Validate required fields
    if (!itemId || !itemType || !rating || !comment) {
      return NextResponse.json(
        { error: 'itemId, itemType, rating, and comment are required' },
        { status: 400 }
      );
    }

    // Validate rating range
    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    // Validate comment length
    if (comment.length < 10 || comment.length > 1000) {
      return NextResponse.json(
        { error: 'Comment must be between 10 and 1000 characters' },
        { status: 400 }
      );
    }

    // Get user from auth header (simulated)
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Extract user ID from token (simplified - use proper auth in production)
    const userId = authHeader.replace('Bearer ', '');
    const userName = `User ${userId.slice(0, 4)}`;

    // Check if user has purchased the item
    const userPurchases = purchases[userId] || [];
    if (!userPurchases.includes(itemId)) {
      return NextResponse.json(
        { error: 'You must purchase this item before reviewing it' },
        { status: 403 }
      );
    }

    // Check if user already reviewed this item
    const existingReview = reviews.find(
      (r) => r.itemId === itemId && r.userId === userId
    );
    if (existingReview) {
      return NextResponse.json(
        { error: 'You have already reviewed this item' },
        { status: 409 }
      );
    }

    // Create review
    const newReview = {
      id: generateId(),
      itemId,
      itemType,
      userId,
      userName,
      rating,
      comment,
      createdAt: new Date(),
    };

    reviews.push(newReview);

    return NextResponse.json(
      {
        message: 'Review submitted successfully',
        review: newReview,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
