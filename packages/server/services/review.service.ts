import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/review.repository';

export const reviewService = {
   async getReviews(productID: number): Promise<Review[]> {
      return reviewRepository.getReviews(productID);
   },

   async summarizeReviews(productID: number): Promise<string> {
      const reviews = await reviewRepository.getReviews(productID, 10);
      const joinedReviews = reviews.map((r) => r.content).join('\n\n');
      // Send the reviews to OpenAI for summarization
      const summary = 'Placeholder summary for reviews.';
      return summary;
   },
};
