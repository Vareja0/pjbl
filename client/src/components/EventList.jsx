import EventCard from './EventCard.jsx';

export default function EventList({ events, loading, error, onRetry, onEdit, onDelete, onView, page, pages, onPage }) {
  if (loading)
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );

  if (error)
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">{error}</p>
        <button onClick={onRetry} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
          Retry
        </button>
      </div>
    );

  if (!events.length)
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-4xl mb-3">📭</p>
        <p>No events found. Create one!</p>
      </div>
    );

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((ev) => (
          <EventCard key={ev.id} event={ev} onEdit={onEdit} onDelete={onDelete} onView={onView} />
        ))}
      </div>

      {pages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <button
            disabled={page <= 1}
            onClick={() => onPage(page - 1)}
            className="px-3 py-1 rounded bg-gray-200 disabled:opacity-40 hover:bg-gray-300 transition"
          >
            ← Prev
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => onPage(p)}
              className={`px-3 py-1 rounded transition ${p === page ? 'bg-indigo-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              {p}
            </button>
          ))}
          <button
            disabled={page >= pages}
            onClick={() => onPage(page + 1)}
            className="px-3 py-1 rounded bg-gray-200 disabled:opacity-40 hover:bg-gray-300 transition"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
