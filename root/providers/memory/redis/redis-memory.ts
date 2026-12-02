import client from "../redis/redis-client.js";

type Message = {
  role: "user" | "model";
  content: string;
};

type GeminiMessage = {
  role: "user" | "model";
  parts: [{ text: string }];
};

export async function setInMemory(
  key: string,
  value: { role: "user" | "model"; content: string },
) {
  await client.RPUSH(key, JSON.stringify(value));
  await client.EXPIRE(key, 5 * 60);
  const memory = await client.LRANGE(key, -35, -1);

  return memory
    .map((item) => JSON.parse(item) as Message)
    .map((item) => ({
      role: item.role === "user" ? "user" : "model",
      parts: [{ text: item.content }],
    })) as GeminiMessage[];
}
