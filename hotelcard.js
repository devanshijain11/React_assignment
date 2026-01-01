function HotelCard({ hotel, onCompare }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "16px",
      marginBottom: "12px",
      maxWidth: "400px"
    }}>
      <h3>{hotel.name}</h3>
      <p>⭐ Rating: {hotel.rating}</p>
      <p>💰 Price: ₹{hotel.price}</p>

      <button onClick={() => onCompare(hotel)}>
        Compare
      </button>
    </div>
  );
}

export default HotelCard;
