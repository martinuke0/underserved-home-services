'use client';

import { useState } from 'react';

export default function LeadForm() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('Request received! A local pro will contact you shortly.');
        form.reset();
      } else {
        setStatus('Something went wrong. Try again.');
      }
    } catch {
      setStatus('Network error.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input name="name" required className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Phone</label>
        <input name="phone" type="tel" required className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">City / Zip</label>
        <input name="location" required placeholder="e.g. Fort Lauderdale, FL" className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Service Needed</label>
        <select name="service" className="mt-1 w-full border rounded px-3 py-2">
          <option>Garage Door Repair</option>
          <option>AC / HVAC Repair</option>
          <option>Roof Repair</option>
          <option>Water Heater</option>
          <option>Other Home Service</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Describe the problem</label>
        <textarea name="details" rows={3} className="mt-1 w-full border rounded px-3 py-2" />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-3 rounded font-medium hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Sending...' : 'Get Free Quote'}
      </button>
      {status && <p className="text-green-600 font-medium">{status}</p>}
    </form>
  );
}
