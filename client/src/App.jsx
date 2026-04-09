import { useState, useEffect, useCallback } from 'react';
import { formatDateTimeLong } from './utils/formatDate.js';
import Navbar from './components/Navbar.jsx';
import EventList from './components/EventList.jsx';
import EventForm from './components/EventForm.jsx';
import Modal from './components/Modal.jsx';
import { getEvents, createEvent, updateEvent, deleteEvent } from './services/api.js';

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

function Toast({ toasts }) {
  return (
    <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-3 rounded-lg text-white text-sm shadow-lg ${t.type === 'error' ? 'bg-red-600' : 'bg-green-600'}`}
        >
          {t.msg}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [modal, setModal] = useState(null); 
  const [selected, setSelected] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState([]);

  const [toasts, setToasts] = useState([]);

  const toast = (msg, type = 'success') => {
    const id = Date.now();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  };

  const load = useCallback(async (p = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getEvents(p, 9);
      setEvents(res.data.data);
      setPage(res.data.page);
      setPages(res.data.pages);
    } catch {
      setError('Failed to load events. Is the server running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(1); }, [load]);

  const openNew = () => { setSelected(null); setServerErrors([]); setModal('create'); };
  const openEdit = (ev) => { setSelected(ev); setServerErrors([]); setModal('edit'); };
  const openView = (ev) => { setSelected(ev); setModal('view'); };
  const closeModal = () => { setModal(null); setSelected(null); setServerErrors([]); };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setServerErrors([]);
    try {
      if (modal === 'create') {
        await createEvent(data);
        toast('Event created!');
      } else {
        await updateEvent(selected.id, data);
        toast('Event updated!');
      }
      closeModal();
      load(page);
    } catch (err) {
      const errs = err.response?.data?.errors;
      if (errs) {
        setServerErrors(errs);
      } else {
        toast(err.response?.data?.message || 'Something went wrong', 'error');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this event?')) return;
    try {
      await deleteEvent(id);
      toast('Event deleted');
      load(page);
    } catch {
      toast('Failed to delete event', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onNew={openNew} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <EventList
          events={events}
          loading={loading}
          error={error}
          onRetry={() => load(page)}
          onEdit={openEdit}
          onDelete={handleDelete}
          onView={openView}
          page={page}
          pages={pages}
          onPage={(p) => load(p)}
        />
      </main>

      {(modal === 'create' || modal === 'edit') && (
        <Modal title={modal === 'create' ? 'New Event' : 'Edit Event'} onClose={closeModal}>
          <EventForm
            initial={modal === 'edit' ? selected : null}
            onSubmit={handleSubmit}
            submitting={submitting}
            serverErrors={serverErrors}
          />
        </Modal>
      )}

      {modal === 'view' && selected && (
        <Modal title="Event Details" onClose={closeModal}>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${CATEGORY_COLORS[selected.category] || 'bg-gray-100 text-gray-600'}`}>
                {selected.category}
              </span>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${STATUS_COLORS[selected.status] || 'bg-gray-100 text-gray-600'}`}>
                {selected.status}
              </span>
            </div>
            <h2 className="text-xl font-bold text-gray-800">{selected.title}</h2>
            <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
              <div><span className="font-medium">Date:</span> {formatDateTimeLong(selected.event_date)}</div>
              <div><span className="font-medium">Location:</span> {selected.location}</div>
              <div><span className="font-medium">Organizer:</span> {selected.organizer}</div>
              <div><span className="font-medium">Capacity:</span> {selected.capacity}</div>
            </div>
            {selected.description && (
              <div>
                <p className="font-medium text-sm text-gray-700 mb-1">Description</p>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">{selected.description}</p>
              </div>
            )}
            <div className="flex gap-2 pt-4 border-t">
              <button
                onClick={() => { closeModal(); openEdit(selected); }}
                className="bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => { handleDelete(selected.id); closeModal(); }}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </Modal>
      )}

      <Toast toasts={toasts} />

      <footer className="text-center text-xs text-gray-400 py-6">
        Academic Events Manager · Riscala Miguel Fadel Neto
      </footer>
    </div>
  );
}
