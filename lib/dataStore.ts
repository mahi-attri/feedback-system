import { z } from 'zod';

// JSON Schemas for Request/Response validation
export const FeedbackSubmissionSchema = z.object({
  rating: z.number().min(1).max(5),
  review: z.string().min(1, "Review cannot be empty").max(5000, "Review too long"),
});

export const FeedbackResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.object({
    id: z.string(),
    aiResponse: z.string(),
  }).optional(),
  error: z.string().optional(),
});

export const AdminFeedbackSchema = z.object({
  id: z.string(),
  rating: z.number(),
  review: z.string(),
  aiResponse: z.string(),
  aiSummary: z.string(),
  recommendedActions: z.array(z.string()),
  timestamp: z.string(),
});

export type FeedbackSubmission = z.infer<typeof FeedbackSubmissionSchema>;
export type FeedbackResponse = z.infer<typeof FeedbackResponseSchema>;
export type AdminFeedback = z.infer<typeof AdminFeedbackSchema>;

// In-memory data store (in production, use a real database)
class DataStore {
  private feedbacks: AdminFeedback[] = [];

  addFeedback(feedback: AdminFeedback): void {
    this.feedbacks.push(feedback);
  }

  getAllFeedbacks(): AdminFeedback[] {
    return [...this.feedbacks].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  getFeedbackById(id: string): AdminFeedback | undefined {
    return this.feedbacks.find(f => f.id === id);
  }

  getStats() {
    const total = this.feedbacks.length;
    const byRating = this.feedbacks.reduce((acc, f) => {
      acc[f.rating] = (acc[f.rating] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);

    const avgRating = total > 0
      ? this.feedbacks.reduce((sum, f) => sum + f.rating, 0) / total
      : 0;

    return {
      total,
      byRating,
      avgRating: parseFloat(avgRating.toFixed(2)),
    };
  }
}

// Singleton instance
export const dataStore = new DataStore();
