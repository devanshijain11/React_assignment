import { useState } from "react";
import HotelCard from "../components/hotelcard";

const hotels = [
  { id: 1, name: "Ocean View", rating: 4.5, price: 4200 },
  { id: 2, name: "City Lights", rating: 4.2, price: 3600 },
  { id: 3, name: "Green Retreat", rating: 4.8, price: 5200 },
];

function Dashboard() {
  const [compareList, setCompareList] = useState([]);

  const handleCompare = (hotel) => {
    setCompareList(prev =>
      prev.find(h => h.id === hotel.id)
        ? prev
        : [...prev, hotel]
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>StayFinder</h1>

      {hotels.map(hotel => (
        <HotelCard
          key={hotel.id}
          hotel={hotel}
          onCompare={handleCompare}
        />
      ))}

      {compareList.length >= 2 && (
        <div style={{ marginTop: "30px" }}>
          <h2>Compare Hotels</h2>
          {compareList.map(h => (
            <p key={h.id}>
              {h.name} — ⭐ {h.rating} — ₹{h.price}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
