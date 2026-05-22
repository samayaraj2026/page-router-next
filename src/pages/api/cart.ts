import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/authOptions";
import { CartItem } from "../../types";
import { NextApiRequest, NextApiResponse } from "next";

const carts: Record<string, CartItem[]> = {};

function getUserCart(userId: string): CartItem[] {
  if (!carts[userId]) carts[userId] = [];
  return carts[userId];
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  
  const session = await getServerSession(req, res, authOptions);
  if (!session) {
    return res.status(401).json({ message: "Please login first" });
  }

  const userId = session.user.id;

  switch (req.method) {
    case "GET": {
      const cart = getUserCart(userId);
      return res.status(200).json(cart);
    }

    case "POST": {
      const body = req.body as CartItem;
      const cart = getUserCart(userId);
      const exists = cart.find((item) => item.id === body.id);
      
      if (!exists) {
        carts[userId].push({ ...body, quantity: 1 });
      }

      return res.status(200).json({
        message: exists ? "Already in cart" : "Item Added",
        cart: carts[userId],
      });
    }

    case "DELETE": {
      const body = req.body as { id: number };
      carts[userId] = getUserCart(userId).filter((item) => item.id !== body.id);
      
      return res.status(200).json({
        message: "Item Removed",
        cart: carts[userId]
      });
    }

    case "PATCH": {
      const body = req.body as { id: number };
      carts[userId] = getUserCart(userId)
        .map((item) =>
          item.id === body.id
            ? { ...item, quantity: Math.max(0, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0);

      return res.status(200).json({
        message: "Item Decreased",
        cart: carts[userId]
      });
    }

    default:
      res.setHeader("Allow", ["GET", "POST", "DELETE", "PATCH"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
