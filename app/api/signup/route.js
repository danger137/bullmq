// app/api/jobs/route.js
import { NextResponse } from "next/server";
import { addEmailJob } from "@/lib/queue";

export async function POST(req) {
  try {
    const body = await req.json();

    // ✅ Add job to BullMQ
    const job = await addEmailJob(body);

    return NextResponse.json({ success: true, jobId: job.id });
  } catch (error) {
    console.error("Error adding job:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
