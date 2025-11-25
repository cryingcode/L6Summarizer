import type { Request, Response } from 'express';
import { reviewService } from '../services/review.service';

// Public interface
export const reviewController = {
   async getReviews(req: Request, res: Response) {
      const productId = Number(req.params.id);

      if (isNaN(productId)) {
         res.status(400).json({ error: 'Invalid product ID (400)' });
         return;
      }

      const reviews = await reviewService
         .getReviews(productId)
         .then((reviews) => {
            res.json(reviews);
         })
         .catch((error) => {
            res.status(500).json({ error: 'Internal Server Error (500)' });
         });

      return reviews;
   },

   async summarizeReviews(req: Request, res: Response) {
      const productId = Number(req.params.id);

      if (isNaN(productId)) {
         res.status(400).json({ error: 'Invalid product ID (400)' });
         return;
      }

      const summary = await reviewService.summarizeReviews(productId);

      res.json({ summary });
   },
};
