export default function Dashboard({ stats }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-blue-100 p-4 rounded shadow">
        <h3 className="text-lg">Upcoming Classes</h3>
        <p className="text-2xl">{stats.classes}</p>
      </div>

      <div className="bg-green-100 p-4 rounded shadow">
        <h3 className="text-lg">Recorded Lectures</h3>
        <p className="text-2xl">{stats.lectures}</p>
      </div>

      <div className="bg-yellow-100 p-4 rounded shadow">
        <h3 className="text-lg">Attendance %</h3>
        <p className="text-2xl">{stats.attendance}%</p>
      </div>
    </div>
  );
}