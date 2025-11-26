import OpenAI from 'openai';
import type { Review } from '../generated/prisma/client';
import { reviewRepository } from '../repositories/review.repository';
import { positive } from 'zod';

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
      const response = await client.responses.create({
         model: 'gpt-4.1',
         instructions: `You are an expert at summarizing customer reviews into concise summaries that capture key themes and sentiments expressed by customers.`,
         input: prompt,
         temperature: 0.2,
         max_output_tokens: 500,
      });

      return response.output_text;
   },
};

const client = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
});
