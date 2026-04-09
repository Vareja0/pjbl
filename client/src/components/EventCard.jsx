const CATEGORY_COLORS = {
  conference: 'bg-blue-100 text-blue-800',
  seminar: 'bg-purple-100 text-purple-800',
  workshop: 'bg-green-100 text-green-800',
  lecture: 'bg-yellow-100 text-yellow-800',
  symposium: 'bg-pink-100 text-pink-800',
};

const STATUS_COLORS = {
  upcoming: 'bg-emerald-100 text-emerald-800',
  ongoing: 'bg-orange-100 text-orange-800',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-800',
};

import { formatDateTime } from '../utils/formatDate.js';

export default function EventCard({ event, onEdit, onDelete, onView }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-2">
        <h3
          className="font-semibold text-gray-800 text-base leading-snug cursor-pointer hover:text-indigo-600 transition"
          onClick={() => onView(event)}
        >
          {event.title}
        </h3>
        <span className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${STATUS_COLORS[event.status] || 'bg-gray-100 text-gray-600'}`}>
          {event.status}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 text-sm text-gray-500">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${CATEGORY_COLORS[event.category] || 'bg-gray-100 text-gray-600'}`}>
          {event.category}
        </span>
        <span>📅 {formatDateTime(event.event_date)}</span>
      </div>

      <div className="text-sm text-gray-500 flex gap-4">
        <span>📍 {event.location}</span>
        <span>👥 {event.capacity}</span>
      </div>

      <p className="text-sm text-gray-600 line-clamp-2">{event.description || <em>No description</em>}</p>

      <div className="flex gap-2 mt-auto pt-2 border-t border-gray-50">
        <button
          onClick={() => onView(event)}
          className="text-sm text-indigo-600 hover:underline"
        >
          View
        </button>
        <button
          onClick={() => onEdit(event)}
          className="text-sm text-amber-600 hover:underline"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(event.id)}
          className="text-sm text-red-500 hover:underline ml-auto"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
