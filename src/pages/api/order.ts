import { NextApiRequest, NextApiResponse } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../lib/authOptions';

let orders: any[] = [];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getServerSession(req, res, authOptions);

  switch (req.method) {
    case 'POST':
      try {
        const body = req.body;
        const newOrder = {
          id: Date.now().toString(),
          shippingDetails: body.shippingDetails,
          userId: session?.user?.email || 'guest',
          items: body.items,
          total: body.total,
          createdAt: new Date().toISOString(),
          status: 'Processing',
        };
        
        orders.push(newOrder);
        return res.status(201).json({ message: 'Order placed!', order: newOrder });
      } catch (error) {
        return res.status(500).json({ error: 'Failed to place order' });
      }

    case 'GET':
      const userOrders = orders.filter((o) => o.userId === session?.user?.email);
      return res.status(200).json(userOrders);

    case 'DELETE':
      const { id } = req.query;
      orders = orders.filter((o) => o.id !== id);
      return res.status(200).json({ message: 'Order cancelled' });

    default:
      res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
