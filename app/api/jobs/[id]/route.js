// app/api/jobs/[id]/route.js
import { NextResponse } from "next/server";
import { emailQueue } from "@/lib/queue"; // ✅ Correct export

export async function GET(req, { params }) {
  try {
    const jobId = params.id;

    const job = await emailQueue.getJob(jobId); // ✅ Use emailQueue directly
    if (!job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    const state = await job.getState(); // completed, failed, waiting, active
    return NextResponse.json({ id: job.id, state });
  } catch (err) {
    console.error("Error fetching job:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
