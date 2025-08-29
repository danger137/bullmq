// bullmq/lib/queue.js
import { Queue } from "bullmq";
import redisConnection from "./redis.js";

// Create email queue
export const emailQueue = new Queue("emailQueue", {
  connection: redisConnection,
});

// Optional helper function
export async function addEmailJob(data) {
  return await emailQueue.add("sendEmail", data, { attempts: 3 });
}
