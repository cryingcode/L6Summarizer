import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/review.repository';

export const reviewService = {
   async getReviews(productID: number): Promise<Review[]> {
      return reviewRepository.getReviews(productID);
   },
};
