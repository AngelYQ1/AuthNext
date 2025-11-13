import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";
import { getUsers, setUserRole } from "../../../lib/users";

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);
  if (!session || session.user.role !== "admin") {
    return res.status(403).json({ error: "Access denied" });
  }

  if (req.method === "GET") {
    const users = await getUsers();
    return res.status(200).json(users);
  }

  if (req.method === "POST") {
    const { email, role } = req.body;
    if (!email || !role) {
      return res.status(400).json({ error: "email and role required" });
    }
    try {
      const updated = await setUserRole(email, role);
      return res.status(200).json(updated);
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end("Method Not Allowed");
}

