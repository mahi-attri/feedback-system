import { NextRequest, NextResponse } from 'next/server';
import { dataStore, FeedbackSubmissionSchema } from '@/lib/dataStore';
import { processReviewWithAI, validateReview } from '@/lib/aiService';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json();
    
    // Validate with Zod schema
    const validationResult = FeedbackSubmissionSchema.safeParse(body);
    
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid input: ' + validationResult.error.message,
        },
        { status: 400 }
      );
    }

    const { rating, review } = validationResult.data;

    // Additional validation
    const reviewValidation = validateReview(rating, review);
    if (!reviewValidation.valid) {
      return NextResponse.json(
        {
          success: false,
          error: reviewValidation.error,
        },
        { status: 400 }
      );
    }

    // Process with AI (server-side only)
    const aiResult = await processReviewWithAI(rating, review);

    // Generate unique ID
    const id = `fb_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Store feedback
    dataStore.addFeedback({
      id,
      rating,
      review,
      aiResponse: aiResult.userResponse,
      aiSummary: aiResult.summary,
      recommendedActions: aiResult.recommendedActions,
      timestamp: new Date().toISOString(),
    });

    // Return response to user
    return NextResponse.json(
      {
        success: true,
        message: 'Feedback submitted successfully',
        data: {
          id,
          aiResponse: aiResult.userResponse,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Feedback submission error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process feedback. Please try again.',
      },
      { status: 500 }
    );
  }
}

// OPTIONS for CORS preflight
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
