let cart = [];

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(cart);
  }

  if (req.method === "POST") {
    const body = req.body;
    const exists = cart.find(item => item.id === body.id);

    if (!exists) {
      cart.push(body);
    }

    return res.status(200).json({ message: "Item Added", cart });
  }

  if (req.method === "DELETE") {
    const body = req.body;
    cart = cart.filter((item) => item.id !== body.id);
    return res.status(200).json({ message: "Item Removed", cart });
  }

  res.setHeader("Allow", ["GET", "POST", "DELETE"]);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}

