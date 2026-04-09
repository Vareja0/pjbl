export default function Navbar({ onNew }) {
  return (
    <nav className="bg-indigo-700 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-wide">Academic Events Manager</h1>
          <p className="text-indigo-200 text-xs">Riscala Miguel Fadel Neto — Computer Science</p>
        </div>
        <button
          onClick={onNew}
          className="bg-white text-indigo-700 font-semibold px-4 py-2 rounded-lg hover:bg-indigo-50 transition"
        >
          + New Event
        </button>
      </div>
    </nav>
  );
}
