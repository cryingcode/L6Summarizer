import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/review.repository';
import { llmClient } from '../llm/client';

export const reviewService = {
   async getReviews(productID: number): Promise<Review[]> {
      return reviewRepository.getReviews(productID);
   },

   async summarizeReviews(productID: number): Promise<string> {
      const reviews = await reviewRepository.getReviews(productID, 10);
      const joinedReviews = reviews.map((r) => r.content).join('\n\n');
      const prompt = `
          Summarize the following customer reviews into a short paragraph
          highlighting key themes both positive and negative:

            ${joinedReviews}  
      `;
      const response = await llmClient.generateText({
         model: 'gpt-4.1',
         instructions: `You are an expert at summarizing customer reviews into concise summaries that capture key themes and sentiments expressed by customers.`,
         prompt,
         temperature: 0.2,
         maxTokens: 500,
      });
      return response.text;
   },
};
