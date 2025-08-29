import IORedis from "ioredis";

const redisConnection = new IORedis({
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
  maxRetriesPerRequest: null, // ✅ Required by BullMQ
});

redisConnection.on("connect", () => console.log("✅ Connected to Redis"));
redisConnection.on("error", (err) => console.error("❌ Redis error:", err));

export default redisConnection;
