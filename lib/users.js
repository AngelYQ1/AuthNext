import fs from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const usersFile = path.join(dataDir, "users.json");

async function ensureDataFile() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
    try {
      await fs.access(usersFile);
    } catch (e) {
      await fs.writeFile(usersFile, JSON.stringify([], null, 2), "utf8");
    }
  } catch (e) {
    console.error("ensureDataFile error", e);
  }
}

export async function getUsers() {
  await ensureDataFile();
  const content = await fs.readFile(usersFile, "utf8");
  return JSON.parse(content || "[]");
}

export async function getUserByEmail(email) {
  if (!email) return null;
  const users = await getUsers();
  return users.find((u) => u.email === email) || null;
}

export async function upsertUser(user) {
  await ensureDataFile();
  const users = await getUsers();
  const existing = users.find((u) => u.email === user.email);
  const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim()).filter(Boolean);

  if (existing) {
    // merge fields
    existing.name = user.name || existing.name;
    existing.image = user.image || existing.image;
    existing.id = existing.id || user.id;
    // keep role
  } else {
    const role = ADMIN_EMAILS.includes(user.email) ? "admin" : "user";
    users.push({
      id: user.id || null,
      name: user.name || null,
      email: user.email || null,
      image: user.image || null,
      role,
    });
  }

  await fs.writeFile(usersFile, JSON.stringify(users, null, 2), "utf8");
  return await getUserByEmail(user.email);
}

export async function setUserRole(email, role) {
  if (!email) throw new Error("email required");
  const users = await getUsers();
  const idx = users.findIndex((u) => u.email === email);
  if (idx === -1) throw new Error("user not found");
  users[idx].role = role;
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2), "utf8");
  return users[idx];
}
