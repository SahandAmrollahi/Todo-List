import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ message: "Todo id is required" });
  }

  const url = `https://dummyjson.com/todos/${id}`;

  try {
    if (req.method === "PUT") {
      const dummyRes = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      });
      const data = await dummyRes.json();
      return res.status(200).json(data);
    }

    if (req.method === "DELETE") {
      const dummyRes = await fetch(url, {
        method: "DELETE",
      });
      const data = await dummyRes.json();
      return res.status(200).json(data);
    }

    return res.status(405).json({ message: "Method not allowed" });
  } catch (err) {
    console.error("Error in /api/todos/[id]:", err);
    return res.status(500).json({ message: "Server error" });
  }
}
