import { NextResponse } from 'next/server';
import { addEmailJob } from '@/lib/queue';

export async function POST(req) {
  try {
    const data = await req.json();
    const { to, subject, text, body } = data || {};

    if (!to || !subject) {
      return NextResponse.json({ error: "Missing 'to' or 'subject'" }, { status: 400 });
    }

    // Send either text or body field
    const job = await addEmailJob({ to, subject, text: text || body });

    return NextResponse.json({ id: job.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: e?.message || 'Failed to add job' }, { status: 500 });
  }
}
