import { PrismaClient } from '../generated/prisma/client';
import type { Review } from '../generated/prisma/client';

export const reviewRepository = {
   async getReviews(productID: number, limit?: number): Promise<Review[]> {
      const prisma = new PrismaClient();

      const reviews = await prisma.review
         .findMany({
            where: { productId: productID },
            orderBy: { createdAt: 'desc' },
            take: limit,
         })
         .finally(() => {
            prisma.$disconnect();
         });
      return Promise.resolve(reviews);
   },
};
