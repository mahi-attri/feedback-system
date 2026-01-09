import Groq from 'groq-sdk';

const API_KEY = process.env.GROQ_API_KEY || '';

if (!API_KEY) {
  console.warn('Warning: GROQ_API_KEY not set. Using fallback responses.');
}

const groq = API_KEY ? new Groq({ apiKey: API_KEY }) : null;

interface AIProcessingResult {
  userResponse: string;
  summary: string;
  recommendedActions: string[];
}

export async function processReviewWithAI(
  rating: number,
  review: string
): Promise<AIProcessingResult> {
  // Fallback for missing API key
  if (!groq) {
    return {
      userResponse: `Thank you for your ${rating}-star review! We appreciate your feedback.`,
      summary: `Customer provided a ${rating}-star rating with review: "${review.substring(0, 100)}..."`,
      recommendedActions: ['Review customer feedback', 'Follow up if needed'],
    };
  }

  try {
    // Generate user-facing response
    const userResponsePrompt = `You are a customer service AI. A customer left a ${rating}-star review: "${review}"

Generate a brief, empathetic response (2-3 sentences) acknowledging their feedback. Be warm and professional.

Respond with ONLY the message text, no JSON or formatting.`;

    const userResponseResult = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: userResponsePrompt }],
      temperature: 0.7,
      max_tokens: 200,
    });

    const userResponse = userResponseResult.choices[0]?.message?.content?.trim() || 'Thank you for your feedback!';

    // Generate admin summary and actions
    const adminPrompt = `Analyze this customer review:
Rating: ${rating}/5 stars
Review: "${review}"

Provide analysis in this exact JSON format:
{
  "summary": "Brief 1-sentence summary of the feedback",
  "recommendedActions": ["action1", "action2", "action3"]
}

The summary should capture the main point. Actions should be specific, actionable steps the business should take.`;

    const adminResult = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: adminPrompt }],
      temperature: 0.1,
      max_tokens: 300,
    });

    let adminText = adminResult.choices[0]?.message?.content?.trim() || '{}';

    // Extract JSON from markdown code blocks if present
    if (adminText.includes('```json')) {
      adminText = adminText.split('```json')[1].split('```')[0].trim();
    } else if (adminText.includes('```')) {
      adminText = adminText.split('```')[1].split('```')[0].trim();
    }

    const adminData = JSON.parse(adminText);

    return {
      userResponse,
      summary: adminData.summary || 'Unable to generate summary',
      recommendedActions: Array.isArray(adminData.recommendedActions)
        ? adminData.recommendedActions.slice(0, 5)
        : ['Review feedback', 'Follow up with customer'],
    };
  } catch (error) {
    console.error('AI processing error:', error);
    
    // Graceful fallback
    return {
      userResponse: `Thank you for your ${rating}-star review! We've received your feedback and will review it carefully.`,
      summary: `Customer provided ${rating}-star rating. Review: "${review.substring(0, 100)}${review.length > 100 ? '...' : ''}"`,
      recommendedActions: [
        'Review customer feedback in detail',
        rating <= 2 ? 'Priority: Address negative feedback' : 'Follow up with customer',
        'Track similar feedback patterns',
      ],
    };
  }
}

// Validate input before processing
export function validateReview(rating: number, review: string): {
  valid: boolean;
  error?: string;
} {
  if (!review || review.trim().length === 0) {
    return { valid: false, error: 'Review cannot be empty' };
  }

  if (review.length > 5000) {
    return { valid: false, error: 'Review is too long (max 5000 characters)' };
  }

  if (rating < 1 || rating > 5) {
    return { valid: false, error: 'Rating must be between 1 and 5' };
  }

  return { valid: true };
}
