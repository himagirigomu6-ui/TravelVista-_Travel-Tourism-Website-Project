
const packages = [
  {
    name: "Araku Adventure",
    days: "2 Days / 1 Night",
    price: "₹2,999",
    description: "Explore waterfalls, coffee plantations and mountains.",
  },
  {
    name: "Goa Beach Trip",
    days: "3 Days / 2 Nights",
    price: "₹4,999",
    description: "Enjoy beaches, sunsets and exciting activities.",
  },
  {
    name: "Manali Mountain Trip",
    days: "5 Days / 4 Nights",
    price: "₹8,999",
    description: "Explore snowy mountains and beautiful landscapes.",
  },
];

function Packages() {
  return (
    <div className="page-container">
      <div className="page-heading">
        <p className="tagline">BEST TRAVEL DEALS</p>
        <h1>Tour Packages</h1>
        <p>Choose the perfect package for your adventure.</p>
      </div>

      <div className="package-grid">
        {packages.map((item) => (
          <div className="package-card" key={item.name}>
            <div className="package-icon">✈️</div>
            <h2>{item.name}</h2>
            <p>🗓 {item.days}</p>
            <p>{item.description}</p>
            <h2 className="package-price">{item.price}</h2>
            <a href="/booking" className="primary-btn">
              Book Package
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Packages;
