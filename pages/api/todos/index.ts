import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const dummyRes = await fetch("https://dummyjson.com/todos/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await dummyRes.json();
    return res.status(200).json(data);
  } catch (err) {
    console.error("Error in /api/todos:", err);
    return res.status(500).json({ message: "Server error" });
  }
}
