import { useState, useEffect } from 'react';

const CATEGORIES = ['conference', 'seminar', 'workshop', 'lecture', 'symposium'];
const STATUSES = ['upcoming', 'ongoing', 'completed', 'cancelled'];

const EMPTY = {
  title: '',
  description: '',
  event_date: '',
  location: '',
  category: 'conference',
  organizer: '',
  capacity: 100,
  status: 'upcoming',
};

function toLocalDatetime(dt) {
  if (!dt) return '';
  // MySQL returns "YYYY-MM-DD HH:MM:SS" with dateStrings:true — convert directly, no timezone math
  if (typeof dt === 'string' && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(dt)) {
    return dt.slice(0, 16).replace(' ', 'T');
  }
  // Fallback for ISO strings or Date objects
  const d = new Date(dt);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function EventForm({ initial, onSubmit, submitting, serverErrors }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (initial) {
      setForm({ ...initial, event_date: toLocalDatetime(initial.event_date) });
    } else {
      setForm(EMPTY);
    }
  }, [initial]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, capacity: Number(form.capacity) });
  };

  const field = 'block w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';
  const label = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {serverErrors && serverErrors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-sm font-medium text-red-700 mb-1">Please fix the following errors:</p>
          <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
            {serverErrors.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </div>
      )}

      <div>
        <label className={label}>Title *</label>
        <input className={field} value={form.title} onChange={set('title')} required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Category *</label>
          <select className={field} value={form.category} onChange={set('category')} required>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>Status</label>
          <select className={field} value={form.status} onChange={set('status')}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={label}>Date & Time *</label>
          <input type="datetime-local" className={field} value={form.event_date} onChange={set('event_date')} required />
        </div>
        <div>
          <label className={label}>Capacity</label>
          <input type="number" min="1" className={field} value={form.capacity} onChange={set('capacity')} />
        </div>
      </div>

      <div>
        <label className={label}>Location *</label>
        <input className={field} value={form.location} onChange={set('location')} required />
      </div>

      <div>
        <label className={label}>Organizer *</label>
        <input className={field} value={form.organizer} onChange={set('organizer')} required />
      </div>

      <div>
        <label className={label}>Description</label>
        <textarea className={field} rows={3} value={form.description} onChange={set('description')} />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition font-medium"
        >
          {submitting ? 'Saving…' : initial ? 'Update Event' : 'Create Event'}
        </button>
      </div>
    </form>
  );
}
