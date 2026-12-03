
function AdminDashboard() {
  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>
      <p>Manage TravelVista website activities.</p>

      <div className="admin-grid">
        <div className="admin-card">
          <span>👥</span>
          <h3>Users</h3>
          <p>Manage registered users.</p>
        </div>

        <div className="admin-card">
          <span>🌍</span>
          <h3>Destinations</h3>
          <p>Manage travel destinations.</p>
        </div>

        <div className="admin-card">
          <span>🎒</span>
          <h3>Packages</h3>
          <p>Manage tour packages.</p>
        </div>

        <div className="admin-card">
          <span>📅</span>
          <h3>Bookings</h3>
          <p>Manage customer bookings.</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
