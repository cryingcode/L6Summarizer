import express from 'express';
import type { Request, Response } from 'express';
import { chatController } from './controllers/chat.controller';
import { PrismaClient } from './generated/prisma/client.ts';

const router = express.Router();

router.get('/', (req: Request, res: Response) => {
   res.send('Hello World!');
   // res.send(process.env.OPENAI_API_KEY);
});

router.get('/api/hello', (req: Request, res: Response) => {
   res.json({ message: 'Hello World!' });
   // res.send(process.env.OPENAI_API_KEY);
});

router.get('/api/products/:id/reviews', async (req: Request, res: Response) => {
   const prisma = new PrismaClient();
   const productId = Number(req.params.id);

   if (isNaN(productId)) {
      res.status(400).json({ error: 'Invalid product ID (400)' });
      return;
   }

   const reviews = await prisma.review
      .findMany({
         where: { productId: productId },
         orderBy: { createdAt: 'desc' },
      })
      .then((reviews) => {
         res.json(reviews);
      })
      .catch((error) => {
         res.status(500).json({ error: 'Internal Server Error (500)' });
      })
      .finally(() => {
         prisma.$disconnect();
      });
});

router.post('/api/chat', chatController.semdMessage);

export default router;
