'use client';
import useSWR from 'swr';
import { useState } from 'react';


const fetcher = (url) => fetch(url).then((r) => r.json());


export default function Home() {
const [to, setTo] = useState('');
const [subject, setSubject] = useState('');
const [body, setBody] = useState('');
const [jobId, setJobId] = useState(null);


const { data, isLoading } = useSWR(jobId ? `/api/jobs/${jobId}` : null, fetcher, { refreshInterval: 1000 });


async function enqueue() {
setJobId(null);
const res = await fetch('/api/jobs', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ to, subject, body }),
});
const json = await res.json();
if (res.ok) setJobId(json.id);
else alert(json.error || 'Failed to enqueue');
}


return (
<main style={{ maxWidth: 720, margin: '40px auto', padding: 16 }}>
<h1 style={{ marginBottom: 12 }}>BullMQ + Next.js (JSX)</h1>


<section style={{ display: 'grid', gap: 8 }}>
<input placeholder="To" value={to} onChange={(e) => setTo(e.target.value)} style={{ padding: 8, border: '1px solid #ccc', borderRadius: 8 }} />
<input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} style={{ padding: 8, border: '1px solid #ccc', borderRadius: 8 }} />
<textarea placeholder="Body (optional)" value={body} onChange={(e) => setBody(e.target.value)} rows={4} style={{ padding: 8, border: '1px solid #ccc', borderRadius: 8 }} />
<button onClick={enqueue} style={{ padding: 10, borderRadius: 8 }}>Enqueue Job</button>
</section>


{jobId && (
<section style={{ marginTop: 24 }}>
<h3>Job Status</h3>
<p><b>ID:</b> {jobId}</p>
{isLoading && <p>Loading…</p>}
{data && !data.error && (
<div style={{ lineHeight: 1.6 }}>
<div><b>State:</b> {data.state}</div>
<div><b>Attempts Made:</b> {data.attemptsMade}</div>
{data.failedReason && <div><b>Failed Reason:</b> {data.failedReason}</div>}
<div><b>Progress:</b> {data.progress ?? 0}</div>
{data.returnvalue && (
<pre style={{ background: '#f7f7f7', padding: 12, borderRadius: 8 }}>{JSON.stringify(data.returnvalue, null, 2)}</pre>
)}
<details style={{ marginTop: 8 }}>
<summary>Job Data</summary>
<pre style={{ background: '#f7f7f7', padding: 12, borderRadius: 8 }}>{JSON.stringify(data.data, null, 2)}</pre>
</details>
</div>
)}
{data?.error && <p style={{ color: 'crimson' }}>{String(data.error)}</p>}
</section>
)}
</main>
);
}