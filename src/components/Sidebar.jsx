export default function Sidebar({ onMenuSelect }) {
  return (
    <div className="w-64 bg-blue-700 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-6">ClassCatch</h2>

      <ul className="space-y-4">
        <li onClick={() => onMenuSelect("dashboard")} className="cursor-pointer hover:text-yellow-300">
          Dashboard
        </li>

        <li onClick={() => onMenuSelect("live")} className="cursor-pointer hover:text-yellow-300">
          Live Classes
        </li>

        <li onClick={() => onMenuSelect("lectures")} className="cursor-pointer hover:text-yellow-300">
          Recorded Lectures
        </li>

        <li onClick={() => onMenuSelect("schedule")} className="cursor-pointer hover:text-yellow-300">
          Schedule
        </li>

        <li onClick={() => onMenuSelect("logout")} className="cursor-pointer hover:text-red-300">
          Logout
        </li>
      </ul>
    </div>
  );
}
