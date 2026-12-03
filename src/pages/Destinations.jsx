
const places = [
  {
    name: "Araku Valley",
    location: "Andhra Pradesh",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    price: "₹2,999",
  },
  {
    name: "Goa",
    location: "India",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80",
    price: "₹4,999",
  },
  {
    name: "Manali",
    location: "Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    price: "₹6,999",
  },
  {
    name: "Kerala",
    location: "India",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    price: "₹5,999",
  },
];

function Destinations() {
  return (
    <div className="page-container">
      <div className="page-heading">
        <p className="tagline">EXPLORE INDIA</p>
        <h1>Popular Destinations</h1>
        <p>Discover amazing places for your next trip.</p>
      </div>

      <div className="destination-grid">
        {places.map((place) => (
          <div className="destination-card" key={place.name}>
            <img src={place.image} alt={place.name} />

            <div className="card-content">
              <h2>{place.name}</h2>
              <p>📍 {place.location}</p>
              <h3>Starting {place.price}</h3>
              <a href="/booking" className="primary-btn">
                Book Now
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Destinations;
