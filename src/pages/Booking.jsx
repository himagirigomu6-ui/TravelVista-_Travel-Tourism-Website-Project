
function Booking() {
  return (
    <div className="form-page">
      <div className="form-card booking-card">
        <h1>Book Your Trip</h1>
        <p>Fill in your travel booking details.</p>

        <form>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" required />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Destination</label>
          <select required defaultValue="">
            <option value="" disabled>Select destination</option>
            <option>Araku Valley</option>
            <option>Goa</option>
            <option>Manali</option>
            <option>Kerala</option>
          </select>

          <label>Travel Date</label>
          <input type="date" required />

          <label>Number of Travelers</label>
          <input type="number" min="1" defaultValue="1" required />

          <label>Package</label>
          <select required defaultValue="">
            <option value="" disabled>Select package</option>
            <option>Araku Adventure</option>
            <option>Goa Beach Trip</option>
            <option>Manali Mountain Trip</option>
          </select>

          <button type="submit" className="primary-btn full-btn">
            Submit Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default Booking;
