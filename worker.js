// bullmq/worker.js
import dotenv from "dotenv";
dotenv.config(); // load .env variables

import { Worker } from "bullmq";
import nodemailer from "nodemailer";
import redisConnection from "./lib/redis.js";

// ✅ Check environment variables
console.log("📧 EMAIL_USER:", process.env.EMAIL_USER);
console.log("🔑 EMAIL_PASS:", process.env.EMAIL_PASS);

const worker = new Worker(
  "emailQueue",
  async (job) => {
    console.log("📩 Processing job:", job.data);

    // create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // 16-char App Password
      },
    });

    // send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: job.data.to,  // dynamic recipient
      subject: job.data.subject || "No Subject",
      text: job.data.text || job.data.body || "No Content",
    });

    console.log("✅ Email sent to:", job.data.to);
  },
  { connection: redisConnection }
);

// Worker event listeners
worker.on("completed", (job) => console.log(`🎉 Job ${job.id} completed`));
worker.on("failed", (job, err) => console.error(`❌ Job ${job.id} failed:`, err));
